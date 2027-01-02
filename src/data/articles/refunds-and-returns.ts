import type { Article } from './types'
import { apa } from './sources'

export default {
  intro: [
    'The new fan worked for nine days. You bring it back. The cashier points at a sign: “Goods sold are not refundable.” They point at it the way a referee points at the penalty spot. Case closed? Not quite. A sign is not a law.',
  ],
  why: [
    'You will buy a phone, shoes, a mattress, maybe a course. Some will be faulty. Knowing three facts about the law turns “sorry, cannot” into an actual conversation.',
  ],
  sections: [
    {
      h: 'The one question that decides everything',
      p: ['Is the thing **faulty**, or did you **change your mind**?',
        'If it is faulty, the Consumer Protection Act 1999 gives you rights, whatever the sign says. If you changed your mind, the shop does not have to help. Some do, to keep you happy. That is a shop policy, not a right.'],
    },
    {
      h: 'What goods must be',
      p: ['Goods sold to consumers must be of **acceptable quality**. In plain words, a reasonable buyer would expect them to [@act]:'],
      list: [
        'Do the job that such things normally do.',
        'Look and feel acceptable, without small defects.',
        'Be safe.',
        'Last a reasonable time, considering the price and the type.',
      ],
      after: ['There is a catch. If the shop pointed out a defect before you paid, you cannot complain about that defect later. “Scratch on the left side, so RM50 off” counts.'],
    },
    {
      h: 'Repair, replace or refund?',
      table: {
        head: ['The problem', 'What the law says'],
        rows: [
          ['It can be fixed', 'The seller must fix it within a reasonable time, replace it or refund you'],
          ['They refuse, or take too long', 'You can have it repaired and claim the cost, or reject it'],
          ['It is seriously bad', 'You can reject it. Then **you** choose a refund or a replacement'],
        ],
        note: 'In short, from Part V and Part VI of the Act [@act].',
      },
      after: ['“Seriously bad” means a reasonable person would not have bought it if they had known, or that it is unsafe. You can lose the right to reject it if you wait too long, throw it away or damage it yourself.'],
    },
    {
      h: '“No refund” signs',
      p: ['A seller cannot use a sign or a contract to remove your rights under the Act. Trying to do so is an offence [@act].',
        'It has been tested. In one 2023 case, a RM19,586 massage chair broke after 109 days. The sales document said it was not refundable. After many months of repair promises, the Tribunal for Consumer Claims ordered a full refund [@chair].'],
    },
    {
      h: 'Services count too',
      p: ['Haircuts, repairs, courses and gyms are services. They must be done with reasonable care and skill, in a reasonable time and at a reasonable price if none was agreed.',
        'The Act also lets you cancel a **future services contract**, which means a service that continues over time, in the categories set by the Minister. The business may charge 5% of the full price, the cost of goods you keep, or the part of the service you already received. Anything more must be refunded within 14 days [@act].'],
    },
    {
      h: 'How to ask for your money back',
      list: [
        '**1. Stop using it:** take photos and a short video of the fault.',
        '**2. Find proof of purchase:** a receipt, a card record or an e-wallet history.',
        '**3. Go back soon:** say what is wrong and what you want. Stay calm.',
        '**4. Put it in writing:** a message or email, with a date you expect an answer.',
        '**5. Complain to KPDN:** use its e-Aduan site [@aduan].',
        '**6. Go to the Tribunal:** for claims up to RM50,000 [@scope]. Filing costs RM5 [@file].',
      ],
    },
  ],
  examples: [
    {
      title: 'Three people at the returns counter',
      lines: [
        'Adam’s RM80 fan stopped after nine days. Faulty. Adam can ask the shop to fix it, replace it or refund it.',
        'Bella’s RM120 shirt is fine, but it does not suit Bella. Changed mind. It depends on the shop’s policy.',
        'Chong’s RM900 phone was sold as “display set, weak battery”, for RM300 less. Chong knew about the battery, so that part is not a claim. A dead screen would be.',
      ],
      note: 'Made-up people. Notice that the sign on the wall did not decide any of these.',
    },
  ],
  mistakes: [
    ['“No receipt, no rights.”', 'A receipt is the easiest proof, not the only one. Bank and e-wallet records help.'],
    ['“The warranty has ended, so that’s it.”', 'The Act’s guarantee of reasonable durability is separate from the shop’s warranty.'],
    ['“They offered store credit, so I have to take it.”', 'When you have the right to a refund, the Act says it means money. Offering other goods from the shop does not count [@act].'],
  ],
  tips: [
    'Ask about the exchange policy **before** paying for clothes and gifts.',
    'Open big purchases on the same day and test them.',
    'Keep the box and tags until you are sure.',
    'Photograph receipts. The ink fades, usually in the week you need it.',
  ],
  takeaways: [
    'Faulty goods: you have rights. Changed your mind: you have hope.',
    'A “no refund” sign cannot cancel the law.',
    'Act quickly, in writing and with proof.',
  ],
  faqs: [
    { q: 'What about online shopping?', a: 'The same Act applies, plus platform rules with short deadlines. Our guide on buying online covers that step by step.' },
    { q: 'Does this cover second-hand things from a private person?', a: 'The Act covers sellers who are in business. Selling an old guitar once is usually not a business, so be more careful there.' },
    { q: 'Who pays to send a broken item back?', a: 'You normally return it yourself. If that would cost a lot, because of its size for example, the supplier must collect it [@act].' },
  ],
  limits: ['Words like “reasonable time” have no fixed number of days. The Tribunal looks at each case.', 'This explains the law in general. It is not legal advice.'],
  refs: apa('act', 'aduan', 'chair', 'scope', 'file'),
} satisfies Article
