import { test } from 'node:test'
import assert from 'node:assert/strict'
import { availableChoices, canAfford, choose, endingOf, isEnding, nextMonth, replay, startStory, validateStory } from '../src/features/multiverse/engine.ts'
import { AINAS_MONTH as S } from '../src/features/multiverse/story.ts'
import type { PlayerState } from '../src/features/multiverse/types.ts'

const play = (...c: string[]) => c.reduce((s, x) => choose(S, s, x), startStory(S))

test('story is valid: no missing, dead-end or unreachable nodes', () => assert.deepEqual(validateStory(S), []))

test('a full play-through tracks cash, savings and commitments', () => {
  const s = play('save-first', 'cook', 'dinner', 'work', 'bnpl', 'ride-only', 'use-savings', 'wait', 'check-app', 'usual', 'save-50')
  assert.ok(isEnding(S, s))
  assert.equal(s.cash, 800 - 280 - 80 - 120 - 45 + 120 - 25 - 70 - 50)
  assert.equal(s.savings, 150 + 80 - 90 + 50)
  assert.equal(s.commitments, 80)
  assert.equal(endingOf(S, s).id, 'long-tail')
  assert.deepEqual(nextMonth(S, s), { allowance: 800, rent: 280, commitments: 80, owes: 0, free: 440 })
})

test('instalment option for the charger only appears if the app is already in use', () => {
  const start = ['save-first', 'cook', 'dinner', 'work']
  assert.ok(availableChoices(S, play(...start, 'bnpl', 'sort-later')).some(c => c.id === 'bnpl-charger'))
  assert.ok(!availableChoices(S, play(...start, 'pass', 'mute')).some(c => c.id === 'bnpl-charger'))
})

test('every reachable path: money never goes below zero, there is always a choice, every ending is possible', () => {
  const seen = new Set<string>(), endings = new Set<string>()
  const stack: PlayerState[] = [startStory(S)]
  while (stack.length) {
    const s = stack.pop()!
    const key = [s.node, s.cash, s.savings, s.commitments, s.owes, [...s.flags].sort()].join('|')
    if (seen.has(key)) continue
    seen.add(key)
    assert.ok(s.cash >= 0 && s.savings >= 0 && s.owes >= 0, key)
    if (isEnding(S, s)) { endings.add(endingOf(S, s).id); continue }
    const open = availableChoices(S, s).filter(c => canAfford(s, c))
    assert.ok(open.length >= 1, `stuck at ${key}`)
    for (const c of open) stack.push(choose(S, s, c.id))
  }
  assert.deepEqual([...endings].sort(), S.endings.map(e => e.id).sort())
})

test('saved games are replayed safely, even if they are damaged', () => {
  assert.equal(replay(S, ['save-first', 'cook']).node, 'invite')
  assert.equal(replay(S, ['save-first', 'nope', 'cook']).node, 'food')
})

test('feedback never labels the player', () => {
  const text = JSON.stringify(S)
  assert.doesNotMatch(text, /irresponsible|stupid|foolish|bad with money/i)
})
