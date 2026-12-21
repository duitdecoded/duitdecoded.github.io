/** Progress rules for Duit Decoded Challenges. Pure functions, no React. */
import { CHALLENGES, SCAM_CASES, WEEKLY, type Challenge } from '../data/challenges'

export interface Entry { id: string; label: string; amount: number }
export interface Progress {
  /** Ticked steps, per challenge */
  ticks: Record<string, string[]>
  /** RM50 Challenge spending log */
  log: Entry[]
  /** Spot the Scam answers: case id → did you answer "red flag"? */
  scam: Record<string, boolean>
  /** Weekly mini-challenges finished, as "2026-W52" */
  weeks: string[]
  /** Badges already earned. They stay earned if a challenge is restarted. */
  badges: string[]
}
export const EMPTY_PROGRESS: Progress = { ticks: {}, log: [], scam: {}, weeks: [], badges: [] }
export const RM50_LIMIT = 50

export type State = 'new' | 'started' | 'done'
export function progressOf(c: Challenge, p: Progress): { done: number; total: number; state: State } {
  const ticked = (p.ticks[c.id] ?? []).filter(id => c.steps.some(s => s.id === id)).length
  const extra = c.kind === 'scam' ? SCAM_CASES.filter(x => x.id in p.scam).length : 0
  const total = c.steps.length + (c.kind === 'scam' ? SCAM_CASES.length : 0)
  const done = ticked + extra
  return { done, total, state: done >= total ? 'done' : done > 0 || (c.kind === 'spend' && p.log.length > 0) ? 'started' : 'new' }
}

export const spent = (p: Progress) => Math.round(p.log.reduce((a, e) => a + e.amount, 0) * 100) / 100

/** ISO week, e.g. "2026-W52". Weeks start on Monday. */
export function weekKey(d: Date) {
  const t = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()))
  t.setUTCDate(t.getUTCDate() + 4 - (t.getUTCDay() || 7))
  const y = t.getUTCFullYear()
  return `${y}-W${String(Math.ceil(((t.getTime() - Date.UTC(y, 0, 1)) / 86_400_000 + 1) / 7)).padStart(2, '0')}`
}
/** The same mini-challenge for everyone in a given week. Changes every Monday. */
export function weeklyFor(d: Date) {
  const monday = Math.floor((Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86_400_000 + 3) / 7)
  return WEEKLY[monday % WEEKLY.length]
}

export interface Badge { id: string; name: string; how: string }
export const BADGES: Badge[] = [
  { id: 'first-step', name: 'First Step', how: 'Complete your first step in any challenge' },
  ...CHALLENGES.map(c => ({ id: c.id, name: c.badge, how: `Finish ${c.title}` })),
  { id: 'weekly-1', name: 'Weekly Starter', how: 'Finish one weekly challenge' },
  { id: 'weekly-4', name: 'Four-Week Habit', how: 'Finish four weekly challenges' },
  { id: 'all', name: 'Fully Decoded', how: 'Finish all five main challenges' },
]
/** Everything the current progress qualifies for. */
export function earnedNow(p: Progress): string[] {
  const states = CHALLENGES.map(c => ({ id: c.id, ...progressOf(c, p) }))
  const out = states.filter(s => s.state === 'done').map(s => s.id)
  if (states.some(s => s.done > 0) || p.weeks.length) out.push('first-step')
  if (p.weeks.length >= 1) out.push('weekly-1')
  if (p.weeks.length >= 4) out.push('weekly-4')
  if (CHALLENGES.every(c => out.includes(c.id) || p.badges.includes(c.id))) out.push('all')
  return out
}
export const withBadges = (p: Progress): Progress => {
  const add = earnedNow(p).filter(b => !p.badges.includes(b))
  return add.length ? { ...p, badges: [...p.badges, ...add] } : p
}

export function cleanProgress(raw: unknown): Progress {
  const r = (raw && typeof raw === 'object' ? raw : {}) as Partial<Progress>
  const strs = (x: unknown) => (Array.isArray(x) ? x.filter((s): s is string => typeof s === 'string') : [])
  const obj = (x: unknown) => (x && typeof x === 'object' && !Array.isArray(x) ? Object.entries(x) : [])
  return {
    ticks: Object.fromEntries(obj(r.ticks).map(([k, v]) => [k, strs(v)])),
    log: (Array.isArray(r.log) ? r.log : []).filter(e => e && typeof e.id === 'string' && Number.isFinite(e.amount) && e.amount > 0).slice(0, 100)
      .map(e => ({ id: e.id, label: String(e.label ?? '').slice(0, 40), amount: e.amount })),
    scam: Object.fromEntries(obj(r.scam).filter(([, v]) => typeof v === 'boolean')) as Record<string, boolean>,
    weeks: [...new Set(strs(r.weeks))],
    badges: strs(r.badges).filter(b => BADGES.some(x => x.id === b)),
  }
}
