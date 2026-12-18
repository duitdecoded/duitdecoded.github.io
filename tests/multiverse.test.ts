import { test } from 'node:test'
import assert from 'node:assert/strict'
import { availableChoices, choose, currentNode, isEnding, startStory, validateStory } from '../src/features/multiverse/engine.ts'
import { AINAS_MONTH } from '../src/features/multiverse/story.ts'
import type { PlayerState } from '../src/features/multiverse/types.ts'

test('sample story is valid: no missing, dead-end or unreachable nodes', () => {
  assert.deepEqual(validateStory(AINAS_MONTH), [])
})

test('a full play-through tracks cash, savings, commitments and flags', () => {
  let s = startStory(AINAS_MONTH)
  for (const c of ['save-first', 'pick-one', 'bnpl', 'use-savings', 'check-app']) s = choose(AINAS_MONTH, s, c)
  assert.ok(isEnding(AINAS_MONTH, s))
  assert.equal(s.cash, 600 - 60 - 55)
  assert.equal(s.savings, 150 + 60 - 90)
  assert.equal(s.commitments, 80)
  assert.deepEqual(s.flags, ['bought-on-bnpl'])
  assert.equal(s.history.length, 5)
})

test('flag-gated choices only appear when the flag is set', () => {
  const toLaptop = (concert: string) => ['save-first', 'pick-one', concert].reduce((st, c) => choose(AINAS_MONTH, st, c), startStory(AINAS_MONTH))
  assert.ok(availableChoices(AINAS_MONTH, toLaptop('bnpl')).some(c => c.id === 'bnpl-charger'))
  assert.ok(!availableChoices(AINAS_MONTH, toLaptop('skip')).some(c => c.id === 'bnpl-charger'))
  assert.throws(() => choose(AINAS_MONTH, toLaptop('skip'), 'bnpl-charger'))
})

test('every possible path reaches an ending', () => {
  let endings = 0
  const walk = (s: PlayerState, depth: number) => {
    assert.ok(depth < 50, 'loop detected')
    if (isEnding(AINAS_MONTH, s)) { endings++; return }
    for (const c of availableChoices(AINAS_MONTH, s)) walk(choose(AINAS_MONTH, s, c.id), depth + 1)
  }
  walk(startStory(AINAS_MONTH), 0)
  assert.ok(endings >= 8)
  assert.equal(currentNode(AINAS_MONTH, startStory(AINAS_MONTH)).id, 'payday')
})

test('feedback never labels the player', () => {
  for (const n of Object.values(AINAS_MONTH.nodes)) for (const c of n.choices) assert.ok(!/irresponsible|stupid|bad with money/i.test(c.feedback), c.id)
})
