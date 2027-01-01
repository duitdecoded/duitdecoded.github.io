import type { TopicSlug } from './topics'

/**
 * The quick, friendly front of every guide: what someone reads before the detail.
 * One shared layout (src/components/LessonParts.tsx) draws all of it, so a new guide only needs words here.
 *
 * For the long articles this only sums up what the article says, with the same [1] reference numbers.
 * `npm test` checks that every figure used here also appears in the article itself.
 */
export type CardIcon =
  
  | 'link' | 'picture' | 'savings' | 'people' | 'give' | 'yes' | 'lock' | 'growth' | 'limit' | 'fuel' | 'date' | 'card' | 'document' | 'percent' | 'shield' | 'warning'
  | 'phone' | 'search' | 'repeat' | 'wallet' | 'time' | 'receipt' | 'scale' | 'student' | 'health' | 'bank' | 'qr' | 'swap' | 'cash' | 'work' | 'chat'
  | 'deal' | 'umbrella' | 'spark' | 'parcel' | 'shop' | 'power' | 'award' | 'target' | 'sum' | 'undo' | 'stop' | 'coins'

export interface Check { q: string; options: string[]; answer: number; why: string }
export interface Reading {
  /** One or two short paragraphs. **bold** marks a key term. */
  simple: string[]
  /** [icon, short heading, one to three sentences] */
  cards: [CardIcon, string, string][]
  /** Only for guides that really are a process. [step, what to do] */
  steps?: { title: string; items: [string, string][] }
  /** The example's main numbers, shown large. [amount, what it is] */
  figures?: [string, string][]
  /** Conditions, exceptions and warnings. The short guides use their "remember" list instead. */
  important?: string[]
  check: Check
  /** Three or four takeaways. The long articles bring their own. */
  recap?: string[]
  /** Long articles: headings of the sections to show openly. The rest open with a tap under "Go deeper". */
  show?: string[]
  /** Long articles: the section whose list is drawn as numbered steps. */
  stepsFrom?: string
}

export const READING: Record<TopicSlug, Reading> = {
  'epf-i-simpan': {
    simple: [
      'EPF (KWSP) is Malaysia’s **retirement savings fund**. Usually, money goes in through your salary, but you don’t have to wait for one.',
      'With **i-Simpan**, eligible members can add money on their own, in amounts that suit them.',
    ],
    cards: [
      ['people', 'Who usually contributes?', 'You and your employer both contribute every month, through your salary.'],
      ['give', 'What is i-Simpan?', 'A way for eligible members to make **voluntary contributions** on their own, so you can add money without a salary.'],
      ['yes', 'Who is eligible?', 'Eligible Malaysian citizens and permanent residents who are registered EPF members and below 75 years old. Contributions are subject to EPF terms and conditions.'],
      ['lock', 'Can I take it out?', 'EPF savings are meant for retirement. Withdrawals follow EPF’s rules, so you can’t take the money out whenever you like.'],
      ['growth', 'What does it earn?', 'EPF declares a **dividend** each year and the rate changes. By law, Simpanan Konvensional has a minimum of 2.5% a year and Simpanan Shariah has no minimum. Anything above that is never promised.'],
      ['limit', 'Is there a limit?', 'KWSP’s terms cap voluntary contributions at RM100,000 a year in total. Most students will never get near that, but it’s good to know the rule exists.'],
    ],
    steps: {
      title: 'How to start with i-Simpan',
      items: [
        ['Check the rules', 'Confirm you’re eligible on KWSP’s official channels.'],
        ['Pick a comfortable amount', 'Essentials and an emergency fund come first.'],
        ['Contribute the official way', 'Use KWSP’s own channels, never a link from a stranger.'],
        ['Track your savings', 'Watch your contributions add up. Dividends change every year.'],
      ],
    },
    figures: [['RM20', 'a month'], ['RM240', 'after 12 months'], ['RM2,400', 'after 10 years']],
    check: { q: 'You contribute RM20 a month for 10 years. What is RM2,400?', options: ['Your guaranteed final balance', 'What you put in, before dividends', 'Your total dividends'], answer: 1, why: 'RM20 × 120 months is only what you put in. Dividends would be on top, but the rate changes every year.' },
    recap: ['EPF is for retirement, so it isn’t money you can reach any time.', 'i-Simpan lets eligible members add money without a salary.', 'Small amounts add up, but dividends are never a fixed promise.', 'Essentials and an emergency fund come first.'],
  },
  'budi95-petrol': {
    simple: ['BUDI95 is the government’s **targeted RON95 subsidy**. It lets eligible Malaysians buy petrol at a lower price, up to a set number of litres each month.'],
    cards: [
      ['yes', 'Who is it for?', 'According to the Ministry of Finance, eligible Malaysians aged 16 and above with a MyKad and a valid driving licence.'],
      ['fuel', 'What’s the price?', 'RM1.99 per litre for RON95, up to a monthly **quota**.'],
      ['limit', 'How many litres?', 'The Ministry of Finance announced that the monthly quota went back to 300 litres from 1 September 2026.'],
      ['warning', 'What if I go over?', 'The quota is a ceiling, not free petrol. Once you go over it, you pay the **unsubsidised price**, which is set weekly and changes.'],
      ['search', 'How do I check?', 'Eligibility is determined automatically. Check your status online through the official BUDI MADANI portal.'],
    ],
    figures: [['10.05 L', 'for RM20 with BUDI95'], ['5.93 L', 'for RM20 without it']],
    check: { q: 'You’ve used up your monthly quota. What do you pay for the next litre?', options: ['Still RM1.99', 'The unsubsidised price', 'Nothing until next month'], answer: 1, why: 'The quota is a ceiling. After that you pay the unsubsidised price, which is set weekly.' },
    recap: ['Eligible drivers pay RM1.99 per litre, up to the monthly quota.', 'After the quota, the price is higher and changes weekly.', 'Petrol is a regular cost, so give it a line in your budget.'],
  },
  'credit-cards': {
    simple: [
      'A credit card lets you **borrow money** from the card issuer and pay it back later. It isn’t extra income.',
      'What it costs you depends on one habit: how much of the bill you pay, and when.',
    ],
    cards: [
      ['cash', 'Is there a minimum income?', 'In 2011, Bank Negara Malaysia set a minimum annual income of RM24,000 for new credit card holders.'],
      ['limit', 'Earning RM36,000 a year or less?', 'You may hold cards from at most two issuers, with a limit of up to two times your monthly income from each issuer.'],
      ['student', 'Can students get one?', 'Many full-time students won’t meet these income requirements.'],
      ['document', 'What should I read first?', 'Each card comes with a **product disclosure sheet**. It lists the fees, charges and interest that apply. Read it before you sign up.'],
    ],
    steps: {
      title: 'How the bill works',
      items: [
        ['You spend', 'The card issuer pays the shop. Now you owe the issuer.'],
        ['Your statement arrives', 'It shows the full balance, the minimum payment and the due date.'],
        ['Pay the full balance on time', 'You generally avoid finance charges on purchases.'],
        ['Or pay only part of it', 'The rest can be charged interest according to your card’s terms.'],
      ],
    },
    check: { q: 'What’s the best way to avoid interest on card purchases?', options: ['Pay the minimum every month', 'Pay the full statement balance by the due date', 'Pay with a second card'], answer: 1, why: 'Paying in full and on time generally avoids finance charges. Paying only the minimum leaves a balance that can be charged interest.' },
    recap: ['A credit card is borrowed money, not income.', 'Pay the full balance on time to generally avoid finance charges.', 'The minimum payment is not the full bill.'],
  },
  'buy-now-pay-later': {
    simple: ['Buy Now, Pay Later (BNPL) splits a purchase into instalments. It is still a form of **credit**: you are committing future money to something you’re buying today.'],
    cards: [
      ['scale', 'Is it regulated?', 'Malaysia’s Consumer Credit Act 2025 brings BNPL providers under the oversight of a Consumer Credit Commission. The exact rules are in the Act itself.'],
      ['search', 'Will they check me first?', 'According to official statements and legal summaries, providers have to assess a borrower’s **creditworthiness** before approving a facility. In plain words: whether you’re likely to be able to repay.'],
      ['receipt', 'Are there fees?', 'Terms are not identical across providers. Some may charge late fees or other charges.'],
      ['sum', 'What should I look at?', 'Always check the total repayment amount and the conditions before you commit.'],
    ],
    check: { q: 'You already have two BNPL plans. A third looks tempting. What should you check first?', options: ['Whether the item has good reviews', 'Your total monthly commitment across all plans', 'Nothing, each plan is small'], answer: 1, why: 'Small plans stack up. Add your monthly instalments together before starting another.' },
    recap: ['BNPL is credit, even when it feels like a discount.', 'The total stays the same. Only the timing changes.', 'Count all your plans together, not one by one.'],
  },
  'concert-instalments': {
    simple: ['Instalments make a big price **feel smaller** by spreading it over time. But the total doesn’t disappear.'],
    cards: [
      ['sum', 'What’s the real price?', 'RM100 × 6 months is still RM600, and fees, if the provider charges any, add to that.'],
      ['date', 'What could change?', 'Future income isn’t guaranteed. Over six months you might have unexpected expenses, less part-time work or other commitments.'],
      ['scale', 'So are instalments bad?', 'Not automatically. The question is whether you can comfortably afford the full cost alongside everything else you already pay for.'],
    ],
    figures: [['1 night', 'of concert'], ['6 months', 'of payments'], ['RM600', 'in total']],
    check: { q: 'A RM600 ticket is offered at RM100 × 6 months. What do you owe?', options: ['RM100', 'RM600 in total, plus any fees', 'Less, because it’s split'], answer: 1, why: 'The monthly amount is smaller, but the total stays the same.' },
    recap: ['Look at the total, not the monthly amount.', 'Payments can last much longer than the fun.', 'Saving first is slower, but it ends when the concert does.'],
  },
  'internship-scams': {
    simple: ['Some fake job and internship offers are designed to get **money or personal details** from you. They often look exciting, move fast and ask you to pay before you start.'],
    cards: [
      ['cash', 'Red flag: a fee first', 'A common pattern is asking you to pay a registration, processing or placement fee before you’re hired.'],
      ['spark', 'Red flag: too good to be true', 'Unrealistic promises like very high allowances or guaranteed acceptance with no proper interview.'],
      ['stop', 'Red flag: hard to verify', 'No official company email, unclear company details or contact only through unusual chat channels.'],
      ['phone', 'Already paid?', 'The government advises calling the **National Scam Response Centre at 997** as soon as possible.'],
    ],
    steps: {
      title: 'How to check an offer',
      items: [
        ['Find the company yourself', 'Go to its official website, not the link you were sent.'],
        ['Contact them directly', 'Use details you found, and ask if the offer is real.'],
        ['Check before you pay', 'Look up a bank account, phone number or company name on PDRM’s Semak Mule portal before paying anyone you don’t know.'],
      ],
    },
    figures: [['RM2,500', 'promised'], ['RM150', 'asked for first']],
    check: { q: 'A “recruiter” wants a RM150 registration fee to secure your place. What now?', options: ['Pay before slots run out', 'Verify the company using details you find yourself', 'Send your IC so they can check'], answer: 1, why: 'Being asked to pay upfront is a common red flag. Verify first, before sending money or documents.' },
    recap: ['A fee before you’re hired is a red flag.', 'Verify using contact details you found yourself.', 'If money has gone, call 997 quickly.'],
  },
  subscriptions: {
    simple: ['Subscriptions are **recurring payments**: they charge you every month or year until you cancel. Because each charge is small and automatic, it’s easy to stop noticing them.'],
    cards: [
      ['time', 'Free trials', 'They often turn into paid subscriptions automatically if you don’t cancel before the trial ends.'],
      ['repeat', 'They don’t stop alone', 'You keep paying, even for something you no longer open.'],
      ['sum', 'Small adds up', 'For example, one RM15 monthly subscription is RM180 over a year.'],
    ],
    steps: { title: 'The simple fix', items: [['List', 'Write down every subscription you have.'], ['Check', 'Look at what you actually use.'], ['Cancel', 'Stop the rest.']] },
    check: { q: 'You pay for four RM15 subscriptions every month. How much is that a year?', options: ['RM180', 'RM360', 'RM720'], answer: 2, why: '4 × RM15 = RM60 a month, and RM60 × 12 = RM720 a year.' },
    recap: ['Subscriptions run until you cancel them.', 'Set a reminder before every free trial ends.', 'The yearly total tells you more than the monthly price.'],
  },
  'emergency-funds': {
    simple: ['An emergency fund is money you set aside **only for unexpected, important expenses**. It’s different from savings for a goal like a concert or a new phone.'],
    cards: [
      ['umbrella', 'Why have one?', 'Even a small buffer means one surprise expense doesn’t turn into borrowing or BNPL.'],
      ['target', 'How big should it be?', 'For students, the first target doesn’t need to be big.'],
      ['savings', 'Where should it go?', 'Somewhere you can reach quickly but won’t be tempted to spend, for example a separate savings account.'],
    ],
    check: { q: 'Which of these is a good reason to use your emergency fund?', options: ['A flash sale', 'A broken laptop before a deadline', 'Concert tickets'], answer: 1, why: 'Emergencies are urgent and necessary. Using the fund for wants leaves you with nothing when a real one hits.' },
    recap: ['It’s for urgent, necessary surprises only.', 'Start small. A little is much better than nothing.', 'Keep it separate, and refill it after you use it.'],
  },
  'social-spending': {
    simple: [
      'Social spending is money you spend **to join in**: eating out, outings, gifts, trips and events with friends. It’s a normal and important part of student life.',
      'The problem starts when it happens without a plan, or when you feel you can’t say no.',
    ],
    cards: [
      ['chat', 'Loud pressure', '“Come lah, everyone’s going!”'],
      ['phone', 'Quiet pressure', 'Scrolling past photos and feeling left out.'],
      ['wallet', 'What it can do', 'Either way, it can push you to spend money meant for food, transport or savings, or to use BNPL or instalments for things you hadn’t planned to buy.'],
      ['deal', 'You can have both', 'You don’t have to choose between your friends and your budget. Setting a social spending limit, suggesting cheaper plans and being honest early usually works better than quietly overspending and stressing later.'],
    ],
    figures: [['RM100', 'saying yes to all three'], ['RM55', 'with a plan, about']],
    check: { q: 'Your fun money is nearly gone and friends plan a pricey dinner. What’s a good first move?', options: ['Put it on BNPL', 'Say you’re on a budget and suggest something cheaper', 'Skip lunch for a week'], answer: 1, why: 'Being honest early usually works better than quietly overspending. Most friends understand.' },
    recap: ['Spending with friends is normal. Plan for it.', 'Set a monthly fun-money limit and stick to it.', 'Suggesting a cheaper plan is not letting anyone down.'],
  },

  'first-payslip': {
    simple: ['A payslip shows how your pay gets from **what you earned** to **what reaches your bank**. It starts with gross pay, takes off deductions and ends with net pay.'],
    cards: [
      ['cash', 'Gross pay', 'Your basic salary plus extras such as allowances, overtime and commission.'],
      ['wallet', 'Net pay', 'What reaches your bank account after deductions. This is the number to budget with.'],
      ['savings', 'EPF', 'Retirement savings in your own name: 11% if you are Malaysian and under 60 [4].'],
      ['shield', 'SOCSO and EIS', 'Cover for work injuries, serious illness and losing your job. Your share is about 0.5% and 0.2% [5].'],
      ['receipt', 'PCB', 'Income tax paid bit by bit. It depends on your pay and reliefs [7].'],
    ],
    figures: [['RM2,700', 'gross pay'], ['RM2,384', 'net pay, about']],
    important: [
      'Employers can only make deductions the law allows [9]. If you don’t recognise a line, ask.',
      'LINDUNG 24 Jam is voluntary for local employees, but you are included unless an opt-out is submitted in time [6].',
      'If EPF was deducted but never reached your account, you can complain to KWSP and bring your payslip as proof [8].',
    ],
    check: { q: 'Which number should you plan your month with?', options: ['Basic salary', 'Gross pay', 'Net pay'], answer: 2, why: 'Net pay is what reaches your bank account after deductions.' },
    show: ['The deductions you will probably see'],
    stepsFrom: 'How to read your payslip, line by line',
  },
  'socso-and-eis': {
    simple: ['SOCSO and EIS are two **protection schemes** you pay into through your salary. SOCSO helps if you are injured or seriously ill. EIS helps if you lose your job.'],
    cards: [
      ['health', 'What SOCSO covers', 'Accidents at work or on the way there, illnesses caused by your job, and invalidity from any cause. Contribution conditions apply [1].'],
      ['work', 'What EIS covers', 'Losing your job. It offers cash support, job matching and training [2].'],
      ['percent', 'What you pay', 'About 0.5% of wages for SOCSO and 0.2% for EIS, if you are under 60. Your employer pays a share too [1].'],
      ['date', 'The deadline to know', 'Apply for EIS within 60 days of losing your job [2].'],
      ['time', 'LINDUNG 24 Jam', 'A newer scheme for accidents outside work. Local employees are included automatically, but it is voluntary [4].'],
    ],
    important: [
      'EIS does not cover resigning by choice, a contract that simply ends, retirement or dismissal for misconduct [1].',
      'You also need a minimum number of past contributions to claim EIS [2].',
      'If you stay in LINDUNG 24 Jam, you cannot leave later [4]. Decide early.',
    ],
    check: { q: 'Your company closes down. How long do you have to apply for EIS?', options: ['60 days', '6 months', 'There is no deadline'], answer: 0, why: 'You must apply to PERKESO within 60 days of losing your job.' },
    show: ['SOCSO and EIS side by side', 'How to claim'],
  },
  'pcb-income-tax': {
    simple: ['Income tax is charged on what you earn in a calendar year, **after certain reliefs are taken off**. PCB is that same tax, paid early in small pieces from your salary.'],
    cards: [
      ['student', 'Are students exempt?', 'We found no special exemption for pay you earn from working. What matters is how much you earn.'],
      ['limit', 'When is tax likely?', 'For a single person, once employment income passes RM37,333 a year, about RM3,111 a month [2].'],
      ['award', 'Is a scholarship taxed?', 'Scholarships and similar grants paid to an individual are exempt [4].'],
      ['undo', 'Paid too much PCB?', 'You claim it back by filing a tax return.'],
      ['scale', 'Relief or rebate?', 'A **relief** lowers the income that gets taxed. A **rebate** cuts the tax bill itself.'],
    ],
    figures: [['RM0', 'Aisyah’s tax'], ['RM0', 'Jun Wei’s tax'], ['RM200', 'Priya’s tax']],
    important: [
      'Deadlines are normally 30 April for Form BE and 30 June for Form B, with extra time online [8]. LHDN can change them, so check each year.',
      'Non-residents pay a flat 30% and cannot claim reliefs [2]. International students should check their status with LHDN.',
      'Keep your records for seven years [3].',
    ],
    check: { q: 'PCB was taken from your internship pay, but you earned very little this year. How do you get it back?', options: ['It comes back by itself', 'File a tax return', 'You can’t'], answer: 1, why: 'PCB is an estimate. Filing a return is how you claim back what was more than your actual tax.' },
    show: ['So, does a student or intern pay tax?'],
    stepsFrom: 'Filing, in simple steps',
  },
  'scholarships-and-aid': {
    simple: ['Study funding comes in a few main types. With each one, ask the same question: **what do I give back**? It could be nothing, money, or years of work.'],
    cards: [
      ['award', 'Scholarship', 'Based on results, talent or leadership. Usually not paid back, but it may have a bond.'],
      ['people', 'Bursary', 'Based on financial need. Usually not paid back.'],
      ['give', 'Grant', 'Based on need, or a specific purpose. Usually not paid back.'],
      ['bank', 'Education loan', 'Based on eligibility rules. Yes, you pay it back.'],
      ['deal', 'Bond', 'You agree to work for the sponsor, or an approved organisation, for a set time.'],
    ],
    figures: [['RM0', 'to repay: bursary'], ['RM26,400', 'to repay: loan'], ['3 years', 'to work: bond']],
    important: [
      'Sponsors use these words differently, so the agreement matters more than the name.',
      'If you break a bond, you may have to repay the full cost. Ask before you sign.',
      'PTPTN repayment starts 12 months after your studies or loan period ends, and you should not wait for a letter [4].',
    ],
    check: { q: 'You “won” a scholarship, but must pay a processing fee first. What now?', options: ['Pay, it’s a small amount', 'Check it on the sponsor’s own website first', 'Send your bank password'], answer: 1, why: 'A real sponsor gives you money. It does not ask you for some first.' },
    show: ['Bonds and repayment', 'Is this opportunity real?'],
  },
  'renting-first-room': {
    simple: ['Moving in costs much more than one month’s rent. You usually pay the **first month**, a **security deposit** and a **utility deposit** before your first night.'],
    cards: [
      ['cash', 'How much upfront?', 'In Kuala Lumpur, usually about three and a half months’ rent. These amounts are common practice [1].'],
      ['shield', 'Security deposit', 'Held in case of unpaid rent or damage. Two months is typical.'],
      ['power', 'Utility deposit', 'Held for unpaid bills. Half a month is typical.'],
      ['document', 'Tenancy agreement', 'The document that decides most arguments. It should be stamped within 30 days of signing [3].'],
      ['people', 'Sharing?', 'Ask whose name is on the agreement. You may be responsible when a housemate stops paying.'],
    ],
    figures: [['RM600', 'the rent'], ['RM2,379', 'before the first night']],
    important: [
      'View the actual room before paying anything.',
      'Pay the registered agency or verified landlord, never an agent’s personal account [1].',
      'If you have been scammed, call 997 and your bank right away, then make a police report [6].',
    ],
    check: { q: 'What is the right order?', options: ['Pay, view, verify', 'View, verify, pay', 'Verify, pay, view'], answer: 1, why: 'View the real room, verify who you are dealing with, and only then pay.' },
    show: ['The tenancy agreement', 'Avoiding rental scams'],
  },
  'insurance-and-takaful': {
    simple: ['Many people each pay a small amount. When one of them has a loss that is covered, money is paid out. You swap a **small, certain cost** for protection from a **big, uncertain one**.'],
    cards: [
      ['scale', 'Insurance or takaful?', 'With insurance, you transfer risk to a company. Takaful is the Shariah-compliant version, where participants share risk together [1].'],
      ['health', 'Medical and health', 'A hospital plan pays covered treatment costs up to a yearly or lifetime limit [2].'],
      ['people', 'Life or family takaful', 'Pays people you choose if you die, and sometimes if you become disabled. It matters most when someone depends on your income.'],
      ['warning', 'Personal accident', 'Pays for injury, disability or death caused by an accident. It does not cover ordinary illness.'],
      ['receipt', 'Deductible', 'A fixed amount you pay first, before the plan pays.'],
    ],
    figures: [['RM500', 'you pay on Plan A'], ['RM400', 'you pay on Plan B'], ['RM8,000', 'if it’s excluded']],
    important: [
      'Answer every question truthfully. Hiding something can put a future claim at risk.',
      'Waiting periods apply. For specified illnesses it can be up to 120 days [3].',
      'Medical plans come with a 15-day free-look period. If you cancel in that time you get your money back, minus any medical check-up costs [3].',
    ],
    check: { q: 'What decides whether a claim gets paid?', options: ['The brochure', 'The policy or certificate', 'What the agent said'], answer: 1, why: 'A brochure sells. The policy or takaful certificate decides.' },
    show: ['Words that decide whether you get paid'],
  },
  'e-wallets': {
    simple: ['When you top up an e-wallet, you swap ringgit for **electronic money**, or e-money. It’s great for quick spending, but it isn’t the same as money in a bank account.'],
    cards: [
      ['bank', 'Where does my money sit?', 'If the company is not a bank, it must keep customers’ money in a trust account at a banking institution [1].'],
      ['shield', 'Is it protected like savings?', 'E-money is not a bank deposit. PIDM does not directly protect your e-wallet balance [2].'],
      ['qr', 'What is DuitNow QR?', 'Malaysia’s shared code: one QR works with participating banks and e-wallets [3].'],
      ['limit', 'Are there limits?', 'Yes. Your maximum balance and spending limits depend on the provider and how your account was verified.'],
      ['undo', 'Wrong charge?', 'Refunds must be made free of charge within 14 days of your claim. Complex cases get up to 30 days [1].'],
    ],
    important: [
      'Never read out a one-time code. Nobody genuine needs it.',
      'Being tricked into paying is different from an unauthorised payment. Touch ’n Go eWallet, for example, says scam cases are not eligible for its refunds [6].',
      'If you have been scammed, call 997. It is open 24 hours a day [8].',
    ],
    check: { q: 'Your app freezes while you pay. What should you do first?', options: ['Pay again straight away', 'Check your balance and history', 'Delete the app'], answer: 1, why: 'The payment may have gone through. Check first, so you don’t pay twice.' },
    show: ['When a payment fails'],
    stepsFrom: 'What happens when you scan a QR code',
  },
  'foreign-exchange': {
    simple: ['An exchange rate is the **price of one currency in another**. What your trip really costs also depends on the gap between buying and selling rates, and on card fees.'],
    cards: [
      ['cash', '“We sell”', 'The rate you pay to get foreign cash before a trip. This is the higher number.'],
      ['undo', '“We buy”', 'The rate you get when you bring leftover cash back. This is the lower number.'],
      ['swap', 'The spread', 'The gap between the two, which is how money changers earn. Changing money twice costs you twice.'],
      ['card', 'Card fees', 'Look for **foreign transaction fees**. Each bank sets its own.'],
      ['coins', 'Asked to pay in ringgit?', 'That is dynamic currency conversion, or DCC. It comes with its own exchange rate and possible extra fees [5].'],
    ],
    figures: [['RM969', 'cash'], ['RM977.79', 'card'], ['RM1,005', 'card with DCC']],
    important: [
      'Only use a licensed money changer. BNM publishes the list [2].',
      'Rates move, so check today’s before you use any figure here [1].',
      'If the rate and fees are not shown, or you feel pushed, Visa recommends saying no to paying in ringgit [5].',
    ],
    check: { q: 'You’re getting Singapore dollars before a trip. Which rate applies to you?', options: ['“We buy”', '“We sell”', 'The middle rate'], answer: 1, why: 'The rates are from the money changer’s point of view. They sell you the foreign cash.' },
    show: ['What an exchange rate tells you', 'Cash or card overseas?'],
  },
  'side-hustle-pricing': {
    simple: ['A fair price covers **every hour you work and every cost you pay**, not only the part your client sees.'],
    cards: [
      ['spark', 'What can I sell?', 'Something you do well, that people already ask you for, and that you can deliver between classes.'],
      ['time', 'Which hours count?', 'All of them: messages, travel, backup and editing too. A two-hour shoot can easily become seven hours of work.'],
      ['limit', 'Is my rate too low?', 'The legal minimum wage for employees is RM8.72 an hour [1]. It does not set a price for freelancers, but if your rate falls below it, stop and think.'],
      ['document', 'What do I agree first?', 'What is included, rounds of changes, the delivery date, the deposit and when the balance is due.'],
      ['date', 'What about quiet months?', 'Work out your lowest normal month and budget with that, not your best one.'],
    ],
    steps: {
      title: 'How to set a price',
      items: [
        ['Count every hour', 'Write down all of it, not only the visible part.'],
        ['Add your real costs', 'Transport, software, platform fees and a little for wear on your equipment.'],
        ['Choose an hourly rate', 'Check what others with similar experience charge, then adjust.'],
        ['Do the sum', '(all hours × hourly rate) + costs + a small buffer.'],
      ],
    },
    figures: [['RM10', 'an hour at the first offer'], ['RM225', 'what he quotes']],
    important: [
      'Every price here is an example, not a recommended or market price.',
      'You may need to register and report tax. SSM says a new business should be registered within 30 days of starting [4], and LHDN treats freelance work as business income [2].',
      'Keep a copy of every invoice. LHDN expects business records to be kept for seven years [2].',
    ],
    check: { q: 'A job takes 4 hours at RM25 an hour, with RM10 of costs. What’s the price before any buffer?', options: ['RM35', 'RM100', 'RM110'], answer: 2, why: '4 × RM25 = RM100, plus RM10 of costs = RM110.' },
    show: ['What that looks like for four students'],
  },
  'freelancing-malaysia': {
    simple: ['When you freelance, **you are the business**. Nobody deducts tax or EPF for you, so you keep the records, report the income and arrange your own cover.'],
    cards: [
      ['receipt', 'Does it count for tax?', 'Yes. LHDN treats freelance and gig earnings as business income [2]. You are taxed on profit after allowed expenses and reliefs, not on every ringgit.'],
      ['document', 'Which form?', 'Form B, if you are a resident with business income [1]. It is normally due by 30 June, with extra time for online filing [4].'],
      ['wallet', 'What can I deduct?', 'Costs that were wholly and exclusively for earning that income [5].'],
      ['shop', 'Do I need SSM?', 'If you do paid work regularly for profit in Peninsular Malaysia or the Federal Territories, look at this early. SSM says to register within 30 days of starting [6].'],
      ['shield', 'Am I protected?', 'PERKESO has a self-employment scheme for injuries at work [10]. The Gig Workers Act covers certain gig workers [8].'],
    ],
    figures: [['RM9,600', 'income'], ['RM1,300', 'work costs'], ['RM8,300', 'profit']],
    important: [
      'Carrying on a business without registering is an offence, according to SSM’s guideline [6].',
      'Keep invoices, receipts and records for seven years [2].',
      'International students should check their visa conditions with their university before taking any paid work.',
    ],
    check: { q: 'You earned RM9,600 and spent RM1,300 only on work costs. What is your profit?', options: ['RM9,600', 'RM8,300', 'RM1,300'], answer: 1, why: 'Profit is income minus allowed expenses: RM9,600 − RM1,300 = RM8,300.' },
    show: ['Employee or self-employed?', 'Bookkeeping, the simple version'],
  },
  'marketplace-rights': {
    simple: ['When an online purchase goes wrong, three things matter most: **how you paid**, **what you saved** and **how fast you act**.'],
    cards: [
      ['warning', 'Fake listing', 'There was never an item. This is fraud, so treat it as an emergency.'],
      ['search', 'Misleading description', 'The item exists, but not as promised.'],
      ['parcel', 'Dispute', 'A late parcel, wrong size or damage in delivery. Start with the platform.'],
      ['scale', 'What the law says', 'Goods should be of acceptable quality and match their description [1]. Someone selling one old textbook may not be covered.'],
      ['time', 'Deadlines are short', 'Each platform sets its own. Carousell gives 2 days after delivery for most disputes [6].'],
    ],
    figures: [['RM30', 'saved by paying directly'], ['RM220', 'put at risk']],
    important: [
      'If it is a scam, call 997 as soon as you can and within 24 hours of finding out. Contact your bank and make a police report too [10].',
      'Don’t press “Order Received” until you have checked the parcel.',
      'No law or platform can promise your money back.',
    ],
    check: { q: 'You sent money to a stranger’s account. Nothing arrived and the profile is gone. What first?', options: ['Wait another week', 'Call 997 and your bank', 'Pay a recovery agent'], answer: 1, why: 'This is fraud, so skip the queue. Quick reporting may help stop the money from moving.' },
    show: ['What platforms offer', 'Evidence to keep'],
    stepsFrom: 'Making a complaint, step by step',
  },
}
