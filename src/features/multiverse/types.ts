/** Money Multiverse: data model for a branching month-in-the-life story. */

export type Theme = 'social' | 'instalments' | 'allowance' | 'unexpected' | 'saving' | 'scams' | 'everyday'

/** How a choice changes the student's situation. All fields optional; amounts in RM. */
export interface Effects {
  cash?: number            // + adds to, − takes from spending money now
  savings?: number         // + moves cash into savings, − moves savings back into cash (pair with cash: −X to spend it)
  loss?: number            // takes up to this much cash (never below zero), e.g. an unauthorised charge
  commitment?: number      // + adds a new monthly commitment (e.g. instalment), first payment next month
  owes?: number            // + borrowed from a person and still to be repaid, − repaid (pair with cash: −X)
  stress?: number          // −2..+2 narrative wellbeing signal (not a financial metric)
  flag?: string            // remembers a decision for later nodes and the ending
}

export interface Choice {
  id: string
  label: string
  effects: Effects
  /** Consequence shown after choosing. Educational, never judgemental. */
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
  choices: Choice[]
  /** Set on the last node only. The result itself comes from endingFor(). */
  ending?: true
}

export interface Ending { id: string; title: string; summary: string; reflect: string }

export interface Story {
  id: string
  title: string
  character: { name: string; detail: string }
  /** Money that arrives and rent that leaves every month, used for the "next month" preview. */
  monthly: { allowance: number; rent: number }
  start: { node: string; cash: number; savings: number; commitments: number }
  nodes: Record<string, StoryNode>
  endings: Ending[]
  endingFor: (s: PlayerState) => string
}

export interface Step { node: string; choice: string; cash: number; savings: number; commitments: number }
export interface PlayerState {
  storyId: string
  node: string
  cash: number
  savings: number
  commitments: number      // total monthly commitments
  owes: number             // money borrowed from people
  stress: number
  flags: string[]
  /** One entry per decision, with the balances right after it. */
  history: Step[]
}
