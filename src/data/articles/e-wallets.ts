import type { Article } from './types'
import { R } from './refs'

export default {
  intro: [
    'Scan. Beep. Nasi lemak paid. E-wallets are so quick that it is easy to forget real money is moving. But where does your balance actually sit? And what happens if a payment fails, or someone else uses your account?',
  ],
  why: [
    'You probably use a QR code more often than cash. Knowing how the system works helps you stay calm when a payment gets stuck, pick sensible limits, and act fast when something looks wrong.',
  ],
  sections: [
    {
      h: 'What an e-wallet really is',
      p: [
        'When you top up, you swap ringgit for electronic money, or e-money. It is issued by a company approved and regulated by Bank Negara Malaysia (BNM). If the company is not a bank, it must keep customers’ money in a trust account at a banking institution, and can only use it for things like your payments and refunds [1].',
        'E-money is not a bank deposit. PIDM, which protects bank savings, does not directly protect your e-wallet balance. It only helps indirectly if the bank holding the trust account is a PIDM member and that bank fails [2].',
      ],
    },
    {
      h: 'E-wallet, debit card or bank transfer?',
      table: {
        head: ['Method', 'Where the money comes from', 'Good for'],
        rows: [
          ['E-wallet', 'A balance you topped up, or a linked card', 'Small daily spending with a set budget'],
          ['Debit card', 'Straight from your bank account', 'Shops, online and overseas payments'],
          ['Bank transfer', 'Straight from your bank account', 'Rent, fees and paying people'],
        ],
        note: 'Features differ between providers.',
      },
    },
    {
      h: 'What happens when you scan a QR code',
      list: [
        'The code tells your app who should be paid.',
        'You check the name and enter the amount.',
        'You approve it, and your provider sends the payment through the network.',
        'Both sides get a confirmation.',
      ],
      after: ['DuitNow QR is Malaysia’s shared code, so one QR works with participating banks and e-wallets [3]. BNM has said that individual customers pay nothing extra to use it [4].'],
    },
    {
      h: 'Limits and records',
      p: [
        'Your wallet has a maximum balance and spending limits. They depend on the provider and how your account was verified. Touch ’n Go eWallet, for example, lists wallet sizes of RM5,000 and RM20,000, and lets you lower your own daily limits [5].',
        'Every payment also leaves a record in your transaction history. That makes an e-wallet a handy budgeting tool, if you actually look at it.',
      ],
    },
    {
      h: 'When a payment fails',
      list: [
        'Don’t pay again straight away. Check your balance and history first.',
        'Ask the seller whether they received a notification.',
        'Screenshot the reference number, time and amount.',
        'Contact your provider through the app, not a number from a comment section.',
      ],
      after: ['For wrong charges and disputed transactions, BNM’s rules say refunds must be made free of charge within 14 days of your claim. Complex cases get up to 30 days, and the provider must explain the delay [1]. Sending money to the wrong person is harder, because you approved it. Report it immediately.'],
    },
    {
      h: 'Your protection against fraud',
      p: [
        'Providers may allow some online payments below RM250 without extra checks. They must let you switch that off. If fraud happens on a payment they chose not to check, they cannot hold you liable unless they can prove you acted fraudulently [1].',
        'Being tricked into paying is different. Touch ’n Go eWallet says it refunds confirmed unauthorised transactions, but that phishing and scam cases are not eligible [6]. So stopping a scam before it happens really matters.',
        'If you disagree with a provider’s final answer, the Financial Markets Ombudsman Service handles unauthorised e-money disputes for free, up to RM250,000, if the provider is a member and you go to them within six months [7].',
      ],
    },
  ],
  examples: [
    {
      title: 'The RM18 lunch that failed',
      lines: [
        'Irfan scans to pay RM18. His app freezes, and the seller sees nothing.',
        'He pays again. Now his history shows two payments of RM18, so RM36 has left his wallet.',
        'He screenshots both reference numbers and reports the first one in the app that afternoon.',
        'If his claim is accepted, he gets RM18 back. If he had checked his history first, he would not have paid twice.',
      ],
      note: 'Irfan is not a real person. How a real case is handled depends on what the provider’s records show.',
    },
  ],
  mistakes: [
    ['“My e-wallet is the same as a bank account.”', 'It is e-money, not a deposit, and PIDM treats the two differently [2]. Keep your savings in a bank.'],
    ['“If it’s a QR code, it’s safe.”', 'A code is only a shortcut to an account. Always check the name before you approve.'],
    ['“The e-wallet company called and needs my code.”', 'A one-time code is the key to your account. Nobody genuine needs you to read it out.'],
  ],
  tips: [
    'Keep only a week’s spending money in the wallet.',
    'Turn on a screen lock, app PIN or fingerprint, and payment alerts.',
    'Lower your daily limit to what you really use.',
    'Turn off auto-reload if you tend to overspend.',
    'If your phone is lost, contact your e-wallet provider and bank from another phone at once.',
    'If you have been scammed, call 997. It is open 24 hours a day [8].',
  ],
  takeaways: [
    'An e-wallet holds e-money. It is great for spending, not for storing savings.',
    'Check the name, check the amount, then approve.',
    'Screenshot problems and report them quickly inside the app.',
  ],
  faqs: [
    { q: 'What happens to my money if the e-wallet company closes?', a: 'Non-bank providers must keep customers’ funds in a trust account, apart from the company’s own money [1][2]. Getting it back could still take time, so keep balances small.' },
    { q: 'Can I get my balance back in my bank account?', a: 'If you close your account, the provider must refund you and cannot limit you to wallet credit [1]. Normal cash-out rules differ, so check your app.' },
    { q: 'Is DuitNow QR free for me?', a: 'Yes for individual customers, according to BNM [4] and PayNet [3].' },
  ],
  limits: ['We used one provider’s public pages as an example, not a recommendation. Other e-wallets have their own limits, fees and refund terms, and these can change.'],
  refs: [R.bnmEmoney, R.pidmWallet, R.paynetQr, R.bnmQr, R.tngSize, R.tngUnauth, R.fmosFaq, R.nsrc],
} satisfies Article
