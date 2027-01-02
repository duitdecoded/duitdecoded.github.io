import type { Article } from './types'
import { R } from './refs'

export default {
  intro: [
    'The statement says you owe RM2,000. Under it, in a friendlier size, is “Minimum payment: RM100”. You pay RM100 and feel responsible. Next month the balance has barely moved. Where did your money go?',
  ],
  why: [
    'Most people do not fall into debt in one dramatic moment. It builds up from a laptop, a trip home and a few bad months. Knowing how interest works helps you stop early, while the numbers are still small enough to fix.',
  ],
  sections: [
    {
      h: 'What the minimum payment is',
      p: ['It is the smallest amount that keeps your account from being late. In Malaysia it must be at least 5% of what you owe, and a bank can set a floor such as RM50 [1]. It is not the amount that gets you out of debt.'],
    },
    {
      h: 'How interest eats your payment',
      p: ['Interest on card purchases is capped at 15%, 17% or 18% a year. Your tier depends on how many of your last 12 minimum payments were on time [1].',
        'Take RM2,000 at 18%. One month of interest is RM2,000 × 18% ÷ 12 = RM30. If you pay RM100, only RM70 reduces the debt. Next month the minimum is a little smaller, because it is a percentage of a smaller balance. So you pay less, and the debt lasts longer.'],
      table: {
        head: ['You pay each month', 'Time to clear RM2,000', 'Total interest'],
        rows: [
          ['Only the minimum', 'about 3 years 8 months', 'RM626'],
          ['RM100, always the same', '2 years', 'RM396'],
          ['RM200, always the same', '11 months', 'RM183'],
        ],
        note: 'Our own sums: 18% a year, charged monthly, minimum of 5% or RM50, no new spending and no fees.',
      },
      after: ['Look at the first two rows. Both start at RM100. Keeping the payment fixed, instead of letting it shrink, saves about RM230 and more than a year and a half.'],
    },
    {
      h: 'What a late payment adds',
      list: [
        '**A charge:** the lower of 1% of what you owe or RM100. A bank’s own minimum charge cannot be more than RM10 [1].',
        '**A higher rate:** missed minimum payments can move you up a tier, to a cap of 17% or 18% [1].',
        '**A mark on your record:** CCRIS shows 12 months of repayment history, even after you have caught up [2].',
      ],
    },
    {
      h: 'Two ways to attack several debts',
      p: ['Both start the same way. Pay the minimum on everything, so that nothing is late. Then send every extra ringgit to one debt.'],
      table: {
        head: ['', 'Highest rate first', 'Smallest balance first'],
        rows: [
          ['Also called', 'Avalanche', 'Snowball'],
          ['You target', 'The debt with the highest interest', 'The debt you can finish soonest'],
          ['Good because', 'You pay less interest in total', 'You get a quick win, which keeps you going'],
        ],
      },
      after: ['The best one is the one you will stick to. When a debt is finished, add its payment to the next one.'],
    },
    {
      h: 'A plan you can start tonight',
      list: [
        '**List it:** write down each debt, its balance, its rate and its due date.',
        '**Stop adding:** take the card out of your shopping apps while you clear it.',
        '**Fix your payment:** choose an amount above the minimum, and keep it the same as the balance falls.',
        '**Automate it:** set the payment for the day after money comes in.',
        '**Keep a small cushion:** even RM200 aside helps a flat tyre stay a flat tyre, not a new debt.',
      ],
    },
    {
      h: 'When the sums no longer work',
      p: ['If you cannot cover the minimums after food, rent and transport, ask for help early. Talk to your bank first. Then there is AKPK, whose Debt Management Programme helps people rearrange repayments into one realistic plan [3].',
        'It is a repayment plan, not a loan, and it does not erase what you owe. You need some income left after essential expenses, your lenders must agree, and your credit cards may be cancelled [3]. AKPK describes its services as free, so be careful with anyone who charges a fee to “settle” your debts.'],
    },
  ],
  examples: [
    {
      title: 'Aiman’s three debts',
      lines: [
        'Credit card: RM1,500 at 18% a year',
        'Phone instalment: RM400 left at 0%',
        'Money from a cousin: RM300, no interest',
        'Aiman has RM350 a month for all three. After the phone’s RM50 and RM50 to the cousin, RM250 goes to the card.',
        'The card is gone in about 7 months. Then the whole RM350 moves to what is left.',
      ],
      note: 'Aiman is not a real person. The card sum uses 18% a year, charged monthly, with no new spending.',
    },
  ],
  mistakes: [
    ['“I paid the minimum, so there’s no interest.”', 'You avoid being late. Interest still runs on the rest of the balance.'],
    ['“A cash advance can cover my bill.”', 'Cash taken from a card has no interest-free period, and there is usually a fee on top [1].'],
    ['“I’ll wait until I earn more.”', 'The balance grows while you wait. An extra RM20 now works harder than an extra RM20 next year.'],
    ['“Only irresponsible people need AKPK.”', 'People lose jobs, get sick or support family. Getting help early is a sensible money decision.'],
  ],
  tips: [
    'Pay before you spend. The day after payday is the easiest day to be disciplined.',
    'Ask your bank for the yearly rate on your card and write it on your list.',
    'Put any extra, such as an ang pow or overtime pay, on one debt straight away.',
    'Before a balance transfer, check the fee, the rate and what happens when the offer ends.',
    'Never borrow from an unlicensed lender to pay a licensed one.',
  ],
  takeaways: [
    'The minimum keeps you on time. It does not get you out quickly.',
    'A fixed payment beats one that shrinks with the balance.',
    'Cover every minimum, then attack one debt at a time.',
    'AKPK’s help is for people who are struggling, and it is better early.',
  ],
  faqs: [
    { q: 'Should I use my savings to clear a card?', a: 'Often an 18% debt costs far more than savings earn. Many people keep a small cushion and use the rest. It depends on your own situation.' },
    { q: 'Can I be made bankrupt over a card?', a: 'A lender can start bankruptcy action from RM100,000 of debt. The government has said it plans to raise this to RM150,000, but the law has to change first [4].' },
    { q: 'Does joining AKPK’s programme show on my record?', a: 'AKPK says there may be an effect on your credit profile, including in CCRIS-related records, and new credit may be harder to get while you are in it [3].' },
  ],
  limits: ['Our card rules come from RinggitPlus, which says it checked them against Bank Negara’s policy document. We could not open that document ourselves. Your own card’s terms decide what you are charged.'],
  refs: [R.rpCard, R.ccris, R.dmp, R.rpBank],
} satisfies Article
