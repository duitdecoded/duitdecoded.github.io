import type { Check } from '../reading'

/**
 * What turns a guide into a lesson: something to try, a decision, a few questions and what it means for the reader.
 * The facts stay in topics.ts, reading.ts and articles/. Nothing here may state a rule or rate that isn't there.
 */
export type Tone = 'forest' | 'gold' | 'clay' | 'beige'
export type Values = Record<string, number>
/** A slider, or a chip that is on (1) or off (0). */
export interface Input { key: string; label: string; start: number; min?: number; max: number; step?: number; unit?: 'RM' | 'S$' | '%' | string; chip?: boolean }
export interface Outcome {
  /** bars: compare amounts. split: one amount and its parts. columns: growth over time. */
  shape: 'bars' | 'split' | 'columns'
  parts: { label: string; value: number; text: string; tone: Tone }[]
  /** [amount, what it is] */
  big: [string, string]
  /** The sum, one step per line. */
  sum: string[]
  /** What the result means, in one or two sentences. */
  say: string
}
export interface Try { title: string; lead: string; inputs: Input[]; run: (v: Values) => Outcome; note: string }

/** A made-up message. Lines with a second part are warning signs, and that part says why. */
export interface Spot { title: string; from: string; lines: [text: string, why?: string][]; after: string }

export interface Decide { setup: string; options: [label: string, outcome: string, best?: true][]; take: string }

/** `notes` says why each wrong answer is wrong. The right one is null. */
export type Question = Check & { notes: (string | null)[] }

export interface Lesson {
  /** The small line above the opening. */
  hook: string
  /** Words that can be tapped for their meaning. Ids from terms.ts. */
  terms: string[]
  try?: Try
  spot?: Spot
  you: { when: string; watch: string; next: string }
  /** A new decision, or the id of a story in scenarios.ts. */
  decide: Decide | string
  /** Why each wrong answer of the guide's first question is wrong. */
  notes: (string | null)[]
  checks: Question[]
  /** One thing to do today. */
  action: string
  /** Long articles: which part each section belongs to. Anything not listed is in Learn. */
  see?: string[]
  use?: string[]
}
