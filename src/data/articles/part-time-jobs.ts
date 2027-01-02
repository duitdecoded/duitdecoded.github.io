import type { Article } from './types'
import { apa } from './sources'

export default {
  intro: [
    '“It’s just part-time, so no overtime, no public holiday pay, no leave, okay?” Said with great confidence, by someone who has clearly not read the law. Luckily, you are about to. It is only a few pages long, and surprisingly good news.',
  ],
  why: [
    'A café job or weekend retail shift may be the first time someone pays you. What you accept there becomes your idea of normal. So it helps to know what normal legally is.',
  ],
  sections: [
    {
      h: 'Are you a part-time employee?',
      p: ['In law, a part-time employee works more than 30% and up to 70% of the normal hours of a full-timer in a similar job at the same place [@work]. If full-timers do 45 hours a week, that is roughly 14 to 31 hours.',
        'These rules do **not** cover people who are called in only now and then, for 30% of full-time hours or less [@part]. Helping at one weekend event is usually in that group.'],
    },
    {
      h: 'Your hourly pay',
      p: ['The minimum wage is RM8.72 an hour, and it covers people paid by the hour [@minimum]. Be careful with “RM60 a day”. It sounds fine until the day is 9 hours: RM60 ÷ 9 = RM6.67.'],
    },
    {
      h: 'When you work extra',
      p: ['Say you are hired for 5 hours a day, and full-timers do 8. You are asked to stay longer. The law sets the lowest rates [@part].'],
      table: {
        head: ['Extra work on', 'Up to a full-timer’s hours', 'Beyond a full-timer’s hours'],
        rows: [
          ['A normal day', '1 × hourly pay', '1.5 × hourly pay'],
          ['Your rest day', '1.5 ×', '2 ×'],
          ['A paid public holiday', '2 ×', '3 ×'],
        ],
        note: 'The first 5 hours are paid separately. On a rest day, you get at least two days’ wages for them. On a paid holiday, you get two days’ wages on top of the holiday pay.',
      },
    },
    {
      h: 'Yes, you get days off',
      list: [
        '**Public holidays:** at least 7 paid ones a year. Four are fixed: National Day, the King’s birthday, the state ruler’s birthday (or Federal Territory Day) and Workers’ Day.',
        '**Annual leave:** at least 6 days for every 12 months, in your first two years.',
        '**Sick leave:** at least 10 paid days a year in your first two years, on days you were meant to work.',
        '**Rest day:** one a week, if you work 5 days or more and at least 20 hours.',
      ],
      after: ['All of this is in the 2010 regulations. An employer who does not pay what these rules require can be fined up to RM10,000 [@part].'],
    },
    {
      h: 'Get these in writing',
      list: [
        'Hourly pay, and the day it is paid.',
        'Your normal hours and days.',
        'Overtime, rest day and holiday rates.',
        'Who approves extra hours.',
        'Any deductions: uniform, broken plates, till shortage.',
      ],
      after: ['A WhatsApp message is better than a memory. Ask about EPF and SOCSO too. Being part-time does not automatically mean you have none.'],
    },
    {
      h: 'If the pay is wrong',
      list: [
        '**1. Check your own record:** dates, start and end times.',
        '**2. Ask calmly:** “I think Saturday’s two extra hours are missing. Can we look at it together?”',
        '**3. Put it in writing:** with the amount.',
        '**4. Go to the Labour Department (JTKSM):** it handles unpaid wages, and complaining is free.',
      ],
    },
  ],
  examples: [
    {
      title: 'Ikram stays late on Friday',
      lines: [
        'Hired for 5 hours a day at RM10 an hour. Full-timers work 8 hours.',
        'Ikram works 10 hours that Friday.',
        'First 5 hours, 5 × RM10: RM50',
        'Next 3 hours, 3 × RM10: RM30',
        'Last 2 hours, 2 × RM15: RM30',
        'Friday’s pay: RM110',
      ],
      note: 'Not a real person. If the boss pays a flat 10 × RM10 = RM100, Ikram is RM10 short. Once is a mistake. Every Friday is RM520 a year.',
    },
  ],
  mistakes: [
    ['“Part-timers have no rights.”', 'They have their own set of rules, with leave, holidays and overtime.'],
    ['“Overtime starts the minute I pass my shift.”', 'The higher rate starts after a **full-timer’s** hours. Before that, you get your normal hourly pay.'],
    ['“No contract means no proof.”', 'Messages, rosters, bank transfers and photos of the schedule all help.'],
  ],
  tips: [
    'Write down your hours every day. Your phone’s notes app is enough.',
    'Never hand over your original MyKad or bank card for a job.',
    'Be careful with “pay RM50 for training or uniform first”. That is a common job scam.',
    'Protect your study time. An extra shift that costs you a repeated subject is expensive.',
  ],
  takeaways: [
    'The minimum wage is RM8.72 an hour. Divide a daily rate by the hours to check.',
    'Extra hours always have to be paid. The higher rate starts after a full-timer’s day.',
    'Part-time employees get paid holidays, annual leave and sick leave.',
  ],
  faqs: [
    { q: 'I work only Saturdays. Do I get these?', a: 'Probably not all of them. Six to eight hours a week is usually under 30% of full-time hours. You should still be paid for every hour.' },
    { q: 'What about interns?', a: 'Internships work differently, especially when they are part of your course. Check your offer and ask your university’s placement office.' },
    { q: 'I’m a foreign student. Can I work?', a: 'There are separate and strict rules. Ask your university’s international office before you accept anything.' },
  ],
  limits: ['Your contract can give you more than these minimums, but not less.', 'Sabah and Sarawak have their own labour laws, so check the details there.'],
  refs: apa('work', 'part', 'minimum'),
} satisfies Article
