/**
 * Money Forecast. Plain arithmetic on the person's own records: no AI, no network, no React.
 * It only reads. Nothing here changes a record, and a "what if" is an extra input that is never saved.
 *
 *   end = money now + expected income − known payments − estimated day-to-day spending
 */
import { addMonths, daysBetween, isDate } from './goals'
import { amount, emptyMonth, isBlank, logged, shiftMonth, summarise, type Dashboard, type Line, type Month } from './money'
import { copyMonth, isInstalment, isScheduled } from './spending'

const round2 = (n: number) => Math.round((n + Number.EPSILON) * 100) / 100
const sum = (ns: number[]) => ns.reduce((a, n) => a + n, 0)
const monthOf = (iso: string) => iso.slice(0, 7)
const daysIn = (key: string) => { const [y, m] = key.split('-').map(Number); return new Date(y, m, 0).getDate() }
const dayIn = (key: string, day: number) => `${key}-${String(Math.min(day, daysIn(key))).padStart(2, '0')}`
export const addDays = (iso: string, n: number) => { const [y, m, d] = iso.split('-').map(Number); return new Date(Date.UTC(y, m - 1, d + n)).toISOString().slice(0, 10) }
/** 0 is Sunday. */
export const weekday = (iso: string) => new Date(`${iso}T00:00:00Z`).getUTCDay()
const same = (a: string) => a.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, '')

/* ── What the person adds for the forecast ── */
export type Source = 'allowance' | 'partTime' | 'internship'
export type Repeat = 'once' | 'week' | 'fortnight' | 'month'
export interface Income {
  id: string; source: Source; amount: number; date: string; repeat: Repeat
  /** True when this money is already typed in My Money for its month, so it must not be added again. */
  inTotal: boolean
  /** Everything up to this date has been dealt with. */
  done?: string
}
export interface Bill { id: string; label: string; amount: number; date: string }
/** `weekly` is the person's own guess of day-to-day spending. Empty means: use the records. */
export interface Settings { incomes: Income[]; bills: Bill[]; weekly: string }
export const EMPTY_SETTINGS: Settings = { incomes: [], bills: [], weekly: '' }
export const MAX_ITEMS = 20
/** The furthest date the forecast accepts, in days. */
export const FURTHEST = 184
export const settingsEmpty = (s: Settings) => !s.incomes.length && !s.bills.length && !s.weekly

export function cleanSettings(raw: unknown): Settings {
  const r = (raw && typeof raw === 'object' ? raw : {}) as Partial<Settings>
  const good = (x: { id: string; amount: number; date: string } | null) => x && typeof x.id === 'string' && typeof x.date === 'string' && isDate(x.date) && Number.isFinite(x.amount) && x.amount > 0
  const money = (n: number) => round2(Math.min(n, 1e6))
  const once = <T extends { id: string }>(xs: T[]) => xs.filter((x, i) => xs.findIndex(y => y.id === x.id) === i).slice(0, MAX_ITEMS)
  return {
    incomes: once((Array.isArray(r.incomes) ? r.incomes : []).filter(good)).map(x => ({
      id: x.id, amount: money(x.amount), date: x.date, inTotal: x.inTotal === true,
      source: x.source === 'partTime' || x.source === 'internship' ? x.source : 'allowance',
      repeat: x.repeat === 'week' || x.repeat === 'fortnight' || x.repeat === 'month' ? x.repeat : 'once',
      ...(typeof x.done === 'string' && isDate(x.done) ? { done: x.done } : {}),
    })),
    bills: once((Array.isArray(r.bills) ? r.bills : []).filter(good)).map(x => ({ id: x.id, amount: money(x.amount), date: x.date, label: String(x.label ?? '').slice(0, 40) })),
    weekly: typeof r.weekly === 'string' ? r.weekly.slice(0, 14) : '',
  }
}

/** Every date an income is due between two days (both included). Dates already dealt with are left out. */
export function occurrences(i: Income, from: string, to: string): string[] {
  const out: string[] = []
  for (let n = 0; n < 1500; n++) {
    const d = i.repeat === 'month' ? addMonths(i.date, n) : addDays(i.date, n * (i.repeat === 'fortnight' ? 14 : 7))
    if (d > to) break
    if (d >= from && !(i.done && d <= i.done)) out.push(d)
    if (i.repeat === 'once') break
  }
  return out
}
const recorded = (data: Dashboard, key: string, source: Source) => amount(data.months[key]?.[source] ?? '')

/* ── Spending history ── */
/** `perDay` is what the forecast uses, `plain` the simple average. */
export interface LinePattern { id: string; label: string; perDay: number; plain: number; count: number }
export interface OneOff { label: string; amount: number; date: string }
export interface WeekChange { now: number; before: number; weeks: number }
export interface Pattern {
  /** Days covered by dated purchases, including quiet days between them. Long silences are left out. */
  days: number
  first: string | null; last: string | null
  /** Typical spending per day, without one-offs. Null when there is nothing to go on. */
  perDay: number | null
  /** The same without extra weight on the last two weeks. */
  plainPerDay: number | null
  lines: LinePattern[]
  oneOffs: OneOff[]
  /** How each day of the week compares with an average day (1 = average). Null below four weeks. */
  factors: number[] | null
  busiest: { day: number; perDay: number } | null
  /** The last seven full days against the recorded weeks before them. */
  change: WeekChange | null
  changes: (WeekChange & { label: string })[]
}
/** A silence longer than this means "stopped writing things down", not "spent nothing". */
const SILENCE = 7
const WINDOW = 56

export function readPattern(data: Dashboard, today: string): Pattern {
  const names = new Map<string, string>(), ids = new Set<string>()
  const all: { id: string; line: string; date: string; amount: number }[] = []
  for (const key of Object.keys(data.months).sort()) {
    const m = data.months[key], flexible = new Map(m.lines.filter(l => !isScheduled(l)).map(l => [l.id, l.label || 'Unnamed']))
    for (const e of m.log ?? []) {
      if (ids.has(e.id) || !flexible.has(e.line) || e.date > today) continue
      ids.add(e.id)
      names.set(e.line, flexible.get(e.line)!)
      all.push(e)
    }
  }
  const none: Pattern = { days: 0, first: null, last: null, perDay: null, plainPerDay: null, lines: [], oneOffs: [], factors: null, busiest: null, change: null, changes: [] }
  if (!all.length) return none
  const dates = [...new Set(all.map(e => e.date))].sort()
  const first = dates[0], last = dates[dates.length - 1], yesterday = addDays(today, -1)

  const covered = new Set<string>()
  dates.forEach((d, i) => {
    covered.add(d)
    const next = dates[i + 1] ?? (daysBetween(d, yesterday) <= 3 ? today : d)
    if (daysBetween(d, next) <= SILENCE) for (let x = addDays(d, 1); x < next; x = addDays(x, 1)) covered.add(x)
  })
  const days = covered.size
  // Today isn't over, so it would pull the average down.
  const full = [...covered].filter(d => d < today).sort().slice(-WINDOW)
  if (!full.length) return { ...none, days, first, last }
  const inWindow = new Set(full)
  const entries = all.filter(e => inWindow.has(e.date))

  // A purchase far bigger than usual, that doesn't keep coming back, isn't treated as a habit.
  const sizes = entries.map(e => e.amount).sort((a, b) => a - b), median = sizes[Math.floor(sizes.length / 2)] ?? 0
  const often = Math.max(1, Math.floor(full.length / 28))
  const odd = (e: { amount: number }) => entries.length >= 5 && e.amount > median * 4 && entries.filter(x => x.amount >= e.amount / 2).length <= often
  const usual = entries.filter(e => !odd(e))

  const total = (es: typeof usual, ds: string[]) => { const set = new Set(ds); return sum(es.filter(e => set.has(e.date)).map(e => e.amount)) }
  const recent = full.filter(d => daysBetween(d, today) <= 14)
  const lines = [...new Set(usual.map(e => e.line))].map(id => {
    const mine = usual.filter(e => e.line === id), plain = total(mine, full) / full.length
    // Recent weeks count for more, but never move the estimate by more than half.
    const trend = full.length >= 21 && mine.length >= 6 && recent.length >= 7
    const lately = trend ? Math.min(plain * 1.5, Math.max(plain * 0.5, total(mine, recent) / recent.length)) : plain
    return { id, label: names.get(id)!, perDay: lately * 0.6 + plain * 0.4, plain, count: mine.length }
  }).sort((a, b) => b.perDay - a.perDay)
  const plainPerDay = total(usual, full) / full.length

  let factors: number[] | null = null, busiest: Pattern['busiest'] = null
  if (full.length >= 28 && plainPerDay > 0) {
    const by = Array.from({ length: 7 }, (_, w) => { const ds = full.filter(d => weekday(d) === w); return ds.length ? total(usual, ds) / ds.length : plainPerDay })
    const half = by.map(x => 0.5 + (x / plainPerDay) * 0.5), mean = sum(half) / 7
    factors = half.map(x => x / mean)
    const top = by.indexOf(Math.max(...by))
    if (by[top] >= plainPerDay * 1.4) busiest = { day: top, perDay: round2(by[top]) }
  }

  const week = (n: number) => Array.from({ length: 7 }, (_, i) => addDays(today, -1 - i - n * 7))
  const whole = (n: number) => week(n).every(d => inWindow.has(d))
  const earlier = [1, 2, 3].filter(whole)
  const compare = (es: typeof usual): WeekChange | null => whole(0) && earlier.length ? { now: round2(total(es, week(0))), before: round2(sum(earlier.map(n => total(es, week(n)))) / earlier.length), weeks: earlier.length } : null
  return {
    days, first, last, lines, factors, busiest, plainPerDay,
    perDay: usual.length ? sum(lines.map(l => l.perDay)) : null,
    oneOffs: entries.filter(odd).map(e => ({ label: names.get(e.line)!, amount: e.amount, date: e.date })),
    change: compare(usual),
    changes: lines.flatMap(l => { const c = compare(usual.filter(e => e.line === l.id)); return c ? [{ ...c, label: l.label }] : [] }),
  }
}

/* ── How much day-to-day spending to expect ── */
/** Where the estimate comes from, best first. `own` wins because the person chose it. */
export type RateFrom = 'own' | 'log' | 'months' | 'plan' | 'budget' | 'month' | 'few' | 'none'
export interface Rate { from: RateFrom; perDay: number | null; months?: number }

/** Day-to-day money typed without dates: only the person knows if it is spent or planned. */
const undated = (m: Month) => round2(sum(m.lines.filter(l => !isScheduled(l)).map(l => Math.max(0, amount(l.amount) - logged(m, l.id)))))
export const needsBasis = (m?: Month) => Boolean(m && !m.basis && undated(m) > 0)

function readRate(data: Dashboard, settings: Settings, pattern: Pattern, today: string): Rate {
  const key = monthOf(today), m = data.months[key], day = Number(today.slice(8))
  const flexible = (x: Month) => x.lines.filter(l => !isScheduled(l))
  const own = amount(settings.weekly)
  if (own > 0) return { from: 'own', perDay: own / 7 }
  if (pattern.days >= 7 && pattern.perDay !== null) return { from: 'log', perDay: pattern.perDay }
  const past = [1, 2, 3].map(n => shiftMonth(key, -n)).flatMap(k => {
    const x = data.months[k], t = x && x.basis !== 'plan' ? sum(flexible(x).map(l => amount(l.amount))) : 0
    return t > 0 ? [t / daysIn(k)] : []
  })
  if (past.length) return { from: 'months', perDay: sum(past) / past.length, months: past.length }
  if (m) {
    const typed = sum(flexible(m).map(l => amount(l.amount)))
    if (m.basis === 'plan' && typed > 0) return { from: 'plan', perDay: typed / daysIn(key) }
    const budget = sum(flexible(m).map(l => amount(l.budget ?? '')))
    if (budget > 0) return { from: 'budget', perDay: budget / daysIn(key) }
    if (m.basis === 'sofar' && day > 7 && typed > 0) return { from: 'month', perDay: typed / day }
  }
  if (pattern.days >= 3 && pattern.perDay !== null) return { from: 'few', perDay: pattern.perDay }
  return { from: 'none', perDay: null }
}

/* ── Known payments and income ── */
/**
 * set: typed in My Money for that month, or added here. repeat: a fixed expense carried into a later month.
 * guess: paid last month, but still empty this month.
 */
export type Certainty = 'set' | 'repeat' | 'guess'
export interface Event { id: string; label: string; date: string; amount: number; kind: 'income' | 'payment' | 'bill' | 'save' | 'spend'; certainty: Certainty; /** False when only the month is known. */ dated: boolean; instalment?: boolean }

/** Lines for a month that isn't filled in (or only partly) come from the month before it. */
function linesFor(data: Dashboard, key: string, current: string): (Line & { certainty: Certainty })[] {
  const own = data.months[key]
  if (key < current) return isBlank(own) ? [] : own.lines.filter(isScheduled).map(l => ({ ...l, certainty: 'set' as const }))
  const before = linesFor(data, shiftMonth(key, -1), current)
  const expected = copyMonth({ ...emptyMonth(), lines: before }).lines as (Line & { certainty: Certainty })[]
  const as = (l: Line & { certainty: Certainty }) => ({ ...l, certainty: key === current || l.certainty === 'guess' ? 'guess' as const : 'repeat' as const })
  if (isBlank(own)) return expected.map(as)
  return own.lines.filter(isScheduled).flatMap((l): (Line & { certainty: Certainty })[] => {
    if (l.amount.trim() !== '') return [{ ...l, certainty: 'set' as const }]
    const e = expected.find(x => x.id === l.id)
    return e && amount(e.amount) > 0 ? [as({ ...e, due: l.due ?? e.due, paid: l.paid })] : []
  })
}

export type Period = '7' | '14' | 'income' | 'month'
/** Temporary changes to try out. Never stored. */
export interface WhatIf { spend?: number; save?: number; cutWeekly?: number; delay?: number; bill?: { amount: number; date: string } }
export interface Input { data: Dashboard; settings: Settings; today: string; period: Period; what?: WhatIf }
export interface Pending { kind: 'income' | 'bill'; id: string; label: string; source?: Source; amount: number; date: string; /** Already in My Money's total, so it only needs a tick. */ inTotal: boolean }
export interface Point { date: string; balance: number }
export type Maturity = 'limited' | 'early' | 'developing' | 'established'
export type Gap = 'basis' | 'last-month' | 'undated' | 'no-estimate' | 'no-income-date' | 'carry' | 'stale'
export interface Forecast {
  ready: true
  today: string; end: string; days: number
  /** Money available now, according to the records. */
  now: number
  nowParts: { left: number; carry: number; toPay: number; toCome: number; planned: number }
  saved: number
  income: number; payments: number; spending: number; tried: number
  /** Estimated money on the last day. */
  balance: number
  lowest: Point
  /** The first day the estimate goes below zero. */
  runsOut: string | null
  /** The first day confirmed payments alone go below zero. */
  knownShort: string | null
  /** What can be spent each day without the estimate going below zero. */
  perDay: number | null
  points: Point[]
  past: Point[]
  events: Event[]
  /** Payments on or after the day the money runs out. */
  atRisk: Event[]
  duplicates: string[]
  nextIncome: string | null
  rate: Rate; pattern: Pattern; maturity: Maturity; gaps: Gap[]
  undatedLines: string[]
}
export type Result = Forecast | { ready: false; why: 'no-money' | 'no-income-date' }

const SOURCE: Record<Source, string> = { allowance: 'Allowance', partTime: 'Part-time pay', internship: 'Internship pay' }
export const sourceName = (s: Source) => SOURCE[s]

/** Income and bills whose day has come. My Money only changes if the person says so. */
export function pending(data: Dashboard, settings: Settings, today: string): Pending[] {
  const from = addDays(today, -31)
  const incomes = settings.incomes.flatMap(i => occurrences(i, from, today).flatMap((date): Pending[] => {
    const inTotal = i.inTotal && recorded(data, monthOf(date), i.source) > 0
    return inTotal && date < today ? [] : [{ kind: 'income', id: i.id, label: SOURCE[i.source], source: i.source, amount: i.amount, date, inTotal }]
  }))
  return [...incomes, ...settings.bills.filter(b => b.date < today).map((b): Pending => ({ kind: 'bill', id: b.id, label: b.label || 'Upcoming payment', amount: b.amount, date: b.date, inTotal: false }))].sort((a, b) => a.date.localeCompare(b.date))
}

/** What last month ended with, while it is early enough in the month to ask about it. 0 once answered. */
export function leftover(data: Dashboard, today: string): number {
  const key = monthOf(today), last = data.months[shiftMonth(key, -1)]
  if (!last || isBlank(last) || data.months[key]?.carry !== undefined || Number(today.slice(8)) > 14) return 0
  return Math.max(0, round2(summarise(last).left + amount(last.carry ?? '')))
}

/** The next day income is expected after today. */
export const nextIncomeDate = (s: Settings, today: string): string | null => s.incomes.flatMap(i => occurrences(i, addDays(today, 1), addDays(today, 400)).slice(0, 1)).sort()[0] ?? null

export function forecast({ data, settings, today, period, what = {} }: Input): Result {
  const key = monthOf(today), m = data.months[key] ?? emptyMonth(), day = Number(today.slice(8)), monthEnd = dayIn(key, 31)
  const s = summarise(m), carry = round2(amount(m.carry ?? ''))
  if (s.income <= 0 && carry <= 0) return { ready: false, why: 'no-money' }

  const next = nextIncomeDate(settings, today), delay = Math.max(0, Math.floor(what.delay ?? 0))
  // Only the next income (today's included) arrives late. Anything after it keeps its own date.
  const coming = settings.incomes.flatMap(i => occurrences(i, today, addDays(today, 400)).slice(0, 1)).sort()[0]
  const late = (i: Income, d: string) => (delay && d === coming && settings.incomes.find(x => occurrences(x, d, d).length) === i ? addDays(d, delay) : d)
  const horizon = addDays(today, FURTHEST + 31)
  let arrivals: Event[] = settings.incomes.flatMap(i => occurrences(i, today, horizon).map((d): Event => ({ id: `${i.id}:${d}`, label: SOURCE[i.source], date: late(i, d), amount: i.amount, kind: 'income', certainty: 'set', dated: true })))
  const duplicates: string[] = []
  arrivals = arrivals.filter((e, n) => {
    const twin = arrivals.findIndex(x => x.label === e.label && x.date === e.date && x.amount === e.amount) < n
    if (twin) duplicates.push(e.label)
    return !twin
  })
  const nextDate = arrivals.map(e => e.date).filter(d => d > today).sort()[0] ?? null
  if (period === 'income' && !nextDate) return { ready: false, why: 'no-income-date' }
  const end = period === '7' ? addDays(today, 7) : period === '14' ? addDays(today, 14) : period === 'month' ? monthEnd : addDays(nextDate!, -1)
  const days = daysBetween(today, end)

  // Income typed in My Money that hasn't arrived yet isn't spendable yet.
  const toCome = round2(sum((['allowance', 'partTime', 'internship'] as const).map(source =>
    Math.min(recorded(data, key, source), sum(settings.incomes.filter(i => i.source === source && i.inTotal).flatMap(i => occurrences(i, today, monthEnd).map(() => i.amount)))))))

  /* Payments */
  const payments: Event[] = [], undatedLines: string[] = []
  for (let k = key; k <= monthOf(end); k = shiftMonth(k, 1)) {
    for (const l of linesFor(data, k, key)) {
      const a = amount(l.amount)
      if (a <= 0 || l.paid) continue
      const label = l.label || 'Unnamed expense', dated = Boolean(l.due)
      let date = dayIn(k, Number(l.due ?? 1))
      if (!dated) undatedLines.push(label)
      if (k === key) {
        // Typed with no date: My Money has already taken it off, so it isn't taken off again.
        if (l.certainty === 'set' && (!dated || date < today)) continue
        if (date < today) date = today
      }
      payments.push({ id: `${l.id}:${k}`, label, date, amount: a, kind: 'payment', certainty: l.certainty, dated, instalment: isInstalment(l) })
    }
    const planned = k > key ? amount(data.months[k]?.saved ?? '') : 0
    if (planned > 0) payments.push({ id: `save:${k}`, label: 'Savings you planned', date: dayIn(k, 1), amount: planned, kind: 'save', certainty: 'set', dated: true })
  }
  const toPay = round2(sum(payments.filter(e => monthOf(e.date) === key && e.certainty === 'set').map(e => e.amount)))

  const bills: Event[] = []
  for (const b of settings.bills) {
    if (b.date < today || b.date > end) continue
    const label = b.label || 'Upcoming payment', k = monthOf(b.date)
    const twin = bills.some(x => same(x.label) === same(label) && x.amount === b.amount && x.date === b.date)
      || (b.label && linesFor(data, k, key).some(l => same(l.label) === same(label) && amount(l.amount) === b.amount && (!l.due || dayIn(k, Number(l.due)) === b.date)))
    if (twin) duplicates.push(label)
    else bills.push({ id: b.id, label, date: b.date, amount: b.amount, kind: 'bill', certainty: 'set', dated: true })
  }

  /* Money now */
  const flexible = m.lines.filter(l => !isScheduled(l))
  const left = monthEnd === today ? 0 : daysBetween(today, monthEnd)
  // In a whole-month plan, the part not spent yet is still in the person's pocket.
  const planned = m.basis !== 'plan' ? 0 : round2(sum(flexible.map(l => {
    const a = amount(l.amount), spent = logged(m, l.id)
    return Math.max(0, a - (spent > 0 ? spent : (a * day) / daysIn(key)))
  })))
  const now = round2(s.left + carry + toPay - toCome + planned)

  /* Day-to-day spending */
  const pattern = readPattern(data, today), rate = readRate(data, settings, pattern, today)
  const cut = rate.perDay ? Math.max(0, 1 - Math.max(0, what.cutWeekly ?? 0) / 7 / rate.perDay) : 1
  const spendOn = (d: string) => {
    if (rate.perDay === null) return 0
    const base = rate.from === 'plan' && monthOf(d) === key ? planned / Math.max(1, left) : rate.perDay
    return base * cut * (rate.from === 'log' && pattern.factors ? pattern.factors[weekday(d)] : 1)
  }

  /* Day by day */
  const trying: Event[] = []
  const add = (id: string, label: string, n: number | undefined, kind: Event['kind'], date = today) => { if (n && n > 0 && date >= today && date <= end) trying.push({ id, label, date, amount: n, kind, certainty: 'set', dated: true }) }
  add('try:spend', 'What you’re thinking of buying', what.spend, 'spend')
  add('try:save', 'Extra savings', what.save, 'save')
  add('try:bill', 'The extra payment', what.bill?.amount, 'bill', what.bill?.date)
  const inside = [...arrivals, ...payments, ...bills, ...trying].filter(e => e.date >= today && e.date <= end).sort((a, b) => a.date.localeCompare(b.date) || b.amount - a.amount)
  const signed = (e: Event) => (e.kind === 'income' ? e.amount : -e.amount)
  const sure = (e: Event) => e.kind === 'income' || (e.dated && e.certainty !== 'guess')

  const points: Point[] = [{ date: today, balance: now }]
  let balance = now, known = now, firm = now, spending = 0
  let lowest: Point = { date: today, balance: now }, knownShort: string | null = now < 0 ? today : null, runsOut: string | null = knownShort, perDay: number | null = null
  for (let n = 0; n <= days; n++) {
    const d = addDays(today, n), es = inside.filter(e => e.date === d), moved = sum(es.map(signed))
    const spent = n ? spendOn(d) : 0
    spending += spent
    balance += moved - spent
    known += moved
    firm += sum(es.filter(sure).map(signed))
    if (n || moved) points.push({ date: d, balance: round2(balance) })
    if (balance < lowest.balance) lowest = { date: d, balance: round2(balance) }
    if (!runsOut && round2(balance) < 0) runsOut = d
    if (!knownShort && round2(firm) < 0) knownShort = d
    if (n) perDay = Math.min(perDay ?? Infinity, known / n)
  }
  const of = (kinds: Event['kind'][], es = inside) => round2(sum(es.filter(e => kinds.includes(e.kind)).map(e => e.amount)))
  const real = inside.filter(e => !e.id.startsWith('try:'))
  const income = of(['income']), paid = of(['payment', 'bill', 'save'], real), tried = round2(sum(trying.map(e => e.amount)))
  spending = round2(spending)

  /* What already happened this month, from records that have a date */
  const moves = [...(m.log ?? []).map(e => ({ date: e.date, amount: e.amount })), ...m.lines.filter(l => isScheduled(l) && l.due && amount(l.amount) > 0 && dayIn(key, Number(l.due)) < today).map(l => ({ date: dayIn(key, Number(l.due)), amount: amount(l.amount) }))].filter(e => e.date <= today)
  const cameIn = settings.incomes.flatMap(i => i.inTotal ? occurrences({ ...i, done: undefined }, `${key}-01`, today) : []).sort().pop()
  const start = [addDays(today, -14), cameIn ?? `${key}-01`, moves.map(e => e.date).sort()[0] ?? today].sort().pop()!
  const past: Point[] = []
  if (moves.length >= 2 && m.basis !== 'plan') for (let d = start; d < today; d = addDays(d, 1)) past.push({ date: d, balance: round2(now + sum(moves.filter(e => e.date > d).map(e => e.amount))) })

  /* How much there is to go on */
  const gaps: Gap[] = []
  if (needsBasis(m)) gaps.push('basis')
  if (!next) gaps.push('no-income-date')
  if (leftover(data, today) > 0) gaps.push('carry')
  if (payments.some(e => e.certainty === 'guess')) gaps.push('last-month')
  if (undatedLines.length) gaps.push('undated')
  if (rate.perDay === null) gaps.push('no-estimate')
  if (pattern.last && daysBetween(pattern.last, today) > SILENCE) gaps.push('stale')
  const byDays: Maturity = pattern.days >= 30 ? 'established' : pattern.days >= 14 ? 'developing' : pattern.days >= 7 ? 'early' : 'limited'
  const maturity: Maturity = needsBasis(m) ? 'limited' : rate.from === 'months' ? (rate.months! > 1 ? 'developing' : 'early') : rate.from === 'log' ? byDays : 'limited'

  return {
    ready: true, today, end, days, now, nowParts: { left: s.left, carry, toPay, toCome, planned }, saved: s.saved,
    income, payments: paid, spending, tried, balance: round2(now + income - paid - spending - tried),
    lowest, runsOut, knownShort, perDay: perDay === null ? null : Math.max(0, Math.floor(perDay * 100) / 100),
    points, past, events: inside, atRisk: runsOut ? inside.filter(e => e.kind !== 'income' && e.date >= runsOut! && round2(points.filter(p => p.date === e.date).pop()?.balance ?? 0) < 0) : [],
    duplicates: [...new Set(duplicates)], nextIncome: nextDate, rate, pattern, maturity, gaps, undatedLines: [...new Set(undatedLines)],
  }
}
