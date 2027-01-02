import type { Article } from './types'
import { apa } from './sources'

export default {
  intro: [
    '“RM5,000 approved! No documents! Money today!” Flattering, really. They have never met you. A loan offer tells you how fast the money comes. It rarely leads with how slowly it leaves.',
  ],
  why: [
    'At some point a laptop will die, or a deposit will be due before payday. Panic is a bad time to learn how loans work. Ten calm minutes now is cheaper.',
  ],
  sections: [
    {
      h: 'What a personal loan is',
      p: ['You borrow an amount, then repay it in equal monthly payments for a set time, called the **tenure**. Most personal loans are **unsecured**: you do not hand over something like a car as security. The lender takes more risk, so you usually pay more.',
        'Shariah-compliant banks call it personal financing and charge profit, not interest. The questions to ask are the same.'],
    },
    {
      h: 'Flat rate or effective rate?',
      p: ['A **flat rate** charges interest on the full original amount for the whole loan, even after you have repaid half of it. An **effective rate** charges only on what you still owe. So “6% flat” is not cheaper than “9% effective”. It is often worse.',
        'The good news: for banks, this confusion is ending. From 1 January 2027, Bank Negara no longer allows personal financing to be priced with a flat rate or the Rule of 78, and lenders must show the effective rate [@flat]. Interest is charged only on the balance you still owe [@hundred].'],
    },
    {
      h: 'The same RM5,000, three ways',
      p: ['Borrow RM5,000 at 10% effective, and only the tenure changes.'],
      table: {
        head: ['Tenure', 'Each month', 'Total interest'],
        rows: [['1 year', 'RM440', 'RM275'], ['3 years', 'RM161', 'RM808'], ['5 years', 'RM106', 'RM1,374']],
        note: 'Our own sums, rounded. 10% is an example, not an offer from any bank. Fees are not included.',
      },
      after: ['The longest loan has the friendliest monthly number and the biggest total. Adverts show you the first one.'],
    },
    {
      h: 'Licensed moneylender or Ah Long?',
      p: ['Not every moneylender is illegal. Licensed ones are regulated under the Moneylenders Act 1951. Interest is capped at 12% a year for secured loans and 18% for unsecured ones, and total interest cannot be more than the amount borrowed [@ahlong].'],
      table: {
        head: ['', 'Licensed', 'Illegal'],
        rows: [
          ['Agreement', 'Written and signed', '“Just trust us”'],
          ['Interest', 'Within the legal cap', 'RM200 a week, and growing'],
          ['Fees first', 'Only stamp duty and attestation [@lender]', '“Processing fee” before you get a sen'],
          ['Collecting', 'May not visit your home or workplace to collect [@ahlong]', 'Threats, paint, your family’s phone numbers'],
          ['Wants to keep', 'Copies of documents', 'Your bank card and PIN'],
        ],
      },
      after: ['Check a licence in the i-KrediKom app for Peninsular Malaysia. For Sabah, Sarawak and Labuan, ask the licensing authority there [@lender]. A certificate sent on WhatsApp proves nothing.'],
    },
    {
      h: 'Six questions before you sign',
      list: [
        'What is the **effective** rate?',
        'How much will I repay in total, in ringgit?',
        'What fees come out before the money reaches me?',
        'What happens if I pay late?',
        'What does it cost to settle early?',
        'If my hours are cut next month, can I still pay?',
      ],
      after: ['A bank’s product disclosure sheet should answer most of these. If a lender will not put the answers in writing, you have your answer.'],
    },
  ],
  examples: [
    {
      title: 'Jun Wei needs RM2,000 for a laptop',
      lines: [
        'Offer A: a bank loan at 10% effective for 1 year. RM176 a month, about RM110 interest in total.',
        'Offer B: a stranger on Telegram. “RM2,000 today, pay RM300 processing first.”',
        'Jun Wei searches the name in i-KrediKom. Nothing.',
        'Option C: borrow a laptop from the faculty for two weeks, save RM400, and buy a used one.',
      ],
      note: 'Not a real person. Offer B was never a loan. It was a RM300 scam with a loan costume.',
    },
  ],
  mistakes: [
    ['“Low monthly payment means cheap loan.”', 'It may just mean a long one. Compare the total.'],
    ['“Approved means I can afford it.”', 'It means the lender accepts the risk. Only you know your real month.'],
    ['“Ah Long is fine for just one week.”', 'One week is how it is designed to start.'],
  ],
  tips: [
    'Ask what would happen if you waited a month. Sometimes the loan disappears.',
    'Try your university’s emergency aid or student affairs office first.',
    'Borrow the amount you need, not the amount you are offered.',
    'Already struggling? AKPK, the credit counselling agency, gives free advice. Go before you miss a payment.',
  ],
  takeaways: [
    'Compare the effective rate and the total you repay.',
    'A longer loan lowers the monthly payment and raises the cost.',
    'Nobody honest asks for a fee before giving you a loan.',
  ],
  faqs: [
    { q: 'How long can a bank loan last?', a: 'Personal financing is limited to 10 years [@hundred]. For a laptop, 10 years is two laptops too long.' },
    { q: 'What changes above RM100,000?', a: 'From 1 January 2027, applicants for personal financing above RM100,000 must complete a financial education module [@flat].' },
    { q: 'I already borrowed from an Ah Long. What now?', a: 'Do not borrow again to pay it. If you are threatened, go to the police. You can also report illegal lenders to KPKT, the Ministry of Housing and Local Government.' },
  ],
  limits: ['We do not list current loan rates. They depend on the lender and on you.', 'The ban on flat rates covers lenders under Bank Negara. Licensed moneylenders follow a different law.'],
  refs: apa('flat', 'ahlong', 'lender', 'hundred'),
} satisfies Article
