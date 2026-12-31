import { test } from 'node:test'
import assert from 'node:assert/strict'
import * as sets from './shield/cases.ts'
import { score } from './shield/score.ts'
import { checkMessage } from '../src/features/shield/message.ts'
import { enoughWords, joinLines } from '../src/features/shield/screenshot.ts'

const { WORK, EXAM, FRESH, FINAL, LAST, CHECK } = sets
const learned = [...WORK, ...EXAM, ...FRESH, ...FINAL, ...LAST]
const level = (c: { text: string }) => checkMessage(c.text).level

test('scams: none is ever called clear', () => {
  assert.deepEqual(score([...learned, ...CHECK], level).critical, [])
})

test('scams: known examples are caught, and ordinary messages are left alone', () => {
  const s = score(learned, level)
  assert.ok(s.scams >= 130 && s.caught / s.scams >= 0.97, `caught ${s.caught} of ${s.scams}, missed ${s.missed}`)
  assert.ok(s.falseAlarms.length <= 1, `false alarms ${s.falseAlarms}`)
})

test('exam: messages never used for training', () => {
  const s = score(CHECK, level)
  assert.ok(s.caught >= 21, `caught ${s.caught} of ${s.scams}, missed ${s.missed}`)
  assert.ok(s.falseAlarms.length <= 3, `false alarms ${s.falseAlarms}`)
})

test('results explain themselves with words that are really in the message', () => {
  const plain = (s: string) => s.toLowerCase().normalize('NFKC').replace(/[\u2018\u2019]/g, "'").replace(/\s+/g, ' ')
  for (const c of [...learned, ...CHECK]) for (const s of checkMessage(c.text).signs) {
    assert.ok(s.title && s.why, `${c.id} ${s.id}`)
    if (s.id !== 'link') for (const part of (s.found ?? '').replace(/\u2026$/, '').split('\u201d + \u201c')) if (!part.includes('\u2022')) assert.ok(plain(c.text).includes(plain(part)), `${c.id} ${s.id}: \u201c${part}\u201d is not in the message`)
  }
})

test('a picture that was hard to read is never called clear', () => {
  assert.equal(checkMessage('Weh jom makan mamak malam ni, pukul 9 ok tak?').level, 'none')
  assert.equal(checkMessage('Weh jom makan mamak malam ni, pukul 9 ok tak?', true).level, 'verify')
})

test('screenshot text: phone and chat labels go, the message stays', () => {
  const t = joinLines(['11:24 5G 36%', 'PBB Rewards', 'Text Message', 'Today 11:24', 'Dear customer, your 12,880 reward points', 'will expire today. Redeem: htips://pbb-', 'points.example/redeem', '+ | Message A', 'P ) :'])
  assert.equal(t, 'PBB Rewards\nDear customer, your 12,880 reward points will expire today. Redeem: https://pbb-points.example/redeem')
  assert.equal(joinLines(['| need help now please']), 'I need help now please')
  assert.ok(!enoughWords('Hello there'))
})

test('long and odd input stays fast', () => {
  for (const s of ['bayar dulu RM50 sekarang '.repeat(200), 'kod '.repeat(1250), 'a '.repeat(2500), '1'.repeat(5000), 'transfer rm'.repeat(450)]) { const t = performance.now(); checkMessage(s); assert.ok(performance.now() - t < 1000, `${s.slice(0, 12)} took ${performance.now() - t}ms`) }
})
