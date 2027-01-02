import type { Article } from './types'
import { apa } from './sources'

export default {
  intro: [
    '“I’ve transferred already.” Three seconds later, your phone buzzes. No bank counter, no account number read out digit by digit, no “it should arrive by Monday”. So what happened in those three seconds? And what if you sent it to the wrong Alia?',
  ],
  why: [
    'This is probably how you pay rent, split dinner and settle club fees. It is fast, and that cuts both ways: a mistake or a scam moves just as quickly as your share of the pizza.',
  ],
  sections: [
    {
      h: 'What it is',
      p: ['**DuitNow** is Malaysia’s shared system for moving money between banks and e-wallets. It is run by Payments Network Malaysia, known as PayNet.',
        'Its clever part is the **DuitNow ID**. You link something easy, such as your phone number or MyKad number, to one account. People then send money to that, instead of a long account number.'],
    },
    {
      h: 'What happens in three seconds',
      list: [
        '**1. You type an ID and an amount:** a phone number, for example.',
        '**2. The system finds the account:** it looks up who registered that ID.',
        '**3. You see a name:** this is the most important screen. Read it.',
        '**4. You approve:** with your app’s PIN, face or fingerprint.',
        '**5. The money lands:** usually within seconds, at any time of day.',
      ],
    },
    {
      h: 'Three ways to use it',
      table: {
        head: ['Type', 'How it starts', 'Good for'],
        rows: [
          ['DuitNow Transfer', 'You send to an ID or account', 'Rent, paying a friend back'],
          ['DuitNow QR', 'You scan a code', 'Shops, stalls, events'],
          ['DuitNow Request', 'Someone asks, and you approve in your app [@request]', 'Collecting shared costs'],
        ],
      },
    },
    {
      h: 'Limits and fees',
      p: ['PayNet says one transfer can be up to RM50,000. Your bank sets its own daily limit, often much lower, and you can usually change it in the app. Transfers up to RM5,000 are free. Above that, a 50 sen fee may apply, though banks can choose to waive it [@transfer].'],
    },
    {
      h: 'Sent it to the wrong person?',
      p: ['The bank cannot just grab it back. There is a process, and early reports have a better chance. These are the terms RHB publishes for its customers [@duitnow].'],
      table: {
        head: ['You report it', 'What happens next'],
        rows: [
          ['Within 10 business days', 'If the money went to the wrong person and is still there, it is returned within 7 business days'],
          ['After that, up to 7 months', 'The recipient is told first, and gets time to show that the money is theirs'],
          ['After 7 months', 'The recipient must agree'],
        ],
        note: 'Returning the money also depends on the recipient’s balance being enough.',
      },
      after: ['Notice what this covers: a genuine mistake. Sending money to a scammer because you were tricked is a different problem.'],
    },
    {
      h: 'Why scammers love instant',
      p: ['Bank Negara says about 95% of fraud cases involve payments that victims approved themselves [@fraud]. The system worked perfectly. The story was fake.'],
      list: [
        '**“Scan to receive money”:** you scan a QR code to **pay**. You do not need to scan or approve anything to receive.',
        '**A surprise DuitNow Request:** approving it sends money out.',
        '**A name that does not match:** “It’s my cousin’s account” is a reason to stop.',
        '**A swapped QR sticker:** check the shop’s name on your screen before you approve.',
      ],
      after: ['If you have been scammed, call your bank or the National Scam Response Centre on 997, within 24 hours if you can [@hotline].'],
    },
  ],
  examples: [
    {
      title: 'Farid and the two Alias',
      lines: [
        'Farid owes a friend RM85 for a shared gift.',
        'Farid types the phone number from memory, one digit wrong.',
        'The screen shows a name Farid has never seen. Farid is in a hurry and taps approve.',
        'Ten minutes later, the real friend says nothing came.',
        'Farid calls the bank at once, with the reference number and a screenshot.',
      ],
      note: 'Not a real person. Reading the name takes two seconds. Getting money back can take weeks, and may not work.',
    },
  ],
  mistakes: [
    ['“Instant means I can cancel it instantly.”', 'The speed is exactly why you can’t. Check before you approve.'],
    ['“A screenshot proves they paid.”', 'Screenshots are easy to edit. Open your own app and look at your balance.'],
    ['“Sharing my DuitNow ID is dangerous.”', 'An ID lets people **send** you money. It can’t take money out. Your password and one-time codes can, so never share those.'],
  ],
  tips: [
    'Sending a large amount to someone new? Send RM1 first and ask them to confirm.',
    'Write a clear reference, such as “Jan rent, room 3”.',
    'Lower your daily limit to what you really use. Raise it when you need to.',
    'Link your ID to the account you check most often.',
  ],
  takeaways: [
    'Read the name on the screen. It is your last safety check.',
    'You never need to scan or approve anything to receive money.',
    'Wrong transfer? Tell your bank straight away. Early reports are the easiest to fix.',
  ],
  faqs: [
    { q: 'Can I have more than one DuitNow ID?', a: 'Yes. You could link your phone number to one bank and your MyKad number to another. One ID goes to only one account at a time.' },
    { q: 'Does it work on public holidays?', a: 'Yes, though banks sometimes close their apps for maintenance, often late at night.' },
    { q: 'Can I schedule a payment?', a: 'PayNet says future-dated and repeating transfers are possible [@transfer]. Look for the option in your bank’s app.' },
  ],
  limits: ['The timeline for wrong transfers comes from one bank’s 2022 terms. Ask your own bank for its current process.'],
  refs: apa('fraud', 'hotline', 'transfer', 'request', 'duitnow'),
} satisfies Article
