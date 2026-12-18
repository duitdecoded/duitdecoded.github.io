import { test } from 'node:test'
import assert from 'node:assert/strict'
import { realityCheck, type RealityInput } from '../src/lib/reality.ts'

const base: RealityInput = { income: 800, savings: 500, essentials: 450, commitments: 0, price: 1200, method: 'instalments', months: 6, fees: 0 }

test('instalments: RM1,200 phone over 6 months', () => {
  const r = realityCheck(base)
  assert.equal(r.available, 350)
  assert.equal(r.totalCost, 1200)
  assert.equal(r.monthlyPayment, 200)
  assert.equal(r.leftThisMonth, 150)
  assert.equal(r.savingsAfter, 500)
  assert.equal(r.shareOfIncome, 25)
  assert.equal(r.timeline.length, 7) // 6 payment months + 1 after
  assert.deepEqual(r.timeline[0], { month: 1, payment: 200, left: 150 })
  assert.deepEqual(r.timeline[6], { month: 7, payment: 0, left: 350 })
  assert.deepEqual(r.saveFirst, { monthly: 200, months: 6, total: 1200, feesAvoided: 0 })
  assert.ok(r.notes.some(n => n.text.startsWith('Check the full repayment amount')))
  assert.ok(r.notes.some(n => n.text.startsWith('Saving first may give you more flexibility')))
})

test('instalments with fees and existing commitments', () => {
  const r = realityCheck({ ...base, commitments: 100, fees: 60 })
  assert.equal(r.available, 250)
  assert.equal(r.totalCost, 1260)
  assert.equal(r.monthlyPayment, 210)
  assert.equal(r.leftThisMonth, 40)
  assert.equal(r.shareOfIncome, 38.75)
  assert.equal(r.saveFirst.months, 6) // 1200 / 210 = 5.7 → 6
  assert.equal(r.saveFirst.feesAvoided, 60)
  assert.ok(r.notes.some(n => n.text === 'This purchase could leave you with very little money for the rest of the month.'))
  assert.ok(r.notes.some(n => n.text.startsWith('You have existing commitments to consider')))
})

test('pay in full from this month: over budget', () => {
  const r = realityCheck({ ...base, method: 'income', price: 400 })
  assert.equal(r.monthlyPayment, 400)
  assert.equal(r.leftThisMonth, -50)
  assert.equal(r.timeline.length, 2)
  assert.ok(r.notes.some(n => n.tone === 'warn' && n.text.includes('RM50.00 more than you have left')))
  assert.equal(r.saveFirst.monthly, 350)
  assert.equal(r.saveFirst.months, 2)
})

test('pay from savings: shortfall and buffer warnings', () => {
  const short = realityCheck({ ...base, method: 'savings', price: 600 })
  assert.equal(short.savingsAfter, -100)
  assert.equal(short.monthlyPayment, 0)
  assert.equal(short.leftThisMonth, 350)
  assert.ok(short.notes.some(n => n.text.includes('You’d be RM100.00 short')))
  const buffer = realityCheck({ ...base, method: 'savings', price: 200 })
  assert.equal(buffer.savingsAfter, 300)
  assert.ok(buffer.notes.some(n => n.text.startsWith('Paying from savings would leave less than one month')))
})

test('comfortable purchase gets a neutral, non-judgemental note', () => {
  const r = realityCheck({ ...base, method: 'income', price: 50 })
  assert.equal(r.leftThisMonth, 300)
  assert.deepEqual(r.notes.map(n => n.tone), ['good'])
})

test('no income: asks for income, never divides by zero', () => {
  const r = realityCheck({ ...base, income: 0, essentials: 0 })
  assert.equal(r.shareOfIncome, 0)
  assert.ok(r.notes[0].text.startsWith('Add your monthly allowance'))
  assert.ok(r.notes.every(n => !/irresponsible|bad with money/i.test(n.text)))
})

test('essentials and commitments exceed income', () => {
  const r = realityCheck({ ...base, essentials: 900 })
  assert.equal(r.available, -100)
  assert.ok(r.notes.some(n => n.text.startsWith('Your essential expenses and existing commitments already use all')))
  assert.equal(r.saveFirst.months, 6) // instalment-sized saving still shown
})

test('savings shortfall does not show a negative savings trade-off', () => {
  const r = realityCheck({ ...base, method: 'savings', price: 600 })
  assert.ok(r.tradeOffs.every(t => !t.includes('drop from')))
})
