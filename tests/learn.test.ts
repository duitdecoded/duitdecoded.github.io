/** The learning side: every guide has a complete lesson, nothing is lost, sums are right and progress is safe. */
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { articleText, type Article } from '../src/data/articles/types'
import { LEARN, PARTS, SHELVES, START_HERE } from '../src/data/learn'
import type { Lesson } from '../src/data/lessons/types'
import { simpleTax } from '../src/data/lessons/work'
import { READING } from '../src/data/reading'
import { SCENARIOS } from '../src/data/scenarios'
import { cutWords, WORDS } from '../src/data/terms'
import { CATEGORIES, TOPICS } from '../src/data/topics'
import { flatLoan, grow, loanPayment, payoff } from '../src/lib/calc'
import { cleanLearn, finished, movedTo, progressLine, unfinished } from '../src/lib/learn'
import { partTexts, placeSections } from '../src/lib/lesson'

const all = await Promise.all(TOPICS.map(async t => ({ t, l: await LEARN[t.slug].load(), r: READING[t.slug], a: t.load ? (await t.load()).default as Article : undefined })))
const lesson = (slug: string) => all.find(x => x.t.slug === slug)!.l
const start = (l: Lesson) => Object.fromEntries(l.try!.inputs.map(i => [i.key, i.start]))
const text = (l: Lesson) => [l.hook, l.you.when, l.you.watch, l.you.next, l.action, ...l.notes, ...l.checks.flatMap(c => [c.q, ...c.options, c.why, ...c.notes]), ...(l.try ? [l.try.title, l.try.lead, l.try.note] : []), ...(l.spot ? [l.spot.title, l.spot.after, ...l.spot.lines.flat()] : []), ...(typeof l.decide === 'string' ? [] : [l.decide.setup, l.decide.take, ...l.decide.options.flatMap(o => [o[0], o[1]])])].filter((x): x is string => Boolean(x))

test('every guide has its own complete lesson', () => {
  assert.equal(new Set(all.map(x => x.l)).size, TOPICS.length)
  for (const { t, l, r } of all) {
    assert.ok(l.try || l.spot, `${t.slug}: something to touch`)
    assert.ok(l.checks.length >= 2, `${t.slug}: questions`)
    for (const c of [{ ...r.check, notes: l.notes }, ...l.checks]) {
      assert.equal(c.notes.length, c.options.length, `${t.slug}: ${c.q}`)
      c.notes.forEach((n, i) => assert.equal(Boolean(n), i !== c.answer, `${t.slug}: "${c.options[i]}" needs a reason only when it is wrong`))
      assert.equal(new Set(c.options).size, c.options.length, c.q)
    }
    if (typeof l.decide === 'string') assert.ok(SCENARIOS.some(s => s.id === l.decide), `${t.slug}: story ${l.decide}`)
    else { assert.equal(l.decide.options.length, 3, t.slug); assert.equal(l.decide.options.filter(o => o[2]).length, 1, t.slug) }
    assert.doesNotMatch(text(l).join(' '), /—|undefined|NaN/, t.slug)
  }
})

test('no section of a long article is lost or shown twice', () => {
  for (const { t, l, r, a } of all) {
    if (!a) { assert.ok(!l.see && !l.use, t.slug); continue }
    for (const h of [...(l.see ?? []), ...(l.use ?? [])]) assert.ok(a.sections.some(s => s.h === h), `${t.slug}: no section called "${h}"`)
    const placed = placeSections(a, r, l).flatMap(p => [...p.open, ...p.fold].map(s => s.h))
    assert.deepEqual([...placed].sort(), a.sections.map(s => s.h).sort(), t.slug)
  }
})

test('tappable words exist, come up in their guide, and are cut without changing a letter', () => {
  for (const { t, l, r, a } of all) {
    const body = partTexts(t, r, l, a).flat()
    for (const id of l.terms) {
      const word = WORDS.get(id)
      assert.ok(word, `${t.slug}: ${id}`)
      assert.ok(body.some(x => cutWords(x, [word], new Set()).some(y => typeof y !== 'string')), `${t.slug}: "${id}" never comes up`)
    }
    const words = l.terms.map(id => WORDS.get(id)!)
    for (const x of body) assert.equal(cutWords(x, words, new Set()).map(y => (typeof y === 'string' ? y : y[0])).join(''), x)
  }
})

test('a rate, rule or date in a lesson is also in its guide', () => {
  const numbers = (s: string) => (s.match(/\d[\d,]*(?:\.\d+)?/g) ?? []).map(n => String(Number(n.replace(/,/g, ''))))
  for (const { t, l, r, a } of all) {
    const known = new Set(numbers([t.title, t.short, t.intro, JSON.stringify(r), ...(a ? articleText(a) : [JSON.stringify(t)])].join(' ')))
    for (const x of [l.you.when, l.you.watch, l.you.next, l.action]) for (const n of numbers(x)) assert.ok(known.has(n) || (t.slug === 'emergency-funds' && ['5', '10'].includes(n)) || (t.slug === 'renting-first-room' && n === '3.5'), `${t.slug}: ${n} in "${x}"`)
  }
})

test('calculators open on the same answers as the guides', () => {
  const at = (slug: string, v?: Record<string, number>) => { const l = lesson(slug); return l.try!.run({ ...start(l), ...v }) }
  const big: [string, string][] = [
    ['epf-i-simpan', 'RM2,400'], ['subscriptions', 'RM720'], ['concert-instalments', 'RM600'], ['social-spending', 'RM100'], ['renting-first-room', 'RM2,379'], ['scholarships-and-aid', 'RM26,400'],
    ['first-payslip', '≈ RM2,384'], ['socso-and-eis', 'RM1,600'], ['pcb-income-tax', 'RM0.00'], ['freelancing-malaysia', 'RM0'], ['foreign-exchange', 'RM36.00'],
    ['ccris-and-ctos', '3 of 12'], ['paying-off-debt', '11 months'], ['first-car-costs', 'RM969'], ['car-loans-hire-purchase', '≈ 5.5%'], ['inflation-explained', 'RM60.95'], ['compound-interest', 'RM69,405'], ['investing-and-risk', '+43%'],
    ['diversification', '20%'], ['asb-asm-fixed-deposit', 'RM32.00'], ['where-to-keep-savings', 'RM700'], ['monthly-budget', 'RM100'], ['discounts-and-sales', 'RM39'], ['lending-and-guarantors', 'RM9,000'], ['first-job-offer', 'RM200'],
    ['debit-vs-credit-cards', 'RM45.00'], ['personal-loans-moneylenders', 'RM1,374'], ['banking-fees', 'RM86'], ['splitting-bills', 'RM15.00'], ['cost-per-use', 'RM2.08'], ['student-travel-budget', 'RM990'], ['reits-explained', 'RM35'], ['investment-fees', 'RM10,160'], ['bonds-and-sukuk', 'RM973'], ['robo-advisors', '12.0%'], ['part-time-jobs', 'RM110.00'], ['freelance-invoices', 'RM120'], ['salary-negotiation', 'RM7,566'], ['student-business', '30'], ['pidm-explained', 'RM50,000'], ['hospital-bills', 'RM1,800'],
  ]
  for (const [slug, answer] of big) assert.equal(at(slug).big[0], answer, slug)
  assert.deepEqual(at('budi95-petrol').parts.map(p => p.text), ['10.05 L', '5.93 L'])
  assert.deepEqual(at('foreign-exchange').parts.map(p => p.text), ['RM969.00', 'RM977.79', 'RM1,005.00'])
  assert.deepEqual(at('insurance-and-takaful').parts.map(p => p.text), ['RM500', 'RM400', 'RM8,000'])
  assert.deepEqual(at('side-hustle-pricing').parts.slice(0, 2).map(p => p.value), [175, 30])
  assert.equal(at('credit-cards').big[0], 'RM6.00') // 800 − 200 = 600, × 12% ÷ 12
  assert.equal(at('credit-cards', { paid: 100 }).big[0], 'RM0.00')
  assert.equal(at('emergency-funds').big[0], '30 weeks')
  // Other answers that the guides print
  assert.deepEqual([[3, 3], [3, 10], [4, 3], [5, 10]].map(([rate, years]) => at('bonds-and-sukuk', { rate, years }).big[0]), ['RM1,028', 'RM1,085', 'RM1,000', 'RM923'])
  assert.deepEqual([0.5, 1].map(fee => at('investment-fees', { fee }).big[0]), ['RM2,894', 'RM5,538'])
  assert.equal(at('hospital-bills').parts[0].text, 'RM60')
  assert.equal(at('personal-loans-moneylenders', { loan: 2000, years: 1 }).big[0], 'RM110')
  // PTPTN's own published sum: RM19,432 over 10 years is RM178.13 a month
  assert.deepEqual([at('ptptn-repayment', { owe: 19432 }).big[0], at('ptptn-repayment', { owe: 19432 }).parts[1].text], ['RM178.13', 'RM1,943'])
  // The three people in the tax guide
  assert.equal(simpleTax(4000).tax, 0)
  assert.deepEqual(simpleTax(36000), { epf: 3960, chargeable: 23040, before: 241.2, rebate: 241.2, tax: 0 })
  assert.deepEqual(simpleTax(48000), { epf: 4000, chargeable: 35000, before: 600, rebate: 400, tax: 200 })
})

test('loan, debt and growth sums agree with the textbook formulas', () => {
  for (const [owed, rate, pay] of [[2000, 18, 100], [2000, 18, 200], [5000, 15, 250]]) {
    const i = rate / 1200, n = Math.ceil(-Math.log(1 - (owed * i) / pay) / Math.log(1 + i))
    const last = owed * (1 + i) ** (n - 1) - pay * (((1 + i) ** (n - 1) - 1) / i)
    const r = payoff(owed, rate, pay)
    assert.equal(r.months, n)
    assert.ok(Math.abs(r.interest - (pay * (n - 1) + last * (1 + i) - owed)) < 0.02, `${owed} ${rate} ${pay}`)
  }
  // The table in the debt guide, and a payment that never catches up with the interest
  assert.deepEqual([payoff(2000, 18), payoff(2000, 18, 100), payoff(2000, 18, 200)].map(x => [x.months, Math.round(x.interest)]), [[44, 626], [24, 396], [11, 183]])
  assert.equal(payoff(10000, 18, 150).clears, false)
  for (const [m, y, r] of [[100, 30, 4], [200, 20, 4], [50, 30, 4], [100, 40, 4]]) {
    const i = r / 1200, n = y * 12
    assert.ok(Math.abs(grow(m, y, r).total - (m * ((1 + i) ** n - 1)) / i) < 0.02, `${m} ${y} ${r}`)
  }
  assert.deepEqual(grow(100, 10, 0), { total: 12000, put: 12000, growth: 0 })
  // Belanjawanku's own car loan: RM36,580 at 2.35% flat over 9 years
  assert.deepEqual([flatLoan(36580, 2.35, 9).interest, flatLoan(36580, 2.35, 9).monthly], [7736.67, 410.34])
  // The effective rate gives back the same monthly payment
  for (const [p, f, y] of [[40000, 3, 9], [5000, 1, 1], [120000, 10, 9]]) { const x = flatLoan(p, f, y); assert.ok(Math.abs(loanPayment(p, x.effective, y) - x.monthly) < p / 20000, `${p} ${f} ${y}`) }
  assert.deepEqual([5, 7, 9].map(y => Math.round(loanPayment(40000, 5.5, y))), [764, 575, 470])
})

test('calculators never break, whatever the sliders say', () => {
  for (const { t, l } of all) {
    if (!l.try) continue
    const ends = l.try.inputs.map(i => [i.min ?? 0, i.start, i.max])
    const combos = ends.reduce<number[][]>((acc, e) => acc.flatMap(a => e.map(v => [...a, v])), [[]])
    for (const c of combos) {
      const o = l.try.run(Object.fromEntries(l.try.inputs.map((i, k) => [i.key, c[k]])))
      assert.doesNotMatch([...o.big, ...o.sum, o.say, ...o.parts.map(p => p.text)].join(' '), /NaN|Infinity|undefined|RM-|−RM/, `${t.slug}: ${c}`)
      assert.ok(o.parts.length && o.parts.every(p => Number.isFinite(p.value) && p.value >= 0), `${t.slug}: ${c}`)
      assert.equal(new Set(o.parts.map(p => p.label)).size, o.parts.length, `${t.slug}: ${c}`)
    }
  }
})

test('reading times match the number of words', () => {
  for (const { t, l, r, a } of all) {
    const body = [t.intro, JSON.stringify(Object.values(r)), ...text(l), ...(a ? articleText(a) : t.load ? [] : [...t.example.lines, t.example.note, ...t.remember, ...t.mistakes])].join(' ')
    const words = body.split(/\s+/).length, min = Math.round(words / 200)
    assert.ok(Math.abs(LEARN[t.slug].min - min) <= 1, `${t.slug}: ${words} words, so about ${min} minutes`)
  }
})

test('every guide is on exactly one shelf, its own category', () => {
  assert.deepEqual(SHELVES.map(s => s.name).sort(), [...CATEGORIES].sort())
  assert.deepEqual(SHELVES.flatMap(s => s.guides).sort(), TOPICS.map(t => t.slug).sort())
  for (const s of SHELVES) for (const g of s.guides) assert.equal(TOPICS.find(t => t.slug === g)!.category, s.name, g)
  assert.ok(START_HERE.every(s => LEARN[s].level === 'Beginner'))
})

test('progress: opening saves nothing, finishing stays, damaged data is ignored', () => {
  const slugs = TOPICS.map(t => t.slug)
  let s = movedTo({}, 'subscriptions', 0, 1)
  assert.deepEqual(s, {})
  s = movedTo(s, 'subscriptions', 2, 2)
  s = movedTo(s, 'credit-cards', 1, 3)
  assert.deepEqual(unfinished(s), ['credit-cards', 'subscriptions'])
  assert.equal(progressLine(s.subscriptions), 'Part 3 of 4')
  s = finished(s, 'subscriptions', 2, 3, '2027-01-01', 4)
  assert.deepEqual(unfinished(s), ['credit-cards'])
  s = finished(movedTo(s, 'subscriptions', 0, 5), 'subscriptions', 1, 3, '2027-02-01', 6)
  assert.equal(s.subscriptions.done, '2027-01-01')
  assert.equal(progressLine(s.subscriptions), 'Finished ✓ 2 of 3 right')
  assert.deepEqual(cleanLearn(JSON.parse(JSON.stringify(s)), slugs), s)
  assert.deepEqual(cleanLearn({ subscriptions: { part: PARTS.length }, nope: { part: 1 }, 'credit-cards': null, 'e-wallets': { part: 1, right: 9, of: 3, done: 'x' } }, slugs), { 'e-wallets': { part: 1, at: 0 } })
  for (const bad of [null, 3, 'x', []]) assert.deepEqual(cleanLearn(bad, slugs), {})
})
