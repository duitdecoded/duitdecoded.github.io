import type { Article } from './types'
import { R } from './refs'

export default {
  intro: [
    'Tax sounds like something for people with offices and briefcases. Then you get your first internship pay, see three letters, PCB, and suddenly it feels personal. The good news: many students and interns end up paying no income tax at all. You still need to know why.',
  ],
  why: [
    'Internships, part-time work, tutoring and content creation all count as ways of earning. Knowing which income counts, and when to file, helps you avoid late penalties and claim back tax you did not owe.',
  ],
  sections: [
    {
      h: 'What income tax actually is',
      p: [
        'Income tax is charged on what you earn in a calendar year, after certain reliefs are taken off. What is left is called your chargeable income. Malaysia uses bands, so a higher rate only applies to the slice of income inside that band.',
      ],
      table: {
        head: ['Chargeable income', 'Rate on that slice'],
        rows: [['First RM5,000', '0%'], ['RM5,001 to RM20,000', '1%'], ['RM20,001 to RM35,000', '3%'], ['RM35,001 to RM50,000', '6%'], ['RM50,001 to RM70,000', '11%']],
        note: 'Resident rates for Year of Assessment 2025 [1]. Higher bands exist above this.',
      },
      after: ['These rates are for tax residents. Non-residents pay a flat 30% and cannot claim reliefs [2]. International students should check their status with LHDN.'],
    },
    {
      h: 'What is PCB?',
      p: [
        'PCB, or Monthly Tax Deduction (MTD), is income tax paid in small pieces. Your employer takes it from your pay and sends it to LHDN. It applies to salary, overtime, commission, allowances, tips and bonuses [3].',
        'PCB is an estimate made through the year. If too much was taken, you claim it back by filing a tax return. If too little was taken, you pay the difference.',
      ],
    },
    {
      h: 'So, does a student or intern pay tax?',
      p: [
        'There is no special “student” exemption we could find for pay you earn from working. What matters is how much you earn. LHDN’s guide says a single person becomes likely to pay once employment income passes RM37,333 a year, about RM3,111 a month [2]. A three-month internship at RM1,000 a month is far below that.',
      ],
      list: [
        '**Usually counts as income:** salary, internship pay for work done, commission, tuition fees you charge, and earnings from online business or content creation [2].',
        '**Exempt:** scholarships and similar grants or allowances paid to an individual [4].',
        '**Not income:** pocket money from your parents for daily expenses.',
      ],
    },
    {
      h: 'Reliefs and rebates: not the same thing',
      p: ['A relief lowers the income that gets taxed. A rebate cuts the tax bill itself.'],
      list: [
        'Individual relief: RM9,000 for 2026 income. A rise to RM12,000 is proposed from Year of Assessment 2027 [5].',
        'EPF contributions: up to RM4,000 [6].',
        'Your own qualifying education fees: up to RM7,000 [6].',
        'SOCSO and EIS contributions: up to RM350 [6].',
        'Rebate: RM400 off your tax if your chargeable income is RM35,000 or less [2].',
      ],
      after: ['Each relief has its own conditions, so read the list before claiming.'],
    },
    {
      h: 'Filing, in simple steps',
      list: [
        'Find your Tax Identification Number. Malaysian citizens and permanent residents aged 18 and above are registered automatically [7].',
        'Sign in to LHDN’s MyTax portal.',
        'Choose the right form. BE is for employment income only. B is for residents with business income [2].',
        'Fill in income, reliefs and PCB already paid, using the yearly EA form from your employer.',
        'Submit before the deadline: normally 30 April for BE and 30 June for B, with extra time online [8].',
      ],
      after: ['LHDN can change these dates, so check each year’s filing programme. Keep your records for seven years [3].'],
    },
  ],
  examples: [
    {
      title: 'Three students, three results',
      lines: [
        '**Aisyah** interns for four months at RM1,000. Total RM4,000. This is below the first RM5,000 band, so there is no tax.',
        '**Jun Wei** starts work at RM3,000 a month, or RM36,000 a year. Take off RM9,000 relief and RM3,960 EPF. Chargeable income: RM23,040. Tax: RM241.20. The RM400 rebate brings it to RM0.',
        '**Priya** earns RM4,000 a month, or RM48,000 a year. Take off RM9,000 and the RM4,000 EPF limit. Chargeable income: RM35,000. Tax: RM600, minus the RM400 rebate, leaves RM200.',
      ],
      note: 'These are not real people. The sums use 2025 rates and only two reliefs, so a real bill may be lower.',
    },
  ],
  mistakes: [
    ['“If I move into a higher band, all my income is taxed more.”', 'Only the slice inside the higher band gets the higher rate.'],
    ['“PCB was deducted, so I never need to file.”', 'You may skip filing only if you meet every condition, such as working for one employer for the full 12 months of the year [3]. New graduates who start mid-year usually do not.'],
    ['“Side income is too small to mention.”', 'LHDN treats tutoring and online work as business income [2]. If you run a business you need a tax number even when it makes a loss [7].'],
  ],
  tips: [
    'Keep payslips, your EA form and receipts for education fees in one folder.',
    'Write down side income the day you receive it.',
    'If PCB was taken but your yearly income was low, file a return to claim it back.',
    'Only sign in to MyTax by typing the address yourself. Never through a link in a message.',
  ],
  takeaways: [
    'Being a student does not exempt you. Earning below the taxable level usually means no tax.',
    'PCB is an early payment, not an extra tax.',
    'Filing is how you get overpaid PCB back.',
  ],
  faqs: [
    { q: 'My internship allowance was RM800 a month. Do I need to pay?', a: 'If that is your only income, it is far below LHDN’s guide figure of RM37,333 a year [2], so tax is very unlikely.' },
    { q: 'Is my scholarship taxed?', a: 'Scholarships are exempt [4]. Salary your employer keeps paying you while you are on study leave is treated differently and can be taxed [4].' },
    { q: 'What if I miss the deadline?', a: 'Late filing can lead to penalties. File as soon as you notice and contact LHDN if you need help.' },
  ],
  limits: [
    'We found no LHDN page written specifically for interns. Employers do have a code for reporting interns to LHDN [9], which suggests that intern pay is treated like other employment pay.',
    'The RM12,000 relief was still described as a proposal in the document we read.',
  ],
  refs: [R.beNotes, R.hasilIntro, R.hasilNav, R.pr5, R.pcb27, R.hasilReliefs, R.hasilFaq, R.hasilFiling, R.formENotes],
} satisfies Article
