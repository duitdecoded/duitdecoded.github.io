import type { Article } from './types'
import { R } from './refs'

export default {
  intro: [
    '“Can you design a poster for our event? RM20 okay? It’s quick.” Six hours and four rounds of changes later, you have earned less than RM4 an hour. Your skill was fine. Your price was the problem.',
  ],
  why: [
    'A side hustle can pay for food, gear or a trip. It can also quietly eat your sleep and grades if you charge too little. A clear way to set prices makes it easier to say yes, no, or “that will cost a bit more”.',
  ],
  sections: [
    {
      h: 'Find a skill someone will pay for',
      p: ['Look for the overlap between three things: what you can do well, what people already ask you for, and what you can deliver between classes. You don’t need to be the best in Malaysia. You need to solve one person’s problem reliably.'],
      list: ['Photography: convocations, club events, product shots', 'Graphic design: posters, menus, social media posts', 'Video editing: Reels, event highlights, captions', 'Tutoring: SPM subjects, languages, coding basics'],
    },
    {
      h: 'Step 1: count every hour',
      p: ['Clients see the final photo. They don’t see the messages, travel, backup and editing. Write down all of it. A two-hour shoot can easily become seven hours of work.'],
    },
    {
      h: 'Step 2: add your real costs',
      p: ['Include transport, software, printing, storage, platform fees and a little for wear on your equipment. If a RM1,200 camera should last about 100 jobs, that is RM12 a job.'],
    },
    {
      h: 'Step 3: choose an hourly rate',
      p: [
        'For comparison, the legal minimum wage for employees is RM8.72 an hour [1]. It does not set a price for freelancers, but if your rate falls below it, stop and think. You also have no paid leave, no employer EPF, and hours you cannot bill.',
        'Pick a starting rate, check what others with similar experience charge, then adjust. The simple formula is:',
      ],
      list: ['**Price = (all hours × hourly rate) + costs + a small buffer**'],
    },
    {
      h: 'What that looks like for four students',
      table: {
        head: ['Job', 'Hours', 'Costs', 'Price at RM25 an hour'],
        rows: [
          ['Photography: 2-hour event', '7', 'RM30', 'RM205'],
          ['Graphic design: one poster', '4', 'RM10', 'RM110'],
          ['Video editing: 60-second Reel', '6', 'RM15', 'RM165'],
          ['Tutoring: 90-minute home session', '3', 'RM8', 'RM83'],
        ],
        note: 'Illustrative only, before any buffer. RM25 is our example rate, not a market rate. Hours include preparation, travel and changes.',
      },
    },
    {
      h: 'Deposits, terms and invoices',
      p: ['Agree on the boring things before the fun part starts. Put these in one message or a one-page quote:'],
      list: [
        'What is included, and how many rounds of changes',
        'The delivery date',
        'The deposit. Many freelancers ask for part of the fee before starting.',
        'When the balance is due, and what happens if the client cancels',
      ],
      after: [
        'Your invoice should show your name, the client’s name, a number, the date, the work done, the amount and how to pay. Keep a copy, because LHDN expects business records to be kept for seven years [2].',
        'This protects clients too. Under consumer law, services should be done with reasonable care and skill, and within a reasonable time if no date was agreed [3].',
      ],
    },
    {
      h: 'Living with irregular income',
      p: ['You might earn RM600 in October and RM80 in November. Don’t build your rent around your best month. Work out your lowest normal month and budget with that. When a good month comes, set some aside for quiet months, equipment and possible tax.'],
    },
  ],
  examples: [
    {
      title: 'Haziq’s RM100 photo job',
      lines: [
        'A club offers Haziq RM100 for a two-hour event.',
        'Transport and storage: RM30. That leaves RM70.',
        'Travel, shooting, choosing and editing: 7 hours.',
        'Real pay: RM70 ÷ 7 = RM10 an hour.',
        'Using the formula: 7 × RM25 = RM175, plus RM30 costs = RM205. Add a 10% buffer and he quotes RM225.',
        'The club only has RM150. He offers one hour of coverage and 20 edited photos instead of working for less.',
      ],
      note: 'Haziq is not a real person, and these are not recommended prices.',
    },
  ],
  mistakes: [
    ['“I’m a student, so I must be cheap.”', 'You can charge less while you learn, but be clear that it is an introductory price with an end date.'],
    ['“It’s good exposure.”', 'Sometimes free work makes sense, for a cause you love or a portfolio piece. Decide that yourself, and set a limit.'],
    ['“Unlimited revisions sounds professional.”', 'It sounds unlimited. Include two rounds, then charge for more.'],
    ['“All the money I receive is profit.”', 'Profit is what remains after your costs. Track both.'],
  ],
  tips: [
    'Time your next three jobs honestly. Most people guess too low.',
    'Offer three packages: small, medium and large. It is easier than haggling.',
    'If a client’s budget is smaller, make the job smaller. Don’t just cut your price.',
    'Use a separate account or pocket for side hustle money.',
    'Review your prices every semester.',
    'Turn down work during exam weeks. Your degree is a job too.',
  ],
  takeaways: [
    'Price the whole job, not just the visible hour.',
    'Agree on changes, dates and payment before you start.',
    'Budget with your slow months, and enjoy your good ones.',
  ],
  faqs: [
    { q: 'Should I charge by the hour or by the project?', a: 'Many clients like one fixed price. Work it out using hours, then quote the project total.' },
    { q: 'How big should a deposit be?', a: 'There is no fixed rule. Pick an amount that covers your early costs and time, and write down whether it is refundable.' },
    { q: 'Do I need to register or pay tax?', a: 'Possibly both. SSM says a new business should be registered within 30 days of starting [4], and LHDN treats freelance work as business income [2]. Our freelancing guide explains more.' },
  ],
  limits: ['We found no official price list for student creative or tutoring work, so every price here is an example. Compare real prices in your area.'],
  refs: [R.minWage, R.hasilNav, R.cpa, R.ssmNew],
} satisfies Article
