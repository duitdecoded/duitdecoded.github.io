import type { Article } from './types'
import { R } from './refs'

export default {
  intro: [
    '“The instalment is only RM410 a month. I can afford that!” says Jia Wei, looking at a new car. Then comes petrol. Then toll, parking, insurance and the first service. By the end, the real number is more than double. Here is how it gets there.',
  ],
  why: [
    'A car is often the first really big thing a young worker buys. It can help you reach a better job. It can also quietly eat the money for rent, savings and fun. Knowing the full cost first lets you choose, instead of finding out in month three.',
  ],
  sections: [
    {
      h: 'The five costs after the loan',
      list: [
        '**Fuel:** depends on how far you drive and how thirsty the car is, not on its price.',
        '**Toll and parking:** these can cost more than petrol if you drive into a city every day.',
        '**Insurance or takaful:** renewed every year. You need at least cover for harm you cause to others before you can legally drive on public roads [1].',
        '**Road tax:** a yearly fee based mainly on engine size. For a private saloon car in Peninsular Malaysia it is RM20 up to 1,000cc, RM70 for 1,201 to 1,400cc and RM90 for 1,401 to 1,600cc [2].',
        '**Service and repairs:** oil, tyres, brakes, battery. Some are planned. Some are not.',
      ],
    },
    {
      h: 'What a small car costs in the Klang Valley',
      p: ['Universiti Malaya’s Social Wellbeing Research Centre works out a guide called Belanjawanku, with support from EPF. It priced a new 1,000cc car costing RM36,580, for someone who drives about 60km a day [3].'],
      table: {
        head: ['Each month', 'Estimate'],
        rows: [
          ['Car loan, 9 years', 'RM410'],
          ['Petrol', 'RM168'],
          ['Toll', 'RM101'],
          ['City parking pass', 'RM160'],
          ['Insurance, road tax and service', 'RM132'],
          ['**Total**', '**about RM971**'],
        ],
        note: 'From the 2024/2025 guide [3], which used petrol at RM2.05 a litre and no deposit. Your area, car and prices will differ.',
      },
      after: ['So the loan was less than half of the real cost. The same guide estimates about RM140 a month for a single person who uses public transport in the Klang Valley [3].'],
    },
    {
      h: 'Understanding car insurance',
      table: {
        head: ['Type', 'Pays for harm to others', 'Fire and theft of your car', 'Crash damage to your car'],
        rows: [
          ['Third party', 'Yes', 'No', 'No'],
          ['Third party, fire and theft', 'Yes', 'Yes', 'No'],
          ['Comprehensive', 'Yes', 'Yes', 'Yes'],
        ],
        note: 'The three main types sold in Malaysia [1]. Flood cover is usually an extra.',
      },
      after: ['Every claim-free year earns you a **No-Claim Discount**, or NCD. For private cars it goes from 0% in the first year to 25%, 30%, 38.33%, 45% and finally 55% [4]. As a new owner you start at zero, so your first bill is the painful one.'],
    },
    {
      h: 'New or used?',
      p: ['A used car costs less to buy and usually less to insure. It may need more repairs, and loans for older cars can cost more. A new car comes with a warranty, but loses value from the day you drive it home. Neither is automatically the clever choice. Add up the whole month for both.'],
    },
    {
      h: 'Five checks before you sign',
      list: [
        '**Add up the full month:** loan, petrol, toll, parking and one-twelfth of the yearly bills.',
        '**Live on it first:** put that amount aside for three months. If it hurts, you have your answer, and a deposit.',
        '**Get an insurance quote early:** ask for it before you choose the car, not after.',
        '**Inspect a used car:** pay an independent workshop or inspection service to look at it, and check the service history.',
        '**Keep a repair fund:** tyres and batteries do not wait for payday.',
      ],
    },
  ],
  examples: [
    {
      title: 'Jia Wei’s RM2,800 salary',
      lines: [
        'Take-home pay: about RM2,480',
        'Full cost of the car: RM971',
        'Left for rent, food, phone, savings and everything else: RM1,509',
        'With a RM410 loan alone in mind, Jia Wei had expected RM2,070.',
      ],
      note: 'Jia Wei is not a real person. Take-home pay is a rounded guess after EPF, SOCSO and EIS.',
    },
  ],
  mistakes: [
    ['“If the bank approves it, I can afford it.”', 'The bank checks whether you can probably repay. It does not check whether you will have a life after repaying.'],
    ['“Insurance is the same everywhere, so just renew.”', 'Prices for comprehensive cover have differed between insurers since 2017, and so do the benefits [5]. Compare before you renew.'],
    ['“A small car is always cheap.”', 'Small cars save on petrol and road tax. They pay the same toll and parking.'],
    ['“I’ll claim for every scratch.”', 'A claim can reset your NCD to zero [4]. For small damage, compare the repair bill with the discount you would lose.'],
  ],
  tips: [
    'Work out the cost per trip. RM971 over 22 working days is about RM44 a day.',
    'Check if a monthly rail or bus pass covers most of your travel, and keep e-hailing for the rest.',
    'Could you share parking, toll or the drive with a colleague?',
    'Save one-twelfth of the insurance and road tax every month, so renewal is boring.',
    'Ask the insurer about the excess. That is the part you pay yourself when you claim.',
  ],
  takeaways: [
    'The loan can be less than half of what a car costs.',
    'Add petrol, toll, parking and one-twelfth of the yearly bills.',
    'Your first insurance bill is the highest, because you have no NCD yet.',
    'Test the full amount for three months before you sign.',
  ],
  faqs: [
    { q: 'Is a motorcycle cheaper?', a: 'Usually, by a lot. Belanjawanku estimates about RM165 a month for the loan and RM67 for petrol on a 125cc bike [3]. The risk of injury is higher, so count good gear and cover as part of the price.' },
    { q: 'How much of my pay should go to a car?', a: 'There is no official rule. Start from what you need for rent, food and savings, and see what is really left.' },
    { q: 'Does my parents’ NCD pass to me?', a: 'NCD normally belongs to the person insured. Ask the insurer what applies if the car changes hands.' },
  ],
  limits: ['Belanjawanku’s prices were collected up to October 2024. Petrol, toll and insurance change, and we did not find newer official estimates. The road tax and NCD tables come from an insurer’s guide, not directly from JPJ or PIAM.'],
  refs: [R.mmMotor, R.roadTax, R.belan, R.ncd, R.piamStar],
} satisfies Article
