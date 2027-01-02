import type { Article } from './types'
import { apa } from './sources'

export default {
  intro: [
    'You check your account. RM15 is missing. You did not buy anything. Nobody hacked you. Your bank simply wished you a happy anniversary, and charged you for the card.',
  ],
  why: [
    'These fees are small, which is why nobody argues about them. But RM15 is two decent lunches, and most of these charges can be avoided once you know they exist.',
  ],
  sections: [
    {
      h: 'Why banks charge you at all',
      p: ['Banks earn mostly by lending out money at a higher rate than they pay savers. Fees cover specific things on top, such as printing a card, running a machine or sending money abroad. Some are fair. Some are just easy to miss. All of them should be written down before you sign up, in a list the bank usually calls “fees and charges”. It is not a fun page. It is still a better read than your statement in December.'],
    },
    {
      h: 'The usual suspects',
      p: ['Here is one real list, from CIMB’s debit card page [@cimb]. Other banks have their own.'],
      table: {
        head: ['Fee', 'Amount', 'How to avoid it'],
        rows: [
          ['New debit card', 'RM15', 'Ask for a Basic Savings Account'],
          ['Yearly card fee', 'RM15', 'Same. Or close cards you do not use'],
          ['Lost or damaged card', 'RM12', 'Do not use it as a door opener'],
          ['Faulty chip or renewal', 'Free', 'Tell the bank that the chip failed'],
          ['Overseas ATM', 'RM10 each time', 'Withdraw less often, or pay by card'],
          ['Foreign currency', '1% + 1%', 'Compare cards before a trip'],
        ],
        note: 'Checked on 2 January 2027.',
      },
    },
    {
      h: 'The RM1 ATM fee, with a twist',
      p: ['For years, using another bank’s ATM cost RM1. Since 1 July 2026, that fee has been waived at bank-owned machines, which are about 84% of all ATMs. The other 16% belong to non-bank operators, and those can still charge RM1 [@atm].',
        'So look at whose name is on the machine. The lonely one beside the convenience store may not be a bank’s.'],
    },
    {
      h: 'Transfers: mostly free',
      p: ['DuitNow transfers up to RM5,000 are free. Above that, banks may charge 50 sen, and some choose not to [@transfer]. Sending money overseas is different: there is a transfer fee **and** a gap hidden in the exchange rate.'],
    },
    {
      h: 'The account that skips most of this',
      p: ['Since 2005, Bank Negara has required banks to offer a **Basic Savings Account**. The rules then were an opening deposit of no more than RM20, no service charge, 6 free counter visits and 8 free ATM withdrawals a month [@basic]. CIMB still lists no card issuing or yearly fee for its version [@cimb].',
        'It is not a “lesser” account. It holds money in exactly the same way. Banks rarely shout about it, so you may have to ask by name.'],
    },
    {
      h: 'Do a 15-minute fee check',
      list: [
        '**1. Open your app:** go back 12 months.',
        '**2. Search for “fee”, “caj” and “charge”:** banks use all three.',
        '**3. Write each one down:** what it is and how often it comes.',
        '**4. Ask one question:** “Which account would not charge me this?”',
        '**5. Close what you do not use:** after moving the money and any automatic payments.',
      ],
    },
  ],
  examples: [
    {
      title: 'One year of small fees',
      lines: [
        'Yearly card fee on two debit cards: RM30',
        'One lost card: RM12',
        'RM1 non-bank ATM, twice a month: RM24',
        'Two overseas withdrawals on a Hat Yai trip: RM20',
        'Total for the year: RM86',
      ],
      note: 'An imagined student, using the fees above. With one Basic Savings Account, a bank’s own ATM and one overseas withdrawal, the same year costs RM10.',
    },
  ],
  mistakes: [
    ['“Small fees do not matter.”', 'One does not. Six of them, every year, are a phone bill.'],
    ['“I don’t use that account, so it costs nothing.”', 'Yearly fees do not check whether you have been visiting.'],
    ['“All banks charge the same.”', 'They don’t. Even two accounts at one bank can be different.'],
  ],
  tips: [
    'Before opening an account, search for the bank’s name and “fees and charges”.',
    'If the chip stops working, say so. A faulty card may be replaced free.',
    'Withdraw once a week, not RM20 at a time.',
    'Charged RM1 at a bank’s own ATM? Report it to your bank, then to Bank Negara.',
  ],
  takeaways: [
    'Look at 12 months of fees once. It takes 15 minutes.',
    'Ask for a Basic Savings Account by name.',
    'The RM1 fee is gone at bank ATMs, but not at every ATM.',
  ],
  faqs: [
    { q: 'Can I ask for a fee to be refunded?', a: 'You can always ask, politely. If it was the bank’s mistake, it should be corrected. If it is in the terms, the bank may refuse.' },
    { q: 'Can I close an account I never use?', a: 'Yes. Check for a closing fee first. Under the 2005 basic account rules, closing within 3 months could cost up to RM20 [@basic].' },
    { q: 'Where do I complain?', a: 'Start with the bank and get a reference number. If that fails, contact Bank Negara through BNMLINK.' },
  ],
  limits: ['The Basic Savings Account rules we read are from 2005. Banks may now offer more than this, so check the current terms.', 'We used one bank’s published fees as the example. We did not compare every bank.'],
  refs: apa('basic', 'atm', 'cimb', 'transfer'),
} satisfies Article
