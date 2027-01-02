import type { Article } from './types'
import { apa } from './sources'

export default {
  intro: [
    '“So, what’s your expected salary?” Your mouth goes dry. You say a number. It is the wrong number. You know it is wrong because the interviewer says “okay!” far too quickly.',
  ],
  why: [
    'Your first salary is often the starting point for the next one. Ten slightly uncomfortable minutes now can be worth thousands of ringgit over a few years. And no, asking politely does not make you greedy.',
  ],
  sections: [
    {
      h: 'What do graduates earn?',
      p: ['These are official numbers for 2025 [@graduates].'],
      table: {
        head: ['Group', 'Median monthly pay'],
        rows: [['All graduates', 'RM4,781'], ['Degree holders', 'RM5,609'], ['Diploma holders', 'RM3,543']],
        note: 'Median means half earn more and half earn less.',
      },
      after: ['Careful! This is **every** working graduate, including people with 20 years of experience. Fresh graduates usually start well below it. Use it to see where a career can go, not as your opening line.'],
    },
    {
      h: 'Find your own number',
      list: [
        '**1. Same job, same city:** look at 10 job adverts that show pay.',
        '**2. Ask people:** seniors who started in the last two years are gold.',
        '**3. Ask the career centre:** many universities track this.',
        '**4. Know your floor:** rent, food, transport, loan and a little savings. Below this, the job costs you money.',
        '**5. Write down three numbers:** your floor, a fair target and a hopeful ask.',
      ],
    },
    {
      h: 'Does asking work?',
      p: ['In one study of 149 newly hired employees, those who negotiated raised their starting salaries by an average of US$5,000 a year [@asking]. That was in the United States, and the people who asked may have been different in other ways. So do not expect the same figure. The direction is what matters.',
        'The approach matters too. People who discussed the issues openly did better than those who gave in early to keep the peace [@asking].'],
    },
    {
      h: 'What to actually say',
      table: {
        head: ['Moment', 'You could say'],
        rows: [
          ['They ask first', '“I’d like to understand the role first. Could you share the range for this position?”'],
          ['They insist', '“From what I’ve seen, similar roles here pay around RM3,200 to RM3,600. Does that fit your range?”'],
          ['The offer is low', '“Thank you, I’m excited about this. Given my internship in the same system, is RM3,400 possible?”'],
          ['They say no', '“I understand. Could we review it after probation, with clear targets?”'],
          ['Any time', '“May I have until Thursday to read it properly?”'],
        ],
        note: 'The amounts are examples. Use your own research.',
      },
      after: ['Notice the second one. It shares information instead of making a demand. Harvard’s negotiation programme describes the same idea as a “non-offer offer” [@harvard].'],
    },
    {
      h: 'You have no experience. Now what?',
      p: ['You have proof, if you look for it. An internship project that was used. A club budget that you managed. A part-time job where you trained the new people. Turn each into one line: what you did, and what changed.',
        'Do not mention your rent or your PTPTN. They are real, but they are not the company’s reason to pay more. Your value is.'],
    },
    {
      h: 'When the salary cannot move',
      p: ['Some large companies and the public service have fixed starting pay. Ask about other things: a review after six months, work-from-home days, a transport or parking allowance, paid exams, or the start date. Get whatever you agree on in the offer letter.'],
    },
  ],
  examples: [
    {
      title: 'RM200 and one sentence',
      lines: [
        'Offer: RM3,000 a month',
        'Priya asks for RM3,300. They agree on: RM3,200',
        'Extra in the first year, RM200 × 12: RM2,400',
        'With a 5% raise each year, extra over three years: RM7,566',
      ],
      note: 'Not a real person, and before deductions. Raises are usually a percentage, so a better start keeps paying.',
    },
  ],
  mistakes: [
    ['“If I negotiate, they’ll withdraw the offer.”', 'It can happen, mostly when someone is rude or keeps changing the demand. One polite question with a reason is normal.'],
    ['“I should say my lowest number to be safe.”', 'They may simply accept it.'],
    ['“I’ll say I have another offer.”', 'Only if you do. Industries are smaller than you think.'],
  ],
  tips: [
    'Practise the sentence out loud. Three times. To a friend, or a cat.',
    'After you ask, stop talking. Silence feels long and works well.',
    'Compare whole packages: allowances, EPF, medical cover and hours.',
    'Be kind throughout. These people may be your colleagues on Monday.',
  ],
  takeaways: [
    'Know three numbers before the interview: floor, target and ask.',
    'Give a reason based on your value, not on your bills.',
    'If pay can’t move, ask for a review date, in writing.',
  ],
  faqs: [
    { q: 'Should I put expected salary in the form?', a: 'If it is required, give a range based on your research. If it is optional, you can write “negotiable”.' },
    { q: 'Can I negotiate an internship allowance?', a: 'You can ask, once and politely. Many programmes have fixed rates.' },
    { q: 'Is there a legal minimum?', a: 'Yes, the minimum wage is RM1,700 a month [@minimum]. A degree does not change that legal floor, but your market value may be higher.' },
  ],
  limits: ['We did not find an official figure for first salaries in the source we read, so we do not give one. The national medians cover all ages.', 'We read the summary of the negotiation study, not the full paper.'],
  refs: apa('graduates', 'asking', 'minimum', 'harvard'),
} satisfies Article
