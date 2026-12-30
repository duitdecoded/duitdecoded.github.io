import type { Article } from './types'
import { R } from './refs'

export default {
  intro: [
    'Your first salary lands. You were promised RM2,500, but the bank app says less. Did someone make a mistake, or is this normal? Your payslip has the answer, and it takes about two minutes to read once you know where to look.',
  ],
  why: [
    'Internships, part-time jobs and first jobs are where money mistakes hide. If you can read a payslip, you can spot missing overtime, check that your EPF savings really arrive, and budget with the amount you will actually receive.',
  ],
  sections: [
    {
      h: 'Basic, gross and net pay',
      list: [
        '**Basic salary:** the fixed pay in your contract, before anything is added.',
        '**Gross pay:** basic salary plus extras such as allowances, overtime and commission.',
        '**Net pay:** what reaches your bank account after deductions. This is the number to budget with.',
      ],
      after: ['The legal minimum wage is RM1,700 a month, or RM8.72 an hour, for all employers since 1 August 2025 [1]. It looks at basic pay only, so allowances and incentives do not count towards it [2]. Budget 2027 announced a rise to RM2,000 from June 2027, with an exemption for smaller businesses with annual sales below RM50 million [3].'],
    },
    {
      h: 'The deductions you will probably see',
      table: {
        head: ['Line', 'What it is', 'Your share'],
        rows: [
          ['EPF / KWSP', 'Retirement savings in your own name', '11% if you are Malaysian and under 60 [4]'],
          ['SOCSO / PERKESO', 'Cover for work injuries and serious illness', 'About 0.5%, set by a wage table [5]'],
          ['EIS / SIP', 'Support if you lose your job', '0.2% [5]'],
          ['LINDUNG 24 Jam', 'Cover for accidents outside work', '0.75%, if you are in the scheme [6]'],
          ['PCB / MTD', 'Income tax paid bit by bit', 'Depends on your pay and reliefs [7]'],
        ],
        note: 'EPF and PERKESO use wage bands, so the exact sen can differ slightly from the percentage.',
      },
      after: [
        'Your employer also pays its own share on top of your salary. For EPF that is 13% if you earn RM5,000 or less [4]. That is a cost to your employer, not another deduction from your pay.',
        'LINDUNG 24 Jam is new. It has been voluntary for local employees since 8 July 2026, but you are included unless an opt-out is submitted in time [6]. If the line surprises you, ask HR.',
      ],
    },
    {
      h: 'Allowances and overtime',
      p: [
        'EPF is charged on your wages plus most allowances, bonuses and commission. Overtime and travelling allowances are not included [8]. That is why your EPF line may not be exactly 11% of your gross pay.',
        'Overtime under the Employment Act must be paid at no less than one and a half times your hourly rate. This overtime rule does not cover employees earning above RM4,000 a month [9], so check your contract too.',
      ],
    },
    {
      h: 'How to read your payslip, line by line',
      list: [
        'Check your name, IC number and the month being paid.',
        'Match the basic salary to your contract.',
        'Look for every allowance you were promised, and your overtime hours and rate.',
        'Go through each deduction and ask what it is.',
        'Do the sum: gross pay minus deductions should equal net pay.',
        'Compare net pay with your bank account.',
      ],
      after: ['Employers must give each employee a statement showing things like the rate of pay, overtime, allowances, deductions and the balance payable, on or before payday [10]. Wages are due within seven days after the wage period ends [9].'],
    },
    {
      h: 'If something looks wrong',
      p: [
        'Employers can only make deductions the law allows. Some, like recovering an overpayment from the last three months, need no permission. Others need your written request. In most cases these deductions cannot add up to more than half your wages for the month [9].',
        'Start with a polite message to HR and attach your payslip, contract and work schedule. If that fails, the Labour Department can look into wage disputes [9]. If EPF was deducted but never reached your account, you can complain to KWSP and bring your payslip as proof [8].',
      ],
    },
    {
      h: 'Before you say yes to a salary',
      list: [
        'Ask whether the figure quoted is basic or gross.',
        'Ask which allowances are fixed every month.',
        'Ask how overtime is approved and paid.',
        'Ask whether EPF, SOCSO and EIS will be contributed.',
        'Get it all in writing before your first day.',
      ],
    },
  ],
  examples: [{
    title: 'Mei Ling’s first RM2,700',
    lines: [
      'Basic salary RM2,500 + fixed meal allowance RM200 = gross pay RM2,700',
      'EPF at 11%: about RM297',
      'SOCSO: RM13.25, from the PERKESO table [11]',
      'EIS at 0.2%: about RM5.30',
      'PCB: RM0 in this example',
      'Net pay: about RM2,384. With LINDUNG 24 Jam (RM19.85 [11]) it would be about RM2,365.',
    ],
    note: 'Mei Ling is not a real person. Real amounts depend on your wage band, allowances and tax details.',
  }],
  mistakes: [
    ['“EPF is money I have lost.”', 'It is still yours. Your share and your employer’s share are both credited to your own EPF account [8].'],
    ['“My offer says RM2,500, so I can spend RM2,500.”', 'Budget with net pay. In the example above, more than RM300 of gross pay never reaches the bank account.'],
    ['“Part-timers don’t get EPF.”', 'KWSP lists part-time and probation employees among those whose employers must contribute, if they work under a contract of service [8].'],
  ],
  tips: [
    'Save every payslip as a PDF, in a folder named by year.',
    'Log in to your EPF account every few months and match it to your payslips.',
    'Keep your own simple record of overtime dates and hours.',
    'Raise problems in writing, so there is a date and a trail.',
  ],
  takeaways: [
    'Gross pay is what you earn. Net pay is what you can spend.',
    'EPF, SOCSO, EIS and sometimes PCB are normal deductions. Unexplained ones are not.',
    'You are entitled to a wage statement, so ask if you don’t get one.',
  ],
  faqs: [
    { q: 'Why is my first pay smaller than my friend’s?', a: 'If you joined partway through the month, your first pay can be worked out for only the days you were employed [9]. Different allowances and deductions also change the total.' },
    { q: 'Is it normal to have no PCB line?', a: 'It can be. LHDN’s guide figure for a single person is about RM3,111 a month before income tax becomes likely [12].' },
    { q: 'Can my employer refuse to explain a deduction?', a: 'Deductions are one of the items a wage statement must show [10]. Ask what law or agreement it is based on.' },
  ],
  limits: ['We found no official page that clearly says whether every internship must include EPF, SOCSO and EIS. It depends on whether yours counts as a contract of service or apprenticeship, so ask your employer, KWSP or PERKESO before you start.'],
  refs: [R.minWage, R.minWageFaq, R.budget27, R.epfEmployer, R.perkBooklet, R.lindungFaq, R.hasilNav, R.epfMember, R.employmentAct, R.employmentRegs, R.perkRates, R.hasilIntro],
} satisfies Article
