import type { Article } from './types'
import { apa } from './sources'

export default {
  intro: [
    'Dinner was lovely. Then the bill arrives, and eight people suddenly find their phones very interesting. You had plain rice and water. Someone else had the lobster, and has just said the five scariest words in friendship: “Shall we just split it?”',
  ],
  why: [
    'Few students go broke from one dinner. But being the one who always pays first, or always pays extra, adds up in money and in quiet resentment. A plan made before the food arrives is much easier than a speech after it.',
  ],
  sections: [
    {
      h: 'Four fair ways to split',
      table: {
        head: ['Way', 'How', 'Best when'],
        rows: [
          ['Equal', 'Total ÷ people', 'Everyone ate about the same'],
          ['By item', 'Pay for what you ordered', 'Budgets or orders are very different'],
          ['By share', 'Bigger room, bigger share', 'Rent, trips, long-term costs'],
          ['Taking turns', 'You today, me next week', 'Two or three close friends who meet often'],
        ],
      },
      after: ['None of these is the “right” one. Fair means everybody agreed **before** ordering.'],
    },
    {
      h: 'What happens when everyone splits equally',
      p: ['Researchers once took groups of diners to a real restaurant and changed only how the bill was paid. People ordered more when it was split equally than when they paid for themselves. Yet when asked beforehand, 80% said they would prefer to pay individually [@even].',
        'It makes sense. If your extra dessert costs RM16 and eight people share the bill, it feels like RM2. The problem is that everyone at the table can do the same sum.'],
    },
    {
      h: 'The other extreme: “You owe me RM3.27”',
      p: ['Being exact is not always kind. In seven studies, people disliked “petty” exchanges that focused on tiny details, even when the exact amount was the more generous one [@petty].',
        'So round it. If a friend owes RM18.40, “RM18 is fine” costs you 40 sen and buys a lot of goodwill. Be exact with housemates and trip budgets, where small amounts repeat. Be relaxed about one teh ais.'],
    },
    {
      h: 'How to split a bill with SST and service charge',
      list: [
        '**1. Add up each person’s own food:** before tax.',
        '**2. Add shared dishes:** divide by the people who ate them.',
        '**3. Spread the extras:** service charge and SST follow what you ordered, so use the same percentage for everyone.',
        '**4. Round, then send one message:** amounts, names and where to pay.',
      ],
      after: ['The calculator in the next part does this for you.'],
    },
    {
      h: 'Getting paid back without being “that person”',
      p: ['Ask the same day. It is a reminder on Friday night and an awkward conversation three weeks later.'],
      list: [
        '**First message:** “Dinner was RM26 each 😊 DuitNow to my number when you can!”',
        '**A few days later:** “Hey, closing the dinner list. Can you send RM26 today?”',
        '**Still nothing:** ask privately, not in the group. They may be short of money.',
        '**If it keeps happening:** stop paying first. That is a boundary, not a punishment.',
      ],
      after: ['DuitNow Request can ask for you: the other person gets a notice in their own bank app and approves it [@request]. Tell them it is coming, because a surprise request looks like a scam.'],
    },
    {
      h: 'When you are the one on a budget',
      p: ['Say it early and say it lightly: “I’m keeping to RM20 tonight, so I’ll pay for mine.” Said before ordering, it is information. Said after the lobster, it is an argument. And if someone tells you this, just say “sure” and move on.'],
    },
  ],
  examples: [
    {
      title: 'Four friends, one RM120 dinner',
      lines: [
        'Mei: RM15',
        'Kumar: RM25',
        'Sara: RM30',
        'Dani: RM50',
        'Split equally, each pays: RM30',
        'So Mei pays double, and Dani saves: RM20',
      ],
      note: 'Made-up names and prices, before service charge and tax. Equal is fast. Here it also means Mei bought part of Dani’s steak.',
    },
  ],
  mistakes: [
    ['“It’s rude to talk about money with friends.”', 'It is kinder than being secretly annoyed for a year.'],
    ['“Equal is always fair.”', 'Only if the orders were similar, or everyone agreed.'],
    ['“The organiser can settle it first.”', 'Then the organiser is lending money to the whole group, with no interest and a lot of stress.'],
  ],
  tips: [
    'Agree on the method before you order.',
    'For trips, collect a shared pot first and spend from it.',
    'For housemates, use one shared list and settle it on the same day each month.',
    'Keep a photo of the receipt until everyone has paid.',
  ],
  takeaways: [
    'Decide how to split before the food comes.',
    'Equal splits quietly make people order more.',
    'Ask the same day, once, with the exact amount and how to pay.',
  ],
  faqs: [
    { q: 'What about birthdays?', a: 'Many groups cover the birthday person. Agree on it early, and tell everyone what it adds to their share.' },
    { q: 'Someone left early and didn’t pay. What now?', a: 'Message them that night with their amount. Assume they forgot. They usually did.' },
    { q: 'Should couples split 50/50?', a: 'Some do, some split by income, some take turns. Talking about it matters more than the formula.' },
  ],
  limits: ['The restaurant study took place outside Malaysia, and the pettiness studies used people in the United States and Europe. Your friend group may have its own rules.'],
  refs: apa('even', 'petty', 'request'),
} satisfies Article
