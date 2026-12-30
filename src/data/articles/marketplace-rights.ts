import type { Article } from './types'
import { R } from './refs'

export default {
  intro: [
    'The listing said “iPhone, like new, RM900”. What arrived was a phone case. The seller’s profile is gone. Now what? You may have more options than you think, but how fast you act and what you saved will matter a lot.',
  ],
  why: [
    'Students buy phones, textbooks and furniture online because it is cheaper. That is often fine. Problems start when you pay outside the platform or click “received” too early. Knowing the order of steps gives you a better chance, though no law or platform can promise your money back.',
  ],
  sections: [
    {
      h: 'Fake listing, bad description or honest mistake?',
      list: [
        '**Fake listing:** there was never an item. This is fraud, so treat it as an emergency.',
        '**Misleading description:** the item exists, but not as promised. For example, “original” turns out to be a copy.',
        '**Dispute:** a late parcel, wrong size or damage in delivery. Start with the platform.',
      ],
      after: ['Watch for photos that appear in many adverts, a price far below others, a brand-new account, pressure to pay now, and requests to move to a private chat.'],
    },
    {
      h: 'What Malaysian law says',
      p: [
        'The Consumer Protection Act 1999 covers goods and services supplied to consumers in trade, including online [1]. Among other things:',
      ],
      list: [
        'Sellers must not mislead you or make false claims about goods or price.',
        'Goods should be of acceptable quality and match their description.',
        'If they don’t, you may be able to ask for a repair or another remedy. For serious problems you may be able to reject the goods or claim the lost value.',
      ],
      after: [
        'There are limits. Defects pointed out to you before you bought may not count [1]. And someone selling one old textbook may not be “in trade”, so these rights may not apply to them.',
        'Rules in force since 25 December 2024 also say online sellers must show their name, contact details, full price and terms. If goods are materially different or defective, the seller must bear the cost of re-delivery. Marketplaces must provide a way to complain [2].',
      ],
    },
    {
      h: 'What platforms offer',
      table: {
        head: ['Platform', 'Time to act', 'Know this'],
        rows: [
          ['Shopee', '15 days from delivery [3]', 'Decided case by case, at Shopee’s discretion [4]'],
          ['Lazada', '7 or 14 days from delivery [5]', 'The return logo on the product page tells you which one applies'],
          ['Carousell', '2 days after delivery for most disputes [6]', 'Only if you pay with the “Buy” button in the app. Tickets and vouchers are excluded.'],
        ],
        note: 'Read on 30 December 2026. Policies change and have exclusions, so read the current page.',
      },
      after: ['Notice the pattern: protection depends on paying inside the app and reporting on time. A bank transfer to a stranger usually leaves you outside it.'],
    },
    {
      h: 'Evidence to keep',
      list: [
        'Screenshots of the listing, price, description and seller profile, with the date',
        'The full chat, not only the angry part',
        'Order number, receipt and tracking number',
        'One continuous video of you opening the parcel, starting with the label',
        'Photos of the problem next to the original description',
      ],
    },
    {
      h: 'Making a complaint, step by step',
      list: [
        '**1. Seller:** write politely, say what is wrong, what you want and by when.',
        '**2. Platform:** open a dispute inside the app before the deadline. Don’t press “Order Received” to be nice.',
        '**3. KPDN:** report to the ministry through its e-Aduan portal or call 1-800-886-800 [7].',
        '**4. Tribunal for Consumer Claims:** file a claim of up to RM50,000 within three years. Filing costs RM5 and can be done online [8][9].',
      ],
      after: ['The Tribunal is for people buying for personal or household use, not for a business [8]. You will need to identify who you are claiming against, which is another reason to save the seller’s details.'],
    },
    {
      h: 'If it is a scam, skip the queue',
      p: ['Call 997, the National Scam Response Centre, as soon as you can and within 24 hours of finding out. Contact your bank and make a police report too [10]. Quick reporting may help stop the money from moving, but recovery is never certain.'],
    },
  ],
  examples: [
    {
      title: 'Two ways to buy RM250 headphones',
      lines: [
        '**Nurin** pays RM250 through the platform. The headphones are fake. She filmed the unboxing, opens a dispute on day two and uploads her proof. The platform can review it while her claim is in time.',
        '**Ganesh** is offered RM220 if he transfers directly. He saves RM30. Nothing arrives and the account disappears. Platform protection probably won’t apply, so he calls 997, his bank and the police.',
        'To save RM30, Ganesh risked RM220 and lost most of his easy options.',
      ],
      note: 'These are not real people. Neither of them is guaranteed a refund.',
    },
  ],
  mistakes: [
    ['“No refund” on the shop page means I have no rights.', 'A sign does not cancel your rights under the Consumer Protection Act [1]. But changing your mind is not the same as receiving a faulty item.'],
    ['“The buyer protection badge means guaranteed money back.”', 'Every platform has conditions, exclusions and deadlines.'],
    ['“I should pay a recovery agent to get my money back.”', 'Be careful. Someone who asks for a fee upfront to recover lost money may be running a second scam.'],
  ],
  tips: [
    'Before paying, search the seller’s name, phone number and account number, and check the number on the police’s Semak Mule site. A clean result does not prove it is safe.',
    'Keep both chat and payment inside the platform.',
    'Set a phone reminder for the last day you can open a dispute.',
    'For expensive second-hand items, meet in a busy public place and test before paying.',
  ],
  takeaways: [
    'Pay in the app, save evidence and report before the deadline.',
    'Seller first, then platform, then KPDN or the Tribunal.',
    'For fraud, go straight to 997, your bank and the police.',
  ],
  faqs: [
    { q: 'Can I return something because I don’t like it?', a: 'That depends on the seller’s or platform’s policy. Consumer law mainly deals with goods that are faulty or not as described.' },
    { q: 'I already pressed “Order Received”. Is it too late?', a: 'Not always, but it can make things harder. Shopee tells buyers to press it only after checking the order [3]. Contact support straight away.' },
    { q: 'Do I need a lawyer for the Tribunal?', a: 'You start with a claim form called Form 1, and can file it yourself [9]. Ask the Tribunal how the hearing works.' },
  ],
  limits: [
    'We could not confirm how these laws apply to every overseas seller or private individual. Ask KPDN about your own situation.',
    'This is general information, not legal advice, and no refund is guaranteed.',
  ],
  refs: [R.cpa, R.ett, R.shopeeGuarantee, R.shopeeRefund, R.lazada, R.carousell, R.eaduan, R.ttpmScope, R.ttpmFile, R.nsrc],
} satisfies Article
