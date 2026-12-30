/** Money Mirror scoring. Pure functions, no React, no network, nothing saved. */
import { ORDER } from './personalities'
import { QUESTIONS, type PersonalityId } from './questions'

export type Scores = Record<PersonalityId, number>
export interface MirrorResult {
  primary: PersonalityId
  /** Other personalities within CLOSE points of the top one: the visitor has a mix of habits. */
  close: PersonalityId[]
  /** True when the top two have exactly the same points. */
  tie: boolean
  scores: Scores
}

export const POINTS_PER_ANSWER = 3
export const TOTAL_POINTS = QUESTIONS.length * POINTS_PER_ANSWER
export const CLOSE = 2

const picked = (answers: number[]) => QUESTIONS.map((q, i) => {
  const o = q.options[answers[i]]
  if (!o) throw new Error(`Question ${i + 1} has no answer`)
  return o
})

export function scoresOf(answers: number[]): Scores {
  const s: Scores = { planner: 0, treat: 0, saver: 0, social: 0 }
  for (const o of picked(answers)) for (const id of ORDER) s[id] += o.points[id] ?? 0
  return s
}

/**
 * The personality with the most points wins. If two have the same points, the one with more
 * full-strength (3-point) answers leads, then the one that showed up most recently.
 */
export function resultOf(answers: number[]): MirrorResult {
  const scores = scoresOf(answers), options = picked(answers)
  const strong = (id: PersonalityId) => options.filter(o => o.points[id] === POINTS_PER_ANSWER).length
  const latest = (id: PersonalityId) => options.findLastIndex(o => o.points[id])
  const weight = (id: PersonalityId) => options.findLast(o => o.points[id])?.points[id] ?? 0
  const ranked = [...ORDER].sort((a, b) => scores[b] - scores[a] || strong(b) - strong(a) || latest(b) - latest(a) || weight(b) - weight(a))
  const primary = ranked[0]
  return {
    primary, scores,
    close: ranked.slice(1).filter(id => scores[primary] - scores[id] <= CLOSE),
    tie: scores[ranked[1]] === scores[primary],
  }
}

/** Up to three of the visitor's own answers that pointed most strongly to their result. */
export function noticed(answers: number[], id: PersonalityId, max = 3): string[] {
  return picked(answers)
    .map((o, i) => ({ note: o.note, p: o.points[id] ?? 0, i }))
    .filter(x => x.p > 0).sort((a, b) => b.p - a.p || a.i - b.i).slice(0, max)
    .sort((a, b) => a.i - b.i).map(x => x.note)
}
