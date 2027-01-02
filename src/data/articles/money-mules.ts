import type { Article } from './types'
import { R } from './refs'

export default {
  intro: [
    '“Looking for students! Work from home, RM300 a week. You only need a bank account.” No CV. No interview. No job description either. That is because you are not the worker. Your bank account is.',
  ],
  why: [
    'Stolen money has to go somewhere, and scammers do not use their own names. They use yours. When the police follow the money, the trail ends at your account, not at theirs. Saying “I didn’t know” is a weak shield when it is your IC and your signature.',
  ],
  sections: [
    {
      h: 'What a money mule is',
      p: ['A money mule is someone whose bank account is used to receive and move money from crime. In Malay it is **akaun keldai**. Bank Negara Malaysia warns that this can happen when you let someone else control your account, card or password, or when you pass money on for them [1].',
        'The numbers are not small. Police counted 46,738 mule accounts in 2023 and 51,197 in 2024 [2].'],
    },
    {
      h: 'How students get recruited',
      list: [
        '**The easy job:** “payment agent” or “account assistant”. You receive money, keep 5% and send the rest on.',
        '**The rental:** RM300 for your ATM card and PIN for a month.',
        '**The favour:** “My account has a problem. Can the money come to yours?”',
        '**The loan:** an unlicensed lender asks for your ATM card as security [1].',
        '**The mistake:** a stranger sends you RM800 “by accident” and wants it back, to a different account.',
        '**The romance:** someone you have only met online needs help with a transfer.',
      ],
    },
    {
      h: 'What the law says',
      p: ['New Penal Code offences for this took effect on 30 October 2024 [3]. In simple terms:'],
      table: {
        head: ['What you do', 'Possible punishment'],
        rows: [
          ['Hold or control someone else’s account or card without lawful authority or purpose (section 424A)', 'RM5,000 to RM50,000, or 6 months to 5 years in prison, or both'],
          ['Let someone else use your own account or card without lawful purpose (section 424B)', 'RM10,000 to RM100,000, or 1 to 7 years, or both'],
          ['Make transactions through an account without lawful purpose (section 424C)', 'RM10,000 to RM150,000, or 3 to 10 years, or both'],
        ],
        note: 'Our summary of the Bill that Parliament published [4]. A court decides each case.',
      },
      after: ['Look at the second row. You do not have to steal anything. Handing over your own account can be enough.'],
    },
    {
      h: 'What else can happen',
      list: [
        '**Your account is closed or frozen:** including your own salary or PTPTN money.',
        '**Banking gets harder:** Bank Negara says mules may have trouble opening accounts in future [1].',
        '**A record:** it can come up for jobs, visas and scholarships.',
        '**Someone is hurt:** the RM800 that passed through may have been a retiree’s savings.',
      ],
    },
    {
      h: 'How to stay out of it',
      list: [
        '**Never share:** your card, PIN, password, OTP or banking app. Not for rent, not for love.',
        '**Never open an account for someone else.**',
        '**Money from a stranger?** Do not spend it, and do not send it back yourself. Contact your bank, and let the bank handle it.',
        '**Check your statement:** look for transfers you do not recognise.',
        '**Lost your card?** Report it immediately.',
      ],
    },
    {
      h: 'Already involved?',
      p: ['Stop now, even if they threaten you. Do not warn them, and do not delete anything.'],
      list: [
        '**Call your bank** and ask it to block the account.',
        '**Call 997**, the National Scam Response Centre, if money from a scam may be passing through [5].',
        '**Make a police report** and bring the chats, names and account numbers.',
        '**Get legal advice:** the Legal Aid Department or a lawyer can explain where you stand.',
        '**Tell someone:** a parent, a lecturer or your student affairs office. You do not have to do this alone.',
      ],
    },
  ],
  examples: [
    {
      title: 'The RM300 that was not worth it',
      lines: [
        'Kavin lends an ATM card to a “company” for RM300 a month.',
        'In two weeks, RM38,000 from scam victims passes through the account.',
        'The bank freezes it. Kavin’s own RM1,100 is stuck inside.',
        'Under section 424B, the lowest fine is RM10,000.',
        'Kavin earned RM300.',
      ],
      note: 'Not a real person or case. What a court decides depends on the facts.',
    },
  ],
  mistakes: [
    ['“I never touched the money, so I’m fine.”', 'Giving someone your account can be an offence by itself.'],
    ['“I didn’t use the account anymore anyway.”', 'An old account is still yours. Close it. Do not rent it out.'],
    ['“It’s only once.”', 'Once is enough to move RM10,000.'],
    ['“The company has a website and an office address.”', 'No real employer needs your ATM card or your password.'],
  ],
  tips: [
    'Ask of any job: what would I do all day? If the answer is “receive money”, leave.',
    'Warn younger siblings. Recruiters like people with their first account.',
    'Close accounts you no longer use, and cut the card.',
    'Write “never your account, never your OTP” in the family group chat.',
    'If a friend brags about easy money from “renting”, show them the table above.',
  ],
  takeaways: [
    'If money moves through your account, you can be held responsible.',
    'Lending out your own account or card can mean a fine from RM10,000, prison, or both.',
    'Real jobs do not need your bank card.',
    'Already involved? Stop, call your bank, call 997, report.',
  ],
  faqs: [
    { q: 'Someone sent me money by mistake. What do I do?', a: 'Leave it there and tell your bank. Do not send it to a new account number that a stranger gives you.' },
    { q: 'Can I receive money for a friend’s birthday gift?', a: 'Collecting RM10 each from people you know, for something real, is ordinary life. The danger is moving money when you do not know where it comes from or why.' },
    { q: 'Can the police freeze my account?', a: 'Yes. A related change to the law allows officers of a certain rank to seize or stop money in an account during an investigation [6].' },
  ],
  limits: ['We read the Bills as published by Parliament and a news report on the start date, not the final gazetted Act. This is general information, not legal advice.'],
  refs: [R.bnmMule, R.muleSinar, R.muleStar, R.muleBill, R.nsrc, R.cpcBill],
} satisfies Article
