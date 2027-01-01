import { useId, useMemo, useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { addDays, forecast, FURTHEST, MAX_ITEMS, needsBasis, nextIncomeDate, sourceName, type Bill, type Income, type Repeat, type Source } from '../../lib/forecast'
import { money, shortDate } from '../../lib/forecast-words'
import { parseAmount, rm } from '../../lib/format'
import { isDate } from '../../lib/goals'
import { amount, emptyMonth, logSpend, MAX_LOG, monthLabel, unlogSpend } from '../../lib/money'
import { isScheduled } from '../../lib/spending'
import { useMonths, useSettings, useToday } from '../../lib/useMoney'
import { TopicIcon } from '../TopicIcon'
import { MoneyField } from '../ui'

/* Small pieces shared by Money Forecast and the dashboard. Everything stays in this browser. */

const newId = (c: string) => `${c}${Date.now().toString(36)}${Math.random().toString(36).slice(2, 5)}`
/** The most one box accepts, the same as on the dashboard. */
const MOST = 1_000_000

/** The way in from the dashboard: one line, no second set of numbers. */
export function ForecastTeaser() {
  const today = useToday(), { data } = useMonths(), [settings] = useSettings()
  const text = useMemo(() => {
    const income = nextIncomeDate(settings, today)
    const f = forecast({ data, settings, today, period: income ? 'income' : 'month' })
    if (!f.ready) return 'Add your money in first, then see how far it goes.'
    if (f.gaps.includes('basis') || f.rate.perDay === null) return 'A few quick details and you can see how far it goes.'
    const until = income ? `your next income on ${shortDate(income)}` : shortDate(f.end)
    return f.runsOut ? `It may run out around ${shortDate(f.runsOut)}.` : `On track until ${until}, with about ${money(Math.round(f.balance))} left.`
  }, [data, settings, today])
  return (
    <Link to="/forecast" className="tile group mb-5 flex items-center gap-4 px-4 py-3 sm:px-5">
      <TopicIcon slug="forecast" className="h-11 w-11 shrink-0" />
      <span className="min-w-0 flex-1"><span className="block text-lg font-extrabold leading-snug text-ink group-hover:text-forest">Will my money last?</span><span className="block text-[15px] leading-snug text-taupe">{text}</span></span>
      <span className="font-bold text-forest"><span className="max-sm:sr-only">Open Money Forecast </span><span aria-hidden="true">→</span></span>
    </Link>
  )
}

/** Typed totals can mean two things, and only the person knows which. */
export function BasisQuestion() {
  const key = useToday().slice(0, 7), { data, change } = useMonths()
  const names = (data.months[key]?.lines ?? []).filter(l => !isScheduled(l) && amount(l.amount) > 0).map(l => l.label || 'Unnamed')
  const pick = (basis: 'sofar' | 'plan') => change(key, m => ({ ...m, basis }))
  return (
    <>
      <p className="font-bold leading-snug">{names.slice(0, 2).join(', ') || 'Day-to-day amounts'}{names.length > 2 ? ' and the rest' : ''}: what did you type?</p>
      <p className="mt-1 text-sm text-taupe">This decides how much you still have in hand.</p>
      <div className="mt-3 flex flex-wrap gap-2"><button type="button" className="chip-btn" onClick={() => pick('sofar')}>Spent so far</button><button type="button" className="chip-btn" onClick={() => pick('plan')}>Plan for the whole month</button></div>
    </>
  )
}

export const Chips = <K extends string>({ label, options, value, onChange }: { label: string; options: readonly (readonly [K, string])[]; value: K | null; onChange: (k: K) => void }) => (
  <div className="flex flex-wrap gap-2" role="group" aria-label={label}>{options.map(([k, l]) => <button key={k} type="button" className="chip-btn" aria-pressed={k === value} onClick={() => onChange(k)}>{l}</button>)}</div>
)
const Wrong = ({ children }: { children: ReactNode }) => <p className="mt-1 text-sm font-semibold text-clay" role="alert">{children}</p>

export function DateField({ label, value, onChange, min, max, error }: { label: string; value: string; onChange: (v: string) => void; min: string; max?: string; error?: string }) {
  const id = useId()
  return (
    <div>
      <label htmlFor={id} className="field-label">{label}</label>
      <input id={id} type="date" className="field min-w-0 appearance-none" value={value} min={min} max={max} aria-invalid={Boolean(error)} onChange={e => onChange(e.target.value)} />
      {error && <Wrong>{error}</Wrong>}
    </div>
  )
}

/** Adds a dated purchase to an expense that is already on the dashboard. */
export function LogPurchase() {
  const id = useId(), today = useToday(), key = today.slice(0, 7), yesterday = addDays(today, -1)
  const { data, change } = useMonths()
  const m = data.months[key] ?? emptyMonth()
  const lines = m.lines.filter(l => !isScheduled(l))
  const [line, setLine] = useState<string | null>(null)
  const [typed, setTyped] = useState('')
  const [day, setDay] = useState<'today' | 'yesterday' | 'other'>('today')
  const [other, setOther] = useState(today)
  const [all, setAll] = useState(false)
  const [said, setSaid] = useState('')
  const on = lines.find(l => l.id === line) ?? lines[0]
  const n = parseAmount(typed), date = day === 'today' ? today : day === 'yesterday' ? yesterday : other
  const dateOk = isDate(date) && date <= today && date.startsWith(key)
  const log = m.log ?? [], full = log.length >= MAX_LOG
  const ok = Boolean(on) && n > 0 && n <= MOST && dateOk && !full
  const twin = ok && log.some(e => e.line === on.id && e.date === date && e.amount === n)
  if (needsBasis(m)) return <BasisQuestion />
  if (!on) return <p className="text-[15px] text-taupe">Add a variable expense, like Food, to log purchases against it.</p>
  const days: [typeof day, string][] = [['today', 'Today'], ...(yesterday.startsWith(key) ? [['yesterday', 'Yesterday'] as [typeof day, string]] : []), ['other', 'Another day']]
  const add = () => {
    if (!ok) return
    change(key, x => logSpend(x, { id: newId('s'), line: on.id, date, amount: Math.round(n * 100) / 100 }))
    setTyped('')
    setSaid(`${rm(n)} added to ${on.label || 'this expense'}`)
  }
  const recent = [...log].reverse().sort((a, b) => b.date.localeCompare(a.date))
  return (
    <div className="space-y-3">
      <Chips label="What was it for?" options={lines.map(l => [l.id, l.label || 'Unnamed'] as const)} value={on.id} onChange={setLine} />
      <MoneyField id={`${id}a`} label="Amount" value={typed} onChange={setTyped} max={MOST} />
      <Chips label="When?" options={days} value={day} onChange={setDay} />
      {day === 'other' && <DateField label="Date of the purchase" value={other} min={`${key}-01`} max={today} onChange={setOther} error={dateOk ? '' : `Pick a day in ${monthLabel(key)}, up to today`} />}
      {twin && <p className="text-sm font-semibold text-taupe">You already logged {rm(n)} for {on.label} that day. Add it only if you paid twice.</p>}
      {full && <p className="text-sm font-semibold text-clay">This month’s log is full.</p>}
      <button type="button" className="btn-primary w-full" disabled={!ok} onClick={add}>Add to {on.label || 'this expense'}</button>
      <p className="text-sm text-taupe"><span role="status">{said && <strong className="text-forest">{said}. </strong>}</span>{m.basis === 'plan' ? 'Counts as part of this month’s plan.' : `It’s added to ${on.label || 'this expense'} in My Money, so don’t type it there as well.`}</p>
      {recent.length > 0 && (
        <ul className="divide-y divide-beige/60">
          {recent.slice(0, all ? undefined : 3).map(e => {
            const label = m.lines.find(l => l.id === e.line)?.label || 'Unnamed'
            return <li key={e.id} className="flex items-center gap-2 text-[15px]"><span className="flex-1">{label} <span className="text-taupe">{shortDate(e.date)}</span></span><span className="font-semibold tabular-nums">{rm(e.amount)}</span><button type="button" className="icon-btn" aria-label={`Remove ${label}, ${rm(e.amount)}, ${shortDate(e.date)}`} onClick={() => { change(key, x => unlogSpend(x, e.id)); setSaid('Removed') }}>✕</button></li>
          })}
        </ul>
      )}
      {recent.length > 3 && <button type="button" className="min-h-11 cursor-pointer font-bold text-forest hover:underline" onClick={() => setAll(!all)}>{all ? 'Show fewer' : `Show all ${recent.length}`}</button>}
    </div>
  )
}

const SOURCES = (['allowance', 'partTime', 'internship'] as Source[]).map(s => [s, sourceName(s)] as const)
const REPEATS: [Repeat, string][] = [['once', 'Once'], ['week', 'Weekly'], ['fortnight', 'Every 2 weeks'], ['month', 'Monthly']]
const BAD_DATE = 'Pick a date from today, within six months'
function Actions({ save, remove, cancel, full }: { save: string; remove?: () => void; cancel?: () => void; full: boolean }) {
  return (
    <div className="flex flex-wrap gap-2">
      <button className="btn-primary flex-1" disabled={full}>{save}</button>
      {remove && <button type="button" className="btn-ghost" onClick={remove}>Remove</button>}
      {cancel && <button type="button" className="btn-ghost" onClick={cancel}>Cancel</button>}
    </div>
  )
}

/** When money is expected. The amount starts from what is already on the dashboard. */
export function IncomeForm({ start, onDone, cancel }: { start?: Income; onDone: () => void; cancel?: () => void }) {
  const id = useId(), today = useToday(), key = today.slice(0, 7)
  const { data } = useMonths(), [settings, setSettings] = useSettings()
  const typedFor = (s: Source) => data.months[key]?.[s] ?? ''
  const [source, setSource] = useState<Source>(start?.source ?? 'allowance')
  const [value, setValue] = useState(start ? String(start.amount) : typedFor('allowance'))
  const [date, setDate] = useState(start?.date ?? '')
  const [repeat, setRepeat] = useState<Repeat>(start?.repeat ?? 'month')
  const [answer, setAnswer] = useState<boolean | null>(start ? start.inTotal : null)
  const [tried, setTried] = useState(false)
  const n = parseAmount(value), have = amount(typedFor(source))
  const first = start && start.date < today ? start.date : today
  const dateOk = isDate(date) && date >= first && date <= addDays(today, FURTHEST)
  // A monthly amount typed this month is almost always this same payment. Other kinds are asked about.
  const inTotal = answer ?? repeat === 'month'
  const asks = have > 0 && dateOk && date.startsWith(key)
  const full = !start && settings.incomes.length >= MAX_ITEMS
  const save = (e: React.FormEvent) => {
    e.preventDefault()
    if (!(n > 0) || n > MOST || !dateOk || full) { setTried(true); return }
    const done = start && start.date === date && start.repeat === repeat ? start.done : undefined
    const next: Income = { id: start?.id ?? newId('i'), source, amount: Math.round(n * 100) / 100, date, repeat, inTotal, ...(done ? { done } : {}) }
    setSettings(s => ({ ...s, incomes: start ? s.incomes.map(x => (x.id === start.id ? next : x)) : [...s.incomes, next] }))
    onDone()
  }
  return (
    <form className="space-y-4" onSubmit={save} noValidate aria-label={start ? 'Edit income' : 'Add income'}>
      <Chips label="Kind of income" options={SOURCES} value={source} onChange={s => { setSource(s); if (!start) setValue(typedFor(s)) }} />
      <div><MoneyField id={`${id}a`} label="Expected amount" value={value} onChange={setValue} max={MOST} />{tried && !(n > 0) && <Wrong>Enter an amount above RM0</Wrong>}</div>
      <DateField label="Next date" value={date} min={first} max={addDays(today, FURTHEST)} onChange={setDate} error={tried && !dateOk ? BAD_DATE : ''} />
      <Chips label="How often?" options={REPEATS} value={repeat} onChange={setRepeat} />
      {asks && (
        <div>
          <p className="field-label">Is it already in {monthLabel(key).split(' ')[0]}’s {rm(have)}?</p>
          <Chips label="Already in My Money" options={[['yes', 'Yes'], ['no', 'No, it’s extra']] as const} value={inTotal ? 'yes' : 'no'} onChange={v => setAnswer(v === 'yes')} />
          <p className="mt-1 text-sm text-taupe">So it’s never counted twice.</p>
        </div>
      )}
      {full && <p className="text-sm font-semibold text-clay">You have {MAX_ITEMS} incomes, the most this page keeps.</p>}
      <Actions save={start ? 'Save' : 'Add income'} full={full} cancel={cancel} remove={start && (() => { setSettings(s => ({ ...s, incomes: s.incomes.filter(x => x.id !== start.id) })); onDone() })} />
    </form>
  )
}

/** A one-off payment that isn't on the dashboard yet. */
export function BillForm({ start, onDone, cancel }: { start?: Bill; onDone: () => void; cancel?: () => void }) {
  const id = useId(), today = useToday(), [settings, setSettings] = useSettings()
  const [label, setLabel] = useState(start?.label ?? ''), [value, setValue] = useState(start ? String(start.amount) : ''), [date, setDate] = useState(start?.date ?? '')
  const [tried, setTried] = useState(false)
  const n = parseAmount(value), dateOk = isDate(date) && date >= today && date <= addDays(today, FURTHEST), full = !start && settings.bills.length >= MAX_ITEMS
  const save = (e: React.FormEvent) => {
    e.preventDefault()
    if (!(n > 0) || n > MOST || !dateOk || full) { setTried(true); return }
    const next: Bill = { id: start?.id ?? newId('b'), label: label.trim(), amount: Math.round(n * 100) / 100, date }
    setSettings(s => ({ ...s, bills: start ? s.bills.map(x => (x.id === start.id ? next : x)) : [...s.bills, next] }))
    onDone()
  }
  return (
    <form className="space-y-4" onSubmit={save} noValidate aria-label={start ? 'Edit payment' : 'Add payment'}>
      <p className="text-sm text-taupe">For one-off payments that aren’t in My Money yet. Rent and instalments come from there.</p>
      <div><label htmlFor={`${id}n`} className="field-label">What is it for?</label><input id={`${id}n`} className="field" maxLength={40} autoComplete="off" placeholder="e.g. Exam fee" value={label} onChange={e => setLabel(e.target.value)} /></div>
      <div><MoneyField id={`${id}a`} label="Payment amount" value={value} onChange={setValue} max={MOST} />{tried && !(n > 0) && <Wrong>Enter an amount above RM0</Wrong>}</div>
      <DateField label="Payment date" value={date} min={today} max={addDays(today, FURTHEST)} onChange={setDate} error={tried && !dateOk ? BAD_DATE : ''} />
      {full && <p className="text-sm font-semibold text-clay">You have {MAX_ITEMS} payments, the most this page keeps.</p>}
      <Actions save={start ? 'Save' : 'Add payment'} full={full} cancel={cancel} remove={start && (() => { setSettings(s => ({ ...s, bills: s.bills.filter(x => x.id !== start.id) })); onDone() })} />
    </form>
  )
}
