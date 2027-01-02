import type { Article } from './types'
import { R } from './refs'

export default {
  intro: [
    'You walk into the mini market with RM50. A few years ago that meant a full basket. Today it is instant noodles, eggs, a drink, and a receipt that feels rude. The note has not changed. What it can buy has.',
  ],
  why: [
    'Inflation touches your allowance, your savings and your first pay rise. Once you understand it, you can tell whether you are really getting ahead, or only holding a bigger number.',
  ],
  sections: [
    {
      h: 'What inflation means',
      p: ['Inflation is how fast prices rise overall. It is not about one item. If chicken gets dearer and phones get cheaper, inflation looks at everything together. The other side of it is **purchasing power**: how much your money can buy.'],
    },
    {
      h: 'How Malaysia measures it',
      p: ['The Department of Statistics Malaysia, or DOSM, tracks the prices of a big basket of things households buy. The result is the **Consumer Price Index**, or CPI.'],
      list: [
        '**The basket stood at 100 in 2010.** In November 2026 it was 137.6 [1].',
        '**So on average:** things that cost RM100 in 2010 cost about RM137.60 by then.',
        '**Over one year:** the index rose from 135.1 to 137.6, which is inflation of 1.9% [1].',
      ],
    },
    {
      h: 'Why it feels higher than 1.9%',
      p: ['You are not imagining it. Bank Negara Malaysia explains that people notice the things they buy often, such as food, and remember price rises more than price drops [2].',
        'Your own basket is also different. Eating out rose 2.6% in the year to November 2026, more than the overall 1.9% [1]. If you eat out twice a day and never buy furniture, your personal inflation is not the national average.'],
      table: {
        head: ['Year to November 2026', 'Price change'],
        rows: [
          ['Information and communication', '3.1%'],
          ['Transport', '3.0%'],
          ['Food eaten away from home', '2.6%'],
          ['**Everything together**', '**1.9%**'],
          ['Education', '1.7%'],
          ['Health', '1.4%'],
        ],
        note: 'Source: DOSM [1]. These change every month.',
      },
    },
    {
      h: 'Lower inflation does not mean lower prices',
      p: ['This catches many people. If inflation falls from 3% to 1.9%, prices are still going up, only more slowly. Bank Negara puts it this way: inflation measures how fast prices grow, not how high they already are [2]. Prices actually falling across the board is called deflation, and it can hurt jobs.'],
    },
    {
      h: 'What it does to your money',
      list: [
        '**Cash in a drawer:** the number stays the same, and the value slowly shrinks.',
        '**Savings:** if your account earns 1% while prices rise 2%, you have more ringgit that buy less.',
        '**A pay rise:** a 3% rise with 2% inflation is a real improvement of about 1%.',
        '**Fixed debt:** an instalment that stays at RM200 gets a little easier over the years, if your pay rises.',
      ],
    },
    {
      h: 'Who tries to control it?',
      p: ['Bank Negara aims to keep price increases low and predictable. Its main tool is the **Overnight Policy Rate**, or OPR, which was 2.75% as of 5 November 2026 [3]. When it goes up, borrowing tends to cost more and saving tends to earn more, so people spend less.'],
    },
  ],
  examples: [
    {
      title: 'RM50 in ten years',
      lines: [
        'Say prices rise 2% every year.',
        'A RM50 grocery basket today would cost RM60.95 in ten years.',
        'Or flip it: RM50 kept in a drawer for ten years would buy what RM41.02 buys today.',
        'The note still says RM50.',
      ],
      note: 'An illustration. Nobody knows the exact inflation rate for the next ten years.',
    },
  ],
  mistakes: [
    ['“Prices are up because every shop is greedy.”', 'Some sellers do take advantage. But costs such as ingredients, rent, fuel and wages also rise, and demand matters too.'],
    ['“Inflation fell, so my lunch should be cheaper.”', 'It means your lunch is getting more expensive more slowly.'],
    ['“Saving is pointless then.”', 'Savings protect you from bad surprises. Inflation is a reason to choose where you keep long-term money, not a reason to stop.'],
    ['“I must invest everything right now.”', 'Money you need soon should stay safe and easy to reach. Beating inflation matters most for money you will not touch for years.'],
  ],
  tips: [
    'Track five things you buy every week. That is your own small CPI.',
    'Update your budget twice a year, not once in your whole degree.',
    'Compare prices by weight or volume. Sometimes the packet shrinks while the price stays.',
    'When you get a pay rise, compare it with the latest inflation figure.',
    'Planning for something in five years? Add a little for higher prices.',
  ],
  takeaways: [
    'Inflation is how fast prices rise overall.',
    'Malaysia’s was 1.9% in November 2026.',
    'Your own inflation depends on what you buy.',
    'Money that earns less than inflation slowly loses buying power.',
  ],
  faqs: [
    { q: 'Is some inflation normal?', a: 'Yes. Low and steady is what central banks usually aim for. Very high, or falling prices for a long time, both cause trouble.' },
    { q: 'Where can I see the latest figure?', a: 'DOSM publishes the CPI every month at dosm.gov.my.' },
    { q: 'Does my state matter?', a: 'A little. In November 2026, Johor recorded 2.7% while the country as a whole was at 1.9% [1].' },
  ],
  limits: ['The November 2026 figures were the latest we found. The ten-year example assumes a steady 2%, which real life will not follow.'],
  refs: [R.cpi, R.bnmInfl, R.opr],
} satisfies Article
