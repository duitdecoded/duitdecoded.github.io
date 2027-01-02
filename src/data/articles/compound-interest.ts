import type { Article } from './types'
import { R } from './refs'

export default {
  intro: [
    'Mei starts putting away RM100 a month at 20. Her brother Jun waits until 30, then puts in RM200 a month to catch up. At 50, both have stopped for breath. Who has more? The answer surprises almost everybody.',
  ],
  why: [
    'You may not have much money at 20. What you do have is time, and compounding runs on time. A small habit now can do the work of a much bigger one later.',
  ],
  sections: [
    {
      h: 'Simple and compound',
      p: ['With **simple interest**, you only earn on the amount you put in. With **compound interest**, what you earned is added to your balance, and then that earns too. Growth starts to grow.'],
      table: {
        head: ['RM1,000 at 5% a year', 'Simple', 'Compound'],
        rows: [
          ['After 1 year', 'RM1,050', 'RM1,050'],
          ['After 2 years', 'RM1,100', 'RM1,102.50'],
          ['After 10 years', 'RM1,500', 'RM1,628.89'],
          ['After 30 years', 'RM2,500', 'RM4,321.94'],
        ],
        note: 'Our own sums, with a steady 5% that real life rarely gives.',
      },
      after: ['In year 2 the gap is RM2.50. You would not notice it. By year 30 it is more than RM1,800. That is what people mean when they say compounding starts slowly.'],
    },
    {
      h: 'The three things that matter',
      list: [
        '**Time:** the strongest one, and the only one you cannot buy later.',
        '**How much you add:** in the first years, this does most of the work.',
        '**The return:** a higher one helps, but usually comes with more risk.',
      ],
    },
    {
      h: 'Where you meet it in Malaysia',
      p: ['**EPF:** yearly dividends are added to your account, and then earn dividends themselves. EPF declared 6.15% for 2025 [1]. **ASB:** the fund manager says keeping and reinvesting your distributions is how small, regular amounts compound [2]. **A fixed deposit** compounds only if you renew it together with the interest.',
        'These are past or current figures, not promises. Nobody can tell you what the next 30 years will pay.'],
    },
    {
      h: 'A quick trick: the rule of 72',
      p: ['Divide 72 by the yearly return to get a rough number of years for money to double. At 4%, that is 72 ÷ 4 = 18 years. At 6%, it is 12 years. It is an estimate, but good enough for the back of a receipt.'],
    },
    {
      h: 'What works against you',
      list: [
        '**Inflation:** if your money grows 4% and prices rise 2%, your buying power grows by about 2%. Malaysia’s inflation was 1.9% in November 2026 [3].',
        '**Fees:** a 1.5% yearly fee on a 5% return takes almost a third of the growth.',
        '**Taking money out:** you lose the amount and everything it would have earned.',
        '**Debt:** compounding also works for the lender. An unpaid card balance can be charged up to 18% a year [4].',
      ],
    },
    {
      h: 'How to start small',
      list: [
        '**Cushion first:** build a small emergency fund, so that you never have to break into long-term money.',
        '**Clear expensive debt:** paying off an 18% balance beats almost any return.',
        '**Pick an amount you will not miss:** RM30 that continues beats RM300 that stops.',
        '**Automate it:** the day after your money arrives.',
        '**Raise it once a year:** even RM10 more each month.',
      ],
    },
  ],
  examples: [
    {
      title: 'Mei and Jun, both at 4% a year',
      lines: [
        'Mei: RM100 a month from 20 to 50. Puts in RM36,000. Ends with about RM69,400.',
        'Jun: RM200 a month from 30 to 50. Puts in RM48,000. Ends with about RM73,400.',
        'Jun ends up slightly ahead, but paid RM12,000 more to get there.',
        'If Mei had also stopped at RM48,000, by paying for 40 years, Mei would have about RM118,200.',
      ],
      note: 'Not real people. Growth is added monthly at a steady 4%. Real returns go up and down and can be negative.',
    },
  ],
  mistakes: [
    ['“RM50 a month is pointless.”', 'At a steady 4%, RM50 a month for 30 years becomes about RM34,700. You would have put in RM18,000.'],
    ['“I’ll start when I earn more.”', 'You can, and it still helps. But you will need to put in more to reach the same place.'],
    ['“Compounding guarantees I’ll be rich.”', 'It is maths, not a promise. It depends on the return, and investments can lose money.'],
    ['“Higher return, easy choice.”', 'If someone offers 10% a month, they are not offering compounding. They are offering a red flag.'],
  ],
  tips: [
    'Choose “reinvest” instead of “pay out” if you do not need the cash and the product allows it.',
    'Compare returns after fees.',
    'Check once or twice a year, not every morning.',
    'Use birthday or festive money as a yearly top-up.',
    'Write your starting date somewhere. It is the number you will be proud of.',
  ],
  takeaways: [
    'Compounding means your growth starts to earn too.',
    'Time does more than a big amount started late.',
    'Inflation, fees and withdrawals slow it down.',
    'It works against you in debt.',
  ],
  faqs: [
    { q: 'Is a dividend the same as interest?', a: 'Not exactly. Interest is agreed for lending or saving money. A dividend is a share of earnings, so it can change or be zero. Both can compound if you leave them in.' },
    { q: 'How often does it compound?', a: 'It depends on the product: daily, monthly or yearly. More often helps a little. Time helps a lot.' },
    { q: 'Do I need an app for this?', a: 'No. A savings account or EPF’s voluntary contribution is enough to see it work.' },
  ],
  limits: ['Every result here assumes the same return each year. That never happens exactly, so read them as a picture, not a forecast.'],
  refs: [R.epfDiv, R.asbNews, R.cpi, R.rpCard],
} satisfies Article
