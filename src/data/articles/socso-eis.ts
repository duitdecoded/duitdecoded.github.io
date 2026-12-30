import type { Article } from './types'
import { R } from './refs'

export default {
  intro: [
    'SOCSO. EIS. Two small lines on a payslip that most people ignore until something goes wrong. Together they can help pay for a work accident, support you through a serious illness, or give you some income while you look for a new job.',
  ],
  why: [
    'You may join them in your very first job. Knowing what they cover means you will know to report an accident quickly, or apply in time if you are retrenched. Missing a deadline can cost far more than the few ringgit you pay each month.',
  ],
  sections: [
    {
      h: 'What is SOCSO (PERKESO)?',
      p: [
        'SOCSO and PERKESO are the same organisation, set up in 1971. For most Malaysian employees under 60, your SOCSO contribution covers two schemes [1]:',
      ],
      list: [
        '**Employment Injury Scheme:** accidents at work, on the way between home and work, and illnesses caused by your job.',
        '**Invalidity Scheme:** 24-hour cover if you become seriously and permanently unable to work, or die, from any cause. It has its own contribution conditions.',
      ],
      after: ['Benefits can include medical treatment and temporary disablement benefit, which is 80% of your assumed daily wage when you have at least four days of medical leave [1].'],
    },
    {
      h: 'What is EIS?',
      p: ['The Employment Insurance System started in January 2018. It helps people who lose their job, with cash support, job matching and training [2]. Its main benefit is the Job Search Allowance, paid for three to six months. It starts at 80% of your assumed monthly wage in the first month, then 50%, then drops further [1].'],
    },
    {
      h: 'SOCSO and EIS side by side',
      table: {
        head: ['', 'SOCSO', 'EIS'],
        rows: [
          ['Protects against', 'Injury, illness, invalidity, death', 'Losing your job'],
          ['Your share', 'About 0.5% of wages [1]', '0.2% of wages [1]'],
          ['Employer’s share', 'About 1.75% of wages [1]', '0.2% of wages [1]'],
          ['Who is left out', 'The self-employed, who have a separate scheme [3]', 'Civil servants, foreign workers and the self-employed, among others [1]'],
        ],
        note: 'Rates are for employees under 60. The exact sen comes from PERKESO’s wage tables.',
      },
      after: ['Any business with at least one employee must register. An employee means someone under a contract of service or apprenticeship, written or spoken [1]. Your employer must pay by the 15th of the following month [1].'],
    },
    {
      h: 'New since 2026: LINDUNG 24 Jam',
      p: [
        'This newer PERKESO scheme covers accidents that happen outside work, and only employees pay for it. The rate is 0.75% until 31 May 2028 and is due to rise after that [4].',
        'It is voluntary for local employees from 8 July 2026, but you are included automatically. New hires who want to opt out must have a release notice submitted before their first month’s contribution. If you stay in, you cannot leave later [4]. Decide early.',
      ],
    },
    {
      h: 'What changed for EIS in October 2026',
      p: ['If you lose your job on or after 1 October 2026, some EIS benefits are higher [2]:'],
      list: [
        'Early re-employment allowance: 50% of your unpaid Job Search Allowance, up from 25%.',
        'Training fees: up to RM7,000, up from RM4,000.',
        'Training allowance: a flat RM30 a day.',
        'A new one-off mobility allowance if your new job is more than 100 km from home.',
      ],
    },
    {
      h: 'How to claim',
      list: [
        '**Work accident:** get treatment, tell your employer straight away, and keep medical certificates, receipts and photos. Then ask PERKESO which form applies.',
        '**Job loss:** apply to PERKESO within 60 days of losing your job [2]. Prepare your IC, proof of job loss, bank details and last six months of payslips [1].',
      ],
      after: ['EIS does not cover everyone who stops working. Resigning by choice, a contract that simply ends, retirement and dismissal for misconduct are not covered [1]. You also need a minimum number of past contributions [2].'],
    },
  ],
  examples: [
    {
      title: 'Two bad weeks, two schemes',
      lines: [
        'Hafiz earns RM2,000 a month. He pays RM9.75 for SOCSO [5] and about RM4 for EIS.',
        'He falls off his motorbike riding to work and gets 10 days of medical leave. That could be a SOCSO employment injury claim.',
        'A year later his company closes. That could be an EIS claim. If approved, 80% of an assumed wage of about RM2,000 is roughly RM1,600 for the first month.',
      ],
      note: 'Hafiz is not a real person. PERKESO decides every claim using its own assumed wage and conditions.',
    },
  ],
  mistakes: [
    ['“SOCSO only covers accidents inside the office.”', 'It can also cover travel between home and work, and between work and the place you eat during an authorised break [1].'],
    ['“I quit, so I can claim EIS.”', 'Quitting by choice is not covered. Leaving because of threats, sexual harassment or dangerous orders outside your job scope can be [2].'],
    ['“My employer didn’t register me, so I have no rights.”', 'Registering employees is the employer’s legal duty [1]. Speak to PERKESO.'],
  ],
  tips: [
    'Check your first payslip for SOCSO and EIS lines, then ask HR for your contribution record.',
    'Save PERKESO’s number, 1-300-22-8000, in your phone.',
    'Keep at least six months of payslips where you can find them.',
    'Report accidents the same day, even if the injury looks small.',
    'Freelancing or doing delivery work? Ask about the self-employment scheme instead [3].',
  ],
  takeaways: [
    'SOCSO protects your body and ability to work. EIS supports you when a job ends.',
    'You have only 60 days to apply for EIS.',
    'LINDUNG 24 Jam is optional for locals, but the choice is made early.',
  ],
  faqs: [
    { q: 'Can I claim if I am a part-timer?', a: 'SOCSO depends on having a contract of service, not on being full-time [1]. If contributions are being made for you, ask PERKESO which benefits apply.' },
    { q: 'Does EIS pay my full salary?', a: 'No. It pays a share of your assumed wage that falls over time, for a limited number of months [1].' },
    { q: 'Do I get the money back if I never claim?', a: 'No. Unlike EPF, this is protection rather than savings.' },
  ],
  limits: ['We could not find an official PERKESO statement on whether every student doing industrial training must be covered. Blogs disagree with each other. Ask your employer and PERKESO before your internship begins.'],
  refs: [R.perkBooklet, R.perkEis, R.perkSps, R.lindungFaq, R.perkRates],
} satisfies Article
