import { rm0 } from '../../lib/format'
import type { Lesson } from './types'

export const REIT: Lesson = {
  hook: '“I own a mall.” Technically, about one tile of it.',
  terms: ['reit', 'yield', 'nav', 'distribution'],
  see: ['Why they pay out so much', 'REIT or a real house?'],
  use: ['What can go wrong', 'Words you will see'],
  try: {
    title: 'The payment and the price',
    lead: 'A REIT can pay you and still lose you money. Move the price.',
    inputs: [
      { key: 'put', label: 'You invest', start: 700, min: 100, max: 10000, step: 100, unit: 'RM' },
      { key: 'pay', label: 'Payments in one year', start: 5, min: 0, max: 9, step: 0.5, unit: '%' },
      { key: 'move', label: 'The unit price changes by', start: -10, min: -40, max: 40, step: 5, unit: '%' },
    ],
    run: ({ put, pay, move }) => {
      const got = put * pay / 100, change = put * move / 100, end = put + got + change, net = got + change
      return {
        shape: 'bars',
        parts: [
          { label: 'You put in', value: put, text: rm0(put), tone: 'beige' },
          { label: 'Units are worth', value: put + change, text: rm0(put + change), tone: 'clay' },
          { label: 'Payments you got', value: got, text: rm0(got), tone: 'gold' },
        ],
        big: [rm0(Math.abs(net)), net < 0 ? 'down after one year' : 'up after one year'],
        sum: [`Payments: ${rm0(put)} × ${pay}% = ${rm0(got)}`, `Units: now worth ${rm0(put + change)}`, `Together: ${rm0(end)}, compared with the ${rm0(put)} you put in`],
        say: net < 0 ? 'The payment was real. The fall was bigger.' : move < 0 ? 'The payments covered the fall in price, this time.' : 'A good year. It doesn’t promise the next one.',
      }
    },
    note: 'An invented example, before broker fees and tax. It doesn’t predict any REIT.',
  },
  you: {
    when: 'When someone says that property is the only real investment.',
    watch: 'A very high yield that exists only because the price has collapsed.',
    next: 'Open one REIT’s annual report and find out who its biggest tenants are.',
  },
  decide: {
    setup: 'REIT A pays 5% and is full of tenants. REIT B pays 11%, its price fell by half, and its largest tenant is leaving. Both are on your screen. What’s a sensible first thought?',
    options: [
      ['B, because 11% is more than 5%', 'That 11% uses last year’s payment. With the tenant gone, next year’s could be far smaller.'],
      ['Find out why B’s yield is so high', 'Right. A high yield is a question, not an answer.', true],
      ['Borrow money and buy both', 'Borrowing to invest can leave you with a loss and a loan.'],
    ],
    take: 'Ask where the payment comes from, and whether it can continue.',
  },
  notes: ['That forgets the price.', null, 'One goes up and the other goes down, so you don’t add them.'],
  checks: [
    { q: 'How does a REIT mainly earn its money?', options: ['Rent from tenants', 'Members who join later', 'Printing new units'], answer: 0, why: 'Tenants pay rent. After costs, most of the profit is shared.', notes: [null, 'That would describe a Ponzi scheme.', 'New units don’t create rent.'] },
    { q: 'You need RM2,000 for fees in four months. Is a REIT a good place for it?', options: ['Yes, it pays income', 'No, the price could be lower when you need it', 'Yes, if it owns hospitals'], answer: 1, why: 'Short-term money belongs somewhere steady.', notes: ['The income is small, and the price can fall more.', null, 'The type of building doesn’t remove the risk.'] },
  ],
  action: 'Next time you’re in a mall, look up who owns it. It may be a REIT.',
}

export const INVEST_FEES: Lesson = {
  hook: '“Only 2%. That’s nothing!”',
  terms: ['mer', 'sales-charge', 'unit-trust'],
  see: ['What Malaysian funds charge', 'Where the money goes', 'The 20-year slice'],
  use: ['Find the fee in five minutes'],
  try: {
    title: 'What does a small fee take?',
    lead: 'Move the fee from 2% to 0.5%. That’s all you need to change.',
    inputs: [
      { key: 'put', label: 'You invest once', start: 10000, min: 500, max: 50000, step: 500, unit: 'RM' },
      { key: 'rate', label: 'Growth a year, before fees', start: 6, min: 0, max: 10, step: 0.5, unit: '%' },
      { key: 'fee', label: 'Fees a year', start: 2, min: 0, max: 3, step: 0.1, unit: '%' },
      { key: 'years', label: 'For', start: 20, min: 1, max: 40, unit: 'years' },
    ],
    run: ({ put, rate, fee, years }) => {
      const no = put * (1 + rate / 100) ** years, yes = put * (1 + (rate - fee) / 100) ** years, cost = no - yes
      return {
        shape: 'bars',
        parts: [
          { label: 'With no fees', value: no, text: rm0(no), tone: 'beige' },
          { label: `After ${fee}% a year`, value: yes, text: rm0(yes), tone: 'forest' },
          { label: 'Lost to fees', value: cost, text: rm0(cost), tone: 'clay' },
        ],
        big: [rm0(cost), 'is what the fees cost you'],
        sum: [`No fees: ${rm0(put)} growing at ${rate}% for ${years} ${years === 1 ? 'year' : 'years'} = ${rm0(no)}`, `With fees: growing at ${Number((rate - fee).toFixed(1))}% instead = ${rm0(yes)}`, `${rm0(no)} − ${rm0(yes)} = ${rm0(cost)}`],
        say: cost > put ? 'The fees cost more than the money you started with.' : fee === 0 ? 'Zero fees don’t really exist. Try 0.5%.' : rate < fee ? 'The fee is bigger than the growth, so the money shrinks.' : 'The fee also takes the growth that money would have earned.',
      }
    },
    note: 'The same growth every year, which never happens in real life. It isn’t a forecast of any fund.',
  },
  you: {
    when: 'Choosing a fund, a robo-advisor or your first investing app.',
    watch: '“Zero sales charge” in big letters, with a high yearly fee in small ones.',
    next: 'Find the yearly fee of one fund you’ve heard of.',
  },
  decide: {
    setup: 'Two funds follow the same index. Fund A charges 0.5% a year. Fund B charges 2% and gives you a free umbrella. You’re investing for 20 years. Which one?',
    options: [
      ['Fund B, for the service', 'On RM10,000, that umbrella could cost you thousands.'],
      ['Fund A, after checking that the other terms match', 'Right. They do the same job, so the lower cost wins.', true],
      ['Whichever did better last month', 'They follow the same index. Last month tells you very little.'],
    ],
    take: 'When two things do the same job, the price is a good way to choose.',
  },
  notes: ['That would be 0.2%.', null, 'That would be 20%.'],
  checks: [
    { q: 'You invest RM1,000 in a fund with a 5% sales charge. About how much is invested?', options: ['RM1,000', 'RM950', 'RM500'], answer: 1, why: 'About RM50 goes to the seller on day one.', notes: ['The charge is taken first.', null, 'That would be a 50% charge.'] },
    { q: 'Which fee do you pay even in a year when the fund loses money?', options: ['The yearly management fee', 'None', 'Only the switching fee'], answer: 0, why: 'It’s charged on the amount you have, not on your profit.', notes: [null, 'I wish. The yearly fee continues.', 'You pay that only when you switch.'] },
  ],
  action: 'Search for one fund’s “product highlights sheet” and find the fee table.',
}

export const BONDS: Lesson = {
  hook: '“Lend me RM50, I’ll give you RM52.”',
  terms: ['bond-loan', 'sukuk', 'coupon', 'maturity'],
  see: ['Side by side', 'The seesaw: rates up, prices down'],
  use: ['What else can go wrong', 'How people buy them here'],
  try: {
    title: 'Ride the seesaw',
    lead: 'You hold a RM1,000 bond that pays 4%. Move the interest rate and watch its price.',
    inputs: [
      { key: 'rate', label: 'New bonds now pay', start: 5, min: 1, max: 9, step: 0.5, unit: '%' },
      { key: 'years', label: 'Years left on yours', start: 3, min: 1, max: 20, unit: 'years' },
    ],
    run: ({ rate, years }) => {
      const r = rate / 100, k = (1 + r) ** -years, price = 40 * (1 - k) / r + 1000 * k, gap = price - 1000
      return {
        shape: 'bars',
        parts: [
          { label: 'Paid back at the end', value: 1000, text: 'RM1,000', tone: 'beige' },
          { label: 'Price if you sell today', value: price, text: rm0(price), tone: gap < -0.5 ? 'clay' : 'forest' },
        ],
        big: [rm0(price), 'if you sell today'],
        sum: [`${years} ${years === 1 ? 'payment' : 'payments'} of RM40, plus RM1,000 at the end`, `Each one is worth a little less today, at ${rate}% a year`, `Added together: ${rm0(price)}`],
        say: Math.abs(gap) < 0.5 ? 'The same rate, so the same price.' : gap < 0 ? 'Nobody pays full price for 4% when new ones pay more.' : 'Your 4% now looks generous, so buyers pay extra.',
      }
    },
    note: 'One payment a year, and no fees. It assumes that the issuer pays everything on time.',
  },
  you: {
    when: 'You’ll meet these inside EPF, unit trusts and robo-advisor portfolios.',
    watch: 'Anyone selling a “private bond” with a guaranteed high return.',
    next: 'Open a balanced fund’s factsheet and see how much of it is bonds or sukuk.',
  },
  decide: {
    setup: 'You’re saving RM1,000 for a course next year. A friend suggests a fund that holds 10-year bonds, because “bonds are safe”. What do you think?',
    options: [
      ['Agree. Bonds can’t fall', 'They can. Long ones move the most when rates change.'],
      ['Keep next year’s money somewhere steadier', 'Right. The time doesn’t match: 1 year of saving, 10-year bonds.', true],
      ['Put it all in shares instead', 'Those usually swing even more.'],
    ],
    take: 'Match how long the investment needs with how long you have.',
  },
  notes: ['That happens when rates fall.', null, 'Prices do react to new rates.'],
  checks: [
    { q: 'Which one is closest to a sukuk?', options: ['Lending money for interest', 'Owning a share in an asset and earning from it', 'A bank deposit'], answer: 1, why: 'Sukuk returns come from an asset, service or project.', notes: ['That’s a conventional bond.', null, 'Sukuk aren’t deposits, and PIDM doesn’t cover them.'] },
    { q: 'You hold a bond until the end, and the issuer pays everything. Do the ups and downs in price matter to you?', options: ['Yes, you lose the difference', 'No, you still get the full amount back', 'Only in leap years'], answer: 1, why: 'The price in between matters only if you sell early.', notes: ['You’d only lose it by selling.', null, 'Nice try.'] },
  ],
  action: 'Explain the seesaw to one friend, without using the word “yield”.',
}

export const ROBO: Lesson = {
  hook: '“The app says I’m Balanced Growth 14.”',
  terms: ['robo', 'rebalance', 'portfolio'],
  see: ['Who is responsible?', 'What it costs', 'Robot or human?'],
  use: ['What the app does not know'],
  try: {
    title: 'When the minimum fee bites',
    lead: 'Start small, then move your balance up. When does the minimum stop mattering?',
    inputs: [
      { key: 'have', label: 'Your balance', start: 500, min: 100, max: 20000, step: 100, unit: 'RM' },
      { key: 'pct', label: 'Platform fee a year', start: 0.8, min: 0.2, max: 2, step: 0.1, unit: '%' },
      { key: 'min', label: 'Minimum fee a month', start: 5, min: 0, max: 10, step: 1, unit: 'RM' },
    ],
    run: ({ have, pct, min }) => {
      const normal = have * pct / 100, least = min * 12, pay = Math.max(normal, least), real = pay / have * 100, even = Math.ceil(least / pct * 100)
      return {
        shape: 'bars',
        parts: [
          { label: `The ${pct}% fee`, value: normal, text: rm0(normal), tone: 'forest' },
          { label: 'The minimum for a year', value: least, text: rm0(least), tone: 'clay' },
        ],
        big: [`${real.toFixed(1)}%`, 'of your balance goes to fees in a year'],
        sum: [`${rm0(have)} × ${pct}% = ${rm0(normal)} a year`, `RM${min} × 12 = ${rm0(least)} a year`, `You pay the bigger one: ${rm0(pay)}`],
        say: least > normal ? `The minimum costs you more, until you have about ${rm0(even)}.` : 'Your balance is big enough that the minimum doesn’t matter.',
      }
    },
    note: 'Not every company has a minimum, and some waive it for new or regular investors. The fees inside the funds are extra.',
  },
  you: {
    when: 'The first time you download an investing app.',
    watch: 'A small balance that you forget about while a monthly minimum keeps running.',
    next: 'Before you sign up, find the fee page, the withdrawal page and the licence.',
  },
  decide: {
    setup: 'The app asks how long you’ll invest. The honest answer is 8 months. If you say 10 years, it shows a much higher “expected return”. What do you choose?',
    options: [
      ['10 years. More return, please', 'The app will now take risks that you have no time to recover from.'],
      ['8 months, and consider plain savings instead', 'Right. Money you need soon probably shouldn’t be invested at all.', true],
      ['Somewhere in the middle', 'Half a lie still gets you the wrong portfolio.'],
    ],
    take: 'The app can only be as good as your answers.',
  },
  notes: ['Markets can still fall.', null, 'PIDM protects deposits, not investments.'],
  checks: [
    { q: 'What does “rebalancing” mean?', options: ['Refunding your losses', 'Bringing the mix back to its plan', 'Changing your password'], answer: 1, why: 'If shares grow too big a part, some are sold to return to the plan.', notes: ['Nobody refunds losses.', null, 'That’s a good habit, but it’s something else.'] },
    { q: 'You have RM600 in a robo-advisor with a RM5 minimum each month, and no waiver. What share goes to fees in a year?', options: ['0.8%', '10%', '1%'], answer: 1, why: 'RM5 × 12 = RM60, and RM60 is 10% of RM600.', notes: ['That’s the advertised rate, but the minimum is bigger here.', null, 'RM60 is much more than 1% of RM600.'] },
  ],
  action: 'Look up one robo-advisor on the Securities Commission’s website. Is it licensed?',
}
