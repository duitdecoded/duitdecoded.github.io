import type { Article } from './types'
import { R } from './refs'

export default {
  intro: [
    'You find a cute top in Singapore for S$30. Your brain says “thirty”. Your bank account says almost a hundred. Exchange rates look like boring numbers on a board, but they decide how much your trip really costs.',
  ],
  why: [
    'A budget trip, an exchange semester or an online order in US dollars all involve changing money. A few small choices, like where you change cash and which button you press on a card machine, can save enough for another meal.',
  ],
  sections: [
    {
      h: 'What an exchange rate tells you',
      p: ['It is the price of one currency in another. These were Bank Negara Malaysia’s middle rates on 30 December 2026 [1]:'],
      table: {
        head: ['Currency', 'Middle rate in RM'],
        rows: [['1 US dollar', '4.1570'], ['1 Singapore dollar', '3.1954'], ['1 British pound', '5.2900'], ['1 euro', '4.4154'], ['100 Japanese yen', '2.5542']],
        note: 'For learning only. Rates move, so check today’s before you use them [1]. Notice that yen is quoted per 100.',
      },
      after: ['To convert, multiply by the rate. S$30 × 3.1954 = RM95.86. For yen, divide by 100 first: ¥5,000 is 50 × 2.5542 = RM127.71.'],
    },
    {
      h: 'Buying, selling and the gap between them',
      p: ['Money changers show two rates, from their point of view.'],
      list: [
        '**We sell:** the rate you pay to get foreign cash before a trip. This is the higher number.',
        '**We buy:** the rate you get when you bring leftover cash back. This is the lower number.',
        '**The spread:** the gap between them, which is how they earn. Changing money twice costs you twice.',
      ],
      after: ['The middle rate sits between the two. It is useful for comparing, but it is not normally the price you get at the counter.'],
    },
    {
      h: 'Why rates keep moving',
      p: ['Rates move with supply and demand. Interest rates, trade, inflation, investors’ confidence and world news can all play a part. Even within December 2026, the Singapore dollar’s middle rate ranged from about RM3.20 to RM3.24 [1]. Nobody can promise you where it goes next, so plan a little extra instead of trying to guess.'],
    },
    {
      h: 'Cash or card overseas?',
      p: [
        '**Cash** is useful for markets and small shops, and it stops you from overspending. But it can be lost, and you pay the spread. Only use a licensed money changer. BNM publishes the list [2].',
        '**Cards** are convenient, but look for foreign transaction fees. As one example, CIMB lists a 1% cross-border fee plus a 1% administration fee for overseas purchases on its standard debit cards, and RM10 for each overseas ATM withdrawal [3]. Your bank may be different.',
        '**QR payments** also work in some countries. PayNet says you can use participating Malaysian apps in places such as Singapore, Thailand and Indonesia, and see the ringgit amount before you confirm [4].',
      ],
    },
    {
      h: 'The “pay in ringgit?” question',
      p: [
        'A card machine or ATM abroad may offer to charge you in ringgit. This is called **dynamic currency conversion**, or DCC. It feels friendly, but the offer comes with its own exchange rate and possible extra fees [5].',
        'Visa says the choice must be yours, and that the rate and any extra fees must be shown. If they are not, or you feel pushed, it recommends saying no [5]. A simple habit is to choose the local currency, unless you have compared and the ringgit offer is truly cheaper.',
      ],
    },
    {
      h: 'Planning your travel money',
      list: [
        'List costs in the local currency first, then convert.',
        'Use a rate slightly worse than today’s, so you are not caught short.',
        'Split it: some cash, one main card, and one backup kept in a different bag.',
        'Add 10% for surprises.',
      ],
    },
  ],
  examples: [
    {
      title: 'Spending S$300 in Singapore',
      lines: [
        'At the middle rate: 300 × 3.1954 = RM958.62. Use this to compare.',
        '**Cash**, if the money changer sells at 3.2300: RM969.00',
        '**Card**, middle rate plus 2% fees of RM19.17: RM977.79',
        '**Card with DCC**, if the machine offers 3.3500: RM1,005.00',
        'Difference between the cheapest and dearest way to pay: RM36.00',
        'Bring S$50 home and sell it at 3.1600? You get RM158.00, but it cost you RM161.50.',
      ],
      note: 'We assumed the 3.2300, 3.3500 and 3.1600 rates, and that the card network used the middle rate. Real rates and fees will differ, and the cheapest option can change.',
    },
  ],
  mistakes: [
    ['“Zero commission means it’s free.”', 'The cost can be hidden in the rate. Compare the total ringgit you hand over.'],
    ['“The rate on Google is what I’ll get.”', 'That is usually a mid-market guide. Shops, banks and cards add a margin or a fee.'],
    ['“Paying in RM is safer because I know the price.”', 'You know the price, but it may be a worse one. Check the rate on the screen first.'],
  ],
  tips: [
    'Ask one question at the counter: “How much ringgit for S$300, everything included?”',
    'Compare two or three licensed changers before the day you fly.',
    'Count your cash at the counter and keep the receipt.',
    'Make one larger ATM withdrawal instead of five small ones if there is a fixed fee.',
    'Check whether your card is enabled for overseas use, and switch it off again when you are home.',
  ],
  takeaways: [
    'You buy at the higher rate and sell at the lower one.',
    'Fees and DCC can cost more than small daily rate changes.',
    'Compare the final ringgit amount, not the slogan.',
  ],
  faqs: [
    { q: 'When is the best time to change money?', a: 'Nobody knows for sure. Changing in two or three parts means you are not relying on one day’s rate.' },
    { q: 'What should I do with leftover coins?', a: 'Many changers only take notes, so spend coins before you leave.' },
    { q: 'Do these fees apply to online shopping too?', a: 'They can. If a website charges in a foreign currency, or the seller is overseas, check your card’s fee page.' },
  ],
  limits: ['We could not verify one standard fee for all Malaysian cards, because each bank sets its own. The CIMB fees are one example, read on 30 December 2026, and are not a recommendation.'],
  refs: [R.bnmRates, R.bnmMsb, R.cimb, R.paynetXb, R.visaDcc],
} satisfies Article
