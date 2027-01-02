import type { TopicSlug } from './topics'
import { MORE_READING } from './reading-more'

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
  // guides added January 2027
  'ccris-and-ctos': {
    simple: [
      'CCRIS is a **12-month record of your loans and repayments**, kept by Bank Negara Malaysia. CTOS is a private company that sells credit reports and scores.',
      'Neither one approves or rejects you. The bank reads them, then decides.',
    ],
    cards: [
      ['document', 'Is CCRIS a blacklist?', 'No. It stores financing details and repayment history, and nothing else [1].'],
      ['date', 'How far back does it go?', '12 months. A late month stays visible even after you have paid [1].'],
      ['student', 'Is PTPTN in there?', 'Yes. Borrowers who should be repaying are listed [4].'],
      ['lock', 'Who can look?', 'You, participating institutions, and approved agencies with your consent [1].'],
    ],
    figures: [['12', 'months in the report'], ['10th', 'of next month: when updates appear'], ['RM0', 'for your own CCRIS report']],
    important: [
      'The eCCRIS website was temporarily unavailable when we checked. Look at Bank Negara’s page for the latest notice [1].',
      'Nobody can “clean” a true record for a fee.',
      'A clean CCRIS report does not prove you have no debts. Some lenders do not take part.',
    ],
    check: { q: 'You paid off your arrears yesterday. What will CCRIS show?', options: ['Nothing. It’s wiped clean', 'The late months, until they are over 12 months old', 'A permanent blacklist mark'], answer: 1, why: 'CCRIS shows 12 months of facts. New on-time months are added, and the old late ones slowly drop off.' },
    show: ['What is CTOS, then?'],
    stepsFrom: 'How one late payment travels',
  },
  'paying-off-debt': {
    simple: [
      'The **minimum payment** stops you from being late. It is not designed to clear your debt.',
      'Interest is charged on whatever you leave behind, so a small payment mostly feeds the interest.',
    ],
    cards: [
      ['percent', 'How big is the minimum?', 'At least 5% of what you owe. A bank can set a floor, such as RM50 [1].'],
      ['growth', 'How much interest?', 'Up to 15%, 17% or 18% a year on purchases. It depends on your record of paying on time [1].'],
      ['repeat', 'Why does it take so long?', 'The minimum shrinks as the balance shrinks. You pay a little less every month.'],
      ['chat', 'Who can help?', 'Your bank first. Then AKPK, whose Debt Management Programme builds one repayment plan [3].'],
    ],
    figures: [['RM626', 'interest, paying only the minimum'], ['RM396', 'interest, paying a fixed RM100'], ['RM183', 'interest, paying a fixed RM200']],
    important: [
      'Pay at least the minimum on everything first. A missed payment brings a charge and a mark in CCRIS.',
      'AKPK’s programme is a repayment plan. Your debt is not erased [3].',
      'Rates and fees differ between cards. Read your own statement.',
    ],
    check: { q: 'You owe RM2,000 and want it gone sooner. Which change helps most?', options: ['Pay the minimum, always on time', 'Pick a fixed amount above the minimum and keep it', 'Move it to another card and carry on spending'], answer: 1, why: 'A fixed payment doesn’t shrink, so more of it goes to the debt itself every month.' },
    show: ['How interest eats your payment'],
    stepsFrom: 'A plan you can start tonight',
  },
  'ptptn-repayment': {
    simple: [
      'PTPTN is a loan, so it has to be paid back. Repayment starts **12 months after your loan period ends**, even if no letter arrives.',
      'The charge is called **ujrah**: 1% a year, worked out on the starting balance.',
    ],
    cards: [
      ['date', 'When do I start?', 'From month 13. Paying during the first 12 months is allowed, and no ujrah is charged then [1].'],
      ['percent', 'What does 1% mean here?', 'A flat rate. RM10,000 over 5 years costs RM10,000 × 1% × 5 = RM500.'],
      ['give', 'Is there a discount?', 'In 2027, 10% of what you pay by salary deduction or direct debit, if you have no arrears [2].'],
      ['chat', 'What if I earn very little?', 'For 2027 you can apply to pause, or to pay RM50 a month. It depends on your income [2].'],
    ],
    figures: [['RM19,432', 'owed at the start'], ['RM1,943.20', 'ujrah over 10 years'], ['RM178.13', 'a month']],
    important: [
      'Applications for the 2027 pause and the RM50 option close on 31 March 2027 [2].',
      'A pause makes the loan last longer. It does not reduce what you owe.',
      'Paying less than your instalment without approval creates arrears, and those can show in CCRIS [1].',
    ],
    check: { q: 'You finished your studies 13 months ago and have heard nothing from PTPTN. What should you do?', options: ['Wait for the letter', 'Log in to myPTPTN and start repaying, or apply for help', 'Assume it was written off'], answer: 1, why: 'PTPTN says you must start after 12 months without waiting for a notice.' },
    show: ['What is ujrah?', 'Help if your salary is low in 2027'],
    stepsFrom: 'When does it start?',
  },
  'first-car-costs': {
    simple: [
      'The price tag and the monthly instalment are only the **start** of what a car costs.',
      'Add petrol, toll, parking, insurance, road tax and servicing, and a RM410 loan can become about RM970 a month.',
    ],
    cards: [
      ['fuel', 'Petrol', 'Depends on distance. About 60km a day came to RM168 a month in one Malaysian guide [3].'],
      ['shield', 'Insurance', 'At least third-party cover is needed to drive legally [1]. New owners start with no discount.'],
      ['document', 'Road tax', 'Based mainly on engine size. RM20 a year up to 1,000cc [2].'],
      ['undo', 'Repairs', 'Not every month, but they always come. Save a little for them monthly.'],
    ],
    figures: [['RM410', 'the loan you see'], ['RM971', 'the month you pay for'], ['RM140', 'public transport instead']],
    important: [
      'These figures are estimates for the Klang Valley from 2024. Put in your own numbers.',
      'Third-party insurance does not repair your own car after a crash.',
      'A claim can wipe out your No-Claim Discount [4].',
    ],
    check: { q: 'A car’s instalment is RM450. What else belongs in its monthly cost?', options: ['Nothing, if you drive carefully', 'Only petrol', 'Petrol, toll, parking, and a share of the yearly bills'], answer: 2, why: 'Insurance, road tax and servicing come once or twice a year. Divide them by 12 so they don’t surprise you.' },
    show: ['What a small car costs in the Klang Valley'],
    stepsFrom: 'Five checks before you sign',
  },
  'car-loans-hire-purchase': {
    simple: [
      'With **hire purchase**, you drive the car while you pay for it, and the lender keeps a claim on it until the last instalment.',
      'Two rates can describe the same loan. The **effective rate** is the one to compare.',
    ],
    cards: [
      ['percent', 'Flat rate', 'Charged on the full original loan every year. It looks small.'],
      ['scale', 'Effective rate (EIR)', 'Charged on what you still owe. It shows the true yearly cost.'],
      ['document', 'What’s new?', 'From 1 June 2026, new rules end the flat rate and the Rule of 78. Banks have until 31 March 2027 to switch [2].'],
      ['warning', 'Missed payments', 'Two in a row can start the process of taking the car back, with at least 21 days’ notice [1].'],
    ],
    figures: [['RM5,843', 'interest over 5 years'], ['RM8,283', 'over 7 years'], ['RM10,803', 'over 9 years']],
    important: [
      'Until 31 March 2027, some new loans may still use the old method. Ask before you sign [2].',
      'Loans signed before the change keep their old terms.',
      'If a loan stays in your name, you are responsible for it, whoever drives the car.',
    ],
    check: { q: 'Bank A offers 3% flat. Bank B offers 5% effective. The loan is RM40,000 for 9 years. Which is cheaper?', options: ['Bank A, because 3 is less than 5', 'Bank B, because 3% flat is about 5.5% effective', 'They’re exactly the same'], answer: 1, why: 'Turn both into effective rates first. 3% flat over 9 years is about 5.5% effective, so 5% is the better rate.' },
    show: ['Flat rate and effective rate'],
    stepsFrom: 'How to compare two offers',
  },
  'inflation-explained': {
    simple: [
      '**Inflation** is how fast prices rise overall. As prices go up, each ringgit buys a little less.',
      'In November 2026, prices in Malaysia were 1.9% higher than a year before [1].',
    ],
    cards: [
      ['parcel', 'How is it measured?', 'DOSM tracks a big basket of things people buy. The result is the Consumer Price Index.'],
      ['search', 'Why does it feel worse?', 'We notice what we buy often, and we remember price rises more than drops [2].'],
      ['savings', 'What about my savings?', 'If they grow more slowly than prices, they lose buying power.'],
      ['work', 'What about my pay?', 'A 3% rise with 2% inflation makes you about 1% better off.'],
    ],
    figures: [['RM100', 'of shopping in 2010'], ['RM137.60', 'the same basket in November 2026'], ['1.9%', 'rise in the last year']],
    important: [
      'The official figure is an average. Yours depends on what you buy and where you live.',
      'When inflation falls, prices usually still rise, only more slowly.',
      'Don’t rush savings into risky products because of inflation. Keep money you need soon safe.',
    ],
    check: { q: 'Inflation drops from 3% to 2%. What happens to prices?', options: ['They fall by 1%', 'They keep rising, but more slowly', 'They stop moving'], answer: 1, why: 'Inflation is the speed of the rise. 2% is slower than 3%, but it’s still a rise.' },
    show: ['How Malaysia measures it', 'Why it feels higher than 1.9%'],
  },
  'compound-interest': {
    simple: [
      '**Compound interest** is when your growth is added to your balance, and then that growth earns too.',
      'It feels slow for years. Then it speeds up. That’s why time matters more than a big start.',
    ],
    cards: [
      ['date', 'Time', 'The strongest ingredient. Ten extra years can beat double the amount.'],
      ['coins', 'What you add', 'Early on, your own deposits do most of the work.'],
      ['percent', 'The return', 'Higher returns usually come with more risk. Past rates are not promises.'],
      ['warning', 'The flip side', 'Debt compounds too. An unpaid card can charge up to 18% a year [4].'],
    ],
    figures: [['RM36,000', 'put in over 30 years'], ['RM69,400', 'after a steady 4% a year'], ['RM33,400', 'came from growth']],
    important: [
      'These sums use a steady return. Real returns move and can be negative.',
      'Inflation means future ringgit will buy less than today’s.',
      'Build a small emergency fund first, so you don’t have to take long-term money out early.',
    ],
    check: { q: 'RM1,000 earns 5% a year, compounded yearly. What does it earn in year 2?', options: ['RM50', 'RM52.50', 'RM100'], answer: 1, why: 'After year 1 you have RM1,050. 5% of RM1,050 is RM52.50, so the first RM50 is now earning too.' },
    show: ['Simple and compound'],
    stepsFrom: 'How to start small',
  },
  'investing-and-risk': {
    simple: [
      '**Investing** means putting money into something that may grow, knowing it may also fall.',
      'The more you could earn, the more you could usually lose. So look at the loss first.',
    ],
    cards: [
      ['savings', 'Saving', 'For money you need soon. It stays steady and grows slowly.'],
      ['growth', 'Investing', 'For money you won’t need for years. It moves up and down.'],
      ['warning', 'Risk', 'No investment is completely free of it. That’s what the Securities Commission says [2].'],
      ['date', 'Time', 'The longer you can wait, the more chances you have to recover from a bad year.'],
    ],
    figures: [['RM1,000', 'what you put in'], ['RM500', 'after a 50% fall'], ['100%', 'gain needed to get back']],
    important: [
      'You can get back less than you put in.',
      'Borrowing to invest makes losses bigger, because you still owe the loan.',
      '“Guaranteed high returns” is a scam sign, not a good deal.',
    ],
    check: { q: 'RM1,000 falls by 50%. What gain gets you back to RM1,000?', options: ['50%', '75%', '100%'], answer: 2, why: 'You have RM500 left. Doubling it is a 100% gain.' },
    show: ['Saving and investing are different jobs', 'A ladder of risk'],
    stepsFrom: 'Are you ready? Five honest questions',
  },
  'diversification': {
    simple: [
      '**Diversification** means spreading money across different things, so that one bad result can’t ruin you.',
      'It makes losses smaller. It can’t make them disappear.',
    ],
    cards: [
      ['parcel', 'One basket', 'If it drops, everything breaks.'],
      ['people', 'Many baskets', 'One can drop, and you still have breakfast.'],
      ['warning', 'Fake spreading', 'Five technology shares can all fall for the same reason.'],
      ['shield', 'Its limit', 'It can lower risk but not remove it, as InvestSmart reminds investors [1].'],
    ],
    figures: [['RM1,000', 'lost if it’s all in one company that fails'], ['RM200', 'lost if it was one of five'], ['RM50', 'lost if it was one of twenty']],
    important: [
      'A spread-out mix can still lose money, especially when whole markets fall.',
      'Check what’s inside a fund. Two funds can hold the same companies.',
      'Spreading money across several scams is still losing money.',
    ],
    check: { q: 'Which is the best example of spreading risk?', options: ['Five technology companies', 'One broad fund with many industries', 'All your savings in your employer’s shares'], answer: 1, why: 'One fund can hold many companies from different industries. What counts is how different they are, not how many names you see.' },
    show: ['What one failure costs you'],
  },
  'asb-asm-fixed-deposit': {
    simple: [
      'A **fixed deposit** is a loan to a bank at a rate agreed on day one. **ASB** and **ASM** are funds that share out income once a year, if there is any.',
      'The biggest difference is what you’re promised before you start.',
    ],
    cards: [
      ['bank', 'Fixed deposit', 'The rate is fixed, and PIDM protects it up to the limit [4]. Usually pays less.'],
      ['people', 'ASB', 'For Malaysian Bumiputera and certain other groups. Paid 6.00 sen per unit in 2026 [1].'],
      ['coins', 'ASM', 'For all Malaysians, if units are available. Paid 5.00 sen in March 2026 [2].'],
      ['warning', 'Not promised', 'ASB and ASM distributions can change every year, and PIDM doesn’t cover them.'],
    ],
    figures: [['RM18', 'on RM1,000 in the FD example'], ['RM50', 'with ASM’s latest'], ['RM60', 'with ASB’s latest']],
    important: [
      'Past distributions don’t tell you what the next one will be.',
      'Taking an FD out early usually costs you interest.',
      'Borrowing to buy units is still borrowing. You owe the loan whatever the fund pays.',
    ],
    check: { q: 'Which one tells you the exact rate before you put the money in?', options: ['ASB', 'ASM', 'Fixed deposit'], answer: 2, why: 'A bank sets the FD rate on day one. Funds announce their distribution at the end of their year.' },
    show: ['The short version'],
    stepsFrom: 'How to choose between them',
  },
  'where-to-keep-savings': {
    simple: [
      'Different money needs different homes. Spending money needs **speed**. Savings need **safety** and a bit of distance from you.',
      '**PIDM** protects bank deposits up to RM250,000 per person at each member bank, for free [1].',
    ],
    cards: [
      ['bank', 'Savings account', 'Easy to reach. Protected at member banks.'],
      ['wallet', 'E-wallet', 'Great for spending. Not the same as your own protected deposit [3].'],
      ['date', 'Fixed deposit', 'Protected too, but locked for a set time.'],
      ['warning', 'Scam losses', 'PIDM doesn’t cover them. It only steps in when a member bank fails [2].'],
    ],
    figures: [['RM250,000', 'covered per person, per member bank'], ['RM0', 'what you pay for it'], ['2', 'accounts are enough for most students']],
    important: [
      'Accounts at the same bank are added together for the limit.',
      'Unit trusts, shares and gold accounts aren’t covered.',
      'Read the conditions behind any “up to” rate.',
    ],
    check: { q: 'You have RM5,000 in savings and RM3,000 in a fixed deposit at the same PIDM member bank. How much is protected?', options: ['Only the RM5,000', 'All RM8,000', 'Nothing, unless you registered'], answer: 1, why: 'Both are deposits. Together they’re far below RM250,000, and protection is automatic.' },
    show: ['Match the money to the place'],
    stepsFrom: 'A simple set-up that works',
  },
  'monthly-budget': {
    simple: [
      'The deposit happens once. Food, transport and bills happen **every month**.',
      'A realistic budget includes the boring things too: laundry, toilet paper and bus tickets home.',
    ],
    cards: [
      ['shop', 'Food', 'Often the biggest cost. RM660 a month in one guide for working adults in the Klang Valley [1].'],
      ['lock', 'Room', 'Fixed, so it’s easy to plan. Check what’s included.'],
      ['receipt', 'The forgotten list', 'Laundry, household things, clinic visits and trips home.'],
      ['savings', 'A small gap', 'Leave 5% to 10% unplanned. Something always happens.'],
    ],
    figures: [['RM1,970', 'Klang Valley, working adult, no car'], ['RM1,790', 'Johor Bahru'], ['RM1,600', 'Alor Setar']],
    important: [
      'These city figures describe working adults, not students. Yours may be lower.',
      'Cheap rent far away can cost more once you add transport.',
      'If you’re skipping meals to save money, talk to your student affairs office.',
    ],
    check: { q: 'Your rent is RM350 and everything else comes to RM850. You receive RM1,100. What now?', options: ['It’s fine, RM1,100 is a lot', 'You’re RM100 short every month, so something has to change', 'Put the RM100 on a card each month'], answer: 1, why: 'RM350 + RM850 = RM1,200. A gap of RM100 every month doesn’t fix itself.' },
    show: ['What a month costs, by city'],
    stepsFrom: 'Build your budget in four steps',
  },
  'discounts-and-sales': {
    simple: [
      'A sale lowers the price. It also tries to **hurry you** and make your cart bigger.',
      'You only save money on things you were going to buy anyway.',
    ],
    cards: [
      ['date', 'Countdowns', 'Less time means fewer questions. That’s the point.'],
      ['parcel', 'Free shipping', 'Adding RM47 to avoid RM8 isn’t a saving.'],
      ['scale', 'Price per unit', 'Divide by grams or pieces. Bigger isn’t always cheaper.'],
      ['document', 'The rules', 'Sellers must show the normal and the sale price, and false prices are an offence [1].'],
    ],
    figures: [['RM33', 'for the case, with shipping'], ['RM72', 'for the cart with “free” shipping'], ['RM39', 'more than you planned']],
    important: [
      'A voucher that expires isn’t money you lose.',
      'Pay inside the official app. A seller who moves you to a private transfer is a warning sign.',
      'Take a screenshot of the advert, in case the price changes at checkout.',
    ],
    check: { q: 'A bag is “RM199, now RM79”. You didn’t plan to buy a bag. How much do you save?', options: ['RM120', 'Nothing. You spend RM79', 'RM199'], answer: 1, why: 'You only save if you were going to buy it anyway. Otherwise RM79 leaves your account.' },
    show: ['Six ways an offer pushes you'],
    stepsFrom: 'Before you press “Place order”',
  },
  'lending-and-guarantors': {
    simple: [
      'Lending to a friend is a favour with **your money**. Being a guarantor is a promise to pay **their debt**.',
      'Both are fine when you can afford the worst case. Both need it in writing.',
    ],
    cards: [
      ['give', 'Lending', 'Only lend what you could lose without needing it.'],
      ['chat', 'Saying no', 'Short, warm and without a long excuse.'],
      ['document', 'Guarantor', 'If the borrower stops paying, the lender can turn to you.'],
      ['date', 'Time to think', 'Social guarantors get five working days before signing the contract [2].'],
    ],
    figures: [['RM25,000', 'still owed when payments stop'], ['RM17,000', 'from selling the car'], ['RM8,000', 'that someone still has to pay']],
    important: [
      'You can say no to being a guarantor, even to family.',
      'Business loans and spouses are not covered by the social guarantor rules [2].',
      'If a friend asks for money by message, call them first. The account may be hacked.',
    ],
    check: { q: 'Your cousin stops paying the car loan you guaranteed. What can happen?', options: ['Nothing. It’s their loan', 'The bank can eventually claim the debt from you', 'You get the car'], answer: 1, why: 'For a social guarantor, the bank must go after the borrower first. If that fails, it can take you to court.' },
    show: ['What a guarantor promises'],
    stepsFrom: 'How to lend well',
  },
  'investment-scams': {
    simple: [
      'An investment scam sells you a **profit that doesn’t exist**. The app, the group and the screenshots are all part of the show.',
      'You don’t need to understand finance to spot one. You only need to ask a few questions, and not be hurried.',
    ],
    cards: [
      ['warning', 'Guaranteed and high', 'No honest investment offers both.'],
      ['bank', 'A personal account', 'Real firms don’t ask you to pay a person [2].'],
      ['cash', 'Pay to withdraw', 'The fee is the scam. There will be another one.'],
      ['search', 'Check it yourself', 'Use the Securities Commission’s register and its Investor Alert List [3].'],
    ],
    figures: [['9,603', 'cases in 2025'], ['RM1.47 billion', 'lost in 2025'], ['997', 'the number to call']],
    important: [
      'A name that isn’t on the Alert List can still be a scam.',
      'Never pay a fee to “unlock” your own money.',
      'If you’ve paid, call your bank and 997 first. Everything else comes later.',
    ],
    check: { q: 'You invested RM200 and received RM260 back. They now offer a RM3,000 plan. What does the first payout prove?', options: ['The platform is real', 'Nothing. It may be bait', 'You’re a good investor'], answer: 1, why: 'Small payouts build trust before the big deposit.' },
    show: ['Questions that expose a scam'],
    stepsFrom: 'How it usually goes',
  },
  'money-mules': {
    simple: [
      'A **money mule** is someone whose bank account is used to move stolen money, sometimes without realising it.',
      'In Malaysia, letting someone use your account can be a crime, even if you never touch the money.',
    ],
    cards: [
      ['work', 'The “easy job”', 'You receive money, keep a little and send the rest on.'],
      ['card', 'The “rental”', 'They pay you for your ATM card and PIN.'],
      ['chat', 'The “favour”', 'A friend of a friend needs your account “just once”.'],
      ['warning', 'The result', 'A frozen account, a fine from RM10,000, prison, or both [4].'],
    ],
    figures: [['RM300', 'what they offer'], ['RM10,000', 'the lowest fine under section 424B'], ['7 years', 'the longest prison term under it']],
    important: [
      'Don’t return “mistaken” transfers by yourself. Ask your bank to handle it.',
      'Never share your PIN, password or OTP, even with people you love.',
      'If you’re already involved, stop, and call your bank and 997 today.',
    ],
    check: { q: 'A “company” offers RM300 a month for your unused ATM card. What is the real risk?', options: ['None, the account is empty', 'A possible crime in your own name', 'Only losing RM300'], answer: 1, why: 'Letting others use your account without a lawful purpose can be an offence under section 424B.' },
    show: ['What the law says'],
  },
  'first-job-offer': {
    simple: [
      'A salary tells you what you get. A **contract** tells you what you give, and how you can leave.',
      'The Employment Act sets minimums. If a contract offers less, that part doesn’t count [1].',
    ],
    cards: [
      ['document', 'Notice period', 'How long you keep working after you resign. It’s the same for both sides.'],
      ['search', 'Probation', 'A trial period. You still have your basic rights.'],
      ['umbrella', 'Leave', 'At least 8 days of annual leave a year at first, and 14 days of sick leave.'],
      ['lock', 'Bond', 'You may have to pay if you leave early. Ask how much, and for how long.'],
    ],
    figures: [['RM3,000', 'offer A: RM2,480 after travel'], ['RM2,800', 'offer B: RM2,680 after travel'], ['RM200', 'more left with B']],
    important: [
      'Sabah and Sarawak have their own labour laws.',
      'Some parts of the Act, such as overtime pay, don’t cover people paid more than RM4,000 a month.',
      'Never pay money to get a job.',
    ],
    check: { q: 'Your contract gives 5 days of annual leave a year. The Act’s minimum in your first year is 8. What applies?', options: ['5 days, because you signed', '8 days', 'None until you finish probation'], answer: 1, why: 'A term that’s worse than the Act has no effect, so the minimum applies.' },
    show: ['What your contract should say'],
    stepsFrom: 'Compare two offers fairly',
  },
  // end of guides added January 2027
  ...MORE_READING,
}
