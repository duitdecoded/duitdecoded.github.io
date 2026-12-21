/** My Money Dashboard maths. Pure functions, no React, so they can be tested directly. */
import { parseAmount } from './format'

const round2 = (n: number) => Math.round((n + Number.EPSILON) * 100) / 100

export type LineKind = 'fixed' | 'variable'
/** Amounts are kept as typed text so half-finished typing isn't lost. */
export interface Line { id: string; kind: LineKind; label: string; amount: string }
export interface Month { allowance: string; partTime: string; internship: string; lines: Line[]; saved: string; target: string }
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
      .slice(0, 40).map(l => ({ id: l.id, kind: l.kind, label: typeof l.label === 'string' ? l.label.slice(0, 40) : '', amount: str(l.amount) }))
    out.months[k] = { allowance: str(m.allowance), partTime: str(m.partTime), internship: str(m.internship), saved: str(m.saved), target: str(m.target), lines }
  }
  return out
}
