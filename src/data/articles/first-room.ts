import type { Article } from './types'
import { R } from './refs'

export default {
  intro: [
    'The room is RM600 a month. You have RM600. Sorted? Not quite. Moving in can cost more than three times that before you even buy a pillow. Here is what you are really paying for, and how to protect that money.',
  ],
  why: [
    'For many students this is the first contract they ever sign, and often the first time they pay thousands to someone they just met. Police recorded 922 rental scam cases in 2025, up from 307 in 2024 [1].',
  ],
  sections: [
    {
      h: 'What you pay before moving in',
      list: [
        '**Advance rental:** your first month’s rent.',
        '**Security deposit:** held in case of unpaid rent or damage. Two months is typical.',
        '**Utility deposit:** held for unpaid bills. Half a month is typical.',
        '**Small extras:** stamp duty, access card, parking.',
      ],
      after: ['In Kuala Lumpur, that usually adds up to about three and a half months’ rent. These amounts are common industry practice [1], not a number fixed by law that we could find, so there may be room to ask.'],
    },
    {
      h: 'The tenancy agreement',
      p: ['This is the document that decides most arguments. Before signing, find these answers:'],
      list: [
        'How long is the tenancy, and can you leave early?',
        'What can be deducted from your deposit, and when is the rest returned?',
        'Who pays for repairs? Is there a limit?',
        'Are guests, cooking or pets allowed?',
        'How much notice must each side give?',
        'Can the rent go up when you renew?',
      ],
      after: ['A tenancy agreement also needs stamping. LHDN’s rate is RM1 for every RM250 of yearly rent for leases up to one year, and RM3 for leases above one and up to three years [2]. It should be done within 30 days of signing, and late stamping brings a penalty [3].'],
    },
    {
      h: 'The costs nobody mentions',
      list: [
        'Electricity, especially if air-conditioning is charged separately',
        'Water, internet and shared cleaning',
        'A mattress, fan, curtains and kitchen basics',
        'Transport. A cheaper room far from campus can cost more overall.',
      ],
    },
    {
      h: 'Sharing with roommates',
      p: ['Ask whose name is on the agreement. If everyone signs one agreement together, you may be responsible when a housemate stops paying. If only one person signs, the others have less protection. Write down who pays what, by which date, and what happens if someone moves out.'],
    },
    {
      h: 'Who is responsible for what?',
      p: [
        'In general, tenants pay on time, keep the place in good condition and report problems early. Landlords hand over a liveable room, respect the agreement and return the deposit after fair deductions. What counts legally is mostly what your agreement says.',
        'Malaysia is still working on a dedicated law. In August 2026 the government said a Residential Tenancy Bill was being finalised, to set out the rights of both sides and give a cheaper way to settle disputes [4].',
      ],
    },
    {
      h: 'Avoiding rental scams',
      p: ['Scammers copy photos from real adverts and post them at very low prices. Then they rush you into a “booking fee” before any viewing [1]. Some go further. In one 2025 case, a fake agent used a real negotiator’s name, sent someone to do viewings, and collected deposits by QR code. Three students lost between RM800 and RM6,000 [5].'],
      list: [
        'View the actual room before paying anything.',
        'Ask an agent for their registration details and check them with the board that regulates estate agents [1].',
        'Call the agency using the number on its official website.',
        'Pay the registered agency or verified landlord, never an agent’s personal account [1].',
        'Get a receipt that says what each payment is for.',
      ],
      after: ['If you have been scammed, call 997 and your bank right away, then make a police report [6].'],
    },
  ],
  examples: [
    {
      title: 'The real cost of a RM600 room',
      lines: [
        'First month’s rent: RM600',
        'Security deposit, 2 months: RM1,200',
        'Utility deposit, half a month: RM300',
        'Stamp duty for one year: yearly rent RM7,200 ÷ RM250 = 28.8, rounded up to 29, so RM29',
        'Fan, bedding and basics: RM250',
        'Total before the first night: RM2,379',
      ],
      note: 'The deposits follow common practice, the basics are an estimate, and your landlord may ask for something different.',
    },
  ],
  mistakes: [
    ['“The deposit is my last two months’ rent.”', 'Not unless the landlord agrees in writing. It is there for damage and unpaid bills.'],
    ['“We chatted on WhatsApp, so we don’t need an agreement.”', 'Messages can help, but one signed document with clear terms is much easier to rely on.'],
    ['“The price is so good, I must pay now.”', 'Very low prices plus pressure to pay fast are two of the most common warning signs [1].'],
  ],
  tips: [
    'On day one, film a slow video of the whole room. Show stains, cracks, the meter reading and every item provided.',
    'Send it to the landlord the same day so there is a date on it.',
    'Test the lights, sockets, taps, locks and air-conditioning before signing.',
    'Start a “moving fund” a few months early, separate from your emergency fund.',
    'Pay rent by transfer, not cash, and name the month in the reference.',
  ],
  takeaways: [
    'Save around three and a half months’ rent, plus a little extra, before you move.',
    'Read the deposit and early exit clauses first.',
    'View, verify, then pay. Always in that order.',
  ],
  faqs: [
    { q: 'Can I negotiate the deposit?', a: 'You can ask. Some landlords accept less for a quiet student with a guarantor. Put whatever you agree in the contract.' },
    { q: 'What if my landlord won’t return my deposit?', a: 'Ask in writing for a list of deductions with receipts, and share your move-in video. If that fails, get advice from your university or a legal aid service about your options.' },
    { q: 'Who pays the stamp duty?', a: 'Often the tenant, but ask before you sign and make sure the agreement says so.' },
  ],
  limits: [
    'The latest update we found on the Residential Tenancy Bill was from August 2026. We could not confirm its status after that.',
    'The official online register of estate agents had a security certificate problem when we checked, so we have not linked it. Contact the board directly if you still see a warning.',
  ],
  refs: [R.malayMail, R.stampRates, R.stampFaq, R.rtb, R.starRent, R.nsrc],
} satisfies Article
