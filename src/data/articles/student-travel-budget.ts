import type { Article } from './types'
import { apa } from './sources'

export default {
  intro: [
    'RM99 to Bangkok! Booked in four minutes, screenshot sent to the group. Then come the bag, the seat, the train to the airport, three nights somewhere to sleep, and the small matter of eating. The RM99 was not the price of the trip. It was the price of the first sentence.',
  ],
  why: [
    'The best student trips are not the cheapest ones. They are the ones you do not pay for until March. A budget is simply how you come home with stories and rent money.',
  ],
  sections: [
    {
      h: 'Budget the whole trip, not the ticket',
      table: {
        head: ['Part', 'What people forget'],
        rows: [
          ['Getting there', 'Checked bag, seat, airport transfers at both ends, 4am Grab'],
          ['Sleeping', 'Cleaning fees, tourist tax, deposit'],
          ['Each day', 'Breakfast, water, trains, entrance fees'],
          ['Paying', 'Exchange rate gaps and card fees'],
          ['Just in case', 'Insurance, medicine, one bad day'],
        ],
      },
    },
    {
      h: 'Build it in five steps',
      list: [
        '**1. Start with your limit:** the total you can spend without touching rent, fees or your emergency cushion.',
        '**2. Take away the fixed costs:** flights, bed, insurance and airport transfers.',
        '**3. Keep back 10%:** for the thing that goes wrong.',
        '**4. Divide the rest by the days:** that is your daily amount.',
        '**5. Test it:** look up a normal lunch and a day of trains there. If it does not fit, cut a night, not your lunch.',
      ],
    },
    {
      h: 'Spending money abroad',
      p: ['Every way of paying has a cost. One Malaysian bank lists RM10 for each overseas ATM withdrawal, and 1% + 1% on foreign currency [@cimb]. So one big withdrawal is usually cheaper than five small ones, if you can keep the cash safe.',
        'When a card machine asks “Pay in MYR or local currency?”, it is offering to convert the money for you, with its own rate and fees added. Visa says the choice must be yours [@dcc]. Compare before you tap. Local currency is often cheaper.'],
    },
    {
      h: 'When your flight is late',
      p: ['You have rights, and airlines do not always announce them over the speaker.'],
      table: {
        head: ['Delay', 'What the airline must offer'],
        rows: [
          ['2 hours or more', 'Meals, phone calls and internet access'],
          ['5 hours or more', 'The above, plus a hotel and transport if needed. Or a full refund if you choose not to fly'],
        ],
        note: 'For flights under Malaysia’s consumer code [@flight].',
      },
      after: ['The refund must go back to your original way of paying, within 30 days. Since September 2024, airlines cannot avoid it by blaming bad weather or other events outside their control. They may offer a voucher as well, but a refund has to be offered first [@airline].'],
    },
    {
      h: 'Travel insurance, honestly',
      p: ['It is for the expensive surprises: a hospital abroad, a cancelled trip, a lost bag. Read what is **not** covered. In April 2026, for example, the industry body for general insurers said travel policies do not cover losses caused by war [@war]. Scooters, extreme sports and existing illnesses often have their own rules.'],
    },
    {
      h: 'Cheaper without being miserable',
      list: [
        'Travel in the middle of the week, outside school holidays.',
        'One checked bag for three people.',
        'Stay near a train station, not near the famous street.',
        'Pick one paid highlight a day. Fill the rest with markets, parks and walking.',
        'Carry a student card. Museums love them.',
      ],
    },
  ],
  examples: [
    {
      title: 'The “RM99” trip: 4 days, 3 nights',
      lines: [
        'Flights, both ways: RM260',
        'Shared bag and airport transfers: RM90',
        'Hostel, 3 nights: RM180',
        'Food, trains and tickets, 4 days × RM80: RM320',
        'Insurance and mobile data: RM50',
        '10% buffer: RM90',
        'Total: RM990',
      ],
      note: 'Made-up but realistic prices. The advert was for one way, with no bag, on a Tuesday. Saving RM165 a month would pay for it in six months.',
    },
  ],
  mistakes: [
    ['“I’ll put it on a card and pay later.”', 'The tan fades before the interest does. Save first, or go somewhere closer.'],
    ['“I don’t need insurance, I’m young.”', 'Scooters do not check your age.'],
    ['“We’ll settle the costs after the trip.”', 'After the trip, nobody remembers who paid for the boat. Use a shared pot.'],
  ],
  tips: [
    'Tell your bank app you are travelling. Many debit cards are blocked overseas until you switch them on.',
    'Carry two ways to pay, in two different places.',
    'Check passport validity and entry rules before you book, not after.',
    'Screenshot bookings. Airport Wi-Fi has a sense of humour.',
  ],
  takeaways: [
    'The ticket is only one part. Add up the whole trip before you book.',
    'Keep 10% for surprises.',
    'Delayed 5 hours or more? You can ask for a full refund instead of flying.',
  ],
  faqs: [
    { q: 'How much does a student trip cost?', a: 'It depends on the place, season and style. That is why we use a daily amount. Work out yours instead of copying someone’s TikTok.' },
    { q: 'Should I exchange money before I go?', a: 'A little cash for the first day helps. Compare rates, and avoid exchanging large amounts at the airport. Our guide on foreign exchange shows how.' },
    { q: 'I booked through a travel site. Who refunds me?', a: 'Start with whoever you paid. The airline may have to refund the site first, so it can take longer.' },
  ],
  limits: ['The flight rules are from Malaysia’s code. Flights by foreign airlines from other countries may follow different rules.', 'Insurance cover differs by policy. Read yours.'],
  refs: apa('cimb', 'airline', 'war', 'dcc', 'flight'),
} satisfies Article
