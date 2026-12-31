import type { Case } from './cases.ts'
import type { Level } from '../../src/features/shield/levels.ts'

export interface Score { scams: number; caught: number; missed: string[]; critical: string[]; legit: number; falseAlarms: string[]; unclear: number; unclearWrong: string[]; unread: string[] }
/** Marks a set of messages. `level` gives the answer, or null when the picture couldn't be read. */
export function score(cases: Case[], level: (c: Case) => Level | null): Score {
  const s: Score = { scams: 0, caught: 0, missed: [], critical: [], legit: 0, falseAlarms: [], unclear: 0, unclearWrong: [], unread: [] }
  for (const c of cases) {
    const l = level(c), flagged = l === 'high' || l === 'suspicious'
    if (l === null) s.unread.push(c.id)
    if (c.kind === 'scam') { s.scams++; if (flagged) s.caught++; else s.missed.push(`${c.id}:${l}`); if (l === 'none') s.critical.push(c.id) }
    else if (c.kind === 'legit') { s.legit++; if (flagged) s.falseAlarms.push(`${c.id}:${l}`) }
    else { s.unclear++; if (l === 'none' || l === 'high') s.unclearWrong.push(`${c.id}:${l}`) }
  }
  return s
}
