import type { Article } from './types'
import { R } from './refs'

export default {
  intro: [
    'RM300 in an e-wallet, RM900 in the bank, RM120 in a drawer, and a mystery amount in an old account from secondary school. Sound familiar? Saving is step one. Step two is making sure the money is safe, easy to reach, and not too easy to spend.',
  ],
  why: [
    'A good home for your money does three things. It protects you if a bank fails. It lets you reach cash in an emergency. And it stops Friday-night you from spending what Monday-morning you saved.',
  ],
  sections: [
    {
      h: 'What PIDM protects',
      p: ['PIDM is the government body that protects bank deposits. If a member bank fails, each depositor is covered for up to **RM250,000 at that bank**, including interest. It is free and automatic. You do not sign up [1].'],
      table: {
        head: ['Covered', 'Not covered'],
        rows: [
          ['Savings accounts', 'Unit trusts and shares'],
          ['Current accounts', 'Gold investment accounts'],
          ['Fixed deposits', 'E-wallet balances, directly'],
          ['Foreign currency deposits', 'Money you lost to a scammer'],
        ],
        note: 'From PIDM’s FAQ [1] and its reminders about scams [2].',
      },
      after: ['Two accounts at the same bank are added together. Islamic and conventional deposits are counted separately, and so are joint accounts [1].'],
    },
    {
      h: 'And e-wallets?',
      p: ['Most e-wallet providers must keep customers’ money separately, in a bank. That is a form of protection, but it is not the same as having your own PIDM-protected deposit [3]. Use the wallet for spending, and keep real savings in a bank account in your name.'],
    },
    {
      h: 'Match the money to the place',
      table: {
        head: ['Money for', 'Look for', 'Often used'],
        rows: [
          ['This week', 'Speed', 'E-wallet, debit card, some cash'],
          ['Emergencies', 'Same-day access, separate from spending', 'A second savings account'],
          ['A goal within a year', 'A known date', 'Savings account or a short fixed deposit'],
          ['Many years from now', 'Growth, and time to wait', 'Investments, after you understand the risk'],
        ],
      },
    },
    {
      h: 'How to compare savings accounts',
      list: [
        '**PIDM member?** Look for its logo, or check the list on PIDM’s website.',
        '**Fees:** is there a yearly card fee, or a charge for falling below a minimum?',
        '**The real rate:** a headline such as “up to 3%” may need salary credits, card spending or a limited balance. What would you actually earn?',
        '**Access:** how do you get cash out, and is there a daily limit?',
        '**Help:** can you reach a person if your account is locked?',
      ],
    },
    {
      h: 'On a very tight budget?',
      p: ['Ask about a **basic savings account**. Bank Negara Malaysia says banks offer it to eligible customers with a low first deposit and free core services, including a debit card and ATM withdrawals at the bank [4]. Ask the bank whether you qualify.'],
    },
    {
      h: 'A simple set-up that works',
      list: [
        '**Account 1, for spending:** your allowance or salary arrives here.',
        '**Account 2, for not touching:** emergency money and goals. Leave its card at home.',
        '**Automatic transfer:** move a fixed amount the day after money comes in.',
        '**E-wallet top-up:** once a week, by hand. Turn off auto reload if it makes you overspend.',
      ],
    },
  ],
  examples: [
    {
      title: 'Sorting out RM2,400',
      lines: [
        'Spending for the month: RM700 in the main account',
        'E-wallet for food and rides: RM100',
        'Emergency money: RM1,000 in a second savings account',
        'Laptop fund, needed in six months: RM600 in a short fixed deposit or savings',
        'All four add up to RM2,400, and each one has a job.',
      ],
      note: 'An illustration. Your own amounts will be different, and some fixed deposits need at least RM1,000.',
    },
  ],
  mistakes: [
    ['“PIDM will refund me if I’m scammed.”', 'No. PIDM protects you when a member bank fails. Its team has said clearly that scam losses are not covered [2].'],
    ['“I have RM250,000 protection per account.”', 'It is per depositor, per member bank. Accounts at one bank are added up [1].'],
    ['“Cash at home is safest.”', 'It can be stolen, burnt or borrowed by a sibling, and it earns nothing. A little for emergencies is fine.'],
    ['“The highest rate is the best account.”', 'Not if you cannot meet the conditions, or cannot reach the money when you need it.'],
  ],
  tips: [
    'Give each account a nickname, such as “Do not touch” or “Raya trip”.',
    'Close or update old accounts, so that money does not sit forgotten.',
    'Keep your phone number and email up to date with the bank.',
    'Turn on alerts for every transaction.',
    'Keep a little cash for the day the app is down.',
  ],
  takeaways: [
    'PIDM covers up to RM250,000 per depositor, per member bank, for free.',
    'It covers bank failure. It does not cover scams or investments.',
    'Spend from a wallet. Save in a bank account.',
    'Separate accounts beat strong willpower.',
  ],
  faqs: [
    { q: 'Are digital banks safe?', a: 'Check whether the bank is a PIDM member. If it is, your deposit has the same limit as at any other member bank [1].' },
    { q: 'How many accounts should a student have?', a: 'Two is plenty for most people: one to spend from, one to leave alone.' },
    { q: 'Do I have to claim if a bank fails?', a: 'PIDM says you do not need to file a claim. It would contact depositors and tell them how they will be paid [1].' },
  ],
  limits: ['We have not compared every bank. Rates, fees and conditions change often, so check the product page on the day you open the account.'],
  refs: [R.pidmDis, R.pidmStar, R.pidmWallet, R.bsaBnm],
} satisfies Article
