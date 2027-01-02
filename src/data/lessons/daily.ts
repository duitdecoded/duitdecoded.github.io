import { rm, rm0 } from '../../lib/format'
import type { Lesson } from './types'

export const SPLIT: Lesson = {
  hook: '“Let’s just split equally!” said the person with the steak.',
  terms: ['service-charge', 'sst'],
  see: ['What happens when everyone splits equally', 'The other extreme: “You owe me RM3.27”'],
  use: ['How to split a bill with SST and service charge', 'Getting paid back without being “that person”', 'When you are the one on a budget'],
  try: {
    title: 'The fair bill splitter',
    lead: 'Put in what you ate. The extras follow your food.',
    inputs: [
      { key: 'mine', label: 'Your own food and drinks', start: 15, min: 0, max: 150, step: 1, unit: 'RM' },
      { key: 'rest', label: 'Everyone else’s, together', start: 105, min: 0, max: 600, step: 5, unit: 'RM' },
      { key: 'people', label: 'People at the table', start: 4, min: 2, max: 12, unit: 'people' },
      { key: 'service', label: 'Service charge', start: 0, min: 0, max: 15, step: 1, unit: '%' },
      { key: 'sst', label: 'SST', start: 0, min: 0, max: 10, step: 1, unit: '%' },
    ],
    run: ({ mine, rest, people, service, sst }) => {
      const up = 1 + (service + sst) / 100, all = (mine + rest) * up, fair = mine * up, equal = all / people, gap = equal - fair
      return {
        shape: 'bars',
        parts: [
          { label: 'Paying for what you had', value: fair, text: rm(fair), tone: 'forest' },
          { label: 'Splitting equally', value: equal, text: rm(equal), tone: 'clay' },
        ],
        big: [rm(fair), 'is your own share'],
        sum: [`Your food: ${rm(mine)}, plus ${service + sst}% extras = ${rm(fair)}`, `Whole bill: ${rm(mine + rest)}, plus ${service + sst}% = ${rm(all)}`, `Split equally: ${rm(all)} ÷ ${people} = ${rm(equal)}`],
        say: Math.abs(gap) < 1 ? 'Almost the same. Split equally and enjoy your evening.' : gap > 0 ? `Equal would cost you ${rm(gap)} more.` : `Equal would save you ${rm(-gap)}, and somebody else would pay it.`,
      }
    },
    note: 'Copy the percentages from your own receipt. Here both are worked out on the price of the food, so the last few sen can differ.',
  },
  you: {
    when: 'Birthday dinners, group trips and shared groceries.',
    watch: 'The friend who always says “I’m okay with anything” and looks worried.',
    next: 'Before the next big dinner, ask “own orders or equal?” in the chat.',
  },
  decide: {
    setup: 'The bill is RM240 for six. You had soup and plain water. Someone says, “RM40 each, okay?” What do you do?',
    options: [
      ['Pay and feel annoyed for a week', 'The RM30 hurts less than the silent grudge.'],
      ['Say, “I only had the soup, can I pay for mine?”', 'Right. It’s short, true and friendly. Most people simply say yes.', true],
      ['Send a spreadsheet to the group', 'Correct, and unforgettable. For one dinner, a sentence is enough.'],
    ],
    take: 'Ask once, kindly, at the table. It gets harder each hour after that.',
  },
  notes: ['By then, everybody has already ordered.', null, 'The next day, it becomes a debate.'],
  checks: [
    { q: 'You ate RM20 of food. The receipt adds 16% in extras. What is your share?', options: ['RM20.00', 'RM23.20', 'RM36.00'], answer: 1, why: 'RM20 × 1.16 = RM23.20.', notes: ['That leaves the extras for others.', null, '16% of RM20 is RM3.20, not RM16.'] },
    { q: 'You paid RM300 for everyone. What did you really do?', options: ['Lent money to your friends', 'Saved everyone time, nothing else', 'Earned a free dinner'], answer: 0, why: 'Until they pay you back, it’s your money that is missing.', notes: [null, 'It also left you RM300 short for now.', 'Only if they all pay you back, plus yours.'] },
  ],
  action: 'Think of someone who is waiting for you to pay them back. Send it now.',
}

export const PER_USE: Lesson = {
  hook: '“It’s an investment piece.”',
  terms: ['cost-per-use', 'resale'],
  see: ['Cheap and expensive, swapped', 'What research says'],
  use: ['Where the sum tricks you', 'Four questions before you pay', 'If it dies too early'],
  try: {
    title: 'What does each use cost?',
    lead: 'Be honest about “times a month”. Look at last month, not at your dreams.',
    inputs: [
      { key: 'price', label: 'Price, with extras', start: 1200, min: 10, max: 5000, step: 10, unit: 'RM' },
      { key: 'sell', label: 'You could sell it later for', start: 300, min: 0, max: 3000, step: 10, unit: 'RM' },
      { key: 'times', label: 'Times a month', start: 12, min: 1, max: 60, unit: 'times' },
      { key: 'months', label: 'Months you’ll use it', start: 36, min: 1, max: 60, unit: 'months' },
    ],
    run: ({ price, sell, times, months }) => {
      const back = Math.min(sell, price), real = price - back, uses = times * months, each = real / uses
      return {
        shape: 'bars',
        parts: [
          { label: 'If you use it half as much', value: each * 2, text: rm(each * 2), tone: 'clay' },
          { label: 'If you use it as planned', value: each, text: rm(each), tone: 'forest' },
        ],
        big: [rm(each), 'for each use'],
        sum: [`${rm0(price)} − ${rm0(back)} = ${rm0(real)} real cost`, `${times} × ${months} = ${uses.toLocaleString('en-MY')} uses`, `${rm0(real)} ÷ ${uses.toLocaleString('en-MY')} = ${rm(each)}`],
        say: real === 0 ? 'You’d get all your money back. Are you sure about that selling price?' : 'Use it half as often, and every use costs double. The habit matters more than the price.',
      }
    },
    note: 'A thinking tool, not a permission slip. It can’t tell whether you can afford the price today.',
  },
  you: {
    when: 'Shoes, gadgets, gym memberships and concert outfits.',
    watch: 'Using this sum to win an argument you’ve already decided.',
    next: 'Work out the cost per use of three things you bought last year.',
  },
  decide: {
    setup: 'You need formal clothes for one wedding. A new outfit is RM280. Renting is RM70. A cousin has one in your size. What makes the most sense?',
    options: [
      ['Buy it. You’ll wear it again', 'Maybe. But how many formal events did you attend last year?'],
      ['Rent it', 'Much better than buying for one use. There’s an even cheaper idea, though.'],
      ['Borrow your cousin’s, and clean it before you return it', 'Right. One use, almost no cost, and a cousin who will lend to you again.', true],
    ],
    take: 'For something you’ll use once, don’t own it.',
  },
  notes: ['You divided by 10.', null, 'That would need 400 uses.'],
  checks: [
    { q: 'A RM30 bag lasts 30 uses. A RM150 bag lasts 300 uses. Which costs less per use?', options: ['The RM30 bag', 'The RM150 bag', 'They’re the same'], answer: 1, why: 'RM1 each time, compared with RM0.50.', notes: ['It’s RM30 ÷ 30 = RM1 each time.', null, 'RM1 and RM0.50 aren’t the same.'] },
    { q: 'The cost per use is brilliant, but you’d have to miss a fee payment to buy it. What now?', options: ['Buy it, the maths is good', 'Wait', 'Buy two'], answer: 1, why: 'Good value and affordable are two different questions.', notes: ['The sum doesn’t know about your fees.', null, 'That doubles the problem.'] },
  ],
  action: 'Pick one thing in your room that you’ve used fewer than five times. Sell it or lend it.',
}

export const REFUNDS: Lesson = {
  hook: '“Goods sold are not refundable, dear.”',
  terms: ['acceptable-quality', 'kpdn', 'tribunal'],
  see: ['What goods must be', 'Repair, replace or refund?'],
  use: ['“No refund” signs', 'Services count too', 'How to ask for your money back'],
  spot: {
    title: 'What did this shop get wrong?',
    from: 'Chat with a shop about a fan that died after nine days',
    lines: [
      ['Hi dear, sorry to hear that.'],
      ['Our receipt says “no refund”, so we can’t help.', 'A receipt can’t take away the rights you have when something is faulty.'],
      ['Please bring the fan and your proof of payment.'],
      ['You must talk to the factory yourself.', 'The seller has duties too. You can begin with the shop that sold it.'],
      ['We can repair it. It will take about 3 months.', 'A repair has to happen within a reasonable time.'],
      ['Or you can take store credit, that’s the law.', 'It isn’t. When you have the right to a refund, it means money.'],
      ['Thank you for shopping with us.'],
    ],
    after: 'You can stay polite and still know your rights. “The Consumer Protection Act covers faulty goods” is a complete sentence.',
  },
  you: {
    when: 'Online orders, electronics and clothes that looked better on the model.',
    watch: 'Waiting for weeks before you say something.',
    next: 'Keep receipts for electronics in one album on your phone.',
  },
  decide: {
    setup: 'You bought a RM120 shirt. It’s fine, but you don’t like the colour at home. The shop’s policy says “exchange only, within 7 days”. What can you expect?',
    options: [
      ['A full refund, by law', 'The law helps with faults, not with second thoughts.'],
      ['An exchange, if you go within 7 days', 'Right. When nothing is wrong with it, the shop’s own policy decides.', true],
      ['Nothing at all', 'The shop promised an exchange, so ask for one.'],
    ],
    take: 'Faulty: your rights. Changed your mind: their rules.',
  },
  notes: ['Paying doesn’t cancel your legal rights.', null, 'For a fault, the seller has to put it right.'],
  checks: [
    { q: 'A laptop was sold at a discount because of a scratch, and the seller told you. Can you return it because of the scratch?', options: ['Yes, it’s a fault', 'No, you knew about it', 'Only on weekends'], answer: 1, why: 'You accepted that fault before you bought it. A different, hidden fault is another story.', notes: ['Not when it was pointed out first.', null, 'The day makes no difference.'] },
    { q: 'The shop ignores your written complaint. Which step makes sense next?', options: ['Give up', 'Complain to KPDN or file with the Consumer Claims Tribunal', 'Post the cashier’s photo online'], answer: 1, why: 'Filing costs RM5, and you don’t need a lawyer.', notes: ['You still have options.', null, 'That could get you into trouble, and it won’t return your money.'] },
  ],
  action: 'Take a photo of the receipt for the last expensive thing you bought.',
}

export const TRAVEL: Lesson = {
  hook: '“The flight is only RM99!”',
  terms: ['buffer', 'dcc'],
  see: ['Spending money abroad'],
  use: ['Build it in five steps', 'When your flight is late', 'Travel insurance, honestly', 'Cheaper without being miserable'],
  try: {
    title: 'Price the whole trip',
    lead: 'Start with a 4-day trip. Change one thing at a time.',
    inputs: [
      { key: 'fly', label: 'Flights or bus, both ways', start: 260, min: 0, max: 2500, step: 10, unit: 'RM' },
      { key: 'nights', label: 'Nights', start: 3, min: 1, max: 14, unit: 'nights' },
      { key: 'bed', label: 'Bed, each night', start: 60, min: 0, max: 400, step: 5, unit: 'RM' },
      { key: 'day', label: 'Food, trains and tickets, each day', start: 80, min: 20, max: 400, step: 5, unit: 'RM' },
      { key: 'rest', label: 'Bags, transfers, insurance, data', start: 140, min: 0, max: 600, step: 10, unit: 'RM' },
      { key: 'months', label: 'Months until you go', start: 6, min: 1, max: 18, unit: 'months' },
    ],
    run: ({ fly, nights, bed, day, rest, months }) => {
      const sleep = nights * bed, daily = (nights + 1) * day, base = fly + sleep + daily + rest, extra = base * 0.1, all = base + extra
      return {
        shape: 'split',
        parts: [
          { label: 'Getting there', value: fly, text: rm0(fly), tone: 'forest' },
          { label: 'Bed', value: sleep, text: rm0(sleep), tone: 'gold' },
          { label: 'Every day', value: daily, text: rm0(daily), tone: 'clay' },
          { label: 'Extras and buffer', value: rest + extra, text: rm0(rest + extra), tone: 'beige' },
        ],
        big: [rm0(all), 'for the whole trip'],
        sum: [`${rm0(fly)} + ${nights} nights (${rm0(sleep)}) + ${nights + 1} days (${rm0(daily)}) + ${rm0(rest)} = ${rm0(base)}`, `Plus a 10% buffer: ${rm0(all)}`, `${rm0(all)} ÷ ${months} months = ${rm0(all / months)} a month`],
        say: `Save about ${rm0(all / months)} a month from now, and nobody has to borrow.`,
      }
    },
    note: 'The opening prices are examples. Replace them with real ones for your dates.',
  },
  you: {
    when: 'Semester breaks, graduation trips and “let’s just go lah” at 1am.',
    watch: 'A cheap flight that lands far away at midnight, when only taxis are left.',
    next: 'Check that your card works overseas at least a week before you fly.',
  },
  decide: {
    setup: 'Your friends book a RM1,500 trip. You have RM700 set aside. What’s the kindest thing for future you?',
    options: [
      ['Use pay-later for the rest', 'The trip lasts 4 days. The payments follow you home for months.'],
      ['Tell them your number, and suggest a cheaper version', 'Right. Someone else in the group is probably relieved that you said it.', true],
      ['Say yes, and cancel the day before', 'You could lose the deposit, and they’d have to pay more.'],
    ],
    take: '“My budget is RM700” is a complete and respectable sentence.',
  },
  notes: ['Meals are for shorter waits too, but you can choose more than that.', null, 'You can choose a refund in your original way of paying.'],
  checks: [
    { q: 'A shop abroad asks, “Pay in ringgit or local currency?” Which is usually cheaper?', options: ['Ringgit', 'Local currency', 'It’s always the same'], answer: 1, why: 'Choosing ringgit lets the shop’s machine set the exchange rate, often a worse one.', notes: ['It feels familiar, and it often costs more.', null, 'The two use different rates.'] },
    { q: 'A 3-night trip usually has how many days of food to pay for?', options: ['3', '4', '2'], answer: 1, why: 'You eat on the day you arrive and on the day you leave.', notes: ['You forgot the last day. Everyone does.', null, 'That misses two days of eating.'] },
  ],
  action: 'Choose a trip you’d like, and work out the real total before you look at any flight.',
}

export const HOSPITAL: Lesson = {
  hook: '“Just the sambal”, they said.',
  terms: ['guarantee-letter', 'itemised-bill', 'exclusion'],
  see: ['The government hospital bill', 'Read the bill. Really.'],
  use: ['How a private bill works', 'If you cannot pay'],
  try: {
    title: 'Government or private: what would you pay?',
    lead: 'Change the days and your policy’s share. Watch the gap.',
    inputs: [
      { key: 'days', label: 'Days in a third-class ward', start: 3, min: 1, max: 14, unit: 'days' },
      { key: 'tests', label: 'Extra tests, government', start: 50, min: 0, max: 500, step: 10, unit: 'RM' },
      { key: 'bill', label: 'Private bill (imagined)', start: 18000, min: 1000, max: 60000, step: 1000, unit: 'RM' },
      { key: 'share', label: 'Your share of the private bill', start: 10, min: 0, max: 100, step: 5, unit: '%' },
    ],
    run: ({ days, tests, bill, share }) => {
      const gov = 1 + days * 3 + tests, mine = bill * share / 100
      return {
        shape: 'bars',
        parts: [
          { label: 'Government, citizen', value: gov, text: rm0(gov), tone: 'forest' },
          { label: 'Private, your share', value: mine, text: rm0(mine), tone: 'clay' },
        ],
        big: [rm0(mine), 'from your own pocket at the private hospital'],
        sum: [`Government: RM1 + ${days} × RM3 + ${rm0(tests)} = ${rm0(gov)}`, `Private: ${rm0(bill)} × ${share}% = ${rm0(mine)}`],
        say: share === 100 ? 'With no cover, the whole bill is yours.' : share === 0 ? 'Full cover is possible. Limits and exclusions still apply.' : `A ${share}% share sounds small until the bill is big.`,
      }
    },
    note: 'RM1 and RM3 are one government hospital’s published charges for citizens. Surgery, scans and implants can cost more. The private bill is invented.',
  },
  you: {
    when: 'A 2am emergency, a sports injury, or a parent’s planned operation.',
    watch: 'Waiting too long because you’re afraid of the bill.',
    next: 'Ask your student affairs office whether you have group insurance.',
  },
  decide: {
    setup: 'A housemate has bad chest pain at 2am. They say, “Don’t call anyone, I can’t afford it.” What do you do?',
    options: [
      ['Wait until morning, it’s their choice', 'With chest pain, hours can matter more than any bill.'],
      ['Call 999 or go to the nearest emergency department', 'Right. Get help first. Payment can be sorted out later.', true],
      ['Search for the cheapest clinic', 'Save that for a runny nose.'],
    ],
    take: 'Nobody has to be good at money at 2am. They need to be safe.',
  },
  notes: ['It only covers what the policy covers.', null, 'Room type is part of the policy, not of the letter.'],
  checks: [
    { q: 'A public university student is admitted to a government hospital. What should they bring to avoid the deposit?', options: ['Their student card', 'A bank loan', 'A lawyer'], answer: 0, why: 'The list we read exempts students at public universities.', notes: [null, 'Please, no.', 'Not needed for a hospital bed.'] },
    { q: 'Your private clinic bill says only “Treatment: RM420”. What can you do?', options: ['Pay and wonder', 'Ask for an itemised bill', 'Refuse to pay forever'], answer: 1, why: 'A private clinic has to give you one when you ask, at no extra cost.', notes: ['You’re allowed to know what it’s for.', null, 'Ask for the details first. Most questions end there.'] },
  ],
  action: 'Add your blood type, allergies and one emergency contact to your phone’s medical ID.',
}

export const PAPERWORK: Lesson = {
  hook: '“I’m sure I kept it somewhere.”',
  terms: ['nomination', 'wasi', 'ea-form', 'lhdn'],
  see: ['How to read a payslip', 'How long should you keep things?'],
  use: ['The form almost nobody fills in', 'Before you sign anything', 'Set it up in 30 minutes'],
  spot: {
    title: 'Would you sign this?',
    from: 'Room rental agreement, page 1',
    lines: [
      ['Room 3, Block B. RM650 a month, due on the 1st.'],
      ['Deposit: RM1,300. Returned within ______ days after moving out.', 'A blank space can be filled in later, by someone else. Get a number written in.'],
      ['The tenancy is for 12 months, starting 1 February 2027.'],
      ['The tenant may not leave early for any reason and must pay the full 12 months.', 'This is the “how do I get out?” question. Ask for a fair notice period.'],
      ['All tenants are jointly liable for the rent.', 'If a housemate stops paying, the landlord can ask you for their part.'],
      ['The owner may change the rent at any time.', 'Then the price you agreed to means nothing.'],
      ['Water and internet are included.'],
      ['The tenant doesn’t need a copy of this agreement.', 'You always need your own copy, signed by both sides.'],
    ],
    after: 'Asking for a change before you sign is normal. After you sign, it’s a favour.',
  },
  you: {
    when: 'A new job, a new room, tax season, or a lost bag.',
    watch: 'Files that only exist in a student email you’ll lose after graduation.',
    next: 'Make one folder with six parts: me, work, money, tax, home and protection.',
  },
  decide: {
    setup: 'You have 30 free minutes and a messy drawer. What’s the best use of the time?',
    options: [
      ['Scan your most important ten papers, and name the files clearly', 'Right. Ten that you can find are better than a hundred that you can’t.', true],
      ['Buy beautiful folders and labels', 'Fun! But on Monday, the papers are still in the drawer.'],
      ['Throw away anything older than a year', 'Tax records need seven years, and some papers are for life.'],
    ],
    take: 'The best system is the one where you can find it in two minutes.',
  },
  notes: ['Too short. LHDN can ask about earlier years.', null, 'It depends on the tax rules, not on your degree.'],
  checks: [
    { q: 'You get married. What happens to your EPF nomination?', options: ['It changes to your spouse automatically', 'Nothing, until you update it yourself', 'EPF cancels your account'], answer: 1, why: 'You have to change it yourself in the app.', notes: ['It doesn’t update by itself.', null, 'Your account stays as it is.'] },
    { q: 'What is the best moment to download your payslips?', options: ['When a bank asks for them', 'Every month, and before you leave the job', 'After you leave'], answer: 1, why: 'Your login may stop working on your last day.', notes: ['It may be too late to get them quickly.', null, 'You may not have access by then.'] },
  ],
  action: 'Download your latest payslip or offer letter, and rename the file so that you can find it.',
}
