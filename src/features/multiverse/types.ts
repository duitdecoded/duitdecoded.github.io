/** Money Multiverse: data model for a branching month-in-the-life story. */

export type Theme = 'social' | 'instalments' | 'allowance' | 'unexpected' | 'saving' | 'scams'

/** How a choice changes the student's situation. All fields optional; amounts in RM. */
export interface Effects {
  cash?: number            // + adds to, − takes from spending money now (after any savings move)
  savings?: number         // + moves cash into savings, − moves savings back into cash (pair with cash: −X to spend it)
  commitment?: number      // + adds a new monthly commitment (e.g. instalment), − removes one
  stress?: number          // −2..+2 narrative wellbeing signal (not a financial metric)
  flag?: string            // remembers a decision for later nodes (e.g. 'bought-on-bnpl')
}

export interface Choice {
  id: string
  label: string
  effects: Effects
  /** Short consequence shown after choosing. Educational, never judgemental. */
  feedback: string
  next: string             // id of the next node
  /** Only offer this choice if the player has (or lacks, with '!') a flag */
  requires?: string
}

export interface StoryNode {
  id: string
  day: number              // day of the month, for the timeline (1–31)
  theme: Theme
  title: string
  text: string
  /** Illustration key for a future art set (e.g. 'mamak-night', 'parcel-sms') */
  art?: string
  choices: Choice[]
  /** Ending nodes have no choices and a summary */
  ending?: { title: string; summary: string }
}

export interface Story {
  id: string
  title: string
  character: { name: string; detail: string }
  start: { node: string; cash: number; savings: number; commitments: number }
  nodes: Record<string, StoryNode>
}

export interface PlayerState {
  storyId: string
  node: string
  cash: number
  savings: number
  commitments: number      // total monthly commitments
  stress: number
  flags: string[]
  history: { node: string; choice: string; feedback: string }[]
}
