import type { Article } from './types'
import { R } from './refs'

export default {
  intro: [
    'A stranger adds you to a Telegram group. Two hundred people are posting screenshots: “RM350 in, RM10,000 out, three hours!” Everybody is so happy. Nobody asks a single question. That silence is your first clue.',
  ],
  why: [
    'In 2025, police recorded 9,603 investment scam cases, with losses of RM1.47 billion. That was up from 6,337 cases in 2024 [1]. These are not only older people with big savings. Students are an easy target, because a small deposit feels harmless and the dream feels close.',
  ],
  sections: [
    {
      h: 'How it usually goes',
      list: [
        '**The hook:** a friendly advert, a fake celebrity video, or someone who “accidentally” messages you.',
        '**The proof:** screenshots, a slick app and a group full of winners. All of it can be made in an afternoon.',
        '**The small win:** you put in RM100 and get RM130 back. Now you trust it.',
        '**The big deposit:** “The RM5,000 plan closes tonight.”',
        '**The wall:** you try to withdraw. Suddenly there is a tax, a fee or a verification deposit to pay first.',
        '**The silence:** you stop paying, and they disappear.',
      ],
    },
    {
      h: 'Questions that expose a scam',
      p: ['The Securities Commission’s Scam Meter asks questions like these [2]. One yes is enough to stop.'],
      list: [
        '**Guaranteed high return, no risk?** No honest investment works like that.',
        '**A personal bank account?** Money should go to the licensed company, not to “Encik Ali, our treasurer”.',
        '**Hurry?** A limited-time offer is there to stop you from checking.',
        '**Pay before you can withdraw?** This is how they take a second bite.',
        '**Extra money for bringing friends?** If payouts come from new members, it is a Ponzi scheme, and it ends when new people stop joining.',
      ],
    },
    {
      h: 'Common types in Malaysia',
      table: {
        head: ['Type', 'What you see', 'What is happening'],
        rows: [
          ['Ponzi scheme', 'Steady payouts, bonuses for recruiting', 'Old members are paid with new members’ money'],
          ['Clone firm', 'A real company’s name, logo and licence number', 'The contact details and bank account belong to scammers'],
          ['Fake platform', 'An app where your balance keeps rising', 'The numbers are typed in by them'],
          ['Crypto transfer', '“Pay in USDT for faster profit”', 'Money that is very hard to trace or reverse'],
        ],
        note: 'Types mentioned by Malaysian police in 2026 [1]. The explanations are ours.',
      },
    },
    {
      h: 'How to check a company',
      list: [
        '**Find it yourself:** type sc.com.my into your browser. Do not use a link they give you.',
        '**Look for a licence:** the Securities Commission has a public register of licence holders.',
        '**Search the Investor Alert List:** it names companies and websites that are not authorised [3].',
        '**Call the real company:** use the number on its official website, and ask whether this person works there.',
        '**Not sure?** Ask the Securities Commission at 03-6204 8999 [3].',
      ],
      after: ['Not being on the Alert List does not make something safe. The Commission says its list is not complete [3]. New scams appear faster than any list.'],
    },
    {
      h: 'If you have already paid',
      list: [
        '**Stop paying:** no fee will unlock the money.',
        '**Call your bank and 997 at once:** the National Scam Response Centre tries to stop stolen money on its way [4]. Minutes matter.',
        '**Keep everything:** chats, account numbers, receipts, links. Do not delete the group.',
        '**Make a police report.**',
        '**Ignore “recovery agents”:** people who promise to get your money back for a fee are often the second scam.',
      ],
    },
    {
      h: 'It happens to smart people',
      p: ['Scammers practise every day. You might meet them once, on a tired evening. Being fooled does not make you stupid, and staying quiet only helps them. Tell someone you trust, even before you are certain.'],
    },
  ],
  examples: [
    {
      title: 'Doing the maths on “10% a month”',
      lines: [
        'Someone offers a guaranteed 10% a month on RM1,000.',
        'If that were true and kept compounding, you would have about RM3,138 after one year.',
        'After three years: about RM30,900.',
        'For comparison, one Malaysian bank pays RM18 a year on RM1,000 in a 12-month deposit [5].',
        'If they could really do this, they would not need your RM1,000.',
      ],
      note: 'Our own sums. The deposit example uses 1.80% a year.',
    },
  ],
  mistakes: [
    ['“I withdrew once, so it’s real.”', 'The first payout is the cheapest advertising they will ever buy.'],
    ['“They showed me an SC licence.”', 'Numbers and certificates can be copied. Look it up yourself.'],
    ['“A famous person is in the video.”', 'Faces and voices can be faked, and photos can be stolen.'],
    ['“My friend invited me, so it’s safe.”', 'Your friend may truly believe it. Ponzi schemes spread through people who trust each other.'],
  ],
  tips: [
    'Turn off “anyone can add me to groups” in Telegram and WhatsApp.',
    'Ask one boring question: “Which licence, and who holds my money?” Watch how fast the mood changes.',
    'Wait 24 hours before any first deposit. Real opportunities survive a night.',
    'Talk to someone who has nothing to gain from it.',
    'Report the advert or account. It may save the next person.',
  ],
  takeaways: [
    'High return with no risk is the clearest red flag.',
    'A first small payout proves nothing.',
    'Check the licence and the Investor Alert List yourself.',
    'Already paid? Stop, call your bank and 997, and make a report.',
  ],
  faqs: [
    { q: 'Is every Telegram investment group a scam?', a: 'No, but it is a common place for them. The Securities Commission has warned the public about rising scams promoted on Telegram [6].' },
    { q: 'Will the Securities Commission get my money back?', a: 'Do not count on it. If you deal with someone unauthorised, you are not protected by Malaysia’s securities laws [3].' },
    { q: 'They want RM300 to release my RM5,000. Should I try?', a: 'No. Having to pay before you withdraw is itself a warning sign [2]. There will be another fee after that one.' },
  ],
  limits: ['Case numbers only include what was reported. Many people never make a report, so the real total is probably higher.'],
  refs: [R.starInv, R.scMeter, R.scAlert, R.nsrc, R.mbFd, R.scTele],
} satisfies Article
