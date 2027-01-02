import type { Article } from './types'
import { R } from './refs'

export default {
  intro: [
    'The email says “Congratulations!” and your heart jumps. RM2,800 a month. They want a signature by tomorrow. Before you celebrate with sushi, open the attachment. Somewhere on page four is the part that decides how you leave, how long you work, and who pays for your training.',
  ],
  why: [
    'You will spend more hours with this contract than with most friends. Two jobs with the same salary can feel completely different once you count hours, leave, travel and the notice period. Asking now is normal. Finding out later is expensive.',
  ],
  sections: [
    {
      h: 'What your contract should say',
      p: ['In Peninsular Malaysia and Labuan, a job for more than one month must have a written contract, and it must say how either side can end it [1]. Look for these:'],
      list: [
        '**Job and place:** your title, your main duties, and whether they can move you.',
        '**Pay:** basic salary, each allowance, and the day you are paid.',
        '**Hours and overtime:** working days, rest day, and how extra hours are paid.',
        '**Probation:** how long it lasts, and what changes after it.',
        '**Notice period:** during probation and after it.',
        '**Anything you would owe:** a training bond, a penalty for leaving, equipment.',
      ],
    },
    {
      h: 'The minimum the law gives you',
      p: ['The Employment Act sets a floor. Your contract can be better. If it is worse than the Act, that part does not count [1].'],
      table: {
        head: ['', 'Minimum under the Act'],
        rows: [
          ['Working hours', 'No more than 45 hours a week'],
          ['Annual leave', '8 days a year at first, 12 after two years, 16 after five'],
          ['Sick leave', '14 days a year at first, and up to 60 days if you are in hospital'],
          ['Public holidays', '11 days a year'],
          ['Maternity and paternity leave', '98 days and 7 days, with conditions'],
          ['Overtime on a normal day', 'At least 1.5 times your hourly rate'],
        ],
        note: 'From the Employment Act 1955 [1]. Overtime and a few other parts do not cover people paid more than RM4,000 a month.',
      },
      after: ['Sabah and Sarawak have their own labour laws [2], so check the local rules there. The national minimum wage is RM1,700 a month [3].'],
    },
    {
      h: 'Notice period and probation',
      p: ['The notice period is how long you keep working after you resign, or after they end your job. It must be the same for both sides. If the contract says nothing, the Act sets four weeks in your first two years [1].',
        'Leaving without serving it usually means paying the company for those days. So three months’ notice is not a small detail, because your next employer may not want to wait. And being on probation does not remove your basic rights to pay, leave and contributions.'],
    },
    {
      h: 'Compare two offers fairly',
      list: [
        '**Start with the monthly value:** basic pay plus fixed allowances.',
        '**Take away the cost of working there:** transport, parking, rent if you have to move.',
        '**Add what you can count on:** medical cover, meals, guaranteed extra months.',
        '**Be careful with “up to”:** a bonus that depends on performance is a maybe.',
        '**Then the things without a price:** what you will learn, who you will learn from, and when you get home.',
      ],
    },
    {
      h: 'Questions you can ask HR',
      list: [
        '“Could you tell me the basic salary, and which allowances are fixed?”',
        '“How long is probation, and how is it reviewed?”',
        '“What are the usual working hours, and how is overtime handled?”',
        '“Is there a bond or any cost if I leave early?”',
        '“May I have two days to read the contract?”',
      ],
      after: ['A good employer hears these every week. If a simple question makes them angry, you have learned something useful for free.'],
    },
    {
      h: 'Asking for a bit more',
      p: ['You can, politely, after the offer and before you sign. Give a reason: a similar role pays more, or you have a skill they listed. “Thank you, I’m excited about this. Based on my internship experience, is RM3,000 possible?” The worst likely answer is no. If pay is fixed, ask about the start date, training or a review after probation.'],
    },
  ],
  examples: [
    {
      title: 'RM3,000 or RM2,800?',
      lines: [
        'Offer A: RM3,000, 90 minutes away. Transport and parking cost RM520. Left: RM2,480.',
        'Offer B: RM2,800, one train ride away. Transport costs RM120. Left: RM2,680.',
        'Offer B leaves RM200 more every month, and about two more hours every day.',
        'Offer A mentions “up to three months’ bonus”. That might happen. It is not in the sum.',
      ],
      note: 'An illustration before EPF, SOCSO, EIS and tax, which apply to both.',
    },
  ],
  mistakes: [
    ['“If I ask questions, they’ll withdraw the offer.”', 'Polite questions are normal. A company that cannot explain its own contract is the risk.'],
    ['“I signed it, so everything in it is legal.”', 'Terms that are worse than the Employment Act’s minimum have no effect to that extent [1].'],
    ['“Probation means no leave and no EPF.”', 'KWSP lists employees on probation among those who must receive contributions [4].'],
    ['“I’ll resign from my old job first.”', 'Wait until the new offer is in writing and signed by both sides.'],
  ],
  tips: [
    'Save the signed contract and every email somewhere that is not your work laptop.',
    'Search the company name with words such as “salary” and “review”. Read several, not one.',
    'Check that the company is real, and never pay for a job, training kit or uniform to get hired.',
    'Underline every number in the contract. Ask about the ones you do not understand.',
    'Bond? Find out the amount, the length, and whether it shrinks over time.',
  ],
  takeaways: [
    'Read how you can leave before you agree to start.',
    'The Employment Act is a floor. Contracts may be better, not worse.',
    'Compare what is left after transport, not only the salary.',
    'Asking for two days to read is normal.',
  ],
  faqs: [
    { q: 'Is an email offer enough?', a: 'It is a good start, but ask for the full contract before you resign from anything or move cities.' },
    { q: 'Can I ask for flexible hours?', a: 'You can apply in writing under the Employment Act. The employer must answer within 60 days, and must give a reason if the answer is no [1].' },
    { q: 'Something in my contract looks wrong. Who can I ask?', a: 'Start with HR. If that does not help, the Labour Department (JTK) handles questions and complaints about employment terms.' },
  ],
  limits: ['The Employment Act file we read is the version on the Labour Department’s website. Interns, freelancers and some other workers can be treated differently. This is general information, not legal advice.'],
  refs: [R.employmentAct, R.mygovLabour, R.minWage, R.epfMember],
} satisfies Article
