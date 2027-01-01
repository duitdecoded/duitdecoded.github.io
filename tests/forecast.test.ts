/** Money Forecast. Expected amounts are worked out by hand in the comments. */
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { addDays, cleanSettings, EMPTY_SETTINGS, forecast, leftover, needsBasis, occurrences, pending, readPattern, type Bill, type Forecast, type Income, type Input } from '../src/lib/forecast.ts'
import { assumptions, goalNeed, insights, warnings } from '../src/lib/forecast-words.ts'
import { cleanDashboard, emptyMonth, isBlank, logSpend, summarise, unlogSpend, type Dashboard, type Line, type Month, type Spend } from '../src/lib/money.ts'
import { copyMonth } from '../src/lib/spending.ts'

const TODAY = '2027-01-10' // a Sunday
const month = (amounts: Record<string, string | Partial<Line>>, more: Partial<Month> = {}): Month => {
  const m: Month = { ...emptyMonth(), ...more }
  for (const [id, v] of Object.entries(amounts)) {
    const patch = typeof v === 'string' ? { amount: v } : v, at = m.lines.find(l => l.id === id)
    if (at) Object.assign(at, patch)
    else m.lines.push({ id, kind: 'variable', label: id, amount: '', ...patch })
  }
  return m
}
const jan = (m: Month, more: Record<string, Month> = {}): Dashboard => ({ months: { '2027-01': m, ...more } })
const pay = (p: Partial<Income> = {}): Income => ({ id: 'a', source: 'allowance', amount: 900, date: '2027-01-25', repeat: 'month', inTotal: false, ...p })
const bill = (p: Partial<Bill> = {}): Bill => ({ id: 'b', label: 'Concert', amount: 200, date: '2027-01-15', ...p })
const run = (p: Partial<Input> & { data: Dashboard }): Forecast => {
  const r = forecast({ settings: EMPTY_SETTINGS, today: TODAY, period: '14', ...p })
  assert.ok(r.ready, 'forecast should be ready')
  // The parts must always add up to the answer, and the chart must end on it.
  assert.ok(Math.abs(r.now + r.income - r.payments - r.spending - r.tried - r.balance) < 0.006)
  assert.ok(Math.abs(r.points.at(-1)!.balance - r.balance) < 0.011)
  return r
}
/** The same amount on Food every day, ending yesterday. */
const food = (days: number, each: number | ((i: number) => number), line = 'food'): Spend[] => Array.from({ length: days }, (_, i) => ({ id: `${line}${i}`, line, date: addDays(TODAY, i - days), amount: typeof each === 'number' ? each : each(i) }))
/** Puts purchases into the right months, the same way the app does. */
const withLog = (d: Dashboard, es: Spend[]): Dashboard => es.reduce((a, e) => { const k = e.date.slice(0, 7); return { months: { ...a.months, [k]: logSpend(a.months[k] ?? emptyMonth(), e) } } }, d)

test('1. regular monthly allowance: lasts until the day before it arrives', () => {
  // 900 typed, 9 days of Food at 10 → 810 left. Next allowance 25 Feb... here 25 Jan, extra to what is typed.
  const data = withLog(jan(month({}, { allowance: '900' })), food(9, 10))
  const f = run({ data, settings: { ...EMPTY_SETTINGS, incomes: [pay()] }, period: 'income' })
  assert.deepEqual([f.now, f.end, f.days, f.spending, f.balance, f.income], [810, '2027-01-24', 14, 140, 670, 0])
  assert.equal(f.nextIncome, '2027-01-25')
  // End of the month: 21 days of 10, and the allowance arrives.
  const e = run({ data, settings: { ...EMPTY_SETTINGS, incomes: [pay()] }, period: 'month' })
  assert.deepEqual([e.end, e.income, e.spending, e.balance], ['2027-01-31', 900, 210, 1500])
})

test('2. weekly and fortnightly income: every payday in the period, once each', () => {
  const data = jan(month({}, { allowance: '300' }))
  const at = (repeat: Income['repeat']) => run({ data, settings: { ...EMPTY_SETTINGS, incomes: [pay({ source: 'partTime', amount: 120, date: '2027-01-08', repeat })] } })
  assert.deepEqual(at('week').events.map(e => e.date), ['2027-01-15', '2027-01-22'])
  assert.equal(at('week').balance, 540)
  assert.deepEqual(at('fortnight').events.map(e => e.date), ['2027-01-22'])
})

test('3. irregular income: one-off amounts count on their own dates, never as a habit', () => {
  const incomes = [pay({ id: 'x', amount: 150, date: '2027-01-12', repeat: 'once' }), pay({ id: 'y', amount: 75.5, date: '2027-01-30', repeat: 'once' })]
  const data = jan(month({}, { allowance: '100' }))
  assert.equal(run({ data, settings: { ...EMPTY_SETTINGS, incomes } }).income, 150)
  assert.equal(run({ data, settings: { ...EMPTY_SETTINGS, incomes }, period: 'month' }).income, 225.5)
  assert.deepEqual(occurrences(incomes[0], '2027-01-01', '2028-01-01'), ['2027-01-12'])
})

test('4. BNPL: already in My Money’s balance, so it is not taken twice, and it stops after the last payment', () => {
  const m = month({ subs: { amount: '80', type: 'bnpl', remaining: '2', due: '13' } }, { allowance: '500' })
  const f = run({ data: jan(m), period: '7' })
  // My Money shows 420. The 80 is still in hand until the 13th.
  assert.deepEqual([summarise(m).left, f.now, f.payments, f.balance], [420, 500, 80, 420])
  assert.ok(f.events[0].instalment)
  const soon = insights(f, [])[0]
  assert.match(soon.title, /in 3 days/); assert.match(soon.what, /RM80 instalment on 13 Jan/)
  // Two payments left: January and February. Nothing in March.
  const long = run({ data: jan(m), settings: { ...EMPTY_SETTINGS, incomes: [pay({ date: '2027-04-01', repeat: 'once' })] }, period: 'income' })
  assert.deepEqual(long.events.map(e => e.date), ['2027-01-13', '2027-02-13'])
  // Marked as paid: nothing left to pay, same end.
  const paid = structuredClone(m); paid.lines.find(l => l.id === 'subs')!.paid = '1'
  assert.deepEqual([run({ data: jan(paid), period: '7' }).now, run({ data: jan(paid), period: '7' }).balance], [420, 420])
})

test('5. recurring subscription: this month’s is past, next month’s is expected', () => {
  const data = jan(month({ subs: { amount: '15.90', type: 'subscription', due: '5' } }, { allowance: '500' }))
  const f = run({ data, settings: { ...EMPTY_SETTINGS, incomes: [pay({ date: '2027-02-10' })] }, period: 'income' })
  assert.equal(f.now, 484.1)
  assert.deepEqual(f.events.map(e => [e.date, e.amount, e.certainty]), [['2027-02-05', 15.9, 'repeat']])
  assert.equal(f.balance, 468.2)
})

test('6. one large purchase lowers the balance but not the daily habit', () => {
  const data = withLog(jan(month({}, { allowance: '2000' }), { '2026-12': month({}, { allowance: '900' }) }), [...food(20, 10), { id: 'tv', line: 'fun', date: '2027-01-08', amount: 700 }])
  const p = readPattern(data, TODAY)
  assert.deepEqual(p.oneOffs.map(o => o.amount), [700])
  assert.ok(Math.abs(p.perDay! - 10) < 1e-9)
  // 2000 − 9 January days of 10 − 700
  assert.equal(run({ data }).now, 1210)
  // Something big that keeps coming back, like a weekly shop, is a habit and stays in.
  const shop = food(28, i => (i % 7 === 0 ? 80 : 8))
  assert.equal(readPattern(withLog(jan(month({}, { allowance: '900' })), shop), TODAY).oneOffs.length, 0)
})

test('7. no history: says so instead of inventing a number', () => {
  const r = forecast({ data: { months: {} }, settings: EMPTY_SETTINGS, today: TODAY, period: '7' })
  assert.deepEqual(r, { ready: false, why: 'no-money' })
  const f = run({ data: jan(month({}, { allowance: '500' })) })
  assert.deepEqual([f.rate.from, f.rate.perDay, f.spending, f.balance, f.maturity], ['none', null, 0, 500, 'limited'])
  assert.ok(f.gaps.includes('no-estimate'))
  assert.deepEqual([warnings(f, 0), insights(f, [])], [[], []])
})

test('8. short history: limited, early, developing, then established', () => {
  const at = (n: number) => run({ data: withLog(jan(month({}, { allowance: '5000' }), { '2026-12': month({}, { allowance: '900' }) }), food(n, 12)) })
  assert.equal(at(2).rate.from, 'none')
  assert.deepEqual([at(4).rate.from, at(4).maturity], ['few', 'limited'])
  assert.deepEqual([6, 7, 13, 14, 29, 30].map(n => at(n).maturity), ['limited', 'early', 'early', 'developing', 'developing', 'established'])
  assert.deepEqual([at(7).pattern.days, at(7).pattern.last], [7, '2027-01-09'])
  // A weak history never causes a serious warning.
  const poor = run({ data: withLog(jan(month({}, { allowance: '60' })), food(4, 12)) })
  assert.ok(poor.runsOut); assert.deepEqual(warnings(poor, 0).map(w => w.level), ['low'])
})

test('9. negative projection: when it runs out, how short, and the daily amount that would last', () => {
  // 200 − 9×10 = 110 left. 10 a day plus 50 on the 15th: day 7 (17 Jan) goes below zero.
  const data = withLog(jan(month({}, { allowance: '200' })), food(9, 10))
  const f = run({ data, settings: { ...EMPTY_SETTINGS, incomes: [pay()], bills: [bill({ amount: 50 }), bill({ id: 'c', label: 'Phone', amount: 20, date: '2027-01-20' })] }, period: 'income' })
  assert.equal(f.now, 110)
  assert.equal(f.runsOut, '2027-01-17')
  assert.equal(f.balance, -100) // 110 − 70 − 140
  assert.deepEqual(f.atRisk.map(e => e.label), ['Phone'])
  assert.equal(f.perDay, 2.85) // (110 − 70) / 14, rounded down
  const [w] = warnings(f, 0)
  assert.equal(w.level, 'moderate'); assert.match(w.what, /around 17 Jan/); assert.match(w.why, /Phone/); assert.ok(w.data && w.consider)
  // Confirmed payments alone are too much: serious.
  const h = run({ data, settings: { ...EMPTY_SETTINGS, incomes: [pay()], bills: [bill({ amount: 300 })] }, period: 'income' })
  assert.equal(h.knownShort, '2027-01-15'); assert.equal(warnings(h, 0)[0].level, 'high')
  // Already overspent in My Money.
  const n = run({ data: jan(month({ rent: '300' }, { allowance: '200' })) })
  assert.deepEqual([n.now, n.runsOut, n.perDay], [-100, TODAY, 0])
})

test('10. delayed allowance: more days to cover, and it can fall outside the period', () => {
  const data = withLog(jan(month({}, { allowance: '900' })), food(9, 10)), settings = { ...EMPTY_SETTINGS, incomes: [pay()] }
  const f = run({ data, settings, period: 'income', what: { delay: 5 } })
  assert.deepEqual([f.end, f.days, f.balance, f.now], ['2027-01-29', 19, 620, 810])
  assert.equal(run({ data, settings, period: 'month', what: { delay: 7 } }).income, 0)
  // Only the next one is late: weekly pay after it keeps its dates.
  const w = run({ data, settings: { ...EMPTY_SETTINGS, incomes: [pay({ amount: 50, date: '2027-01-12', repeat: 'week' })] }, what: { delay: 2 } })
  assert.deepEqual(w.events.map(e => e.date), ['2027-01-14', '2027-01-19'])
})

test('11 and 12. saving more, spending, cutting back and an extra payment change only the trial', () => {
  const data = withLog(jan(month({}, { allowance: '900' })), food(9, 10)), base = run({ data })
  const diff = (what: Input['what']) => Math.round((run({ data, what }).balance - base.balance) * 100) / 100
  assert.equal(diff({ save: 50 }), -50)
  assert.equal(diff({ spend: 100 }), -100)
  assert.equal(diff({ cutWeekly: 35 }), 70) // half of 10 a day for 14 days
  assert.equal(diff({ cutWeekly: 9999 }), 140) // never below zero spending
  assert.equal(diff({ bill: { amount: 30, date: '2027-01-20' } }), -30)
  assert.equal(diff({ bill: { amount: 30, date: '2027-03-20' } }), 0)
  assert.equal(diff({ spend: 100, save: 50, cutWeekly: 35 }), -80)
  assert.deepEqual(run({ data }), base)
})

test('13. nothing is counted twice', () => {
  const data = jan(month({ rent: { amount: '300', due: '20' } }, { allowance: '900' }))
  // January’s allowance is typed but arrives on the 25th: not spendable yet, and not added on top.
  const f = run({ data, settings: { ...EMPTY_SETTINGS, incomes: [pay({ inTotal: true })] }, period: 'month' })
  assert.deepEqual([f.now, f.income, f.payments, f.balance], [0, 900, 300, 600])
  assert.equal(f.balance, summarise(data.months['2027-01']).left)
  // The same rent added again as an upcoming payment, and the same income added twice.
  const d = run({ data, settings: { ...EMPTY_SETTINGS, incomes: [pay(), pay({ id: 'again' })], bills: [bill({ label: 'rent or  hostel', amount: 300, date: '2027-01-20' }), bill(), bill({ id: 'b2' })] }, period: 'month' })
  assert.deepEqual([d.payments, d.income], [500, 900])
  assert.deepEqual(d.duplicates.sort(), ['Allowance', 'Concert', 'rent or  hostel'])
  // Undated rent: My Money took it off already.
  const u = run({ data: jan(month({ rent: '300' }, { allowance: '900' })) })
  assert.deepEqual([u.now, u.payments, u.balance], [600, 0, 600])
  // The same purchase id can’t be logged or read twice.
  const m = month({}, { allowance: '900' }), e: Spend = { id: 's', line: 'food', date: TODAY, amount: 12.5 }
  const once = logSpend(m, e)
  assert.equal(logSpend(once, e), once)
  assert.equal(cleanDashboard(jan({ ...once, log: [e, e] })).months['2027-01'].log!.length, 1)
  assert.equal(unlogSpend(once, 's').lines.find(l => l.id === 'food')!.amount, '0')
})

test('14. month ends, leap years and short months', () => {
  const m31 = pay({ date: '2027-01-31' })
  assert.deepEqual(occurrences(m31, '2027-01-01', '2027-04-30'), ['2027-01-31', '2027-02-28', '2027-03-31', '2027-04-30'])
  assert.equal(addDays('2028-02-28', 1), '2028-02-29'); assert.equal(addDays('2026-12-31', 1), '2027-01-01')
  // Rent on the 31st is paid on 28 February, and the year can change.
  const feb = forecast({ data: { months: { '2027-02': month({ rent: { amount: '300', due: '31' } }, { allowance: '900' }) } }, settings: EMPTY_SETTINGS, today: '2027-02-20', period: '14' })
  assert.ok(feb.ready); assert.deepEqual(feb.events.map(e => e.date), ['2027-02-28'])
  const dec = forecast({ data: { months: { '2026-12': month({ rent: { amount: '300', due: '2' } }, { allowance: '900' }) } }, settings: EMPTY_SETTINGS, today: '2026-12-28', period: '7' })
  assert.ok(dec.ready); assert.deepEqual([dec.end, dec.events[0].date, dec.balance], ['2027-01-04', '2027-01-02', 300])
  // No income date: a shortage in the next month is only a reminder.
  const low = forecast({ data: { months: { '2026-12': month({ rent: { amount: '600', due: '2' } }, { allowance: '900' }) } }, settings: EMPTY_SETTINGS, today: '2026-12-28', period: '7' })
  assert.ok(low.ready); assert.equal(warnings(low, 0)[0].level, 'low')
  const last = forecast({ data: jan(month({}, { allowance: '900' })), settings: EMPTY_SETTINGS, today: '2027-01-31', period: 'month' })
  assert.ok(last.ready); assert.deepEqual([last.days, last.balance, last.perDay], [0, 900, null])
})

test('15. missing details: asked for, never guessed silently', () => {
  assert.deepEqual(forecast({ data: jan(month({}, { allowance: '900' })), settings: EMPTY_SETTINGS, today: TODAY, period: 'income' }), { ready: false, why: 'no-income-date' })
  // February not filled in: January’s rent is expected again, and flagged.
  const data: Dashboard = { months: { '2027-01': month({ rent: { amount: '300', due: '5' }, phone: '40' }, { allowance: '900' }), '2027-02': { ...emptyMonth(), carry: '560' } } }
  const f = forecast({ data, settings: EMPTY_SETTINGS, today: '2027-02-02', period: '7' })
  assert.ok(f.ready)
  assert.deepEqual([f.now, f.payments, f.balance], [560, 340, 220])
  assert.ok(f.events.every(e => e.certainty === 'guess')); assert.ok(f.gaps.includes('last-month')); assert.ok(f.gaps.includes('undated'))
  assert.equal(warnings(f, 0).at(-1)!.id, 'guess')
  // Typing 0 means it isn’t paid any more.
  data.months['2027-02'].lines.find(l => l.id === 'phone')!.amount = '0'
  const g = forecast({ data, settings: EMPTY_SETTINGS, today: '2027-02-02', period: '7' })
  assert.ok(g.ready); assert.equal(g.payments, 300)
  assert.deepEqual([cleanSettings(null), cleanSettings({ incomes: [{ id: 'x', amount: -1, date: '2027-01-01' }, 7], bills: 'no', weekly: 5 })], [EMPTY_SETTINGS, EMPTY_SETTINGS])
})

test('spent so far or a plan: asked, and worked out differently', () => {
  const typed = month({ food: '310' }, { allowance: '900' })
  assert.ok(needsBasis(typed)); assert.ok(run({ data: jan(typed) }).gaps.includes('basis'))
  // So far: 590 in hand, and 31 a day from 310 over 10 days.
  const so = run({ data: jan({ ...typed, basis: 'sofar' }) })
  assert.deepEqual([so.now, so.rate.from, so.spending], [590, 'month', 434])
  // Plan: 10 a day. 21 of 31 days are still to come, so 210 of it is still in hand.
  const plan = run({ data: jan({ ...typed, basis: 'plan' }), period: 'month' })
  assert.deepEqual([plan.now, plan.spending, plan.balance], [800, 210, 590])
  // Logged purchases are part of a plan, not extra.
  const l = logSpend({ ...typed, basis: 'plan' }, { id: 's', line: 'food', date: TODAY, amount: 50 })
  assert.equal(l.lines.find(x => x.id === 'food')!.amount, '310')
  assert.equal(run({ data: jan(l), period: 'month' }).now, 850)
  // With an unanswered question, nothing serious is claimed.
  const risky = run({ data: jan(month({ food: '310' }, { allowance: '200' })) })
  assert.equal(warnings(risky, 0)[0].level, 'low')
  assert.ok(!needsBasis(withLog(jan(month({}, { allowance: '900' })), food(3, 10)).months['2027-01']))
})

test('history: silences are left out, trends count but are limited', () => {
  const es = [...food(5, 10).map(e => ({ ...e, id: `o${e.id}`, date: addDays(e.date, -25) })), ...food(7, 10)]
  const p = readPattern(withLog({ months: {} }, es), TODAY)
  assert.equal(p.days, 12); assert.ok(Math.abs(p.perDay! - 10) < 1e-9)
  // 28 days: 10 a day, then 30 a day in the last 14 → plain 20, recent 30 (limit 30) → 26.
  assert.ok(Math.abs(readPattern(withLog({ months: {} }, food(28, i => (i < 14 ? 10 : 30))), TODAY).perDay! - 26) < 1e-9)
  // Recent is capped at 1.5 times: 0 then 40 → plain 20, recent 30 → 26 as well.
  assert.ok(readPattern(withLog({ months: {} }, food(28, i => (i < 14 ? 1 : 40))), TODAY).perDay! < 26.7)
  const c = readPattern(withLog({ months: {} }, food(21, i => (i < 14 ? 10 : 15))), TODAY).change!
  assert.deepEqual(c, { now: 105, before: 70, weeks: 2 })
  // Higher-spending days: Saturdays at 40, other days at 10.
  const s = readPattern(withLog({ months: {} }, food(35, i => (new Date(`${addDays(TODAY, i - 35)}T00:00Z`).getUTCDay() === 6 ? 40 : 10))), TODAY)
  assert.deepEqual(s.busiest, { day: 6, perDay: 40 })
  assert.ok(Math.abs(s.factors!.reduce((a, b) => a + b, 0) - 7) < 1e-9)
})

test('past months’ totals are used when nothing is dated', () => {
  const f = run({ data: jan(month({}, { allowance: '900' }), { '2026-12': month({ food: '310', rent: '500' }, { allowance: '900' }) }) })
  assert.deepEqual([f.rate.from, f.rate.perDay, f.maturity, f.spending], ['months', 10, 'early', 140])
  const own = run({ data: jan(month({}, { allowance: '900' })), settings: { ...EMPTY_SETTINGS, weekly: '140' } })
  assert.deepEqual([own.rate.from, own.spending], ['own', 280])
})

test('insights need evidence: a small change, or one week, says nothing', () => {
  const at = (es: Spend[]) => insights(run({ data: withLog(jan(month({}, { allowance: '9000' })), es) }), []).map(t => t.id)
  assert.deepEqual(at(food(21, i => (i < 14 ? 10 : 15))), ['up'])
  assert.deepEqual(at(food(21, i => (i < 14 ? 15 : 10))), ['down'])
  assert.deepEqual(at(food(21, 10)), []); assert.deepEqual(at(food(7, 10)), []); assert.deepEqual(at(food(21, i => (i < 14 ? 10 : 11))), [])
  const goals = [{ id: 'g', name: 'Laptop', icon: 'goal', target: 500, saved: 0, date: '2027-03-21' }]
  const f = run({ data: withLog(jan(month({}, { allowance: '900' })), food(9, 10)) })
  assert.match(insights(f, goals)[0].what, /RM50 this week would change your forecast from RM670 to RM620/)
  assert.equal(goalNeed(month({}, { target: '200', saved: '50' }), goals, TODAY), 150)
  assert.equal(warnings(f, 700)[0].id, 'goal')
})

test('money from last month, and things whose day has come, wait for an answer', () => {
  const dec = month({ food: '700' }, { allowance: '900', saved: '50' })
  const data = jan(month({}, { allowance: '900' }), { '2026-12': dec })
  assert.equal(leftover(data, TODAY), 150); assert.equal(leftover(data, '2027-01-20'), 0)
  assert.equal(leftover(jan(month({}, { carry: '0' }), { '2026-12': dec }), TODAY), 0)
  assert.equal(run({ data: jan(month({}, { allowance: '900', carry: '150' })) }).now, 1050)
  const s = { ...EMPTY_SETTINGS, incomes: [pay({ source: 'partTime', amount: 80, date: '2027-01-07', repeat: 'week' })], bills: [bill({ date: '2027-01-09' })] }
  assert.deepEqual(pending(data, s, TODAY).map(p => [p.kind, p.date]), [['income', '2027-01-07'], ['bill', '2027-01-09']])
  assert.deepEqual(pending(data, { ...s, incomes: [{ ...s.incomes[0], done: '2027-01-07' }], bills: [] }, TODAY), [])
  // Overdue things aren’t counted until then.
  const f = run({ data, settings: s }); assert.deepEqual([f.income, f.payments], [160, 0])
  // Already part of the typed total: no question afterwards.
  assert.deepEqual(pending(data, { ...EMPTY_SETTINGS, incomes: [pay({ date: '2027-01-05', inTotal: true })] }, TODAY), [])
})

test('forecasting and trying things never changes a record', () => {
  const data = withLog(jan(month({ rent: { amount: '300', due: '20' } }, { allowance: '900' }), { '2026-12': month({ food: '310' }, { allowance: '900' }) }), food(20, 10))
  const settings = { ...EMPTY_SETTINGS, incomes: [pay()], bills: [bill()] }
  const freeze = (o: unknown): void => { if (o && typeof o === 'object' && !Object.isFrozen(o)) { Object.freeze(o); Object.values(o).forEach(freeze) } }
  const before = JSON.stringify([data, settings])
  freeze(data); freeze(settings)
  for (const period of ['7', '14', 'income', 'month'] as const) for (const what of [undefined, { spend: 100, save: 50, cutWeekly: 20, delay: 5, bill: { amount: 10, date: '2027-01-12' } }]) {
    const f = run({ data, settings, period, what }); warnings(f, 100); insights(f, []); assumptions(f, data.months['2027-01'])
  }
  assert.equal(JSON.stringify([data, settings]), before)
})

test('saved records: old ones are untouched, new details survive, copies start clean', () => {
  const old = jan(month({ rent: '300' }, { allowance: '900' }))
  assert.deepEqual(cleanDashboard(JSON.parse(JSON.stringify(old))), old)
  const m = logSpend(month({ rent: { amount: '300', due: '5', paid: '1' }, trip: { amount: '90', once: '1' } }, { allowance: '900', basis: 'sofar', carry: '20' }), { id: 's', line: 'food', date: TODAY, amount: 8 })
  assert.deepEqual(cleanDashboard(JSON.parse(JSON.stringify(jan(m)))), jan(m))
  const c = copyMonth(m)
  assert.deepEqual([c.log, c.basis, c.carry, c.lines.find(l => l.id === 'rent')!.paid, c.lines.find(l => l.id === 'rent')!.due, c.lines.some(l => l.id === 'trip')], [undefined, undefined, undefined, undefined, '5', false])
  const bad = cleanDashboard({ months: { '2027-01': { ...m, basis: 'x', log: [{ id: 'q', line: 'food', date: '2027-02-01', amount: 5 }, { id: 'r', line: 'food', date: '2027-01-02', amount: -5 }], lines: [{ id: 'rent', kind: 'fixed', label: 'Rent', amount: '1', due: '45' }] } } }).months['2027-01']
  assert.deepEqual([bad.basis, bad.log, bad.lines[0].due], [undefined, undefined, undefined])
  assert.ok(isBlank({ ...emptyMonth(), carry: '50' })); assert.ok(!isBlank(m))
})

test('the past line comes only from dated records', () => {
  const f = run({ data: withLog(jan(month({}, { allowance: '900' })), food(3, 10)) })
  // 870 now; each earlier day adds back what was spent after it.
  assert.deepEqual(f.past, [{ date: '2027-01-07', balance: 890 }, { date: '2027-01-08', balance: 880 }, { date: '2027-01-09', balance: 870 }])
  assert.deepEqual(run({ data: jan(month({ food: '30' }, { allowance: '900' })) }).past, [])
})
