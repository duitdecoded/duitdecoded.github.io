import type { Article } from './types'
import { R } from './refs'

export default {
  intro: [
    '“Just put it in ASB,” says one aunt. “FD is safer,” says another. Your friend cannot open ASB at all, and uses something called ASM. Everyone sounds sure, and nobody explains the difference. Let us do that.',
  ],
  why: [
    'These are often the first step beyond a savings account. They look alike, because you put money in and something gets added every year. But a deposit is a promise from a bank, while ASB and ASM are funds. That changes what you can count on.',
  ],
  sections: [
    {
      h: 'The short version',
      table: {
        head: ['', 'Fixed deposit', 'ASB', 'ASM'],
        rows: [
          ['What it is', 'A deposit with a bank', 'A unit trust fund', 'A unit trust fund'],
          ['Who can join', 'Generally anyone the bank accepts', 'Malaysian Bumiputera, plus certain other groups [1]', 'Any Malaysian [2]'],
          ['What you earn', 'A rate agreed at the start', 'A yearly distribution, if any', 'A yearly distribution, if any'],
          ['Latest figure', '1.80% for 7 to 12 months at Maybank Islamic, from 20 October 2026 [3]', '6.00 sen per unit, 2026 [1]', '5.00 sen per unit, March 2026 [2]'],
          ['Protected by PIDM?', 'Yes, at a member bank, up to the limit [4]', 'No', 'No'],
          ['Start with', 'RM1,000 for most periods at that bank', 'RM10', 'RM10'],
        ],
        note: 'Banks set their own rates, and promotions can pay more. Check before you decide.',
      },
    },
    {
      h: 'Fixed deposits, in plain words',
      p: ['You lend the bank your money for a set time, such as 12 months. The bank tells you the rate on day one. Take it out early, and you usually lose some or all of the interest. Islamic versions pay an agreed profit instead of interest.',
        'PIDM protects deposits up to RM250,000 for each depositor at each member bank [4].'],
    },
    {
      h: 'ASB and ASM, in plain words',
      p: ['Both are run under ASNB, part of Permodalan Nasional Berhad. Your money joins a big pool that is invested. Each **unit** costs RM1, and units in these two funds stay at RM1. Once a year, the fund may share out income as a **distribution**, in sen per unit.'],
      list: [
        '**6.00 sen per unit** works like RM6 for every RM100 held all year.',
        '**It can change:** ASB paid 5.75 sen in each of the two years before [1]. ASM paid 4.75 sen the year before its latest 5.00 [2].',
        '**When you put money in matters:** ASB is worked out on your average minimum monthly balance, so money that stays all year earns the most [5].',
      ],
      after: ['ASNB’s own pages say that past performance does not tell you about the future, and that distributions are paid “if any” [1]. That is the key difference from a fixed deposit: nobody fixes the number beforehand.'],
    },
    {
      h: 'Who can open what?',
      list: [
        '**ASB:** Malaysian Bumiputera aged 18 and above, and some other groups that ASNB lists. Younger people can use a version with a guardian.',
        '**ASM:** all Malaysians aged 18 and above. Units can run out, and you can only buy when some are available [2].',
        '**ASM 3:** a similar fund, also open to all Malaysians. It announced 5.00 sen in September 2026 [6].',
        '**Not Malaysian?** A fixed deposit may be the simplest. Ask the bank which documents it needs.',
      ],
    },
    {
      h: 'How to choose between them',
      list: [
        '**Need the money on a known date?** A deposit that ends before then is predictable.',
        '**Need it at any time?** A savings account is easier than both.',
        '**Putting it away for years?** Compare the yearly figures, and remember which ones are promised.',
        '**Have a lot in one bank?** Check the PIDM limit.',
        '**Care about Shariah status?** Ask for the product’s own statement, and do not rely on hearsay.',
      ],
    },
    {
      h: 'Careful with borrowing to invest',
      p: ['You may hear about loans to buy ASB units. The loan instalment is fixed and certain. The distribution is not. If you lose your job, you still owe the bank. Treat it as a debt first, and an investment second.'],
    },
  ],
  examples: [
    {
      title: 'RM1,000 for a full year, using the latest figures',
      lines: [
        'Fixed deposit at 1.80%: RM18',
        'ASM at 5.00 sen per unit: RM50',
        'ASB at 6.00 sen per unit: RM60',
        'The RM18 is agreed beforehand. The RM50 and RM60 are what was paid last time.',
      ],
      note: 'Assumes the money stays in for the whole year. ASB and ASM could pay more or less next year.',
    },
  ],
  mistakes: [
    ['“ASB is a savings account with better interest.”', 'It is a unit trust fund. The distribution depends on how the fund does, and PIDM does not cover it.'],
    ['“6 sen means 6% is guaranteed every year.”', 'It is the latest result. It was 5.75 sen the year before [1].'],
    ['“All ASNB funds stay at RM1.”', 'Some do. Others have a price that moves, and you can get back less than you paid. Look for “fixed price” or “variable price”.'],
    ['“FD has no downside.”', 'If prices rise faster than your rate, you lose buying power. Inflation was 1.9% in November 2026 [7], a little above that 1.80%.'],
  ],
  tips: [
    'Compare like with like: one year with one year, after any fees.',
    'Put an FD’s end date in your calendar. Many renew by themselves at whatever the new rate is.',
    'Use the official ASNB website, app or agents. Nobody needs your password to “help you buy units”.',
    'Keep your emergency fund somewhere quick before you lock anything.',
    'Splitting money between them is allowed. It does not have to be a competition.',
  ],
  takeaways: [
    'A fixed deposit tells you the rate first. ASB and ASM tell you afterwards.',
    'ASB has eligibility rules. ASM is for all Malaysians, when units are available.',
    'PIDM covers deposits, not unit trusts.',
    'Past distributions are history, not a promise.',
  ],
  faqs: [
    { q: 'Can I lose money in ASB or ASM?', a: 'Units in these two funds are priced at RM1. They are still investments, without a guarantee from PIDM, and a year’s distribution can be lower than you hoped.' },
    { q: 'Is there a limit?', a: 'ASB has one. ASNB’s page lists 300,000 units, with an additional allowance in cash [1]. Most students will not get near it.' },
    { q: 'Why is the FD rate so low?', a: 'It follows the country’s interest rates, and you are paid less for certainty and protection. Promotional rates can be higher, often for new money or for a short time.' },
  ],
  limits: ['All figures were the latest we found on 2 January 2027. We used one bank’s ordinary rates as an example, not the best on the market. The full list of who can hold ASB is on ASNB’s page.'],
  refs: [R.asbPage, R.asmPage, R.mbFd, R.pidmDis, R.asbNews, R.asm3News, R.cpi],
} satisfies Article
