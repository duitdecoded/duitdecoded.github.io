import { rm, rm0 } from '../../lib/format'
import type { Lesson } from './types'

export const PART_TIME: Lesson = {
  hook: '“Can you stay a bit longer today?”',
  terms: ['part-timer', 'rest-day', 'socso'],
  see: ['Your hourly pay', 'When you work extra'],
  use: ['Yes, you get days off', 'Get these in writing', 'If the pay is wrong'],
  try: {
    title: 'What should today’s shift pay?',
    lead: 'Enter a normal working day. This one isn’t for rest days or holidays.',
    inputs: [
      { key: 'pay', label: 'Hourly pay', start: 10, min: 9, max: 30, step: 0.5, unit: 'RM' },
      { key: 'hired', label: 'Hours you were hired for', start: 5, min: 2, max: 6, step: 0.5, unit: 'hours' },
      { key: 'full', label: 'A full-timer’s day', start: 8, min: 7, max: 9, step: 0.5, unit: 'hours' },
      { key: 'worked', label: 'Hours you really worked', start: 10, min: 2, max: 12, step: 0.5, unit: 'hours' },
    ],
    run: ({ pay, hired, full, worked }) => {
      const a = Math.min(worked, hired), b = Math.max(0, Math.min(worked, full) - hired), c = Math.max(0, worked - full), all = pay * (a + b + c * 1.5)
      return {
        shape: 'split',
        parts: [
          { label: 'Your shift', value: a * pay, text: rm(a * pay), tone: 'forest' },
          { label: 'Extra, normal rate', value: b * pay, text: rm(b * pay), tone: 'gold' },
          { label: 'Extra, 1.5 times', value: c * pay * 1.5, text: rm(c * pay * 1.5), tone: 'clay' },
        ],
        big: [rm(all), 'for this day'],
        sum: [`Your shift: ${a} × ${rm(pay)} = ${rm(a * pay)}`, `Up to a full-timer’s hours: ${b} × ${rm(pay)} = ${rm(b * pay)}`, `After that: ${c} × ${rm(pay * 1.5)} = ${rm(c * pay * 1.5)}`],
        say: worked < hired ? 'You worked less than planned. Check your contract to see if the full shift should still be paid.' : c > 0 ? `A flat hourly rate would give you ${rm(pay * worked)}. That’s ${rm(all - pay * worked)} too little.` : b > 0 ? 'Extra hours count, even before the higher rate starts.' : 'No extra hours today.',
      }
    },
    note: 'The legal minimum for a part-time employee on a normal working day, before deductions. Your contract can be better.',
  },
  you: {
    when: 'Café shifts, retail weekends and semester-break jobs.',
    watch: 'A daily rate that looks good until you divide it by the hours.',
    next: 'Start a note on your phone with the date, start and end time of each shift.',
  },
  decide: {
    setup: 'Your payslip is two hours short. Your supervisor is nice, but busy. What do you do?',
    options: [
      ['Let it go, it’s only RM20', 'If it happens every week, it’s about RM1,000 a year.'],
      ['Show your record and ask calmly, then follow up in writing', 'Right. Most mistakes get fixed when someone shows the times.', true],
      ['Quit in the group chat', 'Very satisfying, for about four minutes. You’re still two hours short.'],
    ],
    take: 'Your own record turns an argument into a correction.',
  },
  notes: ['Every hour you work has to be paid.', null, 'That begins after a full-timer’s hours, which is 8 here.'],
  checks: [
    { q: 'You’re paid RM70 for a 10-hour day. What’s wrong?', options: ['Nothing, RM70 is fine', 'It’s below the minimum wage for each hour', 'It should be paid in cash'], answer: 1, why: 'RM70 ÷ 10 = RM7 an hour. The minimum is RM8.72.', notes: ['Divide it by the hours first.', null, 'How it’s paid isn’t the problem.'] },
    { q: 'Do part-time employees get paid sick leave?', options: ['No, never', 'Yes, at least 10 days a year at first', 'Only managers do'], answer: 1, why: 'It’s in the part-time regulations. You need to be covered by them.', notes: ['Many people believe this. The regulations say something else.', null, 'It isn’t about job titles.'] },
  ],
  action: 'Work out your real hourly pay: your last pay ÷ all the hours you worked.',
}

export const INVOICES: Lesson = {
  hook: '“Will pay you soon ya 🙏”',
  terms: ['invoice', 'scope', 'small-claims'],
  see: ['What to put in a quote', 'A proper invoice'],
  use: ['Do you need an e-Invoice?', 'A new law on your side', 'They still have not paid'],
  try: {
    title: 'What if the client disappears?',
    lead: 'Change the deposit, and see who carries the risk.',
    inputs: [
      { key: 'price', label: 'Your price', start: 450, min: 50, max: 5000, step: 50, unit: 'RM' },
      { key: 'part', label: 'Deposit', start: 40, min: 0, max: 100, step: 10, unit: '%' },
      { key: 'cost', label: 'Your own costs', start: 60, min: 0, max: 1000, step: 10, unit: 'RM' },
    ],
    run: ({ price, part, cost }) => {
      const first = price * part / 100, left = first - cost
      return {
        shape: 'bars',
        parts: [
          { label: 'Deposit you have', value: first, text: rm0(first), tone: 'forest' },
          { label: 'Costs you paid', value: cost, text: rm0(cost), tone: 'clay' },
          { label: 'Still to come', value: price - first, text: rm0(price - first), tone: 'beige' },
        ],
        big: [rm0(Math.abs(left)), left < 0 ? 'lost from your own pocket' : 'still yours if they vanish'],
        sum: [`Deposit: ${rm0(price)} × ${part}% = ${rm0(first)}`, left < 0 ? `Costs of ${rm0(cost)} are ${rm0(-left)} more than the deposit` : `${rm0(first)} − ${rm0(cost)} costs = ${rm0(left)}`, `Balance to invoice: ${rm0(price - first)}`],
        say: left < 0 ? 'You would be paying to work. Ask for a deposit that at least covers your costs.' : left === 0 ? 'Your costs are covered, but your time isn’t.' : 'The deposit covers your costs, and a little of your time.',
      }
    },
    note: 'Before tax. The size of a deposit is up to you and the client. There’s no official percentage.',
  },
  you: {
    when: 'Design jobs, tutoring, event photos and editing videos for a friend’s shop.',
    watch: 'A client who wants the final files “just to check”.',
    next: 'Save a quote and an invoice template, so the next one takes five minutes.',
  },
  decide: {
    setup: 'The poster is finished. The client says, “Send the final file now, I’ll pay tonight.” The balance is RM270. What do you reply?',
    options: [
      ['Send it. They seem nice', 'Nice people forget too. Now there’s nothing to remind them.'],
      ['“Here’s the preview. I’ll send the final file as soon as the payment arrives!”', 'Right. It’s friendly and clear, and it’s a normal way to work.', true],
      ['“No payment, no poster!!!”', 'The same rule, with a worse ending to the friendship.'],
    ],
    take: 'You can be warm and firm in the same sentence.',
  },
  notes: ['Possible for weeks, but never late.', null, 'For them, it may never be convenient.'],
  checks: [
    { q: 'A client owes you RM1,800 and ignores you for two months. Which option fits?', options: ['Small claims procedure', 'Nothing, you need a lawyer first', 'Post their address online'], answer: 0, why: 'It’s for claims below RM5,000, and you go without a lawyer.', notes: [null, 'For this size of claim, you don’t.', 'That could put you in the wrong.'] },
    { q: 'You earn RM9,000 a year from freelancing. Do you have to use the e-Invoice system?', options: ['Yes, from the first ringgit', 'No, you’re far below the limit', 'Only for overseas clients'], answer: 1, why: 'Businesses with yearly sales below RM3 million are exempt.', notes: ['The limit is RM3 million a year.', null, 'That isn’t how the exemption works.'] },
  ],
  action: 'Write one sentence you’d use to ask for a deposit. Save it in your notes.',
}

export const NEGOTIATE: Lesson = {
  hook: '“What’s your expected salary?” *panics*',
  terms: ['median', 'probation'],
  see: ['What do graduates earn?', 'Does asking work?'],
  use: ['What to actually say', 'You have no experience. Now what?', 'When the salary cannot move'],
  try: {
    title: 'What is one question worth?',
    lead: 'Set the extra you’d ask for. Then add a few years.',
    inputs: [
      { key: 'more', label: 'Extra each month', start: 200, min: 50, max: 1000, step: 50, unit: 'RM' },
      { key: 'raise', label: 'Yearly raise', start: 5, min: 0, max: 10, step: 1, unit: '%' },
      { key: 'years', label: 'Years in the job', start: 3, min: 1, max: 10, unit: 'years' },
    ],
    run: ({ more, raise, years }) => {
      const each = Array.from({ length: years }, (_, i) => more * 12 * (1 + raise / 100) ** i), all = each.reduce((a, b) => a + b, 0)
      const show = years <= 4 ? each.map((_, i) => i) : [0, Math.round(years / 3), Math.round(years * 2 / 3), years - 1]
      return {
        shape: 'columns',
        parts: [...new Set(show)].map(i => { const sum = each.slice(0, i + 1).reduce((a, b) => a + b, 0); return { label: `Year ${i + 1}`, value: sum, text: rm0(sum), tone: i === years - 1 ? 'gold' as const : 'forest' as const } }),
        big: [rm0(all), `more over ${years} ${years === 1 ? 'year' : 'years'}`],
        sum: [`First year: ${rm0(more)} × 12 = ${rm0(more * 12)}`, years === 1 ? 'One year only' : `Each year after that grows by ${raise}%`, `Total: ${rm0(all)}`],
        say: 'A raise is usually a percentage of your pay, so a better start keeps paying.',
      }
    },
    note: 'Before EPF, SOCSO and tax. It assumes that your raises are the same percentage either way.',
  },
  you: {
    when: 'Your first offer, your first review, and every job after that.',
    watch: 'Saying a number before you know what the job is.',
    next: 'Ask two seniors what fresh graduates in your field are offered.',
  },
  decide: {
    setup: 'You’re offered RM3,000. Your research says RM3,200 to RM3,600. You like the company. What do you say?',
    options: [
      ['“Thank you! Given my internship in this area, is RM3,300 possible?”', 'Right. Grateful, specific, with a reason. The worst realistic answer is “no, sorry”.', true],
      ['“Okay, thank you”, then complain to your friends', 'Your friends can’t change the offer.'],
      ['“RM3,600 or I leave”', 'Threats work badly when nobody knows you yet.'],
    ],
    take: 'One polite question, one reason, then silence.',
  },
  notes: ['It’s real, but it isn’t the company’s reason.', null, 'The company doesn’t pay your friend.'],
  checks: [
    { q: 'The median pay for all graduates is RM4,781. Should a fresh graduate expect that?', options: ['Yes, it’s the national number', 'Not necessarily. It includes people of all ages', 'No, it’s illegal to ask'], answer: 1, why: 'Half of all working graduates earn more, and many have years of experience.', notes: ['It isn’t a figure for first jobs.', null, 'Asking is perfectly legal.'] },
    { q: 'They say the salary is fixed. What’s a good next question?', options: ['“Could we set a review date after probation?”', '“Why are you so stingy?”', '“Can I speak to the CEO?”'], answer: 0, why: 'Dates, training and flexibility are sometimes easier to agree on.', notes: [null, 'Save that one for the shower.', 'That rarely ends well on day zero.'] },
  ],
  action: 'Say your ask out loud three times, with the number in it.',
}

export const BUSINESS: Lesson = {
  hook: '“We sold out! So why am I broke?”',
  terms: ['break-even', 'margin', 'cash-flow', 'ssm'],
  see: ['Find your break-even point', 'Profit is not cash'],
  use: ['Keep your money and the business apart', 'The official side', 'Start small on purpose'],
  try: {
    title: 'How many must you sell?',
    lead: 'Change the price by one ringgit, and watch the break-even number move.',
    inputs: [
      { key: 'fixed', label: 'Fixed costs for the event', start: 90, min: 0, max: 1000, step: 10, unit: 'RM' },
      { key: 'each', label: 'Cost to make one', start: 2, min: 0.5, max: 50, step: 0.5, unit: 'RM' },
      { key: 'price', label: 'You sell one for', start: 5, min: 1, max: 100, step: 0.5, unit: 'RM' },
      { key: 'sold', label: 'You think you’ll sell', start: 60, min: 1, max: 300, unit: 'pieces' },
    ],
    run: ({ fixed, each, price, sold }) => {
      const keep = price - each, out = fixed + each * sold, sales = price * sold, left = sales - out, need = keep > 0 ? Math.ceil(fixed / keep - 1e-9) : 0
      return {
        shape: 'bars',
        parts: [
          { label: 'Sales', value: sales, text: rm0(sales), tone: 'forest' },
          { label: 'All costs', value: out, text: rm0(out), tone: 'clay' },
        ],
        big: keep > 0 ? [String(need), 'to break even'] : ['Never', 'at this price'],
        sum: [keep > 0 ? `You keep ${rm(price)} − ${rm(each)} = ${rm(keep)} from each one` : `Each one costs ${rm(each)} and sells for ${rm(price)}`, keep > 0 ? `${rm0(fixed)} ÷ ${rm(keep)} = ${need}, rounded up` : 'There is nothing left to cover the fixed costs', `Selling ${sold}: ${rm0(sales)} in, ${rm0(out)} out`],
        say: keep <= 0 ? 'Every sale makes it worse. Change the price or the cost first.' : left >= 0.5 ? `If you sell ${sold}, about ${rm0(left)} is left, before paying for your time.` : left > -0.5 ? 'Exactly nothing left, and nothing lost.' : `If you sell ${sold}, you’re ${rm0(-left)} short.`,
      }
    },
    note: 'It assumes that you make only what you sell. Leftovers, transport and your time all add to the cost.',
  },
  you: {
    when: 'Campus bazaars, pre-orders and that candle idea at 1am.',
    watch: 'Spending on logos and boxes before strangers have bought anything.',
    next: 'Write down your four numbers before you pay for a stall.',
  },
  decide: {
    setup: 'A club wants 50 shirts and will pay after the event next month. The printer wants RM1,000 today. You have RM400. What do you do?',
    options: [
      ['Borrow RM600 from a loan app', 'If the club pays late, you have a debt and no shirts.'],
      ['Ask the club for a deposit that covers the printer', 'Right. It’s normal for custom orders, and it shows that they’re serious.', true],
      ['Use your PTPTN money, just for now', '“Just for now” has eaten many semesters.'],
    ],
    take: 'A profitable order can still empty your account. Ask who pays first.',
  },
  notes: ['That’s what you keep from one drink.', null, 'That’s the stall cost in ringgit, not drinks.'],
  checks: [
    { q: 'You sold RM500 of food. Your costs were RM430. What’s your profit?', options: ['RM500', 'RM70', 'RM930'], answer: 1, why: 'RM500 − RM430 = RM70.', notes: ['Those are your sales.', null, 'You subtract costs. You don’t add them.'] },
    { q: 'You raise your price from RM5 to RM6. Each one costs RM2, and fixed costs are RM90. What happens to break-even?', options: ['It falls from 30 to 23', 'It stays at 30', 'It rises to 45'], answer: 0, why: 'RM90 ÷ RM4 = 22.5, so 23.', notes: [null, 'You keep RM4 instead of RM3, so it changes.', 'Keeping more from each means you need fewer.'] },
  ],
  action: 'Choose one thing you could sell, and work out its break-even number.',
}
