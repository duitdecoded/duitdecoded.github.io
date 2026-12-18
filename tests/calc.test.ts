import { test } from 'node:test'
import assert from 'node:assert/strict'
import { budget, epf, instalment, saveFirst, subscriptions } from '../src/lib/calc.ts'
import { parseAmount, rm } from '../src/lib/format.ts'

test('budget: totals, remaining balance and savings %', () => {
  const r = budget({ allowance: 500, partTime: 300, food: 250, transport: 80, phone: 30, subscriptions: 20, education: 40, other: 60, savings: 100 })
  assert.equal(r.totalIncome, 800)
  assert.equal(r.totalExpenses, 480)
  assert.equal(r.remaining, 220)
  assert.equal(r.savingsPct, 12.5)
  const shares = r.breakdown.reduce((a, b) => a + b.share, 0)
  assert.ok(Math.abs(shares - 1) < 1e-9, 'shares add up to 100%')
})

test('budget: overspending gives a negative balance; zero income gives 0% savings', () => {
  assert.equal(budget({ allowance: 400, partTime: 0, food: 300, transport: 100, phone: 30, subscriptions: 0, education: 0, other: 0, savings: 50 }).remaining, -80)
  const z = budget({ allowance: 0, partTime: 0, food: 0, transport: 0, phone: 0, subscriptions: 0, education: 0, other: 0, savings: 0 })
  assert.equal(z.savingsPct, 0)
  assert.equal(z.remaining, 0)
})

test('instalment: RM600 over 6 months without fees', () => {
  const r = instalment(600, 6, 0)
  assert.deepEqual([r.monthly, r.totalRepayment, r.extraCost], [100, 600, 0])
})

test('instalment: fees raise the total but splitting does not reduce it', () => {
  const r = instalment(600, 6, 18)
  assert.equal(r.totalRepayment, 618)
  assert.equal(r.extraCost, 18)
  assert.equal(r.monthly, 103)
  assert.equal(instalment(600, 3, 0).totalRepayment, instalment(600, 12, 0).totalRepayment)
})

test('instalment: invalid months return zeros', () => {
  assert.equal(instalment(600, 0, 0).monthly, 0)
})

test('epf: RM20 × 10 years = RM2,400 before dividends', () => {
  const r = epf(20, 10, null)
  assert.equal(r.totalContributions, 2400)
  assert.equal(r.projected, null)
  assert.equal(r.yearly.length, 10)
  assert.equal(r.yearly[9].contributions, 2400)
})

test('epf: optional illustration is above contributions for a positive rate and equal at 0%', () => {
  assert.ok(epf(20, 10, 3).projected! > 2400)
  assert.equal(epf(20, 10, 0).projected, 2400)
})

test('subscriptions: four RM15 plans', () => {
  const r = subscriptions([15, 15, 15, 15].map((price, i) => ({ name: `S${i}`, price })))
  assert.deepEqual([r.count, r.monthly, r.annual, r.threeYears], [4, 60, 720, 2160])
})

test('subscriptions: decimal prices round correctly', () => {
  const r = subscriptions([{ name: 'A', price: 14.9 }, { name: 'B', price: 0.1 }])
  assert.equal(r.monthly, 15)
  assert.equal(r.annual, 180)
})

test('parseAmount handles empty, commas and invalid input', () => {
  assert.equal(parseAmount(''), 0)
  assert.equal(parseAmount('1,200.50'), 1200.5)
  assert.ok(Number.isNaN(parseAmount('abc')))
  assert.ok(Number.isNaN(parseAmount('-5')))
})

test('rm formats ringgit', () => {
  assert.match(rm(1234.5), /RM\s?1,234\.50/)
})

test('budget: internship income, essentials and other spending are grouped', () => {
  const r = budget({ allowance: 500, partTime: 0, internship: 800, housing: 400, food: 300, transport: 100, phone: 40, education: 60, subscriptions: 30, other: 120, savings: 150 })
  assert.equal(r.totalIncome, 1300)
  assert.equal(r.essentials, 900)
  assert.equal(r.otherSpending, 150)
  assert.equal(r.totalExpenses, 1050)
  assert.equal(r.remaining, 100)
  assert.ok(Math.abs(r.savingsPct - 11.538) < 0.01)
})

test('save first: same monthly amount, no fees', () => {
  assert.deepEqual(saveFirst(600, 6, 0), { monthsToSave: 6, totalSaveFirst: 600, feesAvoided: 0 })
  const r = saveFirst(600, 6, 30) // instalment RM105/month; saving RM105/month reaches RM600 in 6 months
  assert.equal(r.monthsToSave, 6)
  assert.equal(r.feesAvoided, 30)
  assert.equal(saveFirst(1200, 12, 120).monthsToSave, 11) // RM110/month → 10.9 months → 11
  assert.equal(saveFirst(0, 6, 0).monthsToSave, 0)
})

import { rm0 } from '../src/lib/format.ts'
test('negative amounts format as −RM', () => {
  assert.equal(rm(-110), '−RM110.00')
  assert.equal(rm(0), 'RM0.00')
  assert.equal(rm0(-1200), '−RM1,200')
})
