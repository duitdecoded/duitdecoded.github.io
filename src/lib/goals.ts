/** Goal Getter maths. Pure functions, no React. Dates are plain YYYY-MM-DD, counted in whole days. */
const round2 = (n: number) => Math.round((n + Number.EPSILON) * 100) / 100
const ceilSen = (n: number) => Math.ceil(round2(n * 100) - 1e-6) / 100

export interface Goal { id: string; name: string; icon: string; target: number; saved: number; date: string }
export type GoalStatus = 'done' | 'late' | 'active'
export interface Plan { remaining: number; pct: number; days: number; months: number; weeks: number; monthly: number; weekly: number; status: GoalStatus }

const DATE = /^(\d{4})-(\d{2})-(\d{2})$/
const utc = (iso: string) => { const m = DATE.exec(iso); return m ? Date.UTC(+m[1], +m[2] - 1, +m[3]) : NaN }
export const isDate = (iso: string) => { const t = utc(iso); return Number.isFinite(t) && new Date(t).toISOString().slice(0, 10) === iso }
export const toISO = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
export const daysBetween = (from: string, to: string) => Math.round((utc(to) - utc(from)) / 86_400_000)
export const addMonths = (iso: string, n: number) => {
  const [y, m, d] = iso.split('-').map(Number)
  const last = new Date(y, m + n, 0).getDate()
  return toISO(new Date(y, m - 1 + n, Math.min(d, last)))
}

/** Whole months between two dates (15 Jan → 14 Mar is 1). */
export function wholeMonths(from: string, to: string) {
  const [y1, m1] = from.split('-').map(Number), [y2, m2] = to.split('-').map(Number)
  let n = (y2 - y1) * 12 + (m2 - m1)
  if (n > 0 && daysBetween(addMonths(from, n), to) < 0) n--
  return Math.max(0, n)
}

/**
 * How much to set aside. Uses whole months and weeks left (at least 1) and rounds up to the next sen,
 * so following the plan never leaves you short.
 */
export function planGoal(g: Pick<Goal, 'target' | 'saved' | 'date'>, today: string): Plan {
  const remaining = round2(Math.max(0, g.target - g.saved))
  const pct = g.target > 0 ? Math.min(100, (g.saved / g.target) * 100) : 0
  const days = isDate(g.date) ? daysBetween(today, g.date) : 0
  const status: GoalStatus = g.target > 0 && remaining === 0 ? 'done' : days <= 0 ? 'late' : 'active'
  const months = days > 0 ? Math.max(1, wholeMonths(today, g.date)) : 0
  const weeks = days > 0 ? Math.max(1, Math.floor(days / 7)) : 0
  const on = status === 'active'
  // With under a month (or week) left, the whole amount is needed now.
  return { remaining, pct, days, months, weeks, monthly: on ? ceilSen(remaining / months) : 0, weekly: on ? ceilSen(remaining / weeks) : 0, status }
}

/** When you would finish by setting aside a fixed amount each month. Null if never. */
export function finishDate(remaining: number, perMonth: number, today: string): { months: number; date: string } | null {
  if (remaining <= 0 || !(perMonth > 0)) return null
  const months = Math.ceil(round2(remaining / perMonth) - 1e-9)
  return months > 1200 ? null : { months, date: addMonths(today, months) }
}

/** The most goals the list keeps. Goal Getter stops adding at this number. */
export const MAX_GOALS = 20

export function cleanGoals(raw: unknown): Goal[] {
  if (!Array.isArray(raw)) return []
  const num = (x: unknown) => (typeof x === 'number' && Number.isFinite(x) && x >= 0 ? round2(Math.min(x, 1e9)) : 0)
  return raw.filter(g => g && typeof g.id === 'string' && typeof g.date === 'string' && isDate(g.date) && num(g.target) > 0).slice(0, MAX_GOALS)
    .map(g => ({ id: g.id, name: String(g.name ?? '').slice(0, 40) || 'My goal', icon: String(g.icon ?? 'goal').slice(0, 24), target: num(g.target), saved: num(g.saved), date: g.date }))
}
