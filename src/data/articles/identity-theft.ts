import type { Article } from './types'
import { apa } from './sources'

export default {
  intro: [
    'A letter arrives. “Thank you for your RM12,000 loan.” Nice letter. Good paper. One small detail: you never took a loan. Somewhere out there is a second you, with your name, your MyKad number and much worse spending habits.',
  ],
  why: [
    'Students share their details all the time: room rentals, job forms, event sign-ups, SIM cards. Most of it is harmless. It takes only one fake form to start a mess that can need months to clean up.',
  ],
  sections: [
    {
      h: 'How it is different from a normal scam',
      p: ['In most scams, someone tricks **you** into sending money. In **identity theft**, someone pretends to **be** you, and tricks somebody else: a bank, a phone company or an online shop. You may not notice until the bill arrives.'],
    },
    {
      h: 'How they get your details',
      list: [
        '**Fake forms:** a “job application” that wants your MyKad photo and bank details first.',
        '**Lost or stolen MyKad.**',
        '**Phishing:** a message that leads to a fake login page.',
        '**Data leaks:** a shop or app that you used is hacked. Not your fault.',
        '**SIM swap:** someone moves your phone number to their SIM card, and receives your one-time codes.',
      ],
      after: ['CTOS, a credit reporting agency, describes these as the common routes in Malaysia [@theft].'],
    },
    {
      h: 'Signs that someone is being you',
      list: [
        'A loan, card or application in your credit report that you do not recognise.',
        'Calls from a debt collector about somebody else’s life.',
        'Your phone suddenly has no signal, in a place where it always works.',
        'You are rejected for something, and nobody can explain why.',
        'A tax letter about income you never earned.',
      ],
    },
    {
      h: 'The first 24 hours',
      list: [
        '**1. Call your bank:** block cards and online banking. If money has moved, call 997 too.',
        '**2. No phone signal?** Call your phone company from another phone. Ask if your SIM was replaced.',
        '**3. Make a police report:** banks and agencies will ask for it.',
        '**4. Check your credit report:** look for loans and applications that are not yours.',
        '**5. Write to each lender:** say that the account is not yours, attach the report and ask for an investigation.',
        '**6. Change passwords:** your email first, because it resets everything else.',
      ],
      after: ['Write down every call: date, name and reference number. It is boring, and it will save you [@theft].'],
    },
    {
      h: 'If your MyKad is gone',
      p: ['Report it quickly. Since 21 December 2026, a police report on a lost MyKad automatically deactivates the card [@mykad]. Then apply for a new one at the National Registration Department.'],
      table: {
        head: ['Time lost', 'Replacement fee'],
        rows: [['First', 'RM110'], ['Second', 'RM310'], ['Third or more', 'RM1,010']],
        note: 'Fees for a lost card, from the National Registration Department [@jpn].',
      },
      after: ['Be careful: a deactivated card does not delete **photos** of it. Keep watching your credit report.'],
    },
    {
      h: 'When a company leaks your data',
      p: ['Companies now have a duty to report a serious personal data breach to the regulator, and to tell the people affected. You can ask a company to stop using your data in a harmful way, and it must reply within 21 days. You can also complain to the Personal Data Protection Commissioner, for free. But the commissioner cannot order the company to pay you [@privacy].'],
    },
  ],
  examples: [
    {
      title: 'The “part-time job” form',
      lines: [
        'Sofea applies for a weekend job from an Instagram ad.',
        'The form wants both sides of the MyKad, a selfie holding it, and a bank account number.',
        'The job never happens. Sofea forgets about it.',
        'Four months later, a credit report shows two loan applications.',
        'Sofea makes a police report, writes to both lenders, and keeps every reply in one folder.',
      ],
      note: 'Not a real person. Real employers need documents **after** they hire you, and you can check where the company is.',
    },
  ],
  mistakes: [
    ['“I’m a student. I have nothing to steal.”', 'They don’t want your RM43. They want your name, which can borrow.'],
    ['“I’ll just ignore the letter, it isn’t mine.”', 'Silence can look like agreement. Reply in writing, with a police report.'],
    ['“CCRIS will remove it automatically.”', 'Only the lender that reported a record can correct it [@ccris]. So you have to contact the lender.'],
  ],
  tips: [
    'Write across a MyKad copy: “For tenancy application, 2 Jan 2027 only”. Leave the details readable.',
    'Before you give your MyKad number, ask: “What is this for?”',
    'Use a different password for your email than for anything else, and turn on two-step login.',
    'Check your credit report once or twice a year.',
  ],
  takeaways: [
    'Identity theft happens in your name, often without you knowing.',
    'Bank first, then a police report, then your credit report.',
    'Put a purpose and a date on every MyKad copy.',
  ],
  faqs: [
    { q: 'Do I have to pay a loan I didn’t take?', a: 'Do not pay just to make it stop. Dispute it in writing and ask for the application documents. If they insist, get legal help, for example from a legal aid centre.' },
    { q: 'Is writing on a MyKad copy allowed?', a: 'It is common, and it makes a copy harder to reuse. Some offices want a clean one, so ask them.' },
    { q: 'Can I check CCRIS for free?', a: 'Yes, from Bank Negara. When we checked, its online portal was temporarily unavailable, and it suggested using a credit reporting agency for urgent needs [@ccris].' },
  ],
  limits: ['We did not find an official number for identity theft cases in Malaysia, so we do not give one.', 'Some of the advice comes from CTOS, which also sells credit monitoring. You do not need a paid service to follow these steps.'],
  refs: apa('ccris', 'theft', 'mykad', 'jpn', 'privacy'),
} satisfies Article
