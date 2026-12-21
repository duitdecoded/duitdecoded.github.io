import { test } from 'node:test'
import assert from 'node:assert/strict'
import { cleanDashboard, emptyMonth, shiftMonth, summarise, trimSpending } from '../src/lib/money.ts'
import { addMonths, cleanGoals, finishDate, isDate, planGoal, wholeMonths } from '../src/lib/goals.ts'
import { EMPTY_PROGRESS, cleanProgress, earnedNow, progressOf, spent, weekKey, weeklyFor, withBadges, type Progress } from '../src/lib/challenges.ts'
import { CHALLENGES, SCAM_CASES, WEEKLY } from '../src/data/challenges.ts'
import { epf } from '../src/lib/calc.ts'

test('EPF: RM1,000 a month for 10 years is RM120,000; growth is kept separate', () => {
  const r = epf(1000, 10, 5)
  assert.equal(r.totalContributions, 120_000)
  // Independent check: month-by-month simple in-year interest, credited yearly
  let bal = 0
  for (let y = 0; y < 10; y++) { let interest = bal * 0.05; for (let m = 1; m <= 12; m++) interest += 1000 * 0.05 * (12 - m) / 12; bal += 12_000 + interest }
  assert.ok(Math.abs(r.projected! - bal) < 0.01)
  assert.equal(epf(1000, 10, null).projected, null)
})

test('dashboard: totals, balance and savings rate', () => {
  const m = emptyMonth()
  Object.assign(m, { allowance: '600', partTime: '1,200.50', saved: '150', target: '300' })
  m.lines[0].amount = '350'; m.lines[3].amount = '400'; m.lines[4].amount = 'abc'
  const s = summarise(m)
  assert.deepEqual([s.income, s.fixed, s.variable, s.expenses, s.saved, s.left, s.targetPct], [1800.5, 350, 400, 750, 150, 900.5, 50])
  assert.ok(Math.abs(s.savingsPct - 8.331) < 0.001)
  assert.equal(summarise(emptyMonth()).savingsPct, 0)
  assert.equal(summarise(emptyMonth()).targetPct, null)
  assert.deepEqual(trimSpending(400, 10), { perMonth: 40, perSemester: 160, perYear: 480 })
  assert.equal(shiftMonth('2026-12', 1), '2027-01')
  assert.equal(shiftMonth('2026-01', -1), '2025-12')
})

test('dashboard: damaged saved data is ignored', () => {
  for (const bad of [null, 5, 'x', [], { months: 3 }, { months: { nope: {} } }]) assert.deepEqual(cleanDashboard(bad), { months: {} })
  assert.deepEqual(cleanDashboard({ months: { '2026-12': { allowance: 5, lines: [{ id: 1 }, null] } } }).months['2026-12'], { allowance: '', partTime: '', internship: '', saved: '', target: '', lines: [] })
})

test('goals: monthly and weekly amounts always reach the target', () => {
  const p = planGoal({ target: 3000, saved: 600, date: '2027-06-21' }, '2026-12-21')
  assert.deepEqual([p.remaining, p.pct, p.days, p.months, p.weeks, p.monthly, p.weekly, p.status], [2400, 20, 182, 6, 26, 400, 92.31, 'active'])
  for (const [target, date] of [[1000, '2027-03-21'], [99.99, '2026-12-25'], [4321.1, '2028-01-31']] as const) {
    const x = planGoal({ target, saved: 0, date }, '2026-12-21')
    assert.ok(x.monthly * x.months >= target - 1e-6 && x.weekly * x.weeks >= target - 1e-6, String(target))
  }
  assert.equal(planGoal({ target: 100, saved: 120, date: '2027-01-01' }, '2026-12-21').status, 'done')
  assert.equal(planGoal({ target: 100, saved: 120, date: '2027-01-01' }, '2026-12-21').pct, 100)
  assert.equal(planGoal({ target: 100, saved: 0, date: '2026-12-21' }, '2026-12-21').status, 'late')
})

test('goals: dates at month ends and what-if finish dates', () => {
  assert.equal(addMonths('2027-01-31', 1), '2027-02-28')
  assert.equal(wholeMonths('2027-01-31', '2027-02-28'), 1)
  assert.equal(wholeMonths('2027-01-15', '2027-03-14'), 1)
  assert.ok(!isDate('2027-02-30') && isDate('2028-02-29'))
  assert.deepEqual(finishDate(1000, 300, '2026-12-21'), { months: 4, date: '2027-04-21' })
  assert.equal(finishDate(1000, 0, '2026-12-21'), null)
  assert.deepEqual(cleanGoals([{ id: 'a', name: 'X', target: -5, date: '2027-01-01' }, null, 'x']), [])
})

test('challenges: progress, badges and weekly rotation', () => {
  const c = CHALLENGES[0]
  let p: Progress = { ...EMPTY_PROGRESS, ticks: { [c.id]: ['plan', 'not-a-step'] } }
  assert.deepEqual(progressOf(c, p), { done: 1, total: 5, state: 'started' })
  assert.deepEqual(earnedNow(p), ['first-step'])
  p = { ...p, ticks: Object.fromEntries(CHALLENGES.map(x => [x.id, x.steps.map(s => s.id)])), scam: Object.fromEntries(SCAM_CASES.map(s => [s.id, true])), weeks: ['2026-W49', '2026-W50', '2026-W51', '2026-W52'] }
  p = withBadges(p)
  assert.equal(p.badges.length, 9)
  assert.equal(withBadges({ ...p, ticks: {} }).badges.length, 9, 'badges stay after a restart')
  assert.equal(spent({ ...p, log: [{ id: '1', label: '', amount: 12.1 }, { id: '2', label: '', amount: 7.2 }] }), 19.3)
  assert.equal(weekKey(new Date(2026, 11, 21)), '2026-W52')
  assert.equal(weekKey(new Date(2027, 0, 1)), '2026-W53')
  assert.notEqual(weeklyFor(new Date(2026, 11, 20)).id, weeklyFor(new Date(2026, 11, 21)).id) // Sunday → Monday
  assert.equal(weeklyFor(new Date(2026, 11, 21)).id, weeklyFor(new Date(2026, 11, 27)).id)
  assert.equal(new Set(WEEKLY.map(w => w.id)).size, WEEKLY.length)
  assert.deepEqual(cleanProgress({ ticks: 4, log: [{}], badges: ['fake'] }), EMPTY_PROGRESS)
})
