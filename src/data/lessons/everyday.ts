import { rm0 } from '../../lib/format'
import type { Lesson } from './types'

export const CAR: Lesson = {
  hook: '“Only RM410 a month!”',
  terms: ['ncd', 'comprehensive', 'excess', 'road-tax'],
  see: ['What a small car costs in the Klang Valley', 'Understanding car insurance'],
  use: ['New or used?', 'Five checks before you sign'],
  try: {
    title: 'Build your own car month',
    lead: 'Move the sliders to your real life.',
    inputs: [
      { key: 'loan', label: 'Loan instalment', start: 410, min: 0, max: 1500, step: 10, unit: 'RM' },
      { key: 'km', label: 'Distance a day', start: 60, min: 5, max: 150, step: 5, unit: 'km' },
      { key: 'road', label: 'Toll and parking a month', start: 260, min: 0, max: 700, step: 10, unit: 'RM' },
      { key: 'year', label: 'Insurance, road tax, service a year', start: 1580, min: 400, max: 6000, step: 20, unit: 'RM' },
    ],
    run: ({ loan, km, road, year }) => {
      const fuel = (km * 30 / 22) * 2.05, share = year / 12, total = loan + fuel + road + share
      return {
        shape: 'split',
        parts: [
          { label: 'Loan', value: loan, text: rm0(loan), tone: 'forest' },
          { label: 'Petrol', value: fuel, text: rm0(fuel), tone: 'gold' },
          { label: 'Toll and parking', value: road, text: rm0(road), tone: 'clay' },
          { label: 'Yearly bills ÷ 12', value: share, text: rm0(share), tone: 'beige' },
        ],
        big: [rm0(total), 'a month, all in'],
        sum: [`Petrol: ${km}km × 30 days ÷ 22km a litre × RM2.05 = ${rm0(fuel)}`, `Yearly bills: ${rm0(year)} ÷ 12 = ${rm0(share)}`, `Total: ${rm0(loan)} + ${rm0(fuel)} + ${rm0(road)} + ${rm0(share)} = ${rm0(total)}`],
        say: loan === 0 ? 'Even a car that’s fully paid for has a monthly cost.' : total >= loan * 2 ? 'The real cost is at least double the instalment.' : `The instalment hides another ${rm0(total - loan)} a month.`,
      }
    },
    note: 'Uses Belanjawanku’s assumptions of 22km a litre and RM2.05 a litre. Your car and today’s pump price will differ.',
  },
  you: {
    when: 'Your first job, a long commute, or a cousin selling a used car.',
    watch: 'Yearly bills. Insurance, road tax and a service can land in the same month.',
    next: 'Ask for an insurance quote before you choose the car.',
  },
  decide: {
    setup: 'You take home RM2,480. The car you like costs RM971 a month all in. Your office is 10 minutes from an LRT station. What do you do first?',
    options: [
      ['Set aside RM971 a month for three months and take the train', 'Strong. You’ll feel the real cost, and you’ll have almost RM3,000 for a deposit if you still want it.', true],
      ['Sign now, before the promotion ends', 'Promotions come back. A nine-year loan is much harder to undo.'],
      ['Choose a longer loan to make the instalment smaller', 'Only the loan shrinks. Petrol, toll, parking and insurance stay the same.'],
    ],
    take: 'Test the cost before you sign for it.',
  },
  notes: ['Careful driving saves repairs, not toll or insurance.', 'Petrol is only one piece.', null],
  checks: [
    { q: 'You have third-party insurance and hit a pillar. Who pays to fix your car?', options: ['The insurer', 'You do', 'The car park'], answer: 1, why: 'Third-party cover pays for harm to other people and their property, not your own car.', notes: ['Only comprehensive cover includes crash damage to your own car.', null, 'Not when you drove into it.'] },
    { q: 'Insurance, road tax and servicing cost RM1,800 a year. How much should you put aside monthly?', options: ['RM150', 'RM180', 'Nothing until renewal'], answer: 0, why: 'RM1,800 ÷ 12 = RM150 a month.', notes: [null, 'That’s dividing by 10.', 'Then one month has to carry the whole RM1,800.'] },
  ],
  action: 'Look up what your usual trip costs by train or bus, and compare it with driving.',
}

export const SAFE: Lesson = {
  hook: '“It’s somewhere in my e-wallet.”',
  terms: ['pidm', 'deposit', 'basic-account'],
  see: ['What PIDM protects', 'Match the money to the place'],
  use: ['A simple set-up that works', 'How to compare savings accounts'],
  try: {
    title: 'Give every ringgit a home',
    lead: 'Type in your savings. See how the pots fill up.',
    inputs: [
      { key: 'all', label: 'Money you have now', start: 2400, min: 100, max: 20000, step: 50, unit: 'RM' },
      { key: 'month', label: 'You spend in a month', start: 700, min: 100, max: 3000, step: 50, unit: 'RM' },
      { key: 'goal', label: 'For a goal this year', start: 600, min: 0, max: 5000, step: 50, unit: 'RM' },
    ],
    run: ({ all, month, goal }) => {
      const spend = Math.min(all, month), safe = Math.min(all - spend, month), g = Math.min(all - spend - safe, goal), rest = all - spend - safe - g
      return {
        shape: 'split',
        parts: [
          { label: 'This month: main account and e-wallet', value: spend, text: rm0(spend), tone: 'gold' },
          { label: 'Emergencies: a second account', value: safe, text: rm0(safe), tone: 'forest' },
          { label: 'Your goal: savings or a short deposit', value: g, text: rm0(g), tone: 'clay' },
          { label: 'Free to plan', value: rest, text: rm0(rest), tone: 'beige' },
        ],
        big: [rm0(safe), 'ready for an emergency'],
        sum: [`${rm0(all)} − ${rm0(spend)} to spend = ${rm0(all - spend)}`, `Up to one month for emergencies: ${rm0(safe)}`, `Then your goal: ${rm0(g)}, leaving ${rm0(rest)}`],
        say: all <= month ? 'Right now it all goes on this month. Even RM20 in a second account is a start.' : safe < month ? 'Your emergency pot isn’t at one month yet. Fill it before the goal.' : g < goal ? 'Your cushion covers a month. The goal is next in line.' : 'Every pot is full. You can decide what the rest is for.',
      }
    },
    note: 'A simple order: this month, then one month of cushion, then the goal. Change it to suit your life. Nothing you enter is saved.',
  },
  you: {
    when: 'Opening a student account, or finding money spread over four apps.',
    watch: 'Savings that sit one tap away from your shopping cart.',
    next: 'Move your savings to a separate account, and give it a name.',
  },
  decide: {
    setup: 'An app you’ve never heard of offers 8% a year on “savings”. It says your money is “fully protected”. What do you check first?',
    options: [
      ['How fast the money grows', 'The number is the bait. Check who is holding your money.'],
      ['Whether it’s a PIDM member, or licensed at all', 'Right. Look it up on PIDM’s and Bank Negara’s own websites, not through a link in the app.', true],
      ['How many people have downloaded it', 'Downloads can be bought. A licence can be checked.'],
    ],
    take: '“Protected” is only worth something when you know by whom.',
  },
  notes: ['Fixed deposits are covered as well.', null, 'You don’t have to register. It’s automatic.'],
  checks: [
    { q: 'A scammer tricks you into sending RM2,000. Will PIDM pay you back?', options: ['Yes, it’s under RM250,000', 'No. Call your bank and 997 straight away', 'Yes, after 30 days'], answer: 1, why: 'PIDM covers bank failure, not scams. Speed matters: your bank and the 997 hotline may still be able to stop the money.', notes: ['The limit only matters when a member bank fails.', null, 'There’s no such claim.'] },
    { q: 'Which place suits emergency money best?', options: ['A separate savings account', 'A 12-month fixed deposit', 'Shares'], answer: 0, why: 'You can reach it the same day, and it isn’t mixed with your spending.', notes: [null, 'Taking it out early usually costs interest.', 'You might have to sell when prices are down.'] },
  ],
  action: 'Rename one of your accounts “Do not touch”.',
}

export const BUDGET: Lesson = {
  hook: '“Dishwashing liquid costs HOW much?”',
  terms: ['budget', 'fixed-cost'],
  see: ['What a month costs, by city', 'Where it goes'],
  use: ['Build your budget in four steps', 'Cheaper without being miserable'],
  try: {
    title: 'Can you move out on this?',
    lead: 'Put in your real numbers, or a guess.',
    inputs: [
      { key: 'come', label: 'Money in each month', start: 1400, min: 300, max: 5000, step: 50, unit: 'RM' },
      { key: 'room', label: 'Room and bills', start: 500, min: 0, max: 2000, step: 10, unit: 'RM' },
      { key: 'food', label: 'Food a day', start: 16, min: 5, max: 60, step: 1, unit: 'RM' },
      { key: 'move', label: 'Transport a month', start: 80, min: 0, max: 600, step: 10, unit: 'RM' },
      { key: 'rest', label: 'Everything else a month', start: 240, min: 0, max: 1500, step: 10, unit: 'RM' },
    ],
    run: ({ come, room, food, move, rest }) => {
      const eat = food * 30, out = room + eat + move + rest, gap = come - out
      return {
        shape: 'split',
        parts: [
          { label: 'Room and bills', value: room, text: rm0(room), tone: 'forest' },
          { label: 'Food', value: eat, text: rm0(eat), tone: 'gold' },
          { label: 'Transport', value: move, text: rm0(move), tone: 'clay' },
          { label: 'Everything else', value: rest, text: rm0(rest), tone: 'beige' },
        ],
        big: [rm0(Math.abs(gap)), gap >= 0 ? 'left each month' : 'short each month'],
        sum: [`Food: ${rm0(food)} × 30 days = ${rm0(eat)}`, `Money out: ${rm0(out)}`, `Money in: ${rm0(come)}`],
        say: gap < 0 ? `Over a year you’d be short by ${rm0(-gap * 12)}. Look at the biggest part first.` : gap < come * 0.05 ? 'It works, but only if nothing goes wrong. Try to leave a bigger gap.' : 'You have some room for surprises. Move part of it to savings on day one.',
      }
    },
    note: 'A quick test, not a full budget. Nothing you enter is saved.',
  },
  you: {
    when: 'Leaving the hostel, starting an internship in another city, or your first job.',
    watch: 'Week four. That’s when the forgotten costs show up.',
    next: 'Track one normal month before you sign for a more expensive room.',
  },
  decide: {
    setup: 'Room A is RM300, 15km from campus, with about RM180 a month in rides. Room B is RM420, a 10-minute walk away. Which is the better deal?',
    options: [
      ['Room A. RM300 is cheaper', 'With transport it’s RM480 a month, and a lot of time in traffic.'],
      ['Room B. It costs RM420 all in', 'Right. It’s RM60 cheaper each month once you count the rides.', true],
      ['They’re the same', 'Add it up: RM300 + RM180 = RM480, compared with RM420.'],
    ],
    take: 'Always add rent and transport together.',
  },
  notes: ['Compare it with what goes out: RM1,200.', null, 'Then next month you’ll owe the RM100 too, with interest.'],
  checks: [
    { q: 'You spend RM18 a day on food. How much is that in 30 days?', options: ['RM180', 'RM540', 'RM360'], answer: 1, why: 'RM18 × 30 = RM540.', notes: ['That’s 10 days.', null, 'That’s 20 days.'] },
    { q: 'Which cost do first budgets most often forget?', options: ['Rent', 'Laundry and trips home', 'Food'], answer: 1, why: 'Rent and food are hard to forget. The small and the occasional ones catch people out.', notes: ['You won’t forget that one. Your landlord will help.', null, 'Your stomach will remind you.'] },
  ],
  action: 'Write down everything you spend today, including the RM2 things.',
}

export const SALES: Lesson = {
  hook: '“Two minutes left!”',
  terms: ['anchor-price', 'bait-ad', 'unit-price', 'kpdn'],
  see: ['The only sums you need'],
  use: ['Before you press “Place order”', 'What Malaysian rules say', 'Something looks wrong?'],
  try: {
    title: 'Did free shipping save you money?',
    lead: 'Compare paying for shipping with filling the cart.',
    inputs: [
      { key: 'want', label: 'The thing you wanted', start: 25, min: 5, max: 200, step: 1, unit: 'RM' },
      { key: 'ship', label: 'Shipping', start: 8, min: 0, max: 30, step: 1, unit: 'RM' },
      { key: 'extra', label: 'Extras you added', start: 47, min: 0, max: 200, step: 1, unit: 'RM' },
      { key: 'need', label: 'Extras you needed anyway', start: 0, min: 0, max: 200, step: 1, unit: 'RM' },
    ],
    run: ({ want, ship, extra, need }) => {
      const n = Math.min(need, extra), plain = want + ship, cart = want + extra, diff = cart - n - plain
      return {
        shape: 'bars',
        parts: [
          { label: 'Just the item, plus shipping', value: plain, text: rm0(plain), tone: 'forest' },
          { label: 'Full cart, free shipping', value: cart, text: rm0(cart), tone: 'clay' },
        ],
        big: [rm0(Math.abs(diff)), diff > 0 ? 'spent on things you didn’t need' : diff < 0 ? 'really saved' : 'difference'],
        sum: [`Just the item: ${rm0(want)} + ${rm0(ship)} = ${rm0(plain)}`, `Full cart: ${rm0(want)} + ${rm0(extra)} = ${rm0(cart)}`, `Extras you needed anyway: ${rm0(n)}`],
        say: diff > 0 ? 'Paying for shipping would have been cheaper.' : diff < 0 ? 'This time the cart was a good idea, because you needed the extras.' : 'It makes no difference this time.',
      }
    },
    note: 'Assumes that the extras reach the free-shipping minimum.',
  },
  you: {
    when: 'Double-date sales, payday sales, and any time you’re bored at midnight.',
    watch: 'Adding things to reach a minimum.',
    next: 'Start a list of things you need, with today’s prices. Open it before the next sale.',
  },
  decide: {
    setup: 'A jacket you’ve wanted for two months was RM140. Tonight it’s RM98, and you’ve budgeted RM100 for it. What do you do?',
    options: [
      ['Buy it', 'Right. You needed it, you know the normal price, and it fits your budget. That’s a real saving.', true],
      ['Add a second one, because the voucher starts at RM150', 'Now you’ve spent more to use a voucher.'],
      ['Skip it, because sales are tricks', 'Not always. This one passes every test.'],
    ],
    take: 'The goal isn’t to avoid sales. It’s to decide before the countdown does.',
  },
  notes: ['That’s the discount, not a saving.', null, 'You still pay RM79.'],
  checks: [
    { q: 'Shampoo A: 400ml for RM16. Shampoo B: 700ml for RM31.50. Which is cheaper per 100ml?', options: ['A', 'B', 'The same'], answer: 0, why: 'A costs RM4 per 100ml. B costs RM4.50. The bigger bottle is dearer here.', notes: [null, 'Divide RM31.50 by 7.', 'RM4 and RM4.50 aren’t the same.'] },
    { q: 'A shop advertises RM1,000 phones at RM300, but never had any at that price. What is this called?', options: ['Bait advertising', 'Flash sale', 'Price per unit'], answer: 0, why: 'Promoting a price without meaning to supply a reasonable amount at it is bait advertising. Malaysian consumer law covers it.', notes: [null, 'A flash sale is short, but the goods exist.', 'That’s how you compare sizes.'] },
  ],
  action: 'Turn off notifications for one shopping app.',
}

export const OFFER: Lesson = {
  hook: '“Please sign by tomorrow.”',
  terms: ['notice-period', 'probation', 'bond-job', 'basic'],
  see: ['The minimum the law gives you', 'Compare two offers fairly'],
  use: ['Notice period and probation', 'Questions you can ask HR', 'Asking for a bit more'],
  try: {
    title: 'Which offer leaves you more?',
    lead: 'Count travel, not only salary.',
    inputs: [
      { key: 'a', label: 'Offer A: pay a month', start: 3000, min: 1700, max: 6000, step: 50, unit: 'RM' },
      { key: 'at', label: 'Offer A: travel and parking', start: 520, min: 0, max: 1500, step: 10, unit: 'RM' },
      { key: 'b', label: 'Offer B: pay a month', start: 2800, min: 1700, max: 6000, step: 50, unit: 'RM' },
      { key: 'bt', label: 'Offer B: travel and parking', start: 120, min: 0, max: 1500, step: 10, unit: 'RM' },
    ],
    run: ({ a, at, b, bt }) => {
      const x = a - at, y = b - bt, d = Math.abs(x - y)
      return {
        shape: 'bars',
        parts: [
          { label: 'Left from offer A', value: x, text: rm0(x), tone: x >= y ? 'forest' : 'beige' },
          { label: 'Left from offer B', value: y, text: rm0(y), tone: y >= x ? 'forest' : 'beige' },
        ],
        big: [rm0(d), d === 0 ? 'difference. They’re equal' : `more a month with offer ${x > y ? 'A' : 'B'}`],
        sum: [`A: ${rm0(a)} − ${rm0(at)} = ${rm0(x)}`, `B: ${rm0(b)} − ${rm0(bt)} = ${rm0(y)}`],
        say: d === 0 ? 'The money is a tie, so choose by hours, learning and people.' : (a - b) * (x - y) < 0 ? 'The higher salary isn’t the better deal here.' : `That’s ${rm0(d * 12)} over a year. Now compare the hours and the work itself.`,
      }
    },
    note: 'Before EPF, SOCSO, EIS and tax. Nothing you enter is saved.',
  },
  you: {
    when: 'The day you get your first real offer, often with a short deadline.',
    watch: 'Bonds, long notice periods and bonuses described as “up to”.',
    next: 'Ask for the full contract and two days to read it.',
  },
  decide: {
    setup: 'The contract says you must pay RM10,000 if you leave within two years. HR says, “Don’t worry, nobody ever asks about that.” What do you do?',
    options: [
      ['Sign. They said not to worry', 'If it isn’t important, it wouldn’t be in the contract.'],
      ['Ask in writing what the RM10,000 covers and whether it shrinks over time', 'Right. Now you have an answer you can keep, and you can still decide.', true],
      ['Sign and plan to ignore it', 'That could end in a claim against you.'],
    ],
    take: 'What they say is kind. What they write is the deal.',
  },
  notes: ['Your signature can’t lower the legal minimum.', null, 'Probation doesn’t remove your right to leave.'],
  checks: [
    { q: 'Your contract says nothing about notice. You’ve worked there for one year. What does the Act say?', options: ['No notice', 'Four weeks', 'Three months'], answer: 1, why: 'Under two years of work, it’s at least four weeks for either side.', notes: ['There’s always a minimum, unless both sides agree to waive it.', null, 'Only if the contract says so.'] },
    { q: 'Which of these should you count when you compare offers?', options: ['“Up to” three months’ bonus', 'A fixed meal allowance', 'A promise to review your pay “soon”'], answer: 1, why: 'It’s fixed and in writing. The others might happen.', notes: ['“Up to” includes zero.', null, 'Ask for a date in writing.'] },
  ],
  action: 'Write down three questions you’d ask HR before signing.',
}
