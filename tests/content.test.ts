import { test } from 'node:test'
import assert from 'node:assert/strict'
import { QUIZ } from '../src/data/quiz.ts'
import { SCENARIOS } from '../src/data/scenarios.ts'
import { CATEGORIES, RELATED, TOPICS } from '../src/data/topics.ts'
import { articleText } from '../src/data/articles/types.ts'
import { R } from '../src/data/articles/refs.ts'
import { SOURCE_IDS } from '../src/data/articles/sources.ts'
import { GLOSSARY } from '../src/data/glossary.ts'
import { READING } from '../src/data/reading.ts'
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
  assert.equal(TOPICS.length, 57)
  assert.equal(new Set(TOPICS.map(t => t.slug)).size, 57)
  assert.equal(new Set(TOPICS.map(t => t.title)).size, 57)
  assert.equal(TOPICS.filter(t => t.load).length, 48)
  assert.ok(TOPICS.some(t => t.slug === 'social-spending'))
  for (const t of TOPICS) {
    assert.ok((CATEGORIES as readonly string[]).includes(t.category), t.slug)
    if (t.load) continue
    assert.ok(t.sources.length > 0 && t.sources.every(s => s.url.startsWith('https://')), t.slug)
    assert.ok(READING[t.slug].simple.length && t.remember.length && t.mistakes.length && t.example.lines.length, t.slug)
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

import { NAV_GROUPS, STATIC_ROUTES } from '../src/data/nav.ts'
import { CHALLENGES, SCAM_CASES, WEEKLY } from '../src/data/challenges.ts'
import { INDEX, search } from '../src/lib/search.ts'
test('every internal link in the menu, challenges and search goes to a real page', () => {
  const pages = new Set(['', ...STATIC_ROUTES, ...TOPICS.map(t => `decode/${t.slug}`)])
  const links = [...NAV_GROUPS.flatMap(g => g.items.map(i => i.to)), ...WEEKLY.map(w => w.link.to), ...CHALLENGES.flatMap(c => c.steps.flatMap(s => (s.link ? [s.link.to] : []))), ...INDEX.map(i => i.to)]
  for (const l of links) assert.ok(pages.has(l.split(/[?#]/)[0].slice(1)), l)
  assert.equal(new Set(INDEX.map(i => i.to)).size, INDEX.length, 'no duplicate search entries')
})
test('search: best match first, every word must match, nothing for nonsense', () => {
  assert.equal(search('bnpl')[0].title, 'BNPL')
  assert.equal(search('goal')[0].title, 'Goal Getter')
  assert.ok(search('scam').some(r => r.type === 'Challenge') && search('scam').some(r => r.type === 'Guide'))
  assert.deepEqual(search('zzzz'), [])
  assert.deepEqual(search('  '), [])
  assert.deepEqual(search('(['), [])
})
test('scam game has both kinds of message, and practice links use a reserved domain', () => {
  assert.ok(SCAM_CASES.some(c => c.redFlag) && SCAM_CASES.some(c => !c.redFlag))
  for (const m of SCAM_CASES.flatMap(c => c.text.match(/[\w-]+\.[a-z]{3,}\b/g) ?? [])) assert.match(m, /\.example$/)
})

test('long articles: complete, the right length, and every citation matches a reference', async () => {
  const usedRefs = new Set<string>(), usedApa = new Set<string>()
  for (const t of TOPICS) {
    if (!t.load) continue
    const a = (await t.load()).default, text = articleText(a).join('\n'), body = text.replace(/\[\d+\]|\[@[\w;-]+\]|\*\*/g, ' ')
    const words = body.split(/\s+/).filter(w => /[\p{L}\p{N}]/u.test(w)).length
    assert.ok(words >= 800 && words <= 1200, `${t.slug}: ${words} words`)
    for (const part of [a.intro, a.why, a.sections, a.examples, a.mistakes, a.tips, a.takeaways, a.faqs]) assert.ok(part.length, t.slug)
    assert.ok(a.refs.length >= 3, `${t.slug}: at least three references`)
    assert.equal(new Set(a.refs.map(r => r.url)).size, a.refs.length, `${t.slug}: no repeated reference`)
    assert.ok(a.refs.every(r => r.org && r.title && r.url.startsWith('https://')), t.slug)
    assert.doesNotMatch(text, /—/, `${t.slug}: no long dashes`)
    if (a.refs[0].apa) {
      // APA guides: [@key] in the text, and an alphabetical list. Both ways must match, in the article itself.
      const keys = (x: string) => [...x.matchAll(/\[@([\w;-]+)\]/g)].flatMap(m => m[1].split(';')), ids = a.refs.map(r => r.apa!.id)
      assert.deepEqual([...new Set(keys(text))].sort(), [...ids].sort(), `${t.slug}: citations and references match`)
      for (const id of keys(JSON.stringify(READING[t.slug]))) assert.ok(ids.includes(id), `${t.slug}: the summary cites ${id}`)
      for (const r of a.refs) usedApa.add(r.apa!.id)
      const names = a.refs.map(r => `${r.apa!.by || r.title} ${r.apa!.year}`.toLowerCase())
      assert.deepEqual(names.map(n => n.split(' ')[0]), names.map(n => n.split(' ')[0]).sort((x, y) => x.localeCompare(y)), `${t.slug}: references in alphabetical order`)
      assert.equal(new Set(a.refs.map(r => `${r.apa!.cite} ${r.apa!.year}`)).size, a.refs.length, `${t.slug}: two sources never look the same in the text`)
      assert.doesNotMatch(text, /\[\d+\]/, t.slug)
      continue
    }
    const cited = [...new Set([...text.matchAll(/\[(\d+)\]/g)].map(m => Number(m[1])))]
    assert.deepEqual([...cited].sort((x, y) => x - y), a.refs.map((_, i) => i + 1), `${t.slug}: citations and references match`)
    assert.deepEqual(cited, a.refs.map((_, i) => i + 1), `${t.slug}: references are numbered in reading order`)
    assert.equal(new Set(a.refs.map(r => r.url)).size, a.refs.length, `${t.slug}: no repeated reference`)
    for (const r of a.refs) { assert.ok(r.org && r.title && r.url.startsWith('https://'), t.slug); usedRefs.add(r.url) }
    assert.doesNotMatch(text, /—/, `${t.slug}: no long dashes`)
  }
  for (const id of SOURCE_IDS) assert.ok(usedApa.has(id), `unused source: ${id}`)
  for (const r of Object.values(R)) assert.ok(usedRefs.has(r.url), `unused reference: ${r.title}`)
})
test('search finds every long article by its everyday words', () => {
  const words: Record<string, string> = { 'ccris-and-ctos': 'ctos', 'paying-off-debt': 'debt', 'ptptn-repayment': 'ptptn repayment', 'first-car-costs': 'road tax', 'car-loans-hire-purchase': 'hire purchase', 'inflation-explained': 'prices', 'compound-interest': 'compound', 'investing-and-risk': 'investing',
    diversification: 'diversification', 'asb-asm-fixed-deposit': 'asb', 'where-to-keep-savings': 'pidm', 'monthly-budget': 'living expenses', 'discounts-and-sales': 'discount', 'lending-and-guarantors': 'guarantor', 'investment-scams': 'ponzi', 'money-mules': 'mule', 'first-job-offer': 'job offer',
    'first-payslip': 'payslip', 'socso-and-eis': 'perkeso', 'pcb-income-tax': 'income tax', 'scholarships-and-aid': 'ptptn', 'renting-first-room': 'deposit rent', 'insurance-and-takaful': 'takaful', 'e-wallets': 'duitnow', 'foreign-exchange': 'money changer', 'side-hustle-pricing': 'side hustle', 'freelancing-malaysia': 'freelance ssm', 'marketplace-rights': 'refund shopee',
    'debit-vs-credit-cards': 'debit card', 'duitnow-explained': 'duitnow wrong', 'personal-loans-moneylenders': 'ah long', 'banking-fees': 'atm fee', 'splitting-bills': 'split bill', 'cost-per-use': 'worth it', 'refunds-and-returns': 'no refund', 'student-travel-budget': 'travel', 'reits-explained': 'reit', 'investment-fees': 'sales charge', 'bonds-and-sukuk': 'sukuk', 'robo-advisors': 'robo', 'part-time-jobs': 'part time', 'freelance-invoices': 'invoice', 'salary-negotiation': 'expected salary', 'student-business': 'small business', 'pidm-explained': 'pidm', 'hospital-bills': 'hospital', 'identity-theft': 'identity', 'financial-paperwork': 'documents' }
  for (const [slug, q] of Object.entries(words)) assert.ok(search(q).slice(0, 5).some(r => r.to === `/decode/${slug}`), `${q} -> ${slug}`)
})
