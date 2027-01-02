import type { Article } from './types'
import { apa } from './sources'

export default {
  intro: [
    'Two cards, same size, same logo, same satisfying beep. One takes RM20 from your own account. The other lets a bank pay RM20 for you and send you the bill. At the counter they feel identical. At the end of the month they really do not.',
  ],
  why: [
    'Most Malaysians hold a debit card years before a credit card. Knowing the difference now means the second card will not teach it to you the expensive way.',
  ],
  sections: [
    {
      h: 'Whose money is it?',
      p: ['A **debit card** spends money you already have. It is linked to your bank account, so the balance drops when you pay. Nothing is borrowed, so there is no interest.',
        'A **credit card** spends the bank’s money. You borrow up to a limit, get a statement each month, and pay it back. Pay all of it by the due date and purchases normally cost nothing extra. Pay less, and interest starts.'],
    },
    {
      h: 'Side by side',
      table: {
        head: ['', 'Debit card', 'Credit card'],
        rows: [
          ['Money comes from', 'Your bank account', 'The bank, as a loan'],
          ['Who can have one', 'Most people with an account', 'Main cardholder: 21 or older, earning at least RM24,000 a year [@cards]'],
          ['Interest', 'None', 'Up to 15%, 17% or 18% a year on what you still owe [@cards]'],
          ['Credit record', 'Spending is not a loan', 'The balance and repayments are reported to CCRIS'],
          ['Worst habit', 'Emptying the account', 'Paying only the minimum'],
        ],
      },
    },
    {
      h: 'What happens when you tap',
      list: [
        '**You tap:** the shop’s machine sends a request to your bank.',
        '**The bank checks:** debit looks for enough balance. Credit looks for enough limit.',
        '**It says yes or no:** in a second or two.',
        '**You pay:** debit takes the money from your account. Credit adds it to next month’s bill.',
      ],
    },
    {
      h: 'What each one costs',
      p: ['Debit cards are cheap, not free. CIMB, for example, lists RM15 to issue a card, RM15 a year and RM12 to replace a lost one. Its Basic Savings Account holders skip the first two [@cimb]. Your bank may charge differently.',
        'Credit cards can also have a yearly fee, but the real cost is interest. The cap depends on your habits: 15% if your last 12 minimum payments were on time, 17% for at least 10 of 12, and up to 18% otherwise. The minimum is at least 5% of what you owe [@cards].'],
    },
    {
      h: 'If someone else uses your card',
      p: ['With debit, a thief is spending **your** money, so your balance drops while the bank investigates. With credit, a wrong charge lands on a bill first. In both cases speed matters. Block the card in your bank’s app or call the bank’s hotline, then report it.',
        'Malaysian banks must block debit cards from overseas use, and from online payments without strong checks such as a one-time password, until you opt in [@cnp]. If your card fails in Bangkok or on a foreign website, that is probably why. It is a seat belt, not a fault.'],
    },
    {
      h: 'Which one, when?',
      list: [
        '**Daily food and transport:** debit keeps you inside your real balance.',
        '**A hotel or car rental deposit:** they may hold an amount for days. On debit, that is your own money frozen.',
        '**Online shopping you can pay in full:** either works. Set a low online limit.',
        '**When you cannot afford it yet:** neither. A credit card does not solve this. It moves it to next month, with interest.',
      ],
    },
  ],
  examples: [
    {
      title: 'Hana buys RM600 headphones',
      lines: [
        'Debit: RM600 leaves Hana’s account today. Total: RM600',
        'Credit, paid in full by the due date. Total: RM600',
        'Credit, leaving RM500 unpaid at 18% a year: about RM7.50 interest each month',
        'After six months of that: about RM45 extra',
      ],
      note: 'Hana is not a real person. RM500 × 18% ÷ 12 = RM7.50. This is simplified: it assumes the RM500 stays the same, with no late fees.',
    },
  ],
  mistakes: [
    ['“A credit limit is extra income.”', 'It is a loan you have not taken yet.'],
    ['“Using a debit card builds my credit history.”', 'CCRIS records loans and repayments at financial institutions [@ccris]. Spending your own balance is not a loan.'],
    ['“Paying the minimum means I am fine.”', 'It avoids a late charge. Interest still runs on the rest.'],
  ],
  tips: [
    'Turn on transaction alerts for every card.',
    'Set your own daily limits in the app, lower than the bank’s default.',
    'Keep only spending money in the account linked to your debit card.',
    'If you get a credit card one day, set up automatic payment of the **full** balance.',
  ],
  takeaways: [
    'Debit is your money now. Credit is a loan you repay later.',
    'A debit card cannot charge you interest. An unpaid credit card can, up to 18% a year.',
    'Lost a card? Block it first, then look for it.',
  ],
  faqs: [
    { q: 'Why does my debit card say Visa or Mastercard?', a: 'That is the payment network, not the type of card. The word “debit” printed on it is the part to look for.' },
    { q: 'Can a student get a credit card?', a: 'Usually not as the main cardholder, because of the income rule. A parent can sometimes add you as a supplementary cardholder. That spending goes on their bill.' },
    { q: 'Can a debit card go below zero?', a: 'Payments are normally refused if the balance is too low. Ask your bank how it handles offline payments and yearly fees.' },
  ],
  limits: ['Fees and protection for lost cards differ by bank. We checked one bank’s fee list, so read your own bank’s terms.'],
  refs: apa('ccris', 'cimb', 'cnp', 'cards'),
} satisfies Article
