import type { Article } from './types'
import { apa } from './sources'

export default {
  intro: [
    'There are two kinds of expensive. There is the RM400 backpack you carry every day for four years. And there is the RM89 bread maker that has made exactly one loaf, in 2024, and now lives on top of the fridge, watching you.',
  ],
  why: [
    'Price tells you what leaves your account today. It does not tell you if the thing was worth it. One small sum can, and it also works on gym memberships, shoes and the fancy water bottle.',
  ],
  sections: [
    {
      h: 'The sum',
      p: ['**Cost per use** is the full cost of something, divided by the number of times you really use it.',
        'Add what you must buy with it, such as a case or refills. Take away what you could sell it for later. Then divide.'],
    },
    {
      h: 'Cheap and expensive, swapped',
      table: {
        head: ['Item', 'Cost', 'Uses', 'Each use'],
        rows: [
          ['Good backpack', 'RM400', '800 days', 'RM0.50'],
          ['Cheap backpack, breaks twice', 'RM120 × 3', '800 days', 'RM0.45'],
          ['Bread maker', 'RM89', '1 loaf', 'RM89.00'],
          ['Convocation shoes', 'RM180', '3 events', 'RM60.00'],
          ['Gym, went 4 times', 'RM120 a month', '4 visits', 'RM30.00'],
        ],
        note: 'Example prices.',
      },
      after: ['Look at the backpacks. The “buy quality” story does not always win. Three cheap ones cost about the same per day, with two more shopping trips. Do the sum before you believe the slogan.'],
    },
    {
      h: 'What research says',
      p: ['In six online experiments, showing people the “cost per wear” of clothes moved them from cheap, low-quality items towards better ones that cost more but worked out cheaper each time [@wear].',
        'There were limits. It worked best for everyday clothes that people could compare, and less for special occasions. The researchers also noted that many people still cannot afford the higher price upfront [@bath]. That last part matters. Good value is not the same as affordable.'],
    },
    {
      h: 'Where the sum tricks you',
      list: [
        '**The Dream You problem:** you count the uses of a person who wakes up at 6am to jog. Count what you did last month.',
        '**Using it to win the argument:** “If I wear it 500 times…” You will not.',
        '**Forgetting running costs:** a cheap printer with expensive ink is an ink subscription.',
        '**Ignoring the money today:** RM1 per use does not help if the RM1,000 was your rent.',
        '**Borrowing for it:** an unpaid card balance can cost up to 18% a year [@cards]. Add that to the price.',
      ],
    },
    {
      h: 'Four questions before you pay',
      list: [
        '**1. How often did I use something like this last month?** That is your honest number.',
        '**2. Can I borrow, rent or buy it used?** Great for camping gear, formal wear and textbooks.',
        '**3. Can it be repaired?** A laptop with a replaceable battery can last years longer.',
        '**4. Would I still want it in seven days?** Write it down and wait.',
      ],
    },
    {
      h: 'If it dies too early',
      p: ['Your sum assumes that the thing lasts. Malaysian law helps here. Goods sold to consumers must be of acceptable quality, and that includes being safe and durable for their price and type [@act]. If RM300 earphones die in a month, do not write them off. Read our guide on refunds and ask for a repair, a replacement or your money back.'],
    },
  ],
  examples: [
    {
      title: 'Wani and the RM1,200 tablet',
      lines: [
        'Tablet and pen: RM1,200',
        'Wani hopes to sell it after 3 years: RM300',
        'Real cost: RM900',
        'Used for notes, 4 days a week, 36 weeks a year: 432 days',
        'Cost per use: RM2.08',
        'Used only for films, twice a month for 3 years: 72 days',
        'Cost per use now: RM12.50',
      ],
      note: 'Not a real person. Same tablet, same price. The habit decides, not the tablet.',
    },
  ],
  mistakes: [
    ['“Expensive things last longer.”', 'Sometimes. Sometimes you are paying for the logo. Check the warranty, the material and repair options.'],
    ['“It was 50% off, so the cost per use is half.”', 'Only if you use it. Half price for zero uses is still wasted money.'],
    ['“If the cost per use is low, I should buy it.”', 'It is one test. “Can I afford it?” comes first.'],
  ],
  tips: [
    'For things you already own, the money is gone. Using them more is free.',
    'Try the sum on your subscriptions. Price ÷ hours used is very revealing.',
    'Set your own limit, such as RM2 per wear for clothes.',
    'Things that protect you, like a helmet, do not need a low cost per use. You hope never to “use” it.',
  ],
  takeaways: [
    'Divide the full cost by the uses you will really get.',
    'Use last month’s habits, not next month’s plans.',
    'Good value and affordable are two different questions. You need a yes to both.',
  ],
  faqs: [
    { q: 'What is a “good” cost per use?', a: 'There is no official number. Compare it with what you would do instead. A RM6 visit to the campus pool beats RM30 per gym visit, if you swim.' },
    { q: 'Does this work for experiences?', a: 'Not well. A concert happens once, and the memory is the point. Use a monthly fun budget for those.' },
    { q: 'How do I count something my family shares?', a: 'Add up everyone’s uses. A rice cooker for five people is one of the best deals in human history.' },
  ],
  limits: ['We read the summary of the clothing study and the university’s own report about it, not the full paper.', 'The clothing study measured what people said and chose online. It did not follow what they bought and wore in real life.'],
  refs: apa('act', 'wear', 'cards', 'bath'),
} satisfies Article
