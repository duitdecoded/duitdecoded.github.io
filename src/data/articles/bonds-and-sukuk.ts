import type { Article } from './types'
import { apa } from './sources'

export default {
  intro: [
    'Your friend borrows RM50 and promises RM52 back on Friday. Congratulations, you have basically issued a bond. Now make the friend a government or a giant company, make Friday ten years away, and add paperwork. That is the whole idea.',
  ],
  why: [
    'Bonds and sukuk sit quietly inside many things Malaysians already have: EPF, unit trusts, insurance funds. You may never buy one directly. You probably already depend on some.',
  ],
  sections: [
    {
      h: 'A bond is a loan, and you are the lender',
      p: ['When you buy a bond, you lend money to the **issuer**: a government or a company. It promises to pay interest, called the **coupon**, during the life of the bond, and to return the original amount on the **maturity** date [@secbond].',
        'So a shareholder owns a slice of the company. A bondholder is owed money by it. If the company does brilliantly, the bondholder still gets only what was promised.'],
    },
    {
      h: 'Sukuk: a share, not a loan',
      p: ['Islamic finance does not allow earning interest on a loan. So a **sukuk** is built differently. Each certificate represents a share of ownership in something real, such as an asset, a service or a project, and your return comes from that [@adb].',
        'A common kind is **ijarah**, which works like rent. Investors together own an asset, the issuer leases it, and the rent is what investors receive. Other kinds use a sale or a partnership. What you can claim if things go wrong depends on the structure, so the prospectus matters even more here.'],
    },
    {
      h: 'Side by side',
      table: {
        head: ['', 'Bond', 'Sukuk'],
        rows: [
          ['You are', 'A lender', 'A part-owner, under a Shariah contract'],
          ['You receive', 'Interest (coupon)', 'Rent, profit or sale income'],
          ['At the end', 'The original amount back', 'Usually the original amount, under the contract'],
          ['Main danger', 'The issuer cannot pay', 'The issuer cannot pay, or the asset disappoints'],
          ['Who can buy', 'Anyone', 'Anyone, not only Muslims'],
        ],
      },
    },
    {
      h: 'The seesaw: rates up, prices down',
      p: ['This confuses almost everyone, so take it slowly. You own a RM1,000 bond that pays 4% a year. Interest rates rise, and new bonds pay 5%. Who wants your 4% one now? Only someone who gets a discount [@secbond].'],
      table: {
        head: ['New bonds pay', 'Your 4% bond, 3 years left', 'Your 4% bond, 10 years left'],
        rows: [['3%', 'RM1,028', 'RM1,085'], ['4%', 'RM1,000', 'RM1,000'], ['5%', 'RM973', 'RM923']],
        note: 'Our own sums, with one payment a year.',
      },
      after: ['The longer the bond, the harder the seesaw swings. If you hold it until maturity and the issuer pays, the price in between does not matter. If you must sell early, it does. Bond and sukuk **funds** feel this too [@funds].'],
    },
    {
      h: 'What else can go wrong',
      list: [
        '**Default:** the issuer misses payments. A credit rating is an opinion on how likely that is, not a promise.',
        '**Nobody wants to buy:** some bonds are hard to sell quickly.',
        '**Inflation:** RM40 a year buys less in year ten.',
        '**Early return:** some issuers can repay early, usually when that suits them.',
      ],
      after: ['None of this is covered by PIDM. A bond is not a deposit.'],
    },
    {
      h: 'How people buy them here',
      p: ['Small investors have two main roads: a **fund** that holds many bonds or sukuk, or **retail** bonds and sukuk, bought directly. Direct ones trade on Bursa Malaysia, where you need a CDS account with a broker, or through banks [@otc].',
        'Retail issues come with a prospectus and normally a credit rating. Government and government-guaranteed ones may be exempt from some of these rules. You can only sell on the same platform where you bought [@retail].'],
    },
  ],
  examples: [
    {
      title: 'Amir lends RM1,000',
      lines: [
        'Amir buys a RM1,000 bond that pays 4% a year for 3 years.',
        'Payments in year 1, 2 and 3, RM40 each: RM120',
        'Original amount back at the end: RM1,000',
        'Total received: RM1,120',
        'Instead, Amir needs cash after the first day, when new bonds pay 5%. The bond sells for: RM973',
      ],
      note: 'Invented numbers, without fees. Same bond, same issuer. Only the timing changed.',
    },
  ],
  mistakes: [
    ['“Bonds are safe, so I can’t lose money.”', 'They are often steadier than shares. You can still lose if you sell early or if the issuer fails.'],
    ['“Sukuk is just a bond with an Arabic name.”', 'The cash flow can look similar. The contract, the ownership and what you can claim are different.'],
    ['“The highest coupon is the best.”', 'A weak borrower has to offer more. High pay is often a warning label.'],
  ],
  tips: [
    'Ask who the borrower is before you ask about the rate.',
    'Match the time. Do not put next year’s fees into a ten-year bond.',
    'In a fund’s factsheet, look for “duration”. Higher means a bigger seesaw.',
    'Be careful with “private bonds” offered on WhatsApp. Check the company with the Securities Commission.',
  ],
  takeaways: [
    'A bond is a loan to a government or company. A sukuk is a share in an asset or project.',
    'When interest rates rise, existing fixed-rate bonds fall in price.',
    'Check who must pay you, when, and what happens if you need the money early.',
  ],
  faqs: [
    { q: 'How much do I need?', a: 'On the exchange, the smallest bundle is RM1,000, which is 10 units of RM100 each [@otc]. Funds can start lower. Check the minimum and the fees.' },
    { q: 'Is a bond better than a fixed deposit?', a: 'They do different jobs. A bank deposit is protected by PIDM up to a limit. A bond is not, and its price moves.' },
    { q: 'Is this the same as a scholarship bond?', a: 'No! That “bond” is a promise to work for someone. Same word, much less coupon.' },
  ],
  limits: ['The regulator’s pages on retail bonds describe the framework from when it began. Ask a broker or bank what is actually on sale today.', 'We do not recommend any bond, sukuk or fund.'],
  refs: apa('adb', 'secbond', 'otc', 'retail', 'funds'),
} satisfies Article
