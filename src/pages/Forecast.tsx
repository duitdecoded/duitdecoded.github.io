import { useEffect, useId, useMemo, useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ForecastChart } from '../components/forecast/Chart'
import { BasisQuestion, BillForm, Chips, IncomeForm, LogPurchase } from '../components/forecast/parts'
import { WhatIfCard } from '../components/forecast/WhatIf'
import { Bullets, Fold } from '../components/Learn'
import { ConfirmButton, DeviceNote, Disclaimer, Fit, MoneyField, PageHeader, Stat, StatGrid, usePageTitle } from '../components/ui'
import { trackOnce } from '../lib/analytics'
import { EMPTY_SETTINGS, forecast, leftover, nextIncomeDate, pending, type Event, type Forecast as Result, type Pending, type Period } from '../lib/forecast'
import { assumptions, goalNeed, inDays, insights, MATURITY, money, plural, rateText, shortDate, warnings, type Tip } from '../lib/forecast-words'
import { rm } from '../lib/format'
import { cleanGoals, type Goal } from '../lib/goals'
import { amount, emptyMonth, monthLabel, shiftMonth, type Line } from '../lib/money'
import { isScheduled } from '../lib/spending'
import { DEVICE_KEYS, useDeviceState } from '../lib/storage'
import { useMonths, useSettings, useToday } from '../lib/useMoney'

/* Reads My Money Dashboard and adds dates to it. The sums are in lib/forecast.ts and run in this browser only. */

const PERIODS: [Period, string, string][] = [['7', 'Next', '7 days'], ['14', 'Next', '14 days'], ['income', 'Until next', 'income'], ['month', 'End of', 'month']]
const noGoals = (g: Goal[]) => g.length === 0
const Card = ({ title, children }: { title: string; children: ReactNode }) => {
  const id = useId()
  return <section className="card p-5 sm:p-7" aria-labelledby={id}><h2 id={id} className="text-3xl">{title}</h2>{children}</section>
}
const Check = ({ children }: { children: ReactNode }) => <div className="tile-gold p-4 sm:p-5">{children}</div>
const MORE = 'mt-3 pt-4 border-t border-beige/60'

export default function Forecast() {
  usePageTitle('Money Forecast')
  const today = useToday(), key = today.slice(0, 7)
  const { data, change, saved } = useMonths()
  const [settings, setSettings] = useSettings()
  const [goals] = useDeviceState(DEVICE_KEYS.goals, cleanGoals, noGoals)
  const [picked, setPicked] = useState<Period | null>(null)
  const [form, setForm] = useState<string | null>(null)
  const period = picked ?? (nextIncomeDate(settings, today) ? 'income' : 'month')

  const input = useMemo(() => ({ data, settings, today, period }), [data, settings, today, period])
  const f = useMemo(() => forecast(input), [input])
  const m = data.months[key]
  const waiting = useMemo(() => pending(data, settings, today), [data, settings, today])
  const spare = leftover(data, today), need = goalNeed(m, goals, today)
  const warned = f.ready ? warnings(f, need) : []
  const tips = f.ready ? [...warned, ...insights(f, goals, warned)] : []
  const close = () => setForm(null)
  const toggle = (id: string) => setForm(form === id ? null : id)
  useEffect(() => { if (f.ready) trackOnce('calc-int:forecast', 'calculator_interaction', { tool: 'forecast' }) }, [f.ready])

  /** Real records change here, and only after a click that says so. */
  const settle = (p: Pending, yes: boolean) => {
    if (p.kind === 'income') {
      if (yes && !p.inTotal) change(p.date.slice(0, 7), x => ({ ...x, [p.source!]: String(Math.round((amount(x[p.source!]) + p.amount) * 100) / 100) }))
      setSettings(s => ({ ...s, incomes: s.incomes.flatMap(i => (i.id !== p.id ? [i] : i.repeat === 'once' ? [] : [{ ...i, done: p.date }])) }))
      return
    }
    const line: Line = { id: `x${p.id}`, kind: 'variable', label: p.label, amount: String(p.amount), due: String(Number(p.date.slice(8))), once: '1' }
    if (yes) change(p.date.slice(0, 7), x => ({ ...x, lines: [...x.lines, line] }))
    setSettings(s => ({ ...s, bills: s.bills.filter(b => b.id !== p.id) }))
  }
  const pay = (e: Event) => change(key, x => ({ ...x, lines: x.lines.map(l => (`${l.id}:${key}` === e.id ? { ...l, paid: '1' } : l)) }))

  const checks = (
    <>
      {waiting.slice(0, 3).map(p => (
        <Check key={p.id + p.date}>
          <p className="font-bold leading-snug">{p.kind === 'income' ? `Did ${money(p.amount)} arrive?` : `Did you pay ${money(p.amount)}?`} {p.label}, {shortDate(p.date)}</p>
          <p className="mt-1 text-sm text-taupe">{p.kind === 'income' && p.inTotal ? 'It’s already in My Money’s total.' : p.date < today ? 'Not counted until you answer.' : 'Counted as arriving today.'}</p>
          <div className="mt-3 flex flex-wrap gap-2"><button type="button" className="chip-btn" onClick={() => settle(p, true)}>{p.inTotal ? 'Yes, it arrived' : 'Yes, add it to My Money'}</button><button type="button" className="chip-btn" onClick={() => settle(p, false)}>{p.kind === 'income' ? 'It didn’t come' : 'No, remove it'}</button></div>
        </Check>
      ))}
      {spare > 0 && (
        <Check>
          <p className="font-bold leading-snug">{monthLabel(shiftMonth(key, -1)).split(' ')[0]} ended with {money(spare)} left. Do you still have it?</p>
          <p className="mt-1 text-sm text-taupe">Only the forecast uses this. My Money’s balance stays the same.</p>
          <div className="mt-3 flex flex-wrap gap-2"><button type="button" className="chip-btn" onClick={() => change(key, x => ({ ...x, carry: String(spare) }))}>Yes, count it</button><button type="button" className="chip-btn" onClick={() => change(key, x => ({ ...x, carry: '0' }))}>No</button></div>
        </Check>
      )}
      {f.ready && f.gaps.includes('basis') && <Check><BasisQuestion /></Check>}
    </>
  )

  const row = (e: Event) => {
    if (!f.ready) return null
    const income = settings.incomes.find(x => e.id === `${x.id}:${e.id.split(':').pop()}`), bill = settings.bills.find(x => x.id === e.id)
    const id = income?.id ?? bill?.id
    return (
      <li key={e.id} className="py-1">
        <EventRow e={e} today={today} open={id !== undefined && form === id} edit={id ? () => toggle(id) : undefined} paid={e.kind === 'payment' && e.certainty === 'set' && e.id.endsWith(`:${key}`) ? () => pay(e) : undefined} />
        {income && form === income.id && f.events.find(x => x.id.startsWith(`${income.id}:`)) === e && <div className="pb-4 pt-2"><IncomeForm start={income} onDone={close} cancel={close} /></div>}
        {bill && form === bill.id && <div className="pb-4 pt-2"><BillForm start={bill} onDone={close} cancel={close} /></div>}
      </li>
    )
  }

  return (
    <>
      <PageHeader eyebrow="Plan" title="Money Forecast">Will my money last? An estimate from your own numbers.</PageHeader>
      <div className="container-dd">
        <div className="tile-warm flex p-1" role="group" aria-label="Forecast period">
          {PERIODS.map(([k, a, b]) => (
            <button key={k} type="button" aria-pressed={k === period} onClick={() => setPicked(k)} className={`min-h-12 flex-1 cursor-pointer rounded-2xl px-1 text-[13px] font-bold leading-tight transition sm:text-base ${k === period ? 'badge-on' : 'text-taupe hover:text-forest'}`}><span className="max-sm:block">{a}</span> <span className="max-sm:block">{b}</span></button>
          ))}
        </div>

        {!f.ready ? (
          <div className="mt-4 grid gap-5 lg:grid-cols-[repeat(auto-fit,minmax(26rem,1fr))] lg:items-start">
            <div className="deep rounded-3xl p-6 sm:p-9">
              <h2 className="text-4xl sm:text-5xl">{f.why === 'no-money' ? 'Start with the money you have' : 'When is your next income?'}</h2>
              <p className="mt-3 max-w-2xl text-lg text-cream/90">{f.why === 'no-money' ? 'Add this month’s allowance or pay in My Money Dashboard. The forecast uses those same numbers, so you only type them once.' : 'Add the date of your next allowance or pay to see if your money lasts until then.'}</p>
              {f.why === 'no-money' && <Link to="/dashboard" className="btn-light mt-5">Open My Money Dashboard</Link>}
            </div>
            <div className="space-y-4 empty:hidden">{checks}{f.why === 'no-income-date' && <div className="card p-5 sm:p-7"><IncomeForm onDone={close} /></div>}</div>
          </div>
        ) : (
          <>
            <div className="mt-4 grid gap-5 lg:grid-cols-2 lg:items-start lg:gap-6">
              <div className="space-y-4"><Overview f={f} />{checks}</div>
              <Card title="Day by day"><ForecastChart key={`${f.end}${f.today}`} f={f} /></Card>
            </div>
            <div className="mt-5 grid gap-5 lg:mt-6 lg:grid-cols-2 lg:items-start lg:gap-6">
              <div className="space-y-5 lg:space-y-6">
                <Breakdown f={f} />
                {tips.length > 0 && <Card title="What stands out"><ul className="mt-2 divide-y divide-beige/60">{tips.map(t => <TipRow key={t.id} t={t} />)}</ul></Card>}
                <Card title="Coming up">
                  <p className="mt-1 text-[15px] text-taupe">Until {shortDate(f.end)}</p>
                  <ul className="mt-2 divide-y divide-beige/60">
                    {f.events.length === 0 ? <li className="py-3 text-[15px]">Nothing with a date in this period.</li> : f.events.map(row)}
                    {/* Expected later than this period, but still editable. */}
                    {settings.incomes.filter(x => !f.events.some(e => e.id.startsWith(`${x.id}:`))).map(x => {
                      const next = nextIncomeDate({ ...EMPTY_SETTINGS, incomes: [x] }, today)
                      return next && <li key={x.id}><Later label={`Income ${money(x.amount)}`} date={next} open={form === x.id} onClick={() => toggle(x.id)} />{form === x.id && <div className="pb-4 pt-2"><IncomeForm start={x} onDone={close} cancel={close} /></div>}</li>
                    })}
                    {settings.bills.filter(x => x.date > f.end).map(x => <li key={x.id}><Later label={`${x.label || 'Upcoming payment'} ${money(x.amount)}`} date={x.date} open={form === x.id} onClick={() => toggle(x.id)} />{form === x.id && <div className="pb-4 pt-2"><BillForm start={x} onDone={close} cancel={close} /></div>}</li>)}
                  </ul>
                  {form === 'income' ? <div className={MORE}><IncomeForm onDone={close} cancel={close} /></div>
                    : form === 'bill' ? <div className={MORE}><BillForm onDone={close} cancel={close} /></div>
                      : <div className="mt-3 flex flex-wrap gap-2"><button type="button" className="btn-ghost" onClick={() => setForm('income')}>+ Income</button><button type="button" className="btn-ghost" onClick={() => setForm('bill')}>+ Payment</button></div>}
                  {f.undatedLines.length > 0 && <p className="mt-3 text-sm text-taupe">No payment day yet: {f.undatedLines.join(', ')}. Add it under the amount in <Link to="/dashboard" className="font-bold text-forest underline">My Money Dashboard</Link>.</p>}
                </Card>
              </div>
              <div className="space-y-5 lg:space-y-6">
                <WhatIfCard input={input} base={f} />
                <Spending f={f} />
                <HowSure f={f} notes={assumptions(f, m)} weekly={settings.weekly} setWeekly={weekly => setSettings(s => ({ ...s, weekly }))}
                  basis={m?.basis} hasDaily={(m ?? emptyMonth()).lines.some(l => !isScheduled(l) && amount(l.amount) > 0)} setBasis={b => change(key, x => ({ ...x, basis: b }))} />
              </div>
            </div>
          </>
        )}
        <div className="mt-6 grid gap-4 lg:grid-cols-2 lg:items-start lg:gap-6">
          <DeviceNote what="Your forecast" saved={saved}>{(settings.incomes.length > 0 || settings.bills.length > 0 || settings.weekly) && <ConfirmButton confirm="Tap again to delete" onConfirm={() => { setSettings(EMPTY_SETTINGS); close() }}>Delete forecast details</ConfirmButton>}</DeviceNote>
          <Disclaimer>This is arithmetic on the numbers you enter, done in your browser. Surprise costs, late pay and a change in habits can all make it wrong. Not financial advice.</Disclaimer>
        </div>
      </div>
    </>
  )
}

const daysApart = (a: string, b: string) => Date.parse(b) - Date.parse(a) === 86_400_000
/** The answer first: the estimate, whether it lasts, and how much there is to go on. */
function Overview({ f }: { f: Result }) {
  const bad = f.balance < 0 || (f.runsOut !== null && f.maturity !== 'limited')
  const until = f.nextIncome && f.end < f.nextIncome && daysApart(f.end, f.nextIncome) ? `your next income on ${shortDate(f.nextIncome)}` : shortDate(f.end)
  const line = f.gaps.includes('basis') ? 'This may change once you answer the question below.' : f.runsOut ? (f.now < 0 ? 'More is going out than coming in this month.' : `At this pace, it may run out around ${shortDate(f.runsOut)}.`)
    : f.rate.perDay === null ? 'Before day-to-day spending, which isn’t estimated yet.' : `On track to last until ${until}.`
  return (
    <section aria-label="Forecast">
      <div className={`rounded-3xl p-6 text-cream ${bad ? 'bg-clay' : 'deep'}`} aria-live="polite">
        <p className="font-bold text-cream/90">Estimated balance, {shortDate(f.end)}</p>
        <Fit max={3.25}>{rm(f.balance)}</Fit>
        <p className="mt-1 text-cream/90">{line}</p>
        <p className="mt-3 w-fit rounded-full bg-gold-soft px-3 py-1 text-sm font-bold text-forest-dark">{MATURITY[f.maturity].name}</p>
      </div>
      <div className="mt-3"><StatGrid>
        <Stat label="Money now" value={rm(f.now)} tone={f.now < 0 ? 'clay' : 'ink'} />
        <Stat label="Days to cover" value={f.days} />
        <Stat label="A day, to last" value={f.perDay === null ? '–' : rm(f.perDay)} tone="forest" />
      </StatGrid></div>
    </section>
  )
}

function Breakdown({ f }: { f: Result }) {
  const rows: [string, string, number, string][] = [
    ['', 'Money now', f.now, 'From My Money Dashboard'],
    ['+', 'Expected income', f.income, f.income ? '' : f.nextIncome ? `Next on ${shortDate(f.nextIncome)}, after this period` : 'No date added yet'],
    ['−', 'Known payments', f.payments, ''],
    ['−', 'Day-to-day spending', f.spending, f.rate.perDay === null ? 'Not estimated yet' : 'Estimate'],
  ]
  return (
    <Card title="How it adds up">
      <ul className="mt-2 divide-y divide-beige/60 border-b border-beige/60">
        {rows.map(([sign, label, n, note]) => <li key={label} className="flex items-center justify-between gap-3 py-2.5"><span><span className="block font-semibold leading-snug">{label}</span>{note && <span className="block text-[13px] text-taupe">{note}</span>}</span><span className="font-semibold tabular-nums whitespace-nowrap">{sign && `${sign} `}{rm(n)}</span></li>)}
      </ul>
      <p className="flex items-baseline justify-between gap-3 pt-3"><strong className="text-forest-dark">Estimated on {shortDate(f.end)}</strong><strong className={`text-xl tabular-nums whitespace-nowrap ${f.balance < 0 ? 'text-clay' : 'text-forest'}`}>{rm(f.balance)}</strong></p>
      {f.lowest.balance < 0 && <p className="mt-2 font-semibold text-clay">Possible shortfall: up to {rm(-f.lowest.balance)}, around {shortDate(f.lowest.date)}.</p>}
    </Card>
  )
}

const LOOK = { high: ['badge-clay', '!', 'Important'], moderate: ['badge-gold', '!', 'Worth a look'], low: ['', 'i', 'Good to know'], good: ['', '✓', 'Nice progress'] } as const
function TipRow({ t }: { t: Tip }) {
  const [tone, mark, word] = LOOK[t.level]
  return (
    <li className="flex gap-3 py-4">
      <span className={`badge ${tone}`} aria-hidden="true">{mark}</span>
      <div className="min-w-0 flex-1">
        <p className={`text-[13px] font-semibold ${t.level === 'high' ? 'text-clay' : 'text-taupe'}`}>{word}</p>
        <h3 className="text-lg">{t.title}</h3>
        <p className="mt-0.5 text-[15px]">{t.what} {t.why}</p>
        <details className="fold text-sm">
          <summary className="min-h-11 content-center font-bold text-forest hover:underline">Why am I seeing this?</summary>
          <p><strong>Based on:</strong> {t.data}</p><p className="mt-1"><strong>Consider:</strong> {t.consider}</p>
        </details>
      </div>
    </li>
  )
}

const NOTE = { repeat: 'Expected to repeat', guess: 'From last month, still empty this month', set: '' }
function EventRow({ e, today, edit, paid, open }: { e: Event; today: string; edit?: () => void; paid?: () => void; open: boolean }) {
  const note = [`${shortDate(e.date)}, ${inDays(today, e.date)}`, e.kind === 'income' ? 'you expect this' : NOTE[e.certainty], e.dated ? '' : 'day not known'].filter(Boolean).join(' · ')
  return (
    <div className="flex min-h-14 items-center gap-3">
      <div className="min-w-0 flex-1"><p className="font-bold leading-snug [overflow-wrap:anywhere]">{e.label}</p><p className="text-[13px] leading-snug text-taupe">{note}</p></div>
      <span className={`font-semibold tabular-nums whitespace-nowrap ${e.kind === 'income' ? 'text-forest' : ''}`}>{e.kind === 'income' && '+ '}{rm(e.amount)}</span>
      {paid ? <button type="button" className="chip-btn px-3 text-sm" aria-label={`Mark ${e.label} as paid`} onClick={paid}>Paid?</button>
        : edit && <button type="button" className="chip-btn px-3 text-sm" aria-expanded={open} aria-label={`Edit ${e.label}`} onClick={edit}>Edit</button>}
    </div>
  )
}
const Later = ({ label, date, open, onClick }: { label: string; date: string; open: boolean; onClick: () => void }) => (
  <button type="button" className="flex min-h-12 w-full cursor-pointer items-center justify-between gap-2 py-2 text-left text-[15px] text-taupe hover:text-forest" aria-expanded={open} onClick={onClick}>{label}, {shortDate(date)} (later)<span className="font-bold">Edit</span></button>
)

/** What the records show about day-to-day spending, and the place to add to them. */
function Spending({ f }: { f: Result }) {
  const [open, setOpen] = useState(false)
  const p = f.pattern, most = Math.max(.01, ...p.lines.map(l => l.plain)), c = p.change
  const cents = (n: number) => rm(Math.round(n * 100) / 100)
  return (
    <Card title="Your day-to-day spending">
      {p.perDay === null ? <p className="mt-1 text-[15px] text-taupe">Log purchases as you make them. After about a week, the forecast starts to follow your own pace.</p> : (
        <>
          <p className="mt-1 text-[15px] text-taupe">{plural(p.days, 'day')} recorded, {shortDate(p.first!)} to {shortDate(p.last!)}</p>
          <div className="mt-3"><StatGrid><Stat label="Usual day" value={cents(p.plainPerDay!)} /><Stat label="Usual week" value={cents(p.plainPerDay! * 7)} />{c && <Stat label="Last 7 days" value={rm(c.now)} tone="forest" />}</StatGrid></div>
          {c && <p className="mt-2 text-sm text-taupe">{c.weeks > 1 ? `The ${c.weeks} weeks before averaged ${rm(c.before)}.` : `The week before was ${rm(c.before)}.`}</p>}
          <ul className="mt-4 space-y-3">
            {p.lines.slice(0, 5).map(l => <li key={l.id}><p className="flex justify-between gap-2 text-[15px]"><span className="font-semibold">{l.label}</span><span className="tabular-nums">{cents(l.plain)} a day</span></p><div className="track mt-1 h-2" aria-hidden="true"><div className="fill h-full" style={{ width: `${(l.plain / most) * 100}%` }} /></div></li>)}
          </ul>
          {p.oneOffs.length > 0 && <p className="mt-3 text-sm text-taupe">Not counted as usual: {p.oneOffs.slice(0, 3).map(o => `${o.label} ${money(o.amount)} on ${shortDate(o.date)}`).join(', ')}.</p>}
        </>
      )}
      {open ? <div className={MORE}><LogPurchase /><button type="button" className="min-h-11 cursor-pointer font-bold text-forest hover:underline" onClick={() => setOpen(false)}>Close</button></div> : <button type="button" className="btn-secondary mt-4 w-full sm:w-auto" onClick={() => setOpen(true)}>Log a purchase</button>}
    </Card>
  )
}

const MISSING: Partial<Record<Result['gaps'][number], string>> = {
  basis: 'Whether your day-to-day amounts are spent or planned.',
  'no-income-date': 'The date of your next income. Until then, no new income is counted.',
  carry: 'Whether you still have last month’s leftover money.',
  'last-month': 'Some fixed expenses for this month.',
  undated: 'The payment day of some fixed expenses.',
  'no-estimate': 'Your usual day-to-day spending.',
  stale: 'Recent purchases. Nothing was logged in the last week.',
}
function HowSure({ f, notes, weekly, setWeekly, basis, hasDaily, setBasis }: { f: Result; notes: string[]; weekly: string; setWeekly: (v: string) => void; basis?: 'sofar' | 'plan'; hasDaily: boolean; setBasis: (b: 'sofar' | 'plan') => void }) {
  const { name, step } = MATURITY[f.maturity], missing = f.gaps.map(g => MISSING[g]).filter((x): x is string => Boolean(x))
  const known = f.events.filter(e => e.kind !== 'income' && e.certainty !== 'guess')
  const facts = [['Purchases recorded over', plural(f.pattern.days, 'day')], ['Last purchase logged', f.pattern.last ? shortDate(f.pattern.last) : 'None yet'], ['Known payments in this period', String(known.length)]]
  return (
    <Card title="How sure is this?">
      <div className="mt-3 flex gap-1.5" aria-hidden="true">{[1, 2, 3, 4].map(n => <span key={n} className={`h-2 flex-1 rounded-full ${n <= step ? 'bg-forest' : 'bg-beige/60'}`} />)}</div>
      <p className="mt-2 font-bold">{name}</p>
      <p className="text-sm text-taupe">This shows how much you’ve recorded, not the chance of being right.</p>
      <dl className="mt-3 divide-y divide-beige/60 border-t border-beige/60 text-[15px]">{facts.map(([k, v]) => <div key={k} className="flex justify-between gap-3 py-2"><dt className="text-taupe">{k}</dt><dd className="font-semibold">{v}</dd></div>)}</dl>
      {missing.length > 0 && <div className="mt-3"><h3 className="text-base">Would make it better</h3><Bullets mark="plain" items={missing} className="mt-2" /></div>}
      <div className="mt-4 border-t border-beige">
        <Fold title="How this is worked out">
          <p>Money now, plus expected income, minus known payments, minus your usual day-to-day spending for each day left.</p>
          <Bullets mark="plain" items={[rateText(f), ...notes]} className="mt-3" />
        </Fold>
        <Fold title="Change what it uses">
          <div className="space-y-4">
            <MoneyField id="fc-weekly" label="My own weekly estimate" value={weekly} onChange={setWeekly} max={1_000_000} hint="Optional. For food, transport and fun. Leave it empty to use your records." />
            {hasDaily && <div><p className="field-label">This month’s day-to-day amounts are</p><Chips label="Day-to-day amounts" options={[['sofar', 'Spent so far'], ['plan', 'Plan for the whole month']] as const} value={basis ?? null} onChange={setBasis} /></div>}
            <p className="text-sm text-taupe">Saving for something? <Link to="/goals" className="font-bold text-forest underline">Goal Getter</Link> amounts appear here as reminders, never as payments.</p>
          </div>
        </Fold>
      </div>
    </Card>
  )
}
