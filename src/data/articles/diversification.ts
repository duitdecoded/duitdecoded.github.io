import type { Article } from './types'
import { R } from './refs'

export default {
  intro: [
    'Imagine you sell nasi lemak outside one office building. Business is great. Then the company tells everyone to work from home. Your food is as good as ever, but all your customers were in one place. Money works the same way.',
  ],
  why: [
    'Nobody can know which company, country or product will do badly next. You do not need to guess if one bad surprise cannot ruin you. This is one of the few ideas in investing that helps beginners and experts equally.',
  ],
  sections: [
    {
      h: 'What it means',
      p: ['**Diversification** is spreading your money across different things, so that they do not all fall for the same reason. InvestSmart, run by the Securities Commission, says it can lower your risk, but not remove it [1].'],
    },
    {
      h: 'What one failure costs you',
      p: ['Say you have RM1,000, and one company you own fails completely.'],
      table: {
        head: ['Your RM1,000 is in', 'You lose', 'You still have'],
        rows: [['1 company', 'RM1,000', 'RM0'], ['2 companies', 'RM500', 'RM500'], ['5 companies', 'RM200', 'RM800'], ['20 companies', 'RM50', 'RM950']],
        note: 'Equal amounts, and the others do not change. In real life they move too.',
      },
      after: ['Going from one to five helps a lot. Going from 20 to 50 helps much less. You do not need to own everything.'],
    },
    {
      h: 'Four ways to spread',
      list: [
        '**Across companies:** not only the one your uncle works for.',
        '**Across industries:** banks, food, technology and healthcare face different problems.',
        '**Across types:** shares, bonds, deposits and cash behave differently.',
        '**Across countries:** one economy can struggle while another grows. This adds currency risk [1].',
      ],
      after: ['There is a fifth one that costs nothing: **time**. Putting in RM100 a month instead of RM1,200 at once means you do not buy everything on one unlucky day.'],
    },
    {
      h: 'Looks spread, but is it?',
      p: ['This is where many people get caught. Five different names can still be one bet.'],
      list: [
        '**Five technology shares:** one piece of bad news for the industry hits all five.',
        '**Three funds with the same top holdings:** you have bought the same companies three times.',
        '**Shares in the company you work for:** if it struggles, your salary and your savings are in trouble together.',
        '**Four coins on one platform:** if the platform fails, all four go.',
      ],
    },
    {
      h: 'How beginners usually do it',
      p: ['Buying 20 companies one by one takes time and fees. That is why funds exist. A unit trust pools money from many people into many investments. An **exchange-traded fund**, or ETF, usually follows an index and trades on the stock exchange like a share [2]. A balanced fund mixes shares with bonds, often around 60 to 40 [3].',
        'One fund can already be diversified, but not always. A fund that only buys one industry or one country is still a narrow basket. Look at its top ten holdings.'],
    },
    {
      h: 'What it cannot do',
      list: [
        '**Stop a market crash:** when everything falls, a spread-out mix falls too, often by less.',
        '**Make a bad product good:** ten scams are not a diversified portfolio.',
        '**Give you the best result:** you will never have everything in the winner. That is the price of not having everything in the loser.',
      ],
    },
  ],
  examples: [
    {
      title: 'Two students, RM2,000 each',
      lines: [
        'Nadia puts RM2,000 into one company. It falls 60%. Nadia has RM800.',
        'Ravi puts RM400 into each of five companies. The same one falls 60%, so that RM400 becomes RM160.',
        'Two others rise 10%, and two do not move: RM440 + RM440 + RM400 + RM400.',
        'Ravi has RM1,840.',
      ],
      note: 'Not real people or companies. If that one company had doubled instead, Nadia would have won. Nadia just could not know that beforehand.',
    },
  ],
  mistakes: [
    ['“Diversified means safe.”', 'It means one failure hurts less. The whole mix can still lose value.'],
    ['“More is always better.”', 'After a point you only add fees and confusion.'],
    ['“I only have RM500, so I can’t diversify.”', 'A single broad fund can hold many investments. With a small amount, a savings cushion may be the better first step anyway.'],
    ['“I know this company, so it’s safe.”', 'You know its products. That is not the same as knowing its debts, costs or next year’s profit.'],
  ],
  tips: [
    'List everything you own, including savings. Next to each, write what would make it fall.',
    'If the same reason appears three times, you have one basket.',
    'Check a fund’s top ten holdings in its factsheet.',
    'Look at the mix once a year. Winners grow, and can quietly become too big a share.',
    'Spread across platforms too, and only use licensed ones.',
  ],
  takeaways: [
    'Spread money so that one bad result cannot ruin you.',
    'Different names are not enough. They need different reasons to fall.',
    'It lowers risk. It does not remove it.',
    'You give up the biggest win to avoid the biggest loss.',
  ],
  faqs: [
    { q: 'Does this matter if I only have savings?', a: 'A little. A bank deposit at a PIDM member is protected up to a limit, so most students do not need several banks. The idea becomes important when you start to invest.' },
    { q: 'How many investments are enough?', a: 'There is no official number. What matters is how different they are. One broad fund may be more diversified than ten similar shares.' },
    { q: 'Is EPF diversified?', a: 'EPF invests members’ money across types of assets and countries. You do not pick them yourself.' },
  ],
  limits: ['Our examples are simplified. In a real crisis, things that normally move separately can fall together.'],
  refs: [R.isRisks, R.bursaEtf, R.isMatch],
} satisfies Article
