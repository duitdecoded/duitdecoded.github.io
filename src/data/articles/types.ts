/**
 * Long, researched library articles. Each one lives in its own file and only downloads when it is opened.
 * Write [1] or [2][3] after a claim to link it to that number in `refs`. **bold** also works.
 * `npm test` checks that every citation has a reference and every reference is used.
 */
export interface Ref { org: string; title: string; url: string }
export interface Section {
  h: string
  /** Paragraphs shown before the list or table. */
  p?: string[]
  list?: string[]
  table?: { head: string[]; rows: string[][]; note?: string }
  after?: string[]
}
export interface Example { title: string; lines: string[]; note: string }
export interface Article {
  intro: string[]
  why: string[]
  sections: Section[]
  examples: Example[]
  /** [what people think or do, what is actually true] */
  mistakes: [string, string][]
  tips: string[]
  takeaways: string[]
  faqs: { q: string; a: string }[]
  /** Things official sources did not settle. Shown to the reader, never hidden. */
  limits: string[]
  refs: Ref[]
}

/** Every piece of text a reader sees, apart from the reference list. Used by the tests. */
export const articleText = (a: Article): string[] => [
  ...a.intro, ...a.why,
  ...a.sections.flatMap(s => [s.h, ...(s.p ?? []), ...(s.list ?? []), ...(s.table ? [...s.table.head, ...s.table.rows.flat(), s.table.note ?? ''] : []), ...(s.after ?? [])]),
  ...a.examples.flatMap(e => [e.title, ...e.lines, e.note]),
  ...a.mistakes.flat(), ...a.tips, ...a.takeaways, ...a.faqs.flatMap(f => [f.q, f.a]), ...a.limits,
]
