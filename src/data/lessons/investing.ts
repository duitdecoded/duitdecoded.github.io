import { grow } from '../../lib/calc'
import { rm, rm0 } from '../../lib/format'
import type { Lesson } from './types'

export const INFLATION: Lesson = {
  hook: '“Everything is so expensive now.”',
  terms: ['inflation', 'purchasing-power', 'cpi', 'opr'],
  see: ['Why it feels higher than 1.9%', 'Lower inflation does not mean lower prices'],
  use: ['What it does to your money'],
  try: {
    title: 'What will this cost later?',
    lead: 'Pick something you buy, then move time forward.',
    inputs: [
      { key: 'price', label: 'Price today', start: 50, min: 5, max: 500, step: 5, unit: 'RM' },
      { key: 'rate', label: 'Prices rise each year by', start: 2, min: 0, max: 8, step: 0.5, unit: '%' },
      { key: 'years', label: 'Years from now', start: 10, min: 1, max: 30, unit: 'years' },
    ],
    run: ({ price, rate, years }) => {
      const up = (1 + rate / 100) ** years, later = price * up, buys = price / up
      return {
        shape: 'bars',
        parts: [
          { label: 'Price today', value: price, text: rm(price), tone: 'beige' },
          { label: `Price in ${years} ${years === 1 ? 'year' : 'years'}`, value: later, text: rm(later), tone: 'clay' },
          { label: `What ${rm0(price)} kept as cash could still buy`, value: buys, text: rm(buys), tone: 'forest' },
        ],
        big: [rm(later), `for the same thing in ${years} ${years === 1 ? 'year' : 'years'}`],
        sum: [`${rm0(price)} × (1 + ${rate}%), repeated ${years} ${years === 1 ? 'time' : 'times'} = ${rm(later)}`, `Going backwards: ${rm0(price)} ÷ ${up.toFixed(3)} = ${rm(buys)}`],
        say: rate === 0 ? 'With no inflation, your cash keeps all of its buying power.' : `Cash in a drawer would lose about ${Math.round((1 - 1 / up) * 100)}% of its buying power.`,
      }
    },
    note: 'An illustration with the same rate every year. Real inflation moves up and down.',
  },
  you: {
    when: 'Grocery runs, rent renewals, and your first salary review.',
    watch: 'A pay rise or a savings rate that is lower than inflation.',
    next: 'Write down the price of five things you buy every week. Check them again in three months.',
  },
  decide: {
    setup: 'You have RM1,000 for next semester’s rent deposit. A friend says cash is “dying” because of inflation and you should put it in something risky. What do you do?',
    options: [
      ['Put it all in. Inflation is scary', 'You need this money in a few months. A sudden drop would hurt far more than a 2% price rise.'],
      ['Keep it in a savings account until you need it', 'Right. Over a few months, inflation takes a few ringgit. Safety matters more here.', true],
      ['Spend it now, before prices go up', 'Then you have no deposit.'],
    ],
    take: 'Inflation is a slow leak. It matters most for money you’ll keep for years.',
  },
  notes: ['That would be falling prices, called deflation.', null, 'That would be 0% inflation.'],
  checks: [
    { q: 'You get a 4% pay rise. Prices rose 2%. About how much better off are you?', options: ['6%', '4%', '2%'], answer: 2, why: '4% more pay minus 2% higher prices leaves about 2%.', notes: ['You subtract inflation. You don’t add it.', 'That ignores higher prices.', null] },
    { q: 'True or false: everybody in Malaysia experiences the same inflation.', options: ['True', 'False'], answer: 1, why: 'The national figure is an average basket. What you buy and where you live change your own.', notes: ['Someone who eats out daily has a different basket from someone who cooks.', null] },
  ],
  action: 'Keep today’s grocery receipt. Compare it with the same basket in June.',
}

export const COMPOUND: Lesson = {
  hook: '“I’ll start when I earn more.”',
  terms: ['compound-interest', 'simple-interest', 'return', 'reinvest', 'dividend'],
  see: ['Simple and compound', 'A quick trick: the rule of 72'],
  use: ['How to start small', 'What works against you'],
  try: {
    title: 'Watch a small amount grow',
    lead: 'Change one thing at a time. Which one matters most?',
    inputs: [
      { key: 'month', label: 'You add each month', start: 100, min: 10, max: 1000, step: 10, unit: 'RM' },
      { key: 'years', label: 'For this many years', start: 30, min: 1, max: 40, unit: 'years' },
      { key: 'rate', label: 'Return a year', start: 4, min: 0, max: 8, step: 0.5, unit: '%' },
    ],
    run: ({ month, years, rate }) => {
      const at = [...new Set([years / 4, years / 2, years * 3 / 4, years].map(y => Math.max(1, Math.round(y))))]
      const end = grow(month, years, rate)
      return {
        shape: 'columns',
        parts: at.map((y, i) => { const g = grow(month, y, rate); return { label: `Year ${y}`, value: g.total, text: rm0(g.total), tone: i === at.length - 1 ? 'gold' as const : 'forest' as const } }),
        big: [rm0(end.total), `after ${years} ${years === 1 ? 'year' : 'years'}`],
        sum: [`You put in: ${rm0(month)} × 12 × ${years} = ${rm0(end.put)}`, `Growth: ${rm0(end.total)} − ${rm0(end.put)} = ${rm0(end.growth)}`],
        say: rate === 0 ? 'With no return, you only have what you put in.' : end.growth > end.put ? 'The growth is now bigger than everything you put in.' : `${Math.round(end.growth / end.total * 100)}% of the final amount came from growth. Try more years.`,
      }
    },
    note: 'Growth is added monthly at the same rate every year. Real returns change, fees apply, and investments can lose money.',
  },
  you: {
    when: 'Your first allowance with a little left over, or your first salary with EPF.',
    watch: 'Breaking into long-term money, and fees that look tiny.',
    next: 'Choose an amount you won’t miss. Even RM30 a month counts.',
  },
  decide: {
    setup: 'You have RM100 a month spare. You also carry a card balance that charges 18% a year. Where should the RM100 go first?',
    options: [
      ['Into an investment, to start compounding', 'Starting early is great, but the card is compounding against you at 18%.'],
      ['Towards the card balance', 'Right. Every ringgit you clear stops costing you 18% a year. Then point the RM100 at your future.', true],
      ['Keep it in cash', 'Useful as a small cushion. After that, the card needs it more.'],
    ],
    take: 'Stop compounding from working against you before you ask it to work for you.',
  },
  notes: ['That’s simple interest. It forgets the RM50 you already earned.', null, 'RM100 is two years of simple interest added together.'],
  checks: [
    { q: 'Using the rule of 72, about how long does money take to double at 6% a year?', options: ['6 years', '12 years', '72 years'], answer: 1, why: '72 ÷ 6 = 12 years. It’s a rough guide.', notes: ['That would need about 12% a year.', null, 'Divide 72 by the return.'] },
    { q: 'Which change usually adds the most over a lifetime?', options: ['Starting ten years earlier', 'Checking your account daily', 'Switching every time something looks better'], answer: 0, why: 'Time lets growth earn its own growth. It can’t be added later.', notes: [null, 'Looking at it doesn’t make it grow.', 'Switching often costs fees and time.'] },
  ],
  action: 'Set up a RM30 monthly transfer to savings, the day after your money arrives.',
}

export const RISK: Lesson = {
  hook: '“I made RM200 doing nothing.”',
  terms: ['risk', 'unit-trust', 'etf', 'cooling-off', 'return'],
  see: ['A ladder of risk', 'The sum nobody shows you'],
  use: ['Are you ready? Five honest questions', 'Words you will meet'],
  try: {
    title: 'How would a bad year feel?',
    lead: 'Choose an amount and a drop. Be honest about the last number.',
    inputs: [
      { key: 'put', label: 'You invest', start: 1000, min: 100, max: 20000, step: 100, unit: 'RM' },
      { key: 'fall', label: 'The market falls by', start: 30, min: 5, max: 70, step: 5, unit: '%' },
    ],
    run: ({ put, fall }) => {
      const left = put * (1 - fall / 100), back = Math.round((put / left - 1) * 100)
      return {
        shape: 'bars',
        parts: [
          { label: 'What you put in', value: put, text: rm0(put), tone: 'beige' },
          { label: 'What you see on the app', value: left, text: rm0(left), tone: 'clay' },
        ],
        big: [`+${back}%`, 'needed to get back to where you started'],
        sum: [`${rm0(put)} − ${fall}% = ${rm0(left)}`, `${rm0(put)} ÷ ${rm0(left)} means a gain of ${back}%`],
        say: `Could you see ${rm0(put - left)} disappear and still leave it alone? If not, the amount is too big, or this product isn’t for you.`,
      }
    },
    note: 'A picture of how losses work. It doesn’t predict any market, and recovery is never guaranteed.',
  },
  you: {
    when: 'A friend’s app, a TikTok about passive income, or your first bonus.',
    watch: 'People who talk only about gains. Ask about their worst month.',
    next: 'Answer the five honest questions. Fix the first “no” before you invest.',
  },
  decide: {
    setup: 'You have RM1,500. It’s your whole emergency fund. A friend says a fund went up 18% last year. What do you do?',
    options: [
      ['Put in all RM1,500', 'If your laptop dies during a market drop, you’d have to sell at a loss.'],
      ['Keep the fund, and learn with a small amount once you have extra', 'Right. Your cushion is what allows you to wait when markets fall.', true],
      ['Borrow RM1,500 so that you can do both', 'The loan must be repaid even if the fund falls.'],
    ],
    take: 'Last year’s return is history. Your emergency fund is for next month.',
  },
  notes: ['50% of RM500 is only RM250.', 'That gives you RM875.', null],
  checks: [
    { q: 'Which money is best suited to investing?', options: ['Next semester’s rent', 'Money you won’t need for many years', 'Your only emergency fund'], answer: 1, why: 'With time, you aren’t forced to sell when prices are down.', notes: ['You’ll need it soon, whatever the market is doing.', null, 'It has a job already: surprises.'] },
    { q: 'True or false: a licensed company can guarantee you high returns with no risk.', options: ['True', 'False'], answer: 1, why: 'A licence doesn’t remove risk. Anyone promising that is waving a red flag.', notes: ['Licensed or not, no investment is free of risk.', null] },
  ],
  action: 'Write down one sentence: “I could leave this money alone for ___ years.”',
}

export const DIVERSIFY: Lesson = {
  hook: '“This one company can’t go wrong.”',
  terms: ['diversification', 'etf', 'unit-trust', 'portfolio', 'bond-loan'],
  see: ['What one failure costs you', 'Looks spread, but is it?'],
  use: ['How beginners usually do it', 'What it cannot do'],
  try: {
    title: 'Drop one basket',
    lead: 'Spread your money, then let one of them fall.',
    inputs: [
      { key: 'put', label: 'Your money', start: 1000, min: 100, max: 20000, step: 100, unit: 'RM' },
      { key: 'n', label: 'Spread equally across', start: 5, min: 1, max: 20, unit: 'companies' },
      { key: 'fall', label: 'One of them falls by', start: 100, min: 10, max: 100, step: 10, unit: '%' },
    ],
    run: ({ put, n, fall }) => {
      const each = put / n, lost = each * fall / 100, pct = lost / put * 100
      return {
        shape: 'split',
        parts: [{ label: 'Still there', value: put - lost, text: rm0(put - lost), tone: 'forest' }, { label: 'Lost', value: lost, text: rm0(lost), tone: 'clay' }],
        big: [`${pct < 10 ? pct.toFixed(1).replace('.0', '') : Math.round(pct)}%`, 'of your money lost'],
        sum: [`${rm0(put)} ÷ ${n} = ${rm0(each)} in each`, `${rm0(each)} × ${fall}% = ${rm0(lost)} lost`],
        say: n === 1 ? 'Everything depended on one company.' : `With only one company, the same fall would have cost you ${rm0(put * fall / 100)}.`,
      }
    },
    note: 'Only one company falls here and the rest stay still. In a real crash, many fall together.',
  },
  you: {
    when: 'The moment you’re so sure about one investment that you want to put everything in.',
    watch: 'Different names with the same weakness.',
    next: 'List what you own, and write one thing that could make each fall.',
  },
  decide: {
    setup: 'Your new employer sells staff shares at a discount. You have RM5,000 saved. What sounds sensible?',
    options: [
      ['Put in all RM5,000. I work there, so I know it', 'If the company struggles, you could lose your job and your savings in the same month.'],
      ['Keep your emergency fund, and make it only a small part of what you invest', 'Right. You can enjoy the discount without tying everything to one company.', true],
      ['Borrow to buy even more', 'Now a fall leaves you with a loan as well.'],
    ],
    take: 'Your salary already depends on that company. Your savings don’t have to.',
  },
  notes: ['Five names, one industry. One piece of news can hit them all.', null, 'Then your job and your savings depend on the same company.'],
  checks: [
    { q: 'You own three funds. All of them hold the same ten companies at the top. Are you diversified?', options: ['Yes, three is enough', 'Not as much as it looks', 'Yes, funds are always diversified'], answer: 1, why: 'You’ve mostly bought the same companies three times.', notes: ['Count the differences, not the names.', null, 'It depends on what’s inside.'] },
    { q: 'RM1,000 is split equally across 10 companies. One fails completely. How much do you lose?', options: ['RM10', 'RM100', 'RM1,000'], answer: 1, why: 'RM1,000 ÷ 10 = RM100 in each.', notes: ['That would be 100 companies.', null, 'That’s what happens with only one.'] },
  ],
  action: 'Pick any fund, open its factsheet and read the top ten holdings.',
}

export const ASNB: Lesson = {
  hook: '“Just put it in ASB.”',
  terms: ['fixed-deposit', 'unit-trust', 'distribution', 'pidm'],
  see: ['The short version', 'ASB and ASM, in plain words'],
  use: ['Who can open what?', 'How to choose between them', 'Careful with borrowing to invest'],
  try: {
    title: 'Promised, or hoped for?',
    lead: 'Compare one year. Then make the fund have a worse year.',
    inputs: [
      { key: 'put', label: 'You put in', start: 1000, min: 100, max: 20000, step: 100, unit: 'RM' },
      { key: 'fd', label: 'Fixed deposit rate', start: 1.8, min: 1, max: 4, step: 0.05, unit: '%' },
      { key: 'sen', label: 'Fund pays, per unit', start: 5, min: 0, max: 7, step: 0.25, unit: 'sen' },
    ],
    run: ({ put, fd, sen }) => {
      const a = put * fd / 100, b = put * sen / 100, d = Math.abs(a - b)
      return {
        shape: 'bars',
        parts: [
          { label: 'Fixed deposit, agreed at the start', value: a, text: rm(a), tone: 'forest' },
          { label: 'Fund, known at the end', value: b, text: rm(b), tone: 'gold' },
        ],
        big: [rm(d), d < 0.005 ? 'difference this time' : b > a ? 'more from the fund, this time' : 'more from the deposit, this time'],
        sum: [`Deposit: ${rm0(put)} × ${fd}% = ${rm(a)}`, `Fund: ${rm0(put)} × ${sen} sen = ${rm(b)}`],
        say: sen === 0 ? 'A fund is allowed to pay nothing. A deposit still pays the rate you agreed.' : 'You knew the first bar on day one. You could only hope for the second.',
      }
    },
    note: 'Assumes RM1 units and money that stays in all year. These are examples, not offers.',
  },
  you: {
    when: 'Festive money, a scholarship balance, or advice from relatives.',
    watch: 'Last year’s number being quoted as if it were a promise.',
    next: 'Write down when you need the money. Then see which option fits that date.',
  },
  decide: {
    setup: 'You have RM2,000 for next semester’s fees, due in five months. Your cousin says ASB pays the most. What do you do?',
    options: [
      ['Put it in ASB for five months', 'Possible if you’re eligible, but the yearly distribution rewards money that stays. You also want zero surprises with fees.'],
      ['Use a short deposit that ends before the due date, or a savings account', 'Right. You know the date and the amount, so choose something predictable.', true],
      ['Borrow more so that the return covers the fees', 'The loan is certain. The return isn’t.'],
    ],
    take: 'Choose by your date first, and by the rate second.',
  },
  notes: ['ASB announces its distribution at the end of its year.', 'ASM announces its distribution at the end of its year.', null],
  checks: [
    { q: 'A bank that’s a PIDM member fails. Which of these is covered, up to the limit?', options: ['Your ASM units', 'Your fixed deposit at that bank', 'Both'], answer: 1, why: 'PIDM protects deposits. Unit trusts aren’t deposits.', notes: ['Units in a fund aren’t covered by PIDM.', null, 'Only the deposit is.'] },
    { q: 'A fund pays 5 sen per unit. You held 2,000 units all year. How much is that?', options: ['RM10', 'RM100', 'RM1,000'], answer: 1, why: '2,000 × RM0.05 = RM100.', notes: ['That’s half a sen per unit.', null, 'That’s 50 sen per unit.'] },
  ],
  action: 'Ask the person who gave you advice: “Is that rate promised, or is it last year’s?”',
}

export const INVSCAM: Lesson = {
  hook: '“RM350 in, RM10,000 out, three hours!”',
  terms: ['ponzi', 'clone-firm', 'alert-list', 'nsrc'],
  see: ['How it usually goes', 'Common types in Malaysia'],
  use: ['How to check a company', 'If you have already paid'],
  spot: {
    title: 'Find the red flags',
    from: 'A message in a Telegram group you never joined',
    lines: [
      ['Good morning everyone! Coach Daniel here.'],
      ['Today’s plan: put in RM350, receive RM10,000 in 3 hours. 100% guaranteed.', 'Guaranteed, huge and fast. No honest investment offers that.'],
      ['We are registered with SC, licence number in our bio.', 'Anyone can type a number. Look it up on the Securities Commission’s own website.'],
      ['Transfer to our treasurer: Maybank, NUR AISYAH BINTI A.', 'It’s a person’s account, not a licensed company’s.'],
      ['Only 7 slots left, closing at 2pm.', 'The hurry is there to stop you from checking.'],
      ['A small 10% tax must be paid before withdrawal.', 'Paying to get your own money out is how they take a second bite.'],
      ['Bring 2 friends and get a RM100 bonus!', 'Rewards for recruiting are a classic sign of a Ponzi scheme.'],
    ],
    after: 'This message is made up, and so are the names. Real ones may be more polished, but they use the same moves.',
  },
  you: {
    when: 'You’re added to a group, or a friend is suddenly very excited about “passive income”.',
    watch: 'Big promises, a personal bank account and a deadline.',
    next: 'Save sc.com.my in your browser, and check every offer there first.',
  },
  decide: {
    setup: 'You put RM500 into an app. Your balance says RM4,200. To withdraw, you must pay a RM420 “tax”. What do you do?',
    options: [
      ['Pay RM420 to get RM4,200', 'The RM4,200 is only a number on their screen. You’d lose RM420 more.'],
      ['Stop paying, call your bank and 997, and keep the evidence', 'Right. Speed gives you the best chance, and it cuts your loss.', true],
      ['Ask the group whether anyone has managed it', 'The group belongs to the scammers. They’ll all say yes.'],
    ],
    take: 'You should never have to pay to receive your own money.',
  },
  notes: ['Scammers can pay small amounts too.', null, 'You didn’t invest in anything. They sent you RM60 of bait.'],
  checks: [
    { q: 'You search a company on the Investor Alert List and find nothing. What does that mean?', options: ['It’s safe', 'It’s licensed', 'You still need to check the licence'], answer: 2, why: 'The list isn’t complete. Not being listed isn’t the same as being authorised.', notes: ['New scams may not be listed yet.', 'The list shows warnings, not licences.', null] },
    { q: 'What is a clone firm?', options: ['A company that copies products', 'A scammer pretending to be a real licensed company', 'A company with many branches'], answer: 1, why: 'The name and licence are real, but the contact details belong to the scammer. Call the real firm.', notes: ['That’s about products, not identity.', null, 'Branches are normal.'] },
  ],
  action: 'Check your Telegram settings: who can add you to groups?',
}
