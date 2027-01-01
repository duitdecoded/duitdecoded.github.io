/** My Money Dashboard maths. Pure functions, no React, so they can be tested directly. */
import { parseAmount } from './format'
import { isDate } from './goals'

const round2 = (n: number) => Math.round((n + Number.EPSILON) * 100) / 100

export type LineKind = 'fixed' | 'variable'
/** Amounts are kept as typed text so half-finished typing isn't lost. */
export type LineType = 'ask' | 'subscription' | 'bnpl' | 'instalment'
/** Optional extras, only saved once filled in. `type` is "ask" until someone says what the payment is. */
export interface LineExtras {
  type?: LineType; budget?: string; price?: string; count?: string; remaining?: string; fees?: string
  /** Day of the month it is paid, "1" to "31". In a shorter month the last day is used. */
  due?: string
  /** "1" once someone says this month's payment is made. */
  paid?: string
  /** "1" for something paid once, so later months don't expect it again. */
  once?: string
}
export interface Line extends LineExtras { id: string; kind: LineKind; label: string; amount: string }
/** One purchase with a date. It is part of its expense's total, never on top of it. */
export interface Spend { id: string; line: string; date: string; amount: number }
export interface Month {
  allowance: string; partTime: string; internship: string; lines: Line[]; saved: string; target: string
  log?: Spend[]
  /** What day-to-day amounts like Food mean: spent so far, or a plan for the whole month. Empty until someone says. */
  basis?: 'sofar' | 'plan'
  /** Money left over from the month before. Only Money Forecast uses it. */
  carry?: string
}
export interface Dashboard { months: Record<string, Month> }

export const DEFAULT_LINES: Line[] = [
  { id: 'rent', kind: 'fixed', label: 'Rent or hostel', amount: '' },
  { id: 'phone', kind: 'fixed', label: 'Phone and internet', amount: '' },
  { id: 'subs', kind: 'fixed', label: 'Subscriptions and instalments', amount: '' },
  { id: 'food', kind: 'variable', label: 'Food', amount: '' },
  { id: 'transport', kind: 'variable', label: 'Transport', amount: '' },
  { id: 'fun', kind: 'variable', label: 'Fun and shopping', amount: '' },
]
export const emptyMonth = (): Month => ({ allowance: '', partTime: '', internship: '', lines: DEFAULT_LINES.map(l => ({ ...l })), saved: '', target: '' })

export const amount = (s: string) => { const n = parseAmount(s); return Number.isFinite(n) ? n : 0 }

export interface Summary {
  income: number; fixed: number; variable: number; expenses: number; saved: number; target: number
  /** Income − expenses − savings. Can be negative. */
  left: number
  savingsPct: number
  /** 0–100, or null when no target is set. */
  targetPct: number | null
}
export function summarise(m: Month): Summary {
  const sum = (k: LineKind) => round2(m.lines.filter(l => l.kind === k).reduce((a, l) => a + amount(l.amount), 0))
  const income = round2(amount(m.allowance) + amount(m.partTime) + amount(m.internship))
  const fixed = sum('fixed'), variable = sum('variable')
  const expenses = round2(fixed + variable)
  const saved = round2(amount(m.saved)), target = round2(amount(m.target))
  return {
    income, fixed, variable, expenses, saved, target,
    left: round2(income - expenses - saved),
    savingsPct: income > 0 ? (saved / income) * 100 : 0,
    targetPct: target > 0 ? Math.min(100, (saved / target) * 100) : null,
  }
}

/* ── Dated spending ── */
export const logged = (m: Month, line: string) => round2((m.log ?? []).reduce((a, e) => a + (e.line === line ? e.amount : 0), 0))
/** Adds a purchase to its expense. A whole-month plan already contains it, so a plan only grows once the purchases pass it. */
export function logSpend(m: Month, e: Spend): Month {
  if ((m.log ?? []).some(x => x.id === e.id) || !(e.amount > 0)) return m
  const next = { ...m, log: [...(m.log ?? []), e] }
  return { ...next, lines: m.lines.map(l => (l.id !== e.line ? l : { ...l, amount: String(m.basis === 'plan' ? Math.max(amount(l.amount), logged(next, l.id)) : round2(amount(l.amount) + e.amount)) })) }
}
export function unlogSpend(m: Month, id: string): Month {
  const e = (m.log ?? []).find(x => x.id === id)
  if (!e) return m
  return { ...m, log: m.log!.filter(x => x.id !== id), lines: m.lines.map(l => (l.id !== e.line || m.basis === 'plan' ? l : { ...l, amount: String(Math.max(0, round2(amount(l.amount) - e.amount))) })) }
}
/** Nothing typed yet. Money carried over doesn't count, so last month's numbers can still be copied in. */
export const isBlank = (m?: Month) => !m || (![m.allowance, m.partTime, m.internship, m.saved, m.target, ...m.lines.map(l => l.amount)].some(x => x.trim() !== '') && !m.log?.length)

/** "What if I spent X% less on this?" */
export function trimSpending(variable: number, pct: number) {
  const perMonth = round2(variable * (Math.min(100, Math.max(0, pct)) / 100))
  return { perMonth, perSemester: round2(perMonth * 4), perYear: round2(perMonth * 12) }
}

const MONTH = /^\d{4}-(0[1-9]|1[0-2])$/
export const monthKey = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`
export const shiftMonth = (key: string, by: number) => { const [y, m] = key.split('-').map(Number); return monthKey(new Date(y, m - 1 + by, 1)) }
export const monthLabel = (key: string, style: 'long' | 'short' = 'long') => {
  const [y, m] = key.split('-').map(Number)
  return new Date(y, m - 1, 1).toLocaleDateString('en-MY', style === 'long' ? { month: 'long', year: 'numeric' } : { month: 'short' })
}

const TYPES: unknown[] = ['ask', 'subscription', 'bnpl', 'instalment']
function extras(l: Line): LineExtras {
  const out: LineExtras = {}
  if (TYPES.includes(l.type)) out.type = l.type
  for (const k of ['budget', 'price', 'count', 'remaining', 'fees'] as const) if (typeof l[k] === 'string' && l[k]) out[k] = l[k].slice(0, 14)
  if (typeof l.due === 'string' && /^([1-9]|[12]\d|3[01])$/.test(l.due)) out.due = l.due
  if (l.paid === '1') out.paid = '1'
  if (l.once === '1') out.once = '1'
  return out
}

/** The most purchases kept for one month. */
export const MAX_LOG = 400
function cleanLog(raw: unknown, month: string): Spend[] {
  const seen = new Set<string>()
  return (Array.isArray(raw) ? raw : []).filter((e): e is Spend => {
    const ok = e && typeof e.id === 'string' && typeof e.line === 'string' && typeof e.date === 'string' && e.date.startsWith(`${month}-`) && isDate(e.date) && Number.isFinite(e.amount) && e.amount > 0 && !seen.has(e.id)
    if (ok) seen.add(e.id)
    return ok
  }).slice(0, MAX_LOG).map(e => ({ id: e.id, line: e.line, date: e.date, amount: round2(Math.min(e.amount, 1e6)) }))
}

/** Checks data read from the browser, so an edited or damaged copy can never break the page. */
export function cleanDashboard(raw: unknown): Dashboard {
  const out: Dashboard = { months: {} }
  const months = (raw as Dashboard | null)?.months
  if (!months || typeof months !== 'object') return out
  const str = (x: unknown) => (typeof x === 'string' ? x.slice(0, 14) : '')
  for (const [k, m] of Object.entries(months)) {
    if (!MONTH.test(k) || !m || typeof m !== 'object') continue
    const lines = (Array.isArray(m.lines) ? m.lines : [])
      .filter(l => l && typeof l.id === 'string' && (l.kind === 'fixed' || l.kind === 'variable'))
      .slice(0, 60).map(l => ({ id: l.id, kind: l.kind, label: typeof l.label === 'string' ? l.label.slice(0, 40) : '', amount: str(l.amount), ...extras(l) }))
    out.months[k] = { allowance: str(m.allowance), partTime: str(m.partTime), internship: str(m.internship), saved: str(m.saved), target: str(m.target), lines }
    const log = cleanLog(m.log, k)
    if (log.length) out.months[k].log = log
    if (m.basis === 'sofar' || m.basis === 'plan') out.months[k].basis = m.basis
    if (str(m.carry)) out.months[k].carry = str(m.carry)
  }
  return out
}
