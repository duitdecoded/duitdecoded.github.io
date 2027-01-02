import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { amount, emptyMonth, isBlank, monthLabel, shiftMonth, summarise, trimSpending, type Dashboard as Data, type Line, type LineKind, type LineType, type Month } from '../lib/money'
import { EMPTY_SETTINGS } from '../lib/forecast'
import { copyMonth, isCommitment, isScheduled } from '../lib/spending'
import { useMonths, useSettings, useToday } from '../lib/useMoney'
import { ForecastTeaser, LogPurchase } from '../components/forecast/parts'
import { parseAmount, pct, rm, rm0 } from '../lib/format'
import { trackOnce } from '../lib/analytics'
import { ConfirmButton, DeviceNote, Disclaimer, Fit, MobileSummary, MoneyField, PageHeader, Stat, StatGrid, usePageTitle } from '../components/ui'

/* Everything here is calculated in the browser and saved only in this browser. No amounts are ever sent anywhere. */

const KINDS: Record<LineKind, { title: string; hint: string }> = {
  fixed: { title: 'Fixed expenses', hint: 'About the same every month' },
  variable: { title: 'Variable expenses', hint: 'Goes up and down with your choices' },
}
const COLOR = { fixed: '#1F7D4E', saved: '#D9A441', variable: '#9C4A28' }
const TYPES: [LineType, string][] = [['subscription', 'Subscription'], ['bnpl', 'BNPL'], ['instalment', 'Other instalment']]

interface Slice { key: string; label: string; value: number; color: string }

/** Donut with a readable list. Hover, focus or tap a row to see it in the middle. */
function Breakdown({ slices, left }: { slices: Slice[]; left: number }) {
  const [on, setOn] = useState<string | null>(null)
  const rows = slices.filter(s => s.value > 0)
  const all = [...rows, ...(left > 0 ? [{ key: 'left', label: 'Not used yet', value: left, color: '#D4C4A3' }] : [])]
  const total = all.reduce((a, s) => a + s.value, 0)
  if (!total) return <p className="mt-2 text-[15px] text-taupe">Add your income and expenses to see where the month goes.</p>
  const share = (v: number) => Math.round((v / total) * 100)
  const active = all.find(s => s.key === on)
  const R = 42, C = 2 * Math.PI * R, gap = all.length > 1 ? 2 : 0
  let at = 0
  return (
    <div className="mt-4 grid items-center gap-5 sm:grid-cols-[11rem_minmax(0,1fr)]">
      <div className="relative mx-auto w-44">
        <svg viewBox="0 0 100 100" className="-rotate-90" aria-hidden="true">
          {all.map(s => {
            const len = (s.value / total) * C, offset = -at
            at += len
            return <circle key={s.key} cx="50" cy="50" r={R} fill="none" stroke={s.color} strokeWidth={on === s.key ? 15 : 11} strokeDasharray={`${Math.max(len - gap, .6)} ${C}`} strokeDashoffset={offset}
              className={`transition-all duration-300 ${on && on !== s.key ? 'opacity-35' : ''}`} onMouseEnter={() => setOn(s.key)} onMouseLeave={() => setOn(null)} />
          })}
        </svg>
        <div className="pointer-events-none absolute inset-[22%] grid place-content-center text-center">
          <p className="text-[13px] font-semibold leading-tight text-taupe">{active ? active.label : 'Total'}</p>
          <div className="w-24"><Fit max={1.15} className="font-extrabold">{rm0(active ? active.value : total)}</Fit></div>
        </div>
      </div>
      <ul className="min-w-0">
        {all.map(s => (
          <li key={s.key}>
            <button type="button" aria-pressed={on === s.key} onClick={() => setOn(on === s.key ? null : s.key)} onMouseEnter={() => setOn(s.key)} onMouseLeave={() => setOn(null)}
              className={`flex min-h-11 w-full items-center gap-2 rounded-xl px-2 text-left text-[15px] ${on === s.key ? 'bg-white shadow-sm' : ''}`}>
              <span className="h-3 w-3 shrink-0 rounded-full" style={{ background: s.color }} aria-hidden="true" />
              <span className="min-w-0 flex-1 [overflow-wrap:anywhere]">{s.label}</span>
              <span className="text-right font-semibold tabular-nums">{rm(s.value)} <span className="font-normal text-taupe">{share(s.value)}%</span></span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}

/** Savings in each saved month. Tap a bar to open that month. */
function History({ data, current, open }: { data: Data; current: string; open: (k: string) => void }) {
  const keys = Array.from({ length: 6 }, (_, i) => shiftMonth(current, i - 5))
  const vals = keys.map(k => (data.months[k] ? summarise(data.months[k]).saved : null))
  const max = Math.max(1, ...vals.map(v => v ?? 0))
  if (vals.filter(v => v !== null).length < 2) return <p className="mt-2 text-[15px] text-taupe">Come back next month and your savings will start to line up here, side by side.</p>
  return (
    <ol className="mt-4 grid grid-cols-6 gap-2">
      {keys.map((k, i) => (
        <li key={k} className="min-w-0">
          <button type="button" onClick={() => open(k)} aria-label={`${monthLabel(k)}: ${vals[i] === null ? 'nothing entered' : `${rm(vals[i]!)} saved`}`} className="group w-full rounded-lg text-center">
            <Fit max={.9} className="font-bold">{vals[i] === null ? '–' : rm0(vals[i]!)}</Fit>
            <span className="mt-1 flex h-28 items-end justify-center border-b-2 border-beige"><span className={`w-full max-w-8 rounded-t transition-all duration-500 ${k === current ? 'bg-[#D9A441]' : 'bg-[#D9A441]/50 group-hover:bg-[#D9A441]'}`} style={{ height: `${((vals[i] ?? 0) / max) * 100}%` }} /></span>
            <span className={`mt-1 block text-[13px] ${k === current ? 'font-extrabold' : 'font-semibold text-taupe'}`}>{monthLabel(k, 'short')}</span>
          </button>
        </li>
      ))}
    </ol>
  )
}

/** When a bill is paid and what kind it is. Optional, and only Money Forecast uses it. */
function PaymentDay({ line, edit }: { line: Line; edit: (patch: Partial<Line>) => void }) {
  const [open, setOpen] = useState(false)
  const [text, setText] = useState(line.due ?? '')
  const bad = text !== '' && !/^([1-9]|[12]\d|3[01])$/.test(text), name = line.label || 'Expense'
  return (
    <div className="px-2">
      <button type="button" className="min-h-11 cursor-pointer text-sm font-bold text-forest hover:underline sm:min-h-8" aria-expanded={open} aria-label={`${name}: ${line.due ? `paid on day ${line.due}` : 'add a payment day'}`} onClick={() => setOpen(!open)}>{line.due ? `Paid on day ${line.due}` : '+ Payment day'}</button>
      {open && (
        <div className="space-y-3 pb-3 pt-1">
          <div>
            <label htmlFor={`d-due-${line.id}`} className="field-label">{line.once ? 'Day it was paid, 1 to 31' : 'Day of the month it’s paid, 1 to 31'}</label>
            <input id={`d-due-${line.id}`} className={`field max-w-32 ${bad ? 'border-clay' : ''}`} inputMode="numeric" maxLength={2} placeholder="e.g. 5" aria-invalid={bad} value={text} onChange={e => { const v = e.target.value; setText(v); if (v === '' || /^([1-9]|[12]\d|3[01])$/.test(v)) edit({ due: v }) }} />
            {bad ? <p className="mt-1 text-sm font-semibold text-clay" role="alert">Enter a day from 1 to 31</p> : <p className="mt-1 text-sm text-taupe">Optional, for <Link to="/forecast" className="font-bold text-forest underline">Money Forecast</Link>.</p>}
          </div>
          {isCommitment(line) && <div className="flex flex-wrap gap-2" role="group" aria-label={`${name}: kind of payment`}>{TYPES.map(([k, l]) => <button key={k} type="button" className="chip-btn" aria-pressed={line.type === k} onClick={() => edit({ type: line.type === k ? 'ask' : k })}>{l}</button>)}</div>}
        </div>
      )}
    </div>
  )
}

export default function Dashboard() {
  usePageTitle('My Money Dashboard')
  const { data, setData, change, saved } = useMonths()
  const [, setSettings] = useSettings()
  const now = useToday().slice(0, 7)
  // Follows the calendar until someone picks another month.
  const [picked, setPicked] = useState<string | null>(null)
  const key = picked ?? now
  const setKey = (k: string) => setPicked(k === now ? null : k)
  const [logging, setLogging] = useState(false)
  const [byItem, setByItem] = useState(false)
  const [trim, setTrim] = useState(10)
  const m = data.months[key] ?? emptyMonth()
  const s = summarise(m)
  const prev = data.months[shiftMonth(key, -1)]
  const started = s.income > 0 || s.expenses > 0 || s.saved > 0
  useEffect(() => { if (started) trackOnce('calc-int:dashboard', 'calculator_interaction', { tool: 'dashboard' }) }, [started])

  const edit = (patch: Partial<Month> | ((m: Month) => Partial<Month>)) => change(key, cur => ({ ...cur, ...(typeof patch === 'function' ? patch(cur) : patch) }))
  const editLine = (id: string, patch: Partial<Line>) => edit(c => ({ lines: c.lines.map(l => (l.id === id ? { ...l, ...patch } : l)) }))
  const removeLine = (id: string) => edit(c => ({ lines: c.lines.filter(l => l.id !== id), ...(c.log ? { log: c.log.filter(e => e.line !== id) } : {}) }))
  const addLine = (kind: LineKind) => edit(c => ({ lines: [...c.lines, { id: `x${Date.now().toString(36)}`, kind, label: '', amount: '' }] }))
  const cut = trimSpending(s.variable, trim)

  const slices: Slice[] = byItem
    ? [...m.lines.map(l => ({ key: l.id, label: l.label || 'Unnamed', value: amount(l.amount), color: COLOR[l.kind] })).sort((a, b) => b.value - a.value), { key: 'saved', label: 'Savings', value: s.saved, color: COLOR.saved }]
    : [{ key: 'fixed', label: 'Fixed expenses', value: s.fixed, color: COLOR.fixed }, { key: 'saved', label: 'Savings', value: s.saved, color: COLOR.saved }, { key: 'variable', label: 'Variable expenses', value: s.variable, color: COLOR.variable }]

  const field = (k: 'allowance' | 'partTime' | 'internship' | 'saved' | 'target', label: string, hint?: string) =>
    <MoneyField id={`d-${k}`} label={label} hint={hint} max={1_000_000} value={m[k]} onChange={v => edit({ [k]: v })} />

  return (
    <>
      <PageHeader eyebrow="Plan" title="My Money Dashboard">
        One page for your month: what comes in, what goes out and what’s left. No account, no bank login.
      </PageHeader>

      <div className="container-dd">
        <div className="mb-4 flex flex-wrap items-center gap-2">
          <button type="button" className="icon-btn tile rounded-full text-xl" aria-label="Previous month" onClick={() => setKey(shiftMonth(key, -1))}>‹</button>
          <h2 className="min-w-44 text-center text-3xl" aria-live="polite">{monthLabel(key)}</h2>
          <button type="button" className="icon-btn tile rounded-full text-xl" aria-label="Next month" onClick={() => setKey(shiftMonth(key, 1))}>›</button>
          {isBlank(data.months[key]) && prev && <button type="button" className="chip-btn" onClick={() => edit({ ...copyMonth(prev), basis: 'plan' })}>Copy last month’s numbers</button>}
        </div>

        {key === now && <ForecastTeaser />}

        <div className="grid gap-6 lg:grid-cols-2 lg:gap-8">
          <form className="space-y-5" onSubmit={e => e.preventDefault()} aria-label={`Your money in ${monthLabel(key)}`}>
            <fieldset className="card min-w-0 space-y-4 p-5 sm:p-7">
              <legend className="sr-only">Money in</legend>
              <p className="text-xl font-extrabold">Money in</p>
              <div className="grid gap-4 sm:grid-cols-2 sm:*:first:col-span-2">
              {field('allowance', 'Monthly allowance', 'Family, scholarship or study loan')}
              {field('partTime', 'Part-time income')}
              {field('internship', 'Internship income')}
              </div>
            </fieldset>
            {(['fixed', 'variable'] as const).map(kind => (
              <fieldset key={kind} className="card min-w-0 p-5 sm:p-7">
                <legend className="sr-only">{KINDS[kind].title}</legend>
                <p className="flex items-center gap-2 text-xl font-extrabold"><span className="h-3.5 w-3.5 rounded-full" style={{ background: COLOR[kind] }} aria-hidden="true" />{KINDS[kind].title}</p>
                <p className="text-[15px] text-taupe">{KINDS[kind].hint}</p>
                <ul className="mt-4 space-y-2">
                  {m.lines.filter(l => l.kind === kind).map(l => {
                    const bad = !Number.isFinite(parseAmount(l.amount))
                    return (
                      <li key={l.id}>
                        <div className="grid grid-cols-[minmax(0,1fr)_2.75rem] items-center gap-2 rounded-2xl max-sm:bg-white/55 max-sm:p-2 sm:grid-cols-[minmax(0,1fr)_7.5rem_2.75rem]">
                          <input className="field px-3 max-sm:col-span-2 max-sm:border-transparent max-sm:bg-transparent max-sm:py-1.5 max-sm:font-bold" maxLength={40} placeholder="Name" aria-label={`${KINDS[kind].title}: name`} value={l.label} onChange={e => editLine(l.id, { label: e.target.value })} />
                          <input className={`field px-3 ${bad ? 'border-clay' : ''}`} inputMode="decimal" maxLength={14} placeholder="RM 0" aria-label={`${l.label || 'Expense'}: amount in ringgit`} aria-invalid={bad} value={l.amount} onChange={e => editLine(l.id, { amount: e.target.value })} />
                          <button type="button" className="icon-btn" aria-label={`Remove ${l.label || 'expense'}`} onClick={() => removeLine(l.id)}>✕</button>
                        </div>
                        {bad && <p className="mt-1 text-sm font-semibold text-clay" role="alert">Enter a number, like 150 or 12.50</p>}
                        {isScheduled(l) && <PaymentDay key={key} line={l} edit={patch => editLine(l.id, patch)} />}
                      </li>
                    )
                  })}
                </ul>
                <div className="mt-3 flex flex-wrap gap-2">
                  {m.lines.length < 40 && <button type="button" className="btn-ghost" onClick={() => addLine(kind)}>+ Add an expense</button>}
                  {kind === 'variable' && key === now && <button type="button" className="btn-ghost" aria-expanded={logging} onClick={() => setLogging(!logging)}>{logging ? 'Close' : 'Log a purchase'}</button>}
                </div>
                {kind === 'variable' && logging && key === now && <div className="mt-4 border-t border-beige/60 pt-4"><LogPurchase /></div>}
              </fieldset>
            ))}
            <fieldset className="card min-w-0 space-y-4 p-5 sm:p-7">
              <legend className="sr-only">Savings</legend>
              <p className="flex items-center gap-2 text-xl font-extrabold"><span className="h-3.5 w-3.5 rounded-full" style={{ background: COLOR.saved }} aria-hidden="true" />Savings</p>
              <div className="grid gap-4 sm:grid-cols-2">
              {field('saved', 'Set aside this month so far')}
              {field('target', 'Savings target for this month', 'Optional. Pick an amount that still leaves room for essentials.')}
              </div>
            </fieldset>
          </form>

          <section className="space-y-4 lg:sticky lg:top-28 lg:self-start" aria-label="Your month at a glance">
            <div className={`rounded-3xl p-6 text-cream ${s.left < 0 ? 'bg-clay' : 'deep'}`} aria-live="polite">
              <p className="font-bold text-cream/85">{s.left < 0 ? 'Planned above your income by' : 'Remaining balance'}</p>
              <Fit max={3.25} className="font-extrabold">{rm(Math.abs(s.left))}</Fit>
              <p className="mt-1 text-[15px] text-cream/85">{!started ? 'Start with your allowance and the rest updates as you type.' : s.left < 0 ? 'Which one could move, shrink or wait until next month?' : s.left === 0 ? 'Every ringgit has a job this month.' : 'After expenses and savings.'}</p>
            </div>
            <StatGrid>
              <Stat label="Total income" value={rm(s.income)} />
              <Stat label="Total expenses" value={rm(s.expenses)} />
              <Stat label="Savings rate" value={pct(s.savingsPct)} tone="forest" note="Savings ÷ income" />
            </StatGrid>

            <div className="card p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-xl">Where it goes</h3>
                <div className="flex gap-1" role="group" aria-label="Breakdown view">
                  <button type="button" className="chip-btn" aria-pressed={!byItem} onClick={() => setByItem(false)}>By type</button>
                  <button type="button" className="chip-btn" aria-pressed={byItem} onClick={() => setByItem(true)}>By item</button>
                </div>
              </div>
              <Breakdown key={`${key}${byItem}`} slices={slices} left={s.left} />
            </div>

            <div className="card p-5 sm:p-6">
              <h3 className="text-xl">This month’s savings</h3>
              {s.targetPct === null ? <p className="mt-2 text-[15px] text-taupe">Add a target to track your progress. Saving for something specific? Try <Link className="font-bold text-forest underline" to="/goals">Goal Getter</Link>.</p> : (
                <>
                  <div className="mt-3 h-4 track" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(s.targetPct)} aria-label="Monthly savings progress"><div className="h-full fill-gold" style={{ width: `${s.targetPct}%` }} /></div>
                  <p className="mt-2 text-[15px]"><strong>{rm(s.saved)}</strong> of {rm(s.target)}. {s.saved >= s.target ? 'Target reached!' : `${rm(s.target - s.saved)} to go.`}</p>
                </>
              )}
              <h4 className="mt-6 font-bold">Saved over six months</h4>
              <History data={data} current={key} open={setKey} />
            </div>

            {s.variable > 0 && (
              <div className="card p-5 sm:p-6">
                <h3 className="text-xl">What if?</h3>
                <label htmlFor="d-trim" className="mt-2 block">Spend <strong>{trim}%</strong> less on variable expenses</label>
                <input id="d-trim" type="range" min={0} max={50} step={5} value={trim} onChange={e => setTrim(Number(e.target.value))} className="mt-2 h-11 w-full accent-[#1C6E47]" />
                <p className="text-[15px]" aria-live="polite">That’s <strong>{rm(cut.perMonth)}</strong> a month, or <strong>{rm(cut.perSemester)}</strong> over a four-month semester. Food and transport are in here too, so only cut what you can live without.</p>
              </div>
            )}

            <DeviceNote what="What you type here" saved={saved}>
              <ConfirmButton className="btn-ghost" confirm="Tap again to delete everything" onConfirm={() => { setData({ months: {} }); setSettings(EMPTY_SETTINGS) }}>Delete my dashboard and forecast</ConfirmButton>
            </DeviceNote>
            <Disclaimer>For learning and planning only, based on the numbers you enter. Not financial advice. Please don’t type account numbers, passwords or OTPs anywhere on this site.</Disclaimer>
          </section>
        </div>
        {started && <MobileSummary items={[['Left', rm(s.left), s.left < 0], ['Saved', rm(s.saved), false]]} />}
        <nav aria-label="Next steps" className="mt-8 grid gap-3 sm:grid-cols-3">
          {[['/reality-check', 'Thinking of buying something?', 'Run a Money Reality Check'], ['/goals', 'Saving for something?', 'Plan it in Goal Getter'], ['/challenges', 'Want to shake things up?', 'Try the RM50 Challenge']].map(([to, a, b]) =>
            <Link key={to} to={to} className="card card-link p-5 "><span className="block text-taupe">{a}</span><span className="block font-extrabold text-forest">{b} →</span></Link>)}
        </nav>
      </div>
    </>
  )
}
