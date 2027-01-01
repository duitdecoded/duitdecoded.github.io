import { epf, instalment, subscriptions } from '../../lib/calc'
import { rm, rm0 } from '../../lib/format'
import type { Lesson } from './types'

export const EPF: Lesson = {
  hook: 'Be honest',
  terms: ['epf', 'i-simpan', 'voluntary', 'dividend', 'emergency-fund'],
  try: {
    title: 'Watch a small habit grow',
    lead: 'Move the sliders. This counts only the money you put in.',
    inputs: [
      { key: 'monthly', label: 'Each month', start: 20, min: 5, max: 200, step: 5, unit: 'RM' },
      { key: 'years', label: 'For', start: 10, min: 1, max: 30, unit: 'years' },
    ],
    run: ({ monthly, years }) => {
      const r = epf(monthly, years, null)
      // At most six columns, always ending on the last year.
      const gap = Math.ceil(years / 6)
      const shown = r.yearly.filter(y => (years - y.year) % gap === 0)
      return {
        shape: 'columns',
        parts: shown.map(y => ({ label: `Yr ${y.year}`, value: y.contributions, text: rm0(y.contributions), tone: 'forest' })),
        big: [rm0(r.totalContributions), 'you put in'],
        sum: [`${rm0(monthly)} × 12 months = ${rm0(monthly * 12)} a year`, `${rm0(monthly * 12)} × ${years} ${years === 1 ? 'year' : 'years'} = ${rm0(r.totalContributions)}`],
        say: 'Any dividends would be on top of this. They change every year, so we don’t guess them here.',
      }
    },
    note: 'Contributions only, before dividends. Not a guaranteed future balance.',
  },
  you: {
    when: 'EPF usually starts with your first salary. i-Simpan lets eligible members begin before that.',
    watch: 'This money is for retirement. You can’t take it out whenever you like.',
    next: 'Get essentials and an emergency fund in place, then check your eligibility with KWSP.',
  },
  decide: {
    setup: 'You have RM50 left this month and no emergency fund yet. You’d also like to start i-Simpan. What do you do with the RM50?',
    options: [
      ['Put all RM50 into i-Simpan', 'A good habit, but if your laptop breaks next week you can’t simply take it back out.'],
      ['Start the emergency fund first', 'Strong choice. You can reach this money when something urgent happens. i-Simpan can come next.', true],
      ['Spend it, RM50 is too small to matter', 'Small amounts are how both habits begin. RM20 a month is RM240 after a year.'],
    ],
    take: 'Money you may need soon should stay easy to reach. Lock away only what you can comfortably spare.',
  },
  notes: ['Nothing here is guaranteed. It is only the total you paid in.', null, 'Dividends would be extra. RM20 × 120 months is your own money.'],
  checks: [
    { q: 'True or false: you can withdraw your EPF savings any time you need cash.', options: ['True', 'False'], answer: 1, why: 'EPF savings are meant for retirement, and withdrawals follow EPF’s rules.', notes: ['That describes a savings account. EPF has its own withdrawal rules.', null] },
    { q: 'EPF paid a good dividend last year. What can you say about this year?', options: ['It will be the same', 'It could be different', 'It will always go up'], answer: 1, why: 'EPF declares a dividend each year and the rate changes.', notes: ['Past rates don’t promise future ones.', null, 'Rates can go down as well as up.'] },
  ],
  action: 'Check whether you’re eligible on KWSP’s official website. Type the address yourself.',
}

export const SUBSCRIPTIONS: Lesson = {
  hook: 'Count yours',
  terms: ['auto-renewal'],
  try: {
    title: 'The price nobody shows you',
    lead: 'Adverts show the monthly price. See the yearly one.',
    inputs: [
      { key: 'count', label: 'Subscriptions', start: 4, min: 1, max: 10, unit: '' },
      { key: 'price', label: 'Average price a month', start: 15, min: 5, max: 60, step: 1, unit: 'RM' },
    ],
    run: ({ count, price }) => {
      const r = subscriptions(Array.from({ length: count }, (_, i) => ({ name: String(i), price })))
      return {
        shape: 'bars',
        parts: [
          { label: 'In one month', value: r.monthly, text: rm0(r.monthly), tone: 'beige' },
          { label: 'In one year', value: r.annual, text: rm0(r.annual), tone: 'forest' },
        ],
        big: [rm0(r.annual), 'a year'],
        sum: [`${count} × ${rm0(price)} = ${rm0(r.monthly)} a month`, `${rm0(r.monthly)} × 12 = ${rm0(r.annual)} a year`],
        say: `Cancelling just one would leave ${rm0(price * 12)} a year with you.`,
      }
    },
    note: 'An example. Real prices and renewal terms depend on each service.',
  },
  you: {
    when: 'Free trials, music, video, cloud storage and study apps. Most start small and renew by themselves.',
    watch: 'Deleting an app often doesn’t cancel the subscription.',
    next: 'Look through your app store and bank statements for charges that repeat.',
  },
  decide: 'trial',
  notes: ['That is one subscription. There are four.', 'That is only six months.', null],
  checks: [
    { q: 'You start a free trial today. What should you do first?', options: ['Nothing, it ends by itself', 'Set a reminder before it ends', 'Delete the app when you’re done'], answer: 1, why: 'Many trials turn into paid plans automatically unless you cancel in time.', notes: ['Trials often turn into paid plans by themselves.', null, 'Removing the app usually leaves the subscription running.'] },
    { q: 'True or false: one RM15 monthly subscription costs RM180 over a year.', options: ['True', 'False'], answer: 0, why: 'RM15 × 12 months = RM180.', notes: [null, 'Multiply the monthly price by 12: RM15 × 12 = RM180.'] },
  ],
  action: 'Open your app store’s subscription list now. Cancel one you haven’t used this month.',
}

export const EMERGENCY: Lesson = {
  hook: 'It always happens at once',
  terms: ['emergency-fund', 'bnpl', 'needs-wants'],
  try: {
    title: 'How long until you have a cushion?',
    lead: 'Pick a first target and a weekly amount that feels easy.',
    inputs: [
      { key: 'target', label: 'First target', start: 300, min: 50, max: 2000, step: 50, unit: 'RM' },
      { key: 'weekly', label: 'Set aside each week', start: 10, min: 5, max: 100, step: 5, unit: 'RM' },
    ],
    run: ({ target, weekly }) => {
      const weeks = Math.ceil(target / weekly)
      const at = [0.25, 0.5, 0.75, 1].map(k => Math.max(1, Math.round(weeks * k))).filter((x, i, a) => a.indexOf(x) === i)
      return {
        shape: 'columns',
        parts: at.map(k => ({ label: `Wk ${k}`, value: Math.min(target, k * weekly), text: rm0(Math.min(target, k * weekly)), tone: k === weeks ? 'gold' : 'forest' })),
        big: [`${weeks} ${weeks === 1 ? 'week' : 'weeks'}`, `to reach ${rm0(target)}`],
        sum: [`${rm0(target)} ÷ ${rm0(weekly)} a week = ${weeks} ${weeks === 1 ? 'week' : 'weeks'}${target % weekly ? ', rounded up' : ''}`],
        say: weeks > 52 ? 'That’s over a year. A smaller first target gives you an early win.' : 'You don’t need the whole amount for it to help. Even a little can cover part of a surprise.',
      }
    },
    note: 'An illustration. Choose amounts that fit your own situation.',
  },
  you: {
    when: 'A cracked screen, a dead laptop, a last-minute trip home. Usually in the same week as a deadline.',
    watch: 'Sales and concerts feel urgent, but they aren’t emergencies.',
    next: 'Keep the fund somewhere you can reach quickly, apart from your spending money.',
  },
  decide: 'bonus',
  notes: ['A sale is a want with a countdown.', null, 'That’s a goal you can plan and save for.'],
  checks: [
    { q: 'Where should an emergency fund live?', options: ['Mixed in with spending money', 'Somewhere separate that you can reach quickly', 'Locked away for retirement'], answer: 1, why: 'You need to reach it fast, without being tempted to spend it.', notes: ['It tends to disappear into daily spending.', null, 'You couldn’t get it in time.'] },
    { q: 'True or false: there’s no point starting until you earn more.', options: ['True', 'False'], answer: 1, why: 'A student’s first target doesn’t need to be big. Starting small still helps.', notes: ['Waiting is one of the most common mistakes. Even a small buffer can stop one surprise from becoming a debt.', null] },
  ],
  action: 'Choose your first target and move the first RM5 or RM10 today.',
}

export const CONCERT: Lesson = {
  hook: 'You know this feeling',
  terms: ['instalment'],
  try: {
    title: 'Three hours of music, months of payments',
    lead: 'Change the ticket and see what you’re really agreeing to.',
    inputs: [
      { key: 'price', label: 'Ticket price', start: 600, min: 100, max: 1500, step: 50, unit: 'RM' },
      { key: 'n', label: 'Split over', start: 6, min: 2, max: 12, unit: 'months' },
      { key: 'fee', label: 'Total fees', start: 0, min: 0, max: 100, step: 5, unit: 'RM' },
    ],
    run: ({ price, n, fee }) => {
      const r = instalment(price, n, fee)
      return {
        shape: 'columns',
        parts: Array.from({ length: n }, (_, i) => ({ label: `${i + 1}`, value: r.monthly, text: n <= 6 ? rm0(r.monthly) : '', tone: i ? 'forest' : 'gold' })),
        big: [rm0(r.totalRepayment), 'in total'],
        sum: [`${rm0(price)}${fee ? ` + ${rm0(fee)} fees` : ''} = ${rm0(r.totalRepayment)}`, `${rm0(r.totalRepayment)} ÷ ${n} months = ${rm(r.monthly)} a month`],
        say: `The show is one night. The payments last ${n} months${fee ? `, and the fees add ${rm0(fee)}` : ''}.`,
      }
    },
    note: 'Illustrative amounts. Fees and terms differ between providers, so check the total repayment first.',
  },
  you: {
    when: 'At checkout, with a timer running and “only RM100 a month” on the button.',
    watch: 'Six months is a long time. Part-time work can slow down, and other bills still arrive.',
    next: 'Add this payment to everything else you already pay in the same months.',
  },
  decide: 'concert',
  notes: ['That’s only the first month.', null, 'Splitting changes when you pay. It doesn’t lower the price.'],
  checks: [
    { q: 'Which number tells you what the ticket really costs?', options: ['The monthly instalment', 'The total repayment, with fees', 'The number of months'], answer: 1, why: 'The total repayment is what leaves your account in the end.', notes: ['It looks small because it leaves out the other months.', null, 'That tells you how long, not how much.'] },
    { q: 'True or false: instalments are always a bad idea.', options: ['True', 'False'], answer: 1, why: 'Not automatically. What matters is whether you can comfortably afford the full cost alongside everything else.', notes: ['They can work if the full cost fits your budget. The risk is judging only the monthly amount.', null] },
  ],
  action: 'Before your next “only RM… a month”, say the full total out loud first.',
}

export const PETROL: Lesson = {
  hook: 'The friend with the car',
  terms: ['subsidy', 'quota', 'budget'],
  try: {
    title: 'How far does your ringgit go?',
    lead: 'Same money, two prices. See the difference in litres.',
    inputs: [{ key: 'spend', label: 'You pump', start: 20, min: 10, max: 150, step: 5, unit: 'RM' }],
    run: ({ spend }) => {
      const a = spend / 1.99, b = spend / 3.37
      return {
        shape: 'bars',
        parts: [
          { label: 'BUDI95, RM1.99 a litre', value: a, text: `${a.toFixed(2)} L`, tone: 'forest' },
          { label: 'Unsubsidised, RM3.37 a litre', value: b, text: `${b.toFixed(2)} L`, tone: 'clay' },
        ],
        big: [`${(a - b).toFixed(2)} L`, 'difference'],
        sum: [`${rm0(spend)} ÷ RM1.99 = ${a.toFixed(2)} litres`, `${rm0(spend)} ÷ RM3.37 = ${b.toFixed(2)} litres`],
        say: 'Once your monthly quota is used up, the same note buys you noticeably less.',
      }
    },
    note: 'RM3.37 was the unsubsidised price for 17–23 December 2026. It may change weekly, so check the current price.',
  },
  you: {
    when: 'If you drive to class or work, or you’re the one everybody asks for a lift.',
    watch: 'Unofficial “subsidy check” links that ask for your MyKad details.',
    next: 'Give petrol its own line in your budget, and agree on sharing early.',
  },
  decide: {
    setup: 'You drive three friends to campus every day. Petrol is eating your food money, but nobody has offered to pay. What now?',
    options: [
      ['Say nothing and cut down on lunch', 'You keep the peace, but you’re paying for four people out of your food money.'],
      ['Agree on fair petrol sharing now', 'Strong choice. Agreeing early is easier than awkward reminders later.', true],
      ['Stop giving lifts without explaining', 'It saves petrol, but one short conversation could have saved the friendship too.'],
    ],
    take: 'Petrol is a regular monthly cost. Treat it like food or your phone bill, and share it fairly.',
  },
  notes: ['That price only applies up to your monthly quota.', null, 'You can still buy petrol. It just costs more.'],
  checks: [
    { q: 'Where should you check whether you’re eligible for BUDI95?', options: ['A link forwarded in a group chat', 'The official BUDI MADANI portal', 'A petrol station’s comment section'], answer: 1, why: 'Eligibility is determined automatically, and the official portal shows your status.', notes: ['Forwarded “subsidy check” links can be after your personal details.', null, 'Comments aren’t an official source.'] },
    { q: 'True or false: the quota means you get that many litres free.', options: ['True', 'False'], answer: 1, why: 'The quota is a ceiling on litres at the lower price. You still pay for every litre.', notes: ['You pay RM1.99 for each litre, up to the quota.', null] },
  ],
  action: 'Add up your last four petrol receipts. That’s your real monthly petrol cost.',
}

export const SOCIAL: Lesson = {
  hook: 'Week three, again',
  terms: ['budget', 'bnpl', 'instalment'],
  try: {
    title: 'One weekend, three invites',
    lead: 'Tap the plans you’d say yes to.',
    inputs: [
      { key: 'dinner', label: 'Birthday dinner, RM45', start: 1, max: 1, chip: true },
      { key: 'movie', label: 'Movie and snacks, RM30', start: 1, max: 1, chip: true },
      { key: 'cafe', label: 'Café hangout, RM25', start: 1, max: 1, chip: true },
    ],
    run: ({ dinner, movie, cafe }) => {
      const picked = [dinner && ['Dinner', 45, 'forest'], movie && ['Movie', 30, 'gold'], cafe && ['Café', 25, 'clay']].filter(Boolean) as [string, number, 'forest' | 'gold' | 'clay'][]
      const total = picked.reduce((a, x) => a + x[1], 0)
      return {
        shape: 'split',
        parts: [...picked.map(([label, value, tone]) => ({ label, value, text: rm0(value), tone })), { label: 'Left this month', value: 500 - total, text: rm0(500 - total), tone: 'beige' }],
        big: [rm0(total), 'this weekend'],
        sum: [total ? `${picked.map(x => rm0(x[1])).join(' + ')} = ${rm0(total)}` : 'Nothing picked yet', `${rm0(total)} ÷ RM500 = ${Math.round(total / 5)}% of the month’s allowance`],
        say: total >= 100 ? 'That’s a fifth of a RM500 allowance in one weekend.' : total ? 'You still see your friends, and more of the month stays covered.' : 'You don’t have to skip everything. Pick the one you care about most.',
      }
    },
    note: 'Illustrative amounts on a RM500 monthly allowance. Yours will be different.',
  },
  you: {
    when: 'Mamak nights, birthdays, trips and group gifts. None of them feels expensive alone.',
    watch: 'Saying yes to everything, then cutting back on food or transport to make up for it.',
    next: 'Decide your monthly fun money on the day your allowance or pay arrives.',
  },
  decide: 'split-bill',
  notes: ['That moves the problem to next month, and adds a commitment.', null, 'Food comes first. A cheaper plan protects both.'],
  checks: [
    { q: 'When is the best time to set your fun-money limit?', options: ['When the money is nearly gone', 'When your allowance or pay arrives', 'After the big weekend'], answer: 1, why: 'Deciding first means every “yes” already has a place in your budget.', notes: ['By then there’s little left to plan.', null, 'The money has already been spent.'] },
    { q: 'True or false: telling friends you’re on a budget lets them down.', options: ['True', 'False'], answer: 1, why: 'Most friends understand, and a cheaper plan keeps you included.', notes: ['Being honest early usually works better than quietly overspending.', null] },
  ],
  action: 'Write down one fun-money number for this month, and one cheap plan you’d enjoy suggesting.',
}

export const BNPL: Lesson = {
  hook: 'Three easy payments',
  terms: ['bnpl', 'credit', 'instalment', 'creditworthiness', 'late-payment-charge'],
  try: {
    title: 'Stack the plans',
    lead: 'Each plan looks small. Watch what happens when they meet.',
    inputs: [
      { key: 'a', label: 'Shoes, each month', start: 50, min: 0, max: 200, step: 10, unit: 'RM' },
      { key: 'b', label: 'Earphones, each month', start: 40, min: 0, max: 200, step: 10, unit: 'RM' },
      { key: 'c', label: 'Concert ticket, each month', start: 100, min: 0, max: 200, step: 10, unit: 'RM' },
    ],
    run: ({ a, b, c }) => {
      const total = a + b + c, left = 500 - total
      const sum = [`${rm0(a)} + ${rm0(b)} + ${rm0(c)} = ${rm0(total)} a month`]
      sum.push(left >= 0 ? `RM500 allowance − ${rm0(total)} = ${rm0(left)} left for everything else` : `That is ${rm0(-left)} more than a RM500 allowance`)
      return {
        shape: 'split',
        parts: [
          { label: 'Shoes', value: a, text: rm0(a), tone: 'forest' },
          { label: 'Earphones', value: b, text: rm0(b), tone: 'gold' },
          { label: 'Concert', value: c, text: rm0(c), tone: 'clay' },
          ...(left > 0 ? [{ label: 'Left', value: left, text: rm0(left), tone: 'beige' as const }] : []),
        ],
        big: [rm0(total), 'promised each month'],
        sum,
        say: total >= 250 ? 'Half or more of the allowance is spoken for before it arrives.' : total ? 'Before adding another plan, count it together with these.' : 'No plans, no promises. Next month’s money is still yours to plan.',
      }
    },
    note: 'Made-up plans on a RM500 allowance, without fees. Real terms and fees differ between providers.',
  },
  you: {
    when: 'At almost every online checkout, next to the card and e-wallet buttons.',
    watch: 'Due dates on different days, and late fees if you miss one.',
    next: 'List every active plan with its amount and due date, then add up the month.',
  },
  decide: {
    setup: 'Your shoes need replacing. They cost RM150, or RM50 a month for three months. You already pay RM90 a month on two other plans. What do you do?',
    options: [
      ['Take the plan, RM50 is nothing', 'Your monthly commitment goes from RM90 to RM140. Still possible, but it’s no longer nothing.'],
      ['Check the total for the month before deciding', 'Strong choice. RM90 + RM50 = RM140 a month. Now you can judge it against food, transport and bills.', true],
      ['Take it, then skip a payment if money is tight', 'Missing a payment can bring late fees, depending on the provider’s terms.'],
    ],
    take: 'Ask two questions: would I still buy this if I had to pay in full today, and what do all my plans add up to?',
  },
  notes: ['Reviews tell you about the item, not whether the payments fit.', null, 'Three small plans together can be one big commitment.'],
  checks: [
    { q: 'True or false: BNPL isn’t really borrowing, because the price is the same.', options: ['True', 'False'], answer: 1, why: 'BNPL is a form of credit. You’re committing future money to something you’re buying today.', notes: ['Even at the same price, you owe the money until it’s paid.', null] },
    { q: 'You split RM300 into three payments. What changes?', options: ['How much you owe', 'When you pay', 'Nothing can go wrong'], answer: 1, why: 'Splitting changes the timing, not the total. Fees may be added on top.', notes: ['You still owe RM300, plus any fees.', null, 'Late fees and stacked plans can still hurt.'] },
  ],
  action: 'Put every BNPL due date in your phone’s calendar today.',
}

export const CARDS: Lesson = {
  hook: 'That’s the trap',
  terms: ['credit-limit', 'minimum-payment', 'full-balance', 'finance-charge', 'interest', 'pds'],
  try: {
    title: 'What an unpaid balance costs',
    lead: 'A simple sum for one month. Choose any example rate.',
    inputs: [
      { key: 'bill', label: 'This month’s bill', start: 800, min: 100, max: 3000, step: 50, unit: 'RM' },
      { key: 'paid', label: 'You pay', start: 25, min: 0, max: 100, step: 5, unit: '%' },
      { key: 'rate', label: 'Example yearly rate', start: 12, min: 1, max: 24, unit: '%' },
    ],
    run: ({ bill, paid, rate }) => {
      const pay = (bill * paid) / 100, left = bill - pay, interest = (left * rate) / 100 / 12
      return {
        shape: 'split',
        parts: [
          { label: 'Paid', value: pay, text: rm0(pay), tone: 'forest' },
          ...(left ? [{ label: 'Still owed', value: left, text: rm0(left), tone: 'clay' as const }] : []),
        ],
        big: [rm(interest), 'interest for one month'],
        sum: left ? [`${rm0(bill)} − ${rm0(pay)} paid = ${rm0(left)} still owed`, `${rm0(left)} × ${rate}% ÷ 12 months = ${rm(interest)}`] : [`${rm0(bill)} − ${rm0(pay)} paid = RM0 still owed`],
        say: left ? 'It looks small for one month. It comes back every month until the balance is gone.' : 'Paying in full and on time generally avoids finance charges on purchases.',
      }
    },
    note: 'A simplified example, not a real card’s rate or method. Yours is in the product disclosure sheet.',
  },
  you: {
    when: 'Often after your first full-time job. Many students won’t meet the income requirements yet.',
    watch: 'The “minimum payment” on the statement. It isn’t the full bill.',
    next: 'If you get a card, plan to pay the full statement balance every month.',
  },
  decide: {
    setup: 'Your first statement says RM800. The minimum payment is much smaller, and you have RM900 in the bank. What do you pay?',
    options: [
      ['The minimum, and keep the rest for shopping', 'Your account stays in good standing, but the unpaid balance can be charged interest.'],
      ['The full RM800 by the due date', 'Strong choice. You generally avoid finance charges, and next month starts clean.', true],
      ['Nothing yet, there’s always next month', 'A missed payment can affect your credit record and future applications.'],
    ],
    take: 'The minimum payment keeps the account open. The full payment keeps the cost down.',
  },
  notes: ['The rest of the balance can be charged interest.', null, 'That moves the debt to another card. It doesn’t remove it.'],
  checks: [
    { q: 'Your card has a RM5,000 limit. What does that mean?', options: ['You earned RM5,000', 'It’s the most you can borrow on it', 'It’s what you should spend'], answer: 1, why: 'A credit limit is borrowed money, not income.', notes: ['A limit isn’t pay. Everything you use has to be paid back.', null, 'It’s a maximum, not a target.'] },
    { q: 'Where do you find a card’s fees and interest before signing up?', options: ['The advert', 'The product disclosure sheet', 'The card’s design'], answer: 1, why: 'The product disclosure sheet lists the fees, charges and interest that apply.', notes: ['Adverts show the best side. The details are elsewhere.', null, 'The look of a card says nothing about its cost.'] },
  ],
  action: 'If you have a card, turn on a reminder a few days before the due date.',
}
