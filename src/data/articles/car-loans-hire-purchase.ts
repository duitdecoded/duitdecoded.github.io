import type { Article } from './types'
import { R } from './refs'

export default {
  intro: [
    'The salesperson writes “2.9%” on a brochure. Your friend got “5.4%” from another bank. Easy choice? Not yet. Those two numbers may be measuring different things, and the loan that looks cheaper might not be.',
  ],
  why: [
    'A car loan can last up to nine years. That is longer than most degrees, and many relationships. Ten minutes spent understanding the contract can be worth thousands of ringgit.',
  ],
  sections: [
    {
      h: 'What hire purchase means',
      p: ['Most car loans here are **hire purchase**. The law describes it as hiring goods with an option to buy them, or buying them by instalments [1]. In simple words: you use the car and pay monthly, and the lender keeps its claim on the car until you finish.',
        'Unless the government sets another amount, the lender must collect a deposit of at least 10% of the cash price [1].'],
    },
    {
      h: 'Flat rate and effective rate',
      p: ['A **flat rate** charges interest on the full original loan for every year, even though you owe less each month. An **effective rate**, or EIR, is worked out on what you still owe. It shows the true yearly cost.'],
      table: {
        head: ['RM40,000 over 9 years', 'Flat 3%', 'Effective 5.5%'],
        rows: [
          ['Monthly payment', 'RM470', 'RM470'],
          ['Total interest', 'RM10,800', 'RM10,803'],
        ],
        note: 'Our own sums. The two rates look very different, yet they cost almost the same.',
      },
      after: ['So never compare a flat rate with an effective rate. Ask every bank for the same one: the EIR.'],
    },
    {
      h: 'What changed in 2026',
      p: ['The Hire-Purchase (Amendment) Act 2026 took effect on 1 June 2026. It ends the flat rate and the **Rule of 78**, an old method that collected most of the interest early. New financing moves to a reducing balance with an effective rate [2].'],
      list: [
        '**Transition until 31 March 2027:** banks may still offer new loans the old way while they update their systems [2].',
        '**After that:** new hire purchase loans should all use the new method.',
        '**Already have a loan?** The new method does not apply to it. Banks have said eligible customers can get a goodwill discount when they settle an old fixed-rate loan early [2].',
      ],
      after: ['Signing before April 2027? Ask the bank one direct question: “Is this reducing balance, or Rule of 78?”'],
    },
    {
      h: 'Why early settlement is fairer now',
      p: ['Under the old method, a big share of the interest was collected in the early years, so settling early saved less than people expected [3]. With a reducing balance, interest follows what you still owe. Pay off sooner, and you stop paying interest sooner.'],
    },
    {
      h: 'If you miss payments',
      list: [
        '**Two payments missed in a row:** if you have paid 75% of the cash price or less, the lender can start the process to take the car back [1].',
        '**A written notice first:** it must give you at least 21 days [1].',
        '**Paid more than 75%?** The lender needs a court order as well [1].',
        '**After the car is taken:** the lender must send another notice within 21 days, and wait at least 21 days more before selling [1].',
      ],
      after: ['There is an exception if the lender has good reason to believe you will hide the car. People who repossess cars must hold an official permit, so you can ask to see it [1]. Best of all, call the bank before the second missed payment.'],
    },
    {
      h: 'How to compare two offers',
      list: [
        '**Ask for the EIR:** in writing, from each bank.',
        '**Ask for the total repayment:** every instalment added up.',
        '**Use the same number of years:** a longer loan always looks cheaper per month.',
        '**Ask about early settlement:** how is the amount worked out, and are there fees?',
        '**Read the extras:** loan protection and add-ons are often optional.',
      ],
    },
  ],
  examples: [
    {
      title: 'Same car, different number of years',
      lines: [
        'Loan: RM40,000 at an effective 5.5% a year',
        '5 years: RM764 a month, RM5,843 in interest',
        '7 years: RM575 a month, RM8,283 in interest',
        '9 years: RM470 a month, RM10,803 in interest',
        'Choosing 9 years instead of 5 saves RM294 a month now, and costs RM4,960 more in the end.',
      ],
      note: 'Our own sums with a made-up rate. Your offer depends on the bank, the car and your record.',
    },
  ],
  mistakes: [
    ['“Lowest monthly payment wins.”', 'It often just means more years. Compare the total you repay.'],
    ['“The car is mine from day one.”', 'You can use it, but the lender has a claim on it until you finish paying. You cannot simply sell it without settling the loan.'],
    ['“If I return the car, the debt is gone.”', 'Not always. If the car sells for less than you owe, there may still be a balance to pay.'],
    ['“My friend can take over my loan privately.”', 'If the loan stays in your name, so does the trouble. Speak to the bank about a proper transfer.'],
  ],
  tips: [
    'Bring your own calculator, and do not decide in the showroom.',
    'Put down more than 10% if you can. Less borrowed means less interest.',
    'Check the chassis and engine numbers on the agreement against the car.',
    'Keep the copy of the agreement. The law says you should get one within 21 days [1].',
    'Pay by standing instruction a few days early.',
  ],
  takeaways: [
    'Compare effective rates with effective rates, never with flat ones.',
    'From June 2026 new rules end the flat rate and Rule of 78, with a transition until 31 March 2027.',
    'A longer loan lowers the month and raises the total.',
    'Two missed payments in a row can put the car at risk.',
  ],
  faqs: [
    { q: 'Should I wait until April 2027 to buy?', a: 'You do not have to. Some banks already offer the new method, and the banking associations publish a list of them [2].' },
    { q: 'Is a 0% deposit possible?', a: 'You may see it advertised. The Act requires a deposit of at least 10% unless another amount is prescribed [1], so ask exactly who is paying it and read what you sign.' },
    { q: 'Does this cover motorcycles?', a: 'Motorcycles are often bought on hire purchase too. Ask the lender for the EIR, because small loans can carry high rates.' },
  ],
  limits: ['The copy of the Act we read was printed before the 2026 changes, so some details may have moved. We relied on news reports for the new rules and did not read the amendment itself. This is general information, not legal advice.'],
  refs: [R.hpAct, R.hpBernama, R.hpStar],
} satisfies Article
