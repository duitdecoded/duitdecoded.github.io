import { test } from 'node:test'
import assert from 'node:assert/strict'
import { QUIZ } from '../src/data/quiz.ts'
import { SCENARIOS } from '../src/data/scenarios.ts'
import { RELATED, TOPICS } from '../src/data/topics.ts'
import { GLOSSARY } from '../src/data/glossary.ts'
import { REELS } from '../src/data/reels.ts'

test('quiz: at least 15 unique, well-formed questions covering every category', () => {
  assert.ok(QUIZ.length >= 15)
  assert.equal(new Set(QUIZ.map(q => q.id)).size, QUIZ.length, 'unique ids')
  assert.equal(new Set(QUIZ.map(q => q.question)).size, QUIZ.length, 'no repeated questions')
  for (const q of QUIZ) {
    assert.ok(q.answer >= 0 && q.answer < q.options.length, q.id)
    assert.ok(q.explanation.length > 20, q.id)
  }
  for (const c of ['Budgeting', 'Savings', 'EPF', 'Credit cards', 'BNPL', 'Scams', 'Subscriptions', 'Instalments'])
    assert.ok(QUIZ.some(q => q.category === c), c)
})

test('scenarios: at least 6, each with exactly 3 options and one best answer', () => {
  assert.ok(SCENARIOS.length >= 6)
  for (const s of SCENARIOS) {
    assert.equal(s.options.length, 3, s.id)
    assert.equal(s.options.filter(o => o.best).length, 1, s.id)
  }
})

test('topics: every topic has sources with https links and all required sections', () => {
  assert.equal(TOPICS.length, 9)
  assert.ok(TOPICS.some(t => t.slug === 'social-spending'))
  for (const t of TOPICS) {
    assert.ok(t.sources.length > 0 && t.sources.every(s => s.url.startsWith('https://')), t.slug)
    assert.ok(t.explanation.length && t.remember.length && t.mistakes.length && t.example.lines.length, t.slug)
  }
})

test('reels: every reel points at a real topic and has no invented URL', () => {
  const slugs = new Set(TOPICS.map(t => t.slug))
  for (const r of REELS) {
    assert.ok(slugs.has(r.topic), r.id)
    assert.ok(r.url === '' || r.url.startsWith('https://www.instagram.com/'), r.id)
  }
})

test('related topics: three per topic, real and never the topic itself', () => {
  const slugs = new Set(TOPICS.map(t => t.slug))
  for (const t of TOPICS) {
    const r = RELATED[t.slug]
    assert.equal(r.length, 3, t.slug)
    assert.ok(r.every(x => slugs.has(x) && x !== t.slug), t.slug)
  }
})

test('glossary: required terms exist, ids unique, links point at real topics', () => {
  const ids = GLOSSARY.map(g => g.id)
  assert.equal(new Set(ids).size, ids.length)
  for (const need of ['apr', 'bnpl', 'epf', 'inflation', 'interest', 'compound-interest', 'emergency-fund', 'credit-utilisation'])
    assert.ok(ids.includes(need), need)
  const slugs = new Set(TOPICS.map(t => t.slug))
  for (const g of GLOSSARY) {
    if (g.topic) assert.ok(slugs.has(g.topic), g.id)
    if (g.source) assert.ok(g.source.url.startsWith('https://'), g.id)
  }
})
