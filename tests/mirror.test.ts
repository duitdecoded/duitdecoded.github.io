import { test } from 'node:test'
import assert from 'node:assert/strict'
import { QUESTIONS, type PersonalityId } from '../src/features/mirror/questions.ts'
import { ORDER, PERSONALITIES } from '../src/features/mirror/personalities.ts'
import { CLOSE, TOTAL_POINTS, noticed, resultOf, scoresOf } from '../src/features/mirror/engine.ts'
import { STATIC_ROUTES } from '../src/data/nav.ts'
import { CHALLENGES } from '../src/data/challenges.ts'

/** Always pick the answer that gives this personality the most points. */
const leaning = (id: PersonalityId) => QUESTIONS.map(q => q.options.reduce((best, o, i) => (o.points[id] ?? 0) > (q.options[best].points[id] ?? 0) ? i : best, 0))

test('mirror: 10 questions, 4 different answers each, exactly 3 points per answer', () => {
  assert.equal(QUESTIONS.length, 10)
  assert.equal(new Set(QUESTIONS.map(q => q.id)).size, 10)
  for (const q of QUESTIONS) {
    assert.equal(q.options.length, 4, q.id)
    assert.equal(new Set(q.options.map(o => o.label)).size, 4, q.id)
    for (const o of q.options) {
      assert.equal(Object.values(o.points).reduce((a, b) => a + b, 0), 3, `${q.id}: ${o.label}`)
      assert.ok(o.note.length > 10, o.label)
    }
  }
})

test('mirror: leaning towards a personality gives that personality, clearly', () => {
  for (const id of ORDER) {
    const r = resultOf(leaning(id))
    assert.equal(r.primary, id)
    assert.deepEqual(r.close, [], id)
    const notes = noticed(leaning(id), id)
    assert.equal(notes.length, 3)
  }
})

test('mirror: hand-worked example adds up', () => {
  const a = [1, 0, 1, 1, 0, 0, 3, 1, 1, 0]
  // planner 1+1+0+2+0+0+0+2+0+3, treat 0+0+2+1+2+0+2+1+2+0, saver 2+0+1+0+1+0+1+0+1+0, social 0+2+0+0+0+3+0+0+0+0
  assert.deepEqual(scoresOf(a), { planner: 9, treat: 10, saver: 6, social: 5 })
  const r = resultOf(a)
  assert.equal(r.primary, 'treat')
  assert.deepEqual(r.close, ['planner'])
  assert.equal(r.tie, false)
})

test('mirror: about 150,000 answer combinations score correctly, and no personality dominates', () => {
  const wins: Record<PersonalityId, number> = { planner: 0, treat: 0, saver: 0, social: 0 }
  let ties = 0
  const total = 4 ** 10
  for (let n = 0; n < total; n += 1) {
    if (n % 7 && n % 4096) continue // every 7th combination keeps this quick and still covers ~150,000
    const a = Array.from({ length: 10 }, (_, i) => (n >> (2 * i)) & 3)
    const r = resultOf(a)
    const s = Object.values(r.scores)
    if (s.reduce((x, y) => x + y, 0) !== TOTAL_POINTS || r.scores[r.primary] !== Math.max(...s)) assert.fail(a.join())
    if (r.close.some(id => r.scores[r.primary] - r.scores[id] > CLOSE)) assert.fail(a.join())
    if (r.tie) { ties++; if (!r.close.length) assert.fail(a.join()) }
    wins[r.primary]++
  }
  const all = Object.values(wins).reduce((x, y) => x + y, 0)
  for (const id of ORDER) assert.ok(wins[id] / all > 0.12 && wins[id] / all < 0.45, `${id} ${(100 * wins[id] / all).toFixed(1)}%`)
  assert.ok(ties > 0)
  if (process.env.SHOW) console.log(wins, 'ties', ties / all)
})

test('mirror: same answers always give the same result; missing answers are refused', () => {
  const a = leaning('social')
  assert.deepEqual(resultOf(a), resultOf([...a]))
  assert.throws(() => resultOf([0, 1]))
})

test('mirror: every result is complete and its next step is a real page', () => {
  for (const id of ORDER) {
    const p = PERSONALITIES[id]
    assert.equal(p.strengths.length, 3); assert.equal(p.habits.length, 3); assert.ok(p.suggestions.length >= 3)
    assert.ok(p.short.length <= 80, `${id} short: ${p.short.length}`)
    assert.match(p.goal.text, /2027/)
    const [path, hash] = p.next.to.split('#')
    assert.ok(STATIC_ROUTES.includes(path.slice(1)), p.next.to)
    if (hash) assert.ok(CHALLENGES.some(c => c.id === hash), p.next.to)
  }
  // The words must stay kind and must not claim to assess anyone
  assert.doesNotMatch(JSON.stringify(PERSONALITIES), /irresponsib|bad with money|diagnos|credit score|guarantee/i)
})
