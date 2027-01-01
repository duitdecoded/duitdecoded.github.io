import type { Article, Section } from '../data/articles/types'
import type { Topic } from '../data/topics'
import type { Lesson } from '../data/lessons/types'
import type { Reading } from '../data/reading'

export interface Placed { open: Section[]; fold: Section[] }

/** Puts every section of a long article in one part of its lesson. `open` ones show at once, the rest open with a tap. */
export function placeSections(a: Article, r: Reading, l: Pick<Lesson, 'see' | 'use'>): [learn: Placed, see: Placed, use: Placed] {
  const parts: [Placed, Placed, Placed] = [{ open: [], fold: [] }, { open: [], fold: [] }, { open: [], fold: [] }]
  for (const s of a.sections) {
    const part = parts[l.see?.includes(s.h) ? 1 : l.use?.includes(s.h) ? 2 : 0]
    const open = r.show?.includes(s.h) || s.h === r.stepsFrom
    ;(open ? part.open : part.fold).push(s)
  }
  return parts
}

const words = (s: Section) => [...(s.p ?? []), ...(s.list ?? []), ...(s.table ? [...s.table.rows.flat(), s.table.note ?? ''] : []), ...(s.after ?? [])]

/** The paragraphs of each part in reading order, to know where a word comes up first. */
export function partTexts(t: Topic, r: Reading, l: Lesson, a?: Article): string[][] {
  const here = a ? placeSections(a, r, l).map(p => [...p.open, ...p.fold].flatMap(words)) : [[], [], []]
  const examples = a ? a.examples : t.load ? [] : [t.example]
  return [
    [...r.simple, ...r.cards.map(c => c[2]), ...(r.steps?.items.map(x => x[1]) ?? []), ...here[0]],
    [...examples.flatMap(e => [...e.lines, e.note]), ...here[1]],
    [...(a?.why ?? []), l.you.when, l.you.watch, l.you.next, ...(t.load ? r.important ?? [] : t.remember), ...here[2], ...(a ? [...a.mistakes.map(m => m[1]), ...a.tips, ...a.faqs.map(f => f.a), ...a.limits] : [])],
  ]
}
