import { PARTS } from '../data/learn'

/** Where someone is in each guide. Kept on this device only, like everything else. */
export interface Progress {
  /** The part they were on, from 0. */
  part: number
  /** When it last changed, to offer the latest one first. */
  at: number
  /** The day they finished it, like "2027-01-01". */
  done?: string
  /** Right first time, out of this many questions. */
  right?: number
  of?: number
}
export type LearnState = Record<string, Progress>

const whole = (n: unknown, max: number) => (typeof n === 'number' && Number.isInteger(n) && n >= 0 && n <= max ? n : undefined)

/** Keeps only what makes sense, for guides that exist. */
export function cleanLearn(raw: unknown, slugs: readonly string[]): LearnState {
  const out: LearnState = {}
  if (!raw || typeof raw !== 'object') return out
  for (const slug of slugs) {
    const p = Object.hasOwn(raw, slug) ? (raw as Record<string, Partial<Progress> | null>)[slug] : null
    const part = whole(p?.part, PARTS.length - 1)
    if (!p || part === undefined) continue
    const of = whole(p.of, 20), right = whole(p.right, of ?? 0)
    out[slug] = {
      part, at: whole(p.at, Number.MAX_SAFE_INTEGER) ?? 0,
      ...(typeof p.done === 'string' && /^\d{4}-\d\d-\d\d$/.test(p.done) ? { done: p.done } : {}),
      ...(of && right !== undefined ? { right, of } : {}),
    }
  }
  return out
}
export const learnEmpty = (s: LearnState) => Object.keys(s).length === 0

/** Moving to another part. A finished guide stays finished, and just opening one saves nothing. */
export function movedTo(s: LearnState, slug: string, part: number, at: number): LearnState {
  if (!s[slug] && part === 0) return s
  return { ...s, [slug]: { ...s[slug], part, at } }
}
/** Answering the last question finishes the guide, whatever the score. The best score is kept. */
export function finished(s: LearnState, slug: string, right: number, of: number, day: string, at: number): LearnState {
  const before = s[slug]
  const best = before?.of === of && (before.right ?? 0) > right ? before.right! : right
  return { ...s, [slug]: { part: PARTS.length - 1, at, done: before?.done ?? day, right: best, of } }
}
/** Started but not finished, latest first. */
export const unfinished = (s: LearnState) => Object.entries(s).filter(([, p]) => !p.done).sort((a, b) => b[1].at - a[1].at).map(([slug]) => slug)

/** A short line for lists: "Finished · 2 of 3 right", "Part 2 of 4" or nothing. */
export function progressLine(p?: Progress): string {
  if (!p) return ''
  if (!p.done) return `Part ${p.part + 1} of ${PARTS.length}`
  return p.of ? `Finished ✓ ${p.right} of ${p.of} right` : 'Finished ✓'
}
