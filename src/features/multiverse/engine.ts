import type { Choice, Ending, PlayerState, Story, StoryNode } from './types'

const round2 = (n: number) => Math.round((n + Number.EPSILON) * 100) / 100

export function startStory(story: Story): PlayerState {
  const { node, cash, savings, commitments } = story.start
  return { storyId: story.id, node, cash, savings, commitments, owes: 0, stress: 0, flags: [], history: [] }
}

export function currentNode(story: Story, s: PlayerState): StoryNode {
  const n = story.nodes[s.node]
  if (!n) throw new Error(`Unknown node "${s.node}" in story "${story.id}"`)
  return n
}

const next = (s: PlayerState, { effects: e }: Choice) => ({
  cash: round2(s.cash + (e.cash ?? 0) - (e.savings ?? 0)),
  savings: round2(s.savings + (e.savings ?? 0)),
})
/** Nobody can spend money they don't have: borrowing is always its own, visible choice. */
export const canAfford = (s: PlayerState, c: Choice) => { const n = next(s, c); return n.cash >= 0 && n.savings >= 0 }

/** Choices the player can see right now, after checking `requires` flags. Some may be unaffordable: see canAfford. */
export function availableChoices(story: Story, s: PlayerState): Choice[] {
  return currentNode(story, s).choices.filter(c => !c.requires || (c.requires.startsWith('!') ? !s.flags.includes(c.requires.slice(1)) : s.flags.includes(c.requires)))
}

/** Applies a choice and moves to the next node. Pure: returns a new state. */
export function choose(story: Story, s: PlayerState, choiceId: string): PlayerState {
  const c = availableChoices(story, s).find(x => x.id === choiceId)
  if (!c || !canAfford(s, c)) throw new Error(`Choice "${choiceId}" is not available at "${s.node}"`)
  const e = c.effects, money = next(s, c)
  const cash = round2(Math.max(0, money.cash - (e.loss ?? 0)))
  const commitments = round2(Math.max(0, s.commitments + (e.commitment ?? 0)))
  return {
    ...s, cash, commitments,
    node: c.next,
    savings: money.savings,
    owes: round2(Math.max(0, s.owes + (e.owes ?? 0))),
    stress: Math.max(-5, Math.min(5, s.stress + (e.stress ?? 0))),
    flags: e.flag && !s.flags.includes(e.flag) ? [...s.flags, e.flag] : s.flags,
    history: [...s.history, { node: s.node, choice: c.id, cash, savings: money.savings, commitments }],
  }
}

export const isEnding = (story: Story, s: PlayerState) => Boolean(currentNode(story, s).ending)
export const endingOf = (story: Story, s: PlayerState): Ending => story.endings.find(e => e.id === story.endingFor(s))!

/** Replays saved choices from the start. Returns the furthest valid point, so old saves never break the page. */
export function replay(story: Story, choices: string[]): PlayerState {
  let s = startStory(story)
  for (const c of choices) { try { s = choose(story, s, c) } catch { break } }
  return s
}

/** What next month looks like before any food, transport or fun. */
export function nextMonth(story: Story, s: PlayerState) {
  const { allowance, rent } = story.monthly
  return { allowance, rent, commitments: s.commitments, owes: s.owes, free: round2(allowance - rent - s.commitments - s.owes) }
}

/** Returns a list of problems: missing nodes, dead ends, unreachable nodes. Empty list = valid. */
export function validateStory(story: Story): string[] {
  const problems: string[] = []
  const ids = new Set(Object.keys(story.nodes))
  if (!ids.has(story.start.node)) problems.push(`start node "${story.start.node}" missing`)
  for (const [id, n] of Object.entries(story.nodes)) {
    if (n.id !== id) problems.push(`node key "${id}" ≠ id "${n.id}"`)
    if (!n.ending && n.choices.length === 0) problems.push(`"${id}" has no choices and no ending`)
    for (const c of n.choices) if (!ids.has(c.next)) problems.push(`"${id}" → "${c.next}" missing`)
  }
  const seen = new Set<string>(), stack = [story.start.node]
  while (stack.length) {
    const id = stack.pop()!
    if (seen.has(id) || !story.nodes[id]) continue
    seen.add(id)
    story.nodes[id].choices.forEach(c => stack.push(c.next))
  }
  for (const id of ids) if (!seen.has(id)) problems.push(`"${id}" is unreachable`)
  return problems
}
