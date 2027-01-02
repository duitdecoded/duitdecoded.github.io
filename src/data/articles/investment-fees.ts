import type { Article } from './types'
import { apa } from './sources'

export default {
  intro: [
    'An investment fee never sends you a bill. It does not buzz your phone. It just quietly takes a slice before you see the cake. “Only 1.8% a year” sounds like nothing. Over 20 years, it can be the biggest thing you buy.',
  ],
  why: [
    'You cannot control markets. Nobody can. Fees are one of the few parts of investing that you can see in advance and choose. Even your parents’ unit trust statement will make more sense after this.',
  ],
  sections: [
    {
      h: 'Two kinds of fee',
      p: ['Almost everything fits into one of two boxes [@secfees].'],
      table: {
        head: ['Type', 'When you pay', 'Examples'],
        rows: [
          ['**Transaction fees**', 'Each time you buy, sell or switch', 'Sales charge, broker fee, currency conversion'],
          ['**Ongoing fees**', 'Every year, while you stay invested', 'Management fee, trustee fee, platform fee'],
        ],
      },
      after: ['A one-time fee hurts once. An ongoing fee takes a slice of everything, including the growth, every single year.'],
    },
    {
      h: 'What Malaysian funds charge',
      p: ['The industry body, FIMM, studied unit trust fees in Malaysia. These are averages for 2020 [@fimm].'],
      table: {
        head: ['Fund type', 'Average sales charge', 'Average yearly cost (MER)'],
        rows: [['Equity', '1.2%', '2.0%'], ['Mixed', '1.1%', '1.8%'], ['Bond', '0.4%', '0.9%']],
        note: 'MER is the management expense ratio: yearly costs as a share of the fund. The study is from 2021, so check the current prospectus.',
      },
      after: ['The average sales charge for equity funds was falling, from 2.0% in 2017. But the maximum written in a prospectus could be as high as 5.5%. How you buy, through an agent or online, can change what you pay.'],
    },
    {
      h: 'Where the money goes',
      list: [
        '**The manager:** the people who choose the investments.',
        '**The trustee:** who looks after the assets on your behalf.',
        '**The seller:** the agent, bank or platform.',
        '**The boring parts:** audits, reports and administration.',
      ],
      after: ['Fees are not evil. Someone does real work. The question is whether you know what you pay and what you get for it.'],
    },
    {
      h: 'The 20-year slice',
      p: ['Put in RM10,000 once. Imagine that it earns 6% a year before fees, every year. Real life is never this smooth.'],
      table: {
        head: ['Yearly fee', 'After 20 years', 'Fees cost you'],
        rows: [['0%', 'RM32,071', 'RM0'], ['0.5%', 'RM29,178', 'RM2,894'], ['1%', 'RM26,533', 'RM5,538'], ['2%', 'RM21,911', 'RM10,160']],
        note: 'Our own sums, not a forecast. The last column includes the growth that the fee money would have earned.',
      },
      after: ['At 2%, the fees cost more than the RM10,000 you started with. The U.S. regulator shows the same effect: on US$100,000 growing at 4% for 20 years, a 1% fee leaves about US$179,000, and a 0.25% fee leaves about US$208,000 [@secfees].'],
    },
    {
      h: 'Find the fee in five minutes',
      list: [
        '**1. Open the product highlights sheet or prospectus:** not the poster.',
        '**2. Search for “fees and charges”:** there is always a table.',
        '**3. Write down five numbers:** sales charge, yearly management fee, trustee fee, switching fee and redemption fee.',
        '**4. Find the MER:** in the annual report or factsheet.',
        '**5. Turn it into ringgit:** 1.8% of RM5,000 is RM90 a year.',
      ],
    },
  ],
  examples: [
    {
      title: 'RM1,000 through two doors',
      lines: [
        'Door A, sales charge 5%: RM50',
        'Really invested through door A: RM950',
        'Door B, sales charge 1%: RM10',
        'Really invested through door B: RM990',
        'Growth that A needs just to get back to RM1,000: 5.3%',
        'Growth that B needs: 1.0%',
      ],
      note: 'Simplified: here the charge is taken out of the RM1,000. Some funds calculate it on the net amount instead.',
    },
  ],
  mistakes: [
    ['“Past returns were great, so the fee does not matter.”', 'The return is uncertain. The fee is not.'],
    ['“No sales charge means free.”', 'Look at the yearly fee. That is often where it lives.'],
    ['“The cheapest is always best.”', 'A cheap fund that does not fit your goal is still wrong. Compare fees between **similar** funds.'],
  ],
  tips: [
    'Ask: “How much will I pay in ringgit in the first year, including everything?”',
    'Avoid switching funds often. Each move can cost you.',
    'With small amounts, watch minimum fees. One robo-advisor lists a minimum of RM5 a month, although new and regular investors are exempt [@stash]. On RM500, RM5 a month would be 12% a year.',
    'Check fees again once a year. They can change.',
  ],
  takeaways: [
    'Transaction fees hurt once. Ongoing fees hurt every year.',
    'A small percentage becomes big over 20 years.',
    'Turn every percentage into ringgit before you decide.',
  ],
  faqs: [
    { q: 'Is the MER taken from my bank account?', a: 'No. It comes out of the fund, so the price you see already has it removed. That is why it feels invisible.' },
    { q: 'Do I pay fees when I lose money?', a: 'Usually yes. Most yearly fees are a percentage of the fund’s value, not of its profit.' },
    { q: 'What about EPF’s own fees?', a: 'EPF’s costs are paid before dividends are declared. If you move EPF money into approved unit trusts yourself, those funds charge fees. FIMM listed sales charges of 0% to 0.5% for buying online through i-Invest [@fimm].' },
  ],
  limits: ['FIMM’s averages are from 2020. We did not find a newer study from it, so treat them as a guide.', 'This guide explains costs. It does not recommend any fund.'],
  refs: apa('fimm', 'stash', 'secfees'),
} satisfies Article
