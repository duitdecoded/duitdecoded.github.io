/**
 * Gentle spending warnings for My Money Dashboard. Pure functions, no React.
 * Every warning compares an expense with the person's own numbers, never with a "normal" amount.
 */
import { rm, rm0 } from './format'
import { amount, monthLabel, shiftMonth, summarise, type Line, type Month } from './money'

export type Level = 'low' | 'moderate' | 'high'
export type Rule = 'short' | 'essentials' | 'budget' | 'savings' | 'instalments' | 'future' | 'adding-up' | 'more-than-last' | 'most-used'
export interface Warning {
  rule: Rule; level: Level; title: string; text: string
  /** What it is about: the same key isn't shown twice unless `size` has clearly grown. */
  key: string
  size: number
}
export interface Context {
  /** The month being edited and the real current month, as "2026-12". */
  month: string; now: string
  last?: Month
  /** What the person's Goal Getter goals need this month. Used only when no monthly target is set. */
  goals?: number
}

const round2 = (n: number) => Math.round((n + Number.EPSILON) * 100) / 100
/** RM80, or RM80.50 when there are sen. */
const money = (n: number) => (Math.abs(n - Math.round(n)) < 0.005 ? rm0(n) : rm(n))
const total = (ls: Line[]) => round2(ls.reduce((a, l) => a + amount(l.amount), 0))

/* ── What kind of expense is it? ── */
const PAY_LATER = /\b(subscriptions?|instal?lments?|bnpl|s?pay ?later|atome|ansuran|netflix|spotify)\b/i
const ESSENTIAL = /\b(rent|hostel|room|food|grocer(y|ies)|meals?|makan|transport|petrol|fuel|bus|train|lrt|mrt|parking|medic(al|ine)s?|clinic|doctor|health|insurance|takaful|bills?|electric(ity)?|water|utilit(y|ies)|wi-?fi|internet|phone|tuition|fees?|books?|study|ptptn)\b/i
const FUN = /\b(fun|shop(ping)?|games?|gaming|concerts?|movies?|cinema|caf(e|é)s?|coffee|boba|clothes|clothing|fashion|shoes|beauty|make-?up|skincare|travel|trip|holiday|gifts?|hobb(y|ies)|entertainment|dating|party|gadgets?|toys?)\b/i

/** Rows that ask "subscription, BNPL or other instalment?". */
export const isCommitment = (l: Pick<Line, 'id' | 'label' | 'type'>) => Boolean(l.type) || l.id === 'subs' || PAY_LATER.test(l.label)
export const isInstalment = (l: Pick<Line, 'type'>) => l.type === 'bnpl' || l.type === 'instalment'
/** Paid as one amount, usually on a set day. Everything else is day-to-day spending. */
export const isScheduled = (l: Pick<Line, 'id' | 'label' | 'type' | 'kind' | 'once'>) => l.kind === 'fixed' || Boolean(l.once) || isCommitment(l)
export function need(l: Pick<Line, 'id' | 'label' | 'type' | 'kind'>): 'essential' | 'fun' | 'other' {
  if (isCommitment(l)) return 'other'
  if (ESSENTIAL.test(l.label)) return 'essential'
  if (FUN.test(l.label)) return 'fun'
  // Something fixed that we don't recognise is treated as needed, so it isn't questioned.
  return l.kind === 'fixed' || l.id === 'food' || l.id === 'transport' ? 'essential' : l.id === 'fun' ? 'fun' : 'other'
}

/* ── BNPL and instalments ── */
const whole = (s?: string) => (s && /^\d{1,3}$/.test(s.trim()) ? Number(s) : null)
export interface Commitment {
  /** Payments still to make, including this month. Null when unknown. */
  left: number | null
  outstanding: number | null
  /** Last month with a payment, as "2027-05". */
  ends: string | null
  /** How much more than the original price it costs in the end. */
  extra: number | null
  error: string
}
export function commitment(l: Pick<Line, 'amount' | 'price' | 'count' | 'remaining' | 'fees'>, month: string): Commitment {
  const monthly = amount(l.amount), fees = amount(l.fees ?? ''), price = amount(l.price ?? '')
  const count = whole(l.count), typed = whole(l.remaining)
  const error = (l.count && !count) || (l.remaining && typed === null) ? 'Use whole numbers for payments, like 6'
    : count && typed !== null && typed > count ? 'Payments left can’t be more than the total' : ''
  // Only the total is known: assume none is paid yet.
  const left = error ? null : typed ?? count
  return {
    left, error,
    outstanding: left !== null && monthly > 0 ? (left === 0 ? 0 : round2(left * monthly + fees)) : null,
    ends: left ? shiftMonth(month, left - 1) : null,
    extra: !error && count && monthly > 0 && price > 0 && count * monthly + fees - price > 0.005 ? round2(count * monthly + fees - price) : null,
  }
}

/** Last month's numbers for a new month. Each known instalment moves one payment closer to the end. */
export const copyMonth = ({ log: _log, basis: _basis, carry: _carry, ...m }: Month): Month => ({
  ...m, saved: '',
  lines: m.lines.filter(l => !l.once).map(({ paid: _paid, ...l }) => {
    const left = isInstalment(l) ? whole(l.remaining) ?? whole(l.count) : null
    if (left === null) return l
    return { ...l, remaining: String(Math.max(0, left - 1)), amount: left <= 1 ? '' : l.amount }
  }),
})

/* ── Warnings ── */
const list = (ls: Line[]) => {
  const names = ls.map(l => l.label || 'another expense')
  return names.length > 2 ? `${names.length} other essentials` : names.join(' and ')
}

/** Everything worth saying about one expense, most important first. Usually nothing. */
export function warningsFor(m: Month, id: string, ctx: Context): Warning[] {
  const line = m.lines.find(l => l.id === id)
  const a = line ? amount(line.amount) : 0
  // Past months are records: nothing there can be changed any more.
  if (!line || a <= 0 || ctx.month < ctx.now) return []
  const out: Warning[] = []
  const add = (rule: Rule, level: Level, title: string, text: string, size: number, own = false) => out.push({ rule, level, title, text, size, key: own ? `${ctx.month}:${rule}:${id}` : `${ctx.month}:${rule}` })

  const s = summarise(m)
  const type = need(line), instalment = isInstalment(line)
  const flexible = type !== 'essential'
  const before = round2(s.left + a)
  const known = s.income > 0
  const tight = known && s.left < 0

  // Essentials paid last month that aren't filled in yet this month.
  const waiting = known && ctx.last ? ctx.last.lines.filter(l => need(l) === 'essential' && amount(l.amount) > 0 && l.id !== id && m.lines.some(x => x.id === l.id && x.amount.trim() === '')) : []
  const upcoming = total(waiting)

  if (tight) {
    const over = -s.left
    if (over <= s.saved) add('short', 'moderate', 'Think twice', `With your savings set aside, you’re ${money(over)} short this month. ${flexible ? 'Could this wait or shrink?' : 'You may need to save a little less.'}`, over)
    else if (instalment) add('short', 'high', 'Potential budget shortfall', `Your plan is now ${money(over)} above your income. Make sure essentials are covered before instalments.`, over)
    else if (flexible && before > 0) add('short', 'high', 'Potential budget shortfall', `This is ${money(over)} more than you have left this month. Could it wait or shrink?`, over)
    else add('short', 'high', 'Potential budget shortfall', `Your plan is now ${money(over)} above your income. Is there something flexible you could trim?`, over)
  } else if (flexible && upcoming > 0 && upcoming > s.left + 0.004) {
    add('essentials', instalment ? 'high' : 'moderate', instalment ? 'Potential budget shortfall' : 'Think twice', `${money(s.left)} would be left, but ${list(waiting)} came to ${money(upcoming)} last month.`, upcoming - s.left)
  }

  const budget = amount(line.budget ?? '')
  if (budget > 0 && a > budget) {
    const over = round2(a - budget)
    add('budget', over > budget * 0.2 ? 'moderate' : 'low', over > budget * 0.2 ? 'Over budget' : 'A little over budget', `${line.label || 'This expense'}: ${money(over)} above your planned ${money(budget)}.`, over, true)
  }

  if (instalment) {
    const all = m.lines.filter(isInstalment), sum = total(all), others = round2(sum - a)
    const essentials = round2(total(m.lines.filter(l => need(l) === 'essential')) + upcoming)
    const room = round2(s.income - essentials)
    const heavy = known && room > 0 && sum >= room / 2
    if (others > 0) add('instalments', heavy ? 'moderate' : 'low', line.type === 'bnpl' ? 'BNPL reminder' : 'Instalment reminder', `You already have ${money(others)} in monthly instalments. This brings it to ${money(sum)} a month.`, sum)
    else if (heavy && !tight) add('instalments', 'moderate', 'Think twice', `This takes ${money(sum)} of the ${money(room)} left after essentials each month.`, sum)
    const c = commitment(line, ctx.month)
    if (c.left !== null && c.left > 1 && c.outstanding) add('future', 'low', 'Before committing', `This runs until ${monthLabel(c.ends!)}, with ${money(c.outstanding)} still to pay.`, c.outstanding, true)
  }

  if (!tight && flexible) {
    const goal = s.target > 0 ? s.target : ctx.goals ?? 0
    const toSave = round2(Math.max(0, goal - s.saved))
    if (known && toSave > 0 && s.left < toSave - 0.004) add('savings', 'moderate', 'Think twice', `${money(s.left)} would be left, but your ${s.target > 0 ? 'savings target' : 'goals'} still need${s.target > 0 ? 's' : ''} ${money(toSave)} this month.`, toSave - s.left)

    if (type === 'fun') {
      const fun = m.lines.filter(l => need(l) === 'fun' && amount(l.amount) > 0), sum = total(fun)
      if (known && fun.length >= 3 && sum >= s.income * 0.3) add('adding-up', 'low', 'It’s adding up', `${fun.length} fun expenses now total ${money(sum)}, about ${Math.round((sum / s.income) * 100)}% of this month’s income.`, sum)
      const past = amount(ctx.last?.lines.find(l => l.id === id)?.amount ?? '')
      if (past > 0 && a - past >= 30 && a >= past * 1.25) add('more-than-last', 'low', 'It’s adding up', `${line.label || 'This'} is ${money(round2(a - past))} more than last month.`, a - past, true)
    }
    if (known && !instalment && s.left <= s.income * 0.15) add('most-used', 'low', 'Quick reminder', s.left > 0 ? `Most of this month’s money has a job already. ${money(s.left)} is left.` : 'All of this month’s money has a job now. Nothing is left for surprises.', s.income - s.left)
  }

  const rank: Record<Level, number> = { high: 0, moderate: 1, low: 2 }
  return out.sort((x, y) => rank[x.level] - rank[y.level])
}

/** What has been shown so far: key → size. */
export type Seen = Record<string, number>
/** Forgets problems that have been solved, so they can be mentioned again if they come back. */
export function forgetSolved(seen: Seen, all: Warning[], m: Month, id: string, month: string): Seen {
  const out = { ...seen }
  if (summarise(m).left >= 0) delete out[`${month}:short`]
  for (const k of Object.keys(out)) if (k.startsWith(`${month}:`) && k.endsWith(`:${id}`) && !all.some(w => w.key === k)) delete out[k]
  return out
}
/**
 * The one warning to show now, if any. Something already shown stays quiet unless it grew by a quarter (and RM20).
 * While a serious one still stands, smaller reminders wait.
 */
export function nextWarning(all: Warning[], seen: Seen): Warning | null {
  for (const w of all) {
    const old = seen[w.key]
    if (old === undefined || w.size >= Math.max(old * 1.25, old + 20)) return w
    if (w.level === 'high') return null
  }
  return null
}
