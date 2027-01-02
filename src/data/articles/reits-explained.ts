import type { Article } from './types'
import { apa } from './sources'

export default {
  intro: [
    'You walk through a shopping mall and think, “Imagine owning this place.” The rent from every bubble tea shop! Well, you can own a very, very small piece. About the size of one floor tile. And nobody will call you when the toilet leaks.',
  ],
  why: [
    'Property is the investment that Malaysian families talk about most. Most students cannot buy a house. REITs are one way to understand property as an investment, with its rent and its risks, without a 35-year loan.',
  ],
  sections: [
    {
      h: 'What a REIT is',
      p: ['A **REIT** (say “reet”) is a real estate investment trust. Many people put money into one fund. The fund owns buildings, such as malls, offices, warehouses, hotels or hospitals. Tenants pay rent. After costs, most of what is left is shared among the people who own **units** of the fund [@reit].',
        'Many Malaysian REITs are listed on Bursa Malaysia, so you buy and sell units like shares, usually from 100 units at a time [@reasons].'],
    },
    {
      h: 'Follow the rent',
      list: [
        '**1. Shops pay rent:** to the REIT that owns the mall.',
        '**2. Costs come out:** repairs, staff, loan interest, manager and trustee fees.',
        '**3. Profit is left:** or sometimes, not much.',
        '**4. Distribution:** the REIT pays it out to unit holders, often a few times a year.',
        '**5. You get your share:** according to how many units you own.',
      ],
    },
    {
      h: 'Why they pay out so much',
      p: ['A REIT that distributes at least 90% of its income for the year does not pay income tax on it. So most try to. The tax moves to the investors instead.',
        'That part changed recently. Individuals used to have a flat 10% taken from distributions. That ended on 31 December 2025. From year of assessment 2026, people who are tax residents add REIT income to their own tax return, at their normal rate of 0% to 30% [@reittax]. A student with little income may pay nothing. Someone with a high salary may pay more than before.'],
    },
    {
      h: 'REIT or a real house?',
      table: {
        head: ['', 'REIT units', 'A house to rent out'],
        rows: [
          ['To start', 'A few hundred ringgit', 'A deposit, legal fees and a loan'],
          ['Selling', 'Any trading day, if there is a buyer', 'Months'],
          ['Work', 'Reading reports', 'Tenants, repairs, chasing rent'],
          ['Control', 'None', 'You choose everything'],
          ['Price you see', 'Moves every day', 'Moves too, but nobody shows you daily'],
        ],
      },
    },
    {
      h: 'What can go wrong',
      p: ['The Securities Commission’s education site lists several risks [@reit]:'],
      list: [
        '**Payments are not guaranteed.** Empty shops pay no rent.',
        '**Unit prices can fall,** and you can get back less than you paid.',
        '**Interest rates and market mood** can move the price.',
        '**You have no control** over which buildings the manager buys or sells.',
        '**Fees** go to the manager and the trustee.',
      ],
      after: ['We would add one more check. Some REITs depend on one type of building or one big tenant. That is a lot of eggs in one car park.'],
    },
    {
      h: 'Words you will see',
      list: [
        '**Yield:** yearly payment ÷ unit price. A high yield can mean a generous REIT, or a price that has crashed.',
        '**Net asset value (NAV):** what the buildings are worth, minus debts, per unit. Units can trade above or below it.',
        '**Occupancy:** how much of the space is rented.',
        '**Gearing:** how much is borrowed compared with what it owns.',
      ],
    },
  ],
  examples: [
    {
      title: 'Devi buys 500 units',
      lines: [
        'Price: RM1.40 a unit',
        'Paid, before broker fees: RM700',
        'Payments over one year at 7 sen a unit: RM35',
        'Yield: 5%',
        'The price then falls to RM1.26, so the units are worth: RM630',
        'After one year: RM630 + RM35 = RM665, a loss of RM35',
      ],
      note: 'An invented REIT. The 5% really was paid, and Devi still lost money. Always look at both the payment and the price.',
    },
  ],
  mistakes: [
    ['“It’s property, so it can’t fall.”', 'Buildings lose tenants, and unit prices move every day.'],
    ['“The highest yield is the best REIT.”', 'Yield goes up when the price falls. Ask why it is high.'],
    ['“It’s like a fixed deposit that pays more.”', 'It isn’t. PIDM does not protect it, and neither the payment nor the price is promised.'],
  ],
  tips: [
    'Read the annual report’s page on tenants. Ask what happens if the biggest one leaves.',
    'Look at payments over five years, not one.',
    'Add broker fees. On a RM300 purchase, a minimum fee can eat months of payments.',
    'Keep records of distributions for your tax return.',
  ],
  takeaways: [
    'A REIT lets many people own buildings together and share the rent.',
    'Payments and prices can both fall.',
    'From year of assessment 2026, resident individuals report REIT income in their own tax return.',
  ],
  faqs: [
    { q: 'How much do I need?', a: 'The units often cost a few hundred ringgit for 100, plus fees. But if you do not have an emergency cushion yet, build that first.' },
    { q: 'Are there Shariah-compliant REITs?', a: 'Yes, Malaysia has Islamic REITs. They limit the kinds of tenants and income they accept.' },
    { q: 'Where do I check that one is real?', a: 'Look for it on Bursa Malaysia’s website and use the Securities Commission’s tools before you send money to anyone.' },
  ],
  limits: ['Tax rules for REIT investors changed for 2026. Check the latest guidance from LHDN before you file.', 'We do not list current yields, because they change daily and we do not recommend any REIT.'],
  refs: apa('reittax', 'reit', 'reasons'),
} satisfies Article
