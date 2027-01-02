import type { Article } from './types'
import { apa } from './sources'

export default {
  intro: [
    'You sold 60 brownies in one day! RM300! You are basically a CEO. Then you remember the chocolate, the butter, the boxes, the stall fee, the Grab and the eleven brownies that “needed quality testing”. So how much did you actually make? Nobody knows. That is the problem.',
  ],
  why: [
    'Plenty of student businesses sell well and still run out of cash. Not because the product is bad, but because nobody looked at four simple numbers. You do not need an accounting degree. You need a notebook and some honesty.',
  ],
  sections: [
    {
      h: 'Four numbers to know',
      table: {
        head: ['Number', 'What it means', 'Brownie example'],
        rows: [
          ['**Fixed costs**', 'You pay them even if you sell nothing', 'Stall RM60, oven rental RM30'],
          ['**Variable cost**', 'You pay for each one', 'Ingredients and box, RM2'],
          ['**Price**', 'What the customer pays', 'RM5'],
          ['**Margin**', 'Price minus variable cost', 'RM3 each'],
        ],
      },
    },
    {
      h: 'Find your break-even point',
      p: ['**Break-even** is the point where you have covered every cost and made exactly nothing. The sum is fixed costs ÷ (price − variable cost) [@breakeven].',
        'For the brownies: RM90 ÷ RM3 = 30. The first 30 brownies pay the bills. Number 31 is the first one that pays you. If you have never sold more than 25 at an event, the plan needs to change **before** the event.'],
    },
    {
      h: 'Profit is not cash',
      p: ['You sell RM800 of shirts to a club. Profit on paper: RM300. But the printer wanted RM500 last week, and the club pays next month. Today, you are RM500 poorer while technically successful.',
        'This gap is called **cash flow**, and it closes more small businesses than bad ideas do. Three simple fixes: take pre-orders, ask for deposits, and buy small batches.'],
    },
    {
      h: 'Keep your money and the business apart',
      list: [
        '**Open a separate account or e-wallet:** all sales in, all costs out.',
        '**Write down every sale and every cost:** on the same day.',
        '**Pay yourself on purpose:** “RM50 on the 30th”, not “whatever is in the drawer”.',
        '**Keep a restock pot:** part of every sale buys the next batch.',
        '**Count free samples:** they are a cost, even the ones you ate.',
      ],
    },
    {
      h: 'The official side',
      p: ['If you are doing business in Peninsular Malaysia, you must register with SSM within 30 days of starting. The fee is RM30 under your own name, or RM60 with a business name. A registration can last from one to five years. You must be at least 18, and a citizen or permanent resident. Running an unregistered business is an offence [@register].'],
      list: [
        '**Food:** ask your local council and university about permits, and check hygiene rules.',
        '**Tax:** profit counts as income, even from a bazaar. Keep records for seven years [@records].',
        '**e-Invoice:** not required if your yearly sales are below RM3 million [@einvoice]. That is a lot of brownies.',
        '**Campus:** some universities need you to get approval first.',
      ],
    },
    {
      h: 'Start small on purpose',
      list: [
        '**1. Test:** sell 20 to real strangers, not to your mother.',
        '**2. Count:** price, cost, time and leftovers.',
        '**3. Ask:** “Would you buy it again at this price?”',
        '**4. Fix one thing:** price, size or place.',
        '**5. Only then spend:** on a logo, a machine or 500 custom boxes.',
      ],
    },
  ],
  examples: [
    {
      title: 'The honest brownie day',
      lines: [
        'Sold 60 × RM5: RM300',
        'Ingredients and boxes for 71 brownies × RM2: RM142',
        'Stall and oven: RM90',
        'Grab, both ways: RM24',
        'Left over: RM44',
        'Time, baking and selling: 11 hours',
        'For each hour: RM4',
      ],
      note: 'Invented, but painfully common. RM300 in sales became RM44. It is still a great first try: now we know that the stall, the transport and the eleven “tests” are the things to fix.',
    },
  ],
  mistakes: [
    ['“Sales are high, so business is good.”', 'Sales are what comes in. Ask what stays.'],
    ['“I’ll be the cheapest, then raise the price later.”', 'You will attract people who came for the price. And raising it is the hardest part.'],
    ['“My time is free because I enjoy it.”', 'Then what you have is a hobby that sells things. Lovely, but call it that.'],
  ],
  tips: [
    'Use money you can afford to lose. Never your fees, PTPTN or a loan app.',
    'With friends, write down who owns what, who does what, and what happens if someone leaves.',
    'Look at your numbers at the same time every week. Ten minutes is enough.',
    'Be careful with “business opportunities” where you earn by recruiting people.',
  ],
  takeaways: [
    'Fixed costs ÷ margin = how many you must sell before you earn anything.',
    'Profit on paper is not cash in hand.',
    'Separate the money from day one.',
  ],
  faqs: [
    { q: 'I sell once a year at a bazaar. Must I register?', a: 'The rule is about carrying on a business for profit. A one-time event is less clear, so ask SSM. The bazaar organiser may also have its own requirement.' },
    { q: 'Are there free schemes for students?', a: 'SSM has run one for students. Our freelancing guide explains it. Check that it is still open.' },
    { q: 'Should I borrow to grow?', a: 'Not before the numbers work at a small size. Borrowing makes a working business bigger. It makes a broken one sink faster.' },
  ],
  limits: ['The SSM guide that we read is from 2018. Confirm current fees with SSM. Sabah and Sarawak have different business registration rules.'],
  refs: apa('einvoice', 'register', 'records', 'breakeven'),
} satisfies Article
