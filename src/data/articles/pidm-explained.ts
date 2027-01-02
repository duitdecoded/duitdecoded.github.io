import type { Article } from './types'
import { apa } from './sources'

export default {
  intro: [
    'Look at the bottom of a bank poster. Past the smiling family, past the tiny asterisk, there is a small logo that says PIDM. It is the least exciting thing on the poster. It may also be the most important.',
  ],
  why: [
    'You will probably never need PIDM. That is how it works best: because people know that it exists, nobody has to run to the bank in a panic. Still, it has limits, and “protected” does not mean “protected from everything”.',
  ],
  sections: [
    {
      h: 'What it is',
      p: ['**PIDM** is Perbadanan Insurans Deposit Malaysia, a government body. If a member bank fails, it protects people’s deposits, up to a limit. You do not apply and you do not pay. It is automatic [@deposits].',
        'The word “deposit” is doing a lot of work here. It means money that the bank must give back to you in full, such as the balance in your savings account. It does not mean everything a bank sells.'],
    },
    {
      h: 'RM250,000, but counted how?',
      p: ['The limit is RM250,000 for **each person, at each member bank**. That covers what you put in and the interest or profit together [@deposits]. This is how accounts are counted:'],
      table: {
        head: ['You have', 'How it is counted'],
        rows: [
          ['Two accounts, two branches, one bank', 'Added together'],
          ['Savings + fixed deposit, one bank', 'Added together'],
          ['Accounts at two different banks', 'Separate limits'],
          ['Conventional + Islamic accounts', 'Separate limits'],
          ['A joint account with your sister', 'Separate from your own account'],
          ['Foreign currency deposits', 'Counted with your ringgit'],
        ],
      },
    },
    {
      h: 'Protected, and not protected',
      table: {
        head: ['Protected', 'Not protected'],
        rows: [
          ['Savings and current accounts', 'Unit trusts'],
          ['Fixed deposits', 'Shares'],
          ['Foreign currency deposits', 'Gold accounts'],
          ['Joint and trust accounts', 'Deposits that are not payable in Malaysia'],
        ],
        note: 'At member banks. Buying a unit trust **inside** a bank does not make it a deposit [@deposits].',
      },
    },
    {
      h: 'What would happen on the day',
      list: [
        '**1. The bank is declared failed:** the authorities step in.',
        '**2. PIDM announces the next steps:** in the news and on its own channels.',
        '**3. You do not file a claim:** it uses the bank’s own records.',
        '**4. You get your protected money:** in the way PIDM announces.',
        '**5. Above the limit:** that part depends on what is recovered when the bank’s assets are sold.',
      ],
      after: ['So keep your phone number and address up to date at the bank. And remember: PIDM will not send you a link asking for your password. Somebody else might.'],
    },
    {
      h: 'What PIDM does not do',
      p: ['It is not scam insurance. In December 2026, PIDM repeated that it does not cover money lost to scams, fraud, unauthorised transactions or technical problems [@scamloss]. It only acts when the **bank itself** fails.',
        'If money leaves your account because of a scam, call your bank or 997 straight away.'],
    },
    {
      h: 'E-wallets and insurance',
      p: ['Money in an e-wallet is not a bank deposit in your name. The wallet company must keep customers’ money separately in a bank. PIDM explains that this money may be protected if that **bank** fails, but not if the wallet company does [@wallet].',
        'Insurance and takaful have their own PIDM system. Many benefits, such as death or illness cover, are protected up to RM500,000 if the insurer fails, and healthcare benefits are covered in full [@benefits].'],
    },
  ],
  examples: [
    {
      title: 'Uncle Lim’s RM400,000',
      lines: [
        'Bank A, savings: RM80,000',
        'Bank A, fixed deposit: RM220,000',
        'Bank A, total: RM300,000',
        'Protected at Bank A: RM250,000',
        'Above the limit: RM50,000',
        'Bank B, savings, all protected: RM100,000',
      ],
      note: 'Not a real person. If Uncle Lim moves RM50,000 from Bank A to Bank B, all of it is protected. For most students, one bank is already far below the limit.',
    },
  ],
  mistakes: [
    ['“It’s RM250,000 for each account.”', 'It is for each person at each bank. Three accounts in one bank share one limit.'],
    ['“It’s from a bank, so PIDM covers it.”', 'Banks also sell unit trusts and gold. Ask: “Is this a deposit?”'],
    ['“If the bank fails, I get paid only if I apply first.”', 'There is no form to fill in. Be suspicious of anyone who offers to “register” you.'],
  ],
  tips: [
    'Look up your bank on PIDM’s member list. It takes one minute.',
    'Before you sign, ask for the word “deposit” in writing.',
    'Parents or grandparents with big savings? Show them the table above.',
    'Save PIDM’s number, 1-800-88-1266, from its own website.',
  ],
  takeaways: [
    'Up to RM250,000 per person, per member bank, automatically.',
    'It covers deposits, not investments.',
    'It is for failed banks, not for scams.',
  ],
  faqs: [
    { q: 'What if two banks merge?', a: 'Your deposits at the two stay separately protected for two years, or until a deposit matures or you withdraw it, if that comes first [@deposits]. That gives you time to move money if you need to.' },
    { q: 'Are digital banks members?', a: 'Banks that are licensed in Malaysia must be members. Check the list for the exact name, because an app can look like a bank without being one.' },
    { q: 'Is EPF covered by PIDM?', a: 'No. EPF is a retirement fund under its own law, not a bank.' },
  ],
  limits: ['We describe the process that PIDM publishes. The exact day you get your money would depend on the announcement.'],
  refs: apa('deposits', 'benefits', 'wallet', 'scamloss'),
} satisfies Article
