import type { Article } from './types'
import { R } from './refs'

export default {
  intro: [
    'You have graduated, thrown the hat and started job hunting. Nobody from PTPTN has written to you. So there is nothing to pay yet, right? Careful. PTPTN does not wait for a letter to reach you, and neither does the calendar.',
  ],
  why: [
    'For many graduates this is the first long debt they ever repay. It can run for years next to rent, a car and a wedding. A little attention in the first year can save you charges, arrears and stress.',
  ],
  sections: [
    {
      h: 'When does it start?',
      list: [
        '**Months 1 to 12 after your loan period ends:** no repayment is required and no ujrah is charged. Anything you pay now goes straight to the loan [1].',
        '**From month 13:** you should be repaying every month, and **ujrah** starts. PTPTN says you must begin without waiting for a notice [1].',
        '**By the 27th of each month:** pay by then so that it counts in that month’s statement [1].',
      ],
    },
    {
      h: 'What is ujrah?',
      p: ['Ujrah is the fee PTPTN charges to manage your loan: 1% a year at a **flat rate** [1]. Flat means it is worked out on the balance at the start, for every year of the repayment period. It does not shrink as you pay.'],
      table: {
        head: ['What you owe', 'Usual repayment period'],
        rows: [
          ['Up to RM10,000', '5 years'],
          ['RM10,001 to RM22,000', '10 years'],
          ['RM22,001 to RM50,000', '15 years'],
          ['Above RM50,000', '20 years'],
        ],
        note: 'From PTPTN’s repayment page [1]. Your own schedule is what counts.',
      },
    },
    {
      h: 'Help if your salary is low in 2027',
      p: ['These are 2027 measures. You have to apply, and applications run from 23 December 2026 to 31 March 2027 [2].'],
      table: {
        head: ['Your gross monthly income', 'What you can apply for'],
        rows: [
          ['RM2,500 or less', 'Pause repayments until 31 December 2027'],
          ['RM2,501 to RM3,000', 'Pay a minimum of RM50 a month'],
          ['Any income, no arrears', 'A 10% discount on what you pay, by salary deduction or direct debit'],
        ],
        note: 'You can only use one of these at a time [2].',
      },
      after: ['No ujrah is charged during an approved pause or RM50 period. Afterwards, PTPTN restructures the loan automatically and your repayment period gets longer [2]. It is a pause, not forgiveness.'],
    },
    {
      h: 'How the 10% discount works',
      p: ['PTPTN gives 10% of each month’s payment back as a reduction in your balance. Pay RM200 by direct debit and RM20 more comes off. It applies to payments received from 1 January to 31 December 2027 if you have no arrears [2]. Your monthly instalment stays the same. You finish a little sooner.'],
    },
    {
      h: 'Cannot afford the instalment?',
      p: ['Do not simply pay less. PTPTN says that paying under the instalment creates arrears [1]. Apply to restructure instead. PTPTN then sets an instalment based on about 5% to 8% of your gross income, and can stretch the period, up to age 60 [1]. A longer period means more ujrah in total.'],
    },
    {
      h: 'First-class degree?',
      p: ['You may be exempted from repaying, but the rules are tighter now. For the exemption, PTPTN lists a full-time first-class bachelor’s degree from a public institution, finished on time, and a family in the lower or middle income groups. If your convocation is from December 2026, you have three months to apply [1].'],
    },
  ],
  examples: [
    {
      title: 'PTPTN’s own sum for RM19,432',
      lines: [
        'Balance: RM19,432',
        'Ujrah: RM19,432 × 1% × 10 years = RM1,943.20',
        'Total to repay: RM21,375.20',
        'Divide by 120 months: RM178.13 a month',
      ],
      note: 'This is the calculation example on PTPTN’s repayment page [1]. Check yours in myPTPTN.',
    },
  ],
  mistakes: [
    ['“No letter, no payment.”', 'The duty to pay starts after 12 months, with or without a notice [1].'],
    ['“It’s from the government, so it won’t affect me.”', 'PTPTN lists borrowers who should be repaying in CCRIS, the record banks look at. Months of arrears show there [1].'],
    ['“I applied for the pause last year, so I’m covered.”', 'If your earlier approval has ended, PTPTN says you need to apply again for 2027 [2].'],
    ['“Paying RM50 whenever I can is fine.”', 'Only if you were approved for it. Otherwise anything below your instalment becomes arrears.'],
  ],
  tips: [
    'Download myPTPTN and update your email, address and phone number before you graduate.',
    'Put a reminder in your calendar for month 12, not month 13.',
    'Got a part-time job in the free 12 months? Even RM50 now reduces the amount that ujrah is charged on.',
    'Set up direct debit if you can pay steadily. In 2027 it is also how you qualify for the discount.',
    'Keep receipts and check your statement every few months.',
  ],
  takeaways: [
    'Repayment starts 12 months after the loan period, without a reminder.',
    'Ujrah is 1% a year, flat, for the whole repayment period.',
    'Low income in 2027? Apply by 31 March. It is not automatic.',
    'Need a smaller instalment? Restructure. Do not just pay less.',
  ],
  faqs: [
    { q: 'I’m still looking for a job. What now?', a: 'Apply for a pause before you fall behind. In 2027, PTPTN accepts applications from borrowers earning RM2,500 or less [2], and its repayment page also describes a pause for people without work [1].' },
    { q: 'Should I settle it all at once?', a: 'Clearing it early saves ujrah. But at 1%, it is usually cheaper than card debt, so many people deal with expensive debt and a small emergency fund first.' },
    { q: 'Will the 2027 offers continue?', a: 'Nobody can promise that. They were announced in a yearly Budget and have an end date [3].' },
  ],
  limits: ['PTPTN’s pages are in Malay, and the English wording here is ours. Older “conventional” loans follow different rules and usually need to be converted to ujrah first. Rules can change each year, so check ptptn.gov.my before you act.'],
  refs: [R.ptptnRepay, R.ptptnFaq, R.budget27],
} satisfies Article
