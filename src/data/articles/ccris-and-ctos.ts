import type { Article } from './types'
import { R } from './refs'

export default {
  intro: [
    'Farah applies for a first car loan. The officer says, “We just need to check your CCRIS.” Farah has never missed a big loan, but remembers ignoring a PTPTN payment for a few months. Does that count? It might. Here is what the bank can actually see.',
  ],
  why: [
    'Your record starts earlier than you think. A student loan, a credit card or a phone plan can leave a trail. Years later, that trail helps a bank decide on your car, home or business loan. Looking after it costs nothing.',
  ],
  sections: [
    {
      h: 'What is CCRIS?',
      p: ['CCRIS is a system owned and run by Bank Negara Malaysia. Banks and other participating institutions send in details of your loans and how you repay them. CCRIS turns that into a **credit report** covering the past 12 months [1].'],
      after: ['It is not a list of bad borrowers. Bank Negara says clearly that CCRIS is not a blacklist: it only stores your financing details and repayment history [1]. The bank reading the report makes the decision.'],
    },
    {
      h: 'What is CTOS, then?',
      p: ['CTOS is a private company. So are Credit Bureau Malaysia and Experian. They are **credit reporting agencies**, registered under the Credit Reporting Agencies Act 2010, and with your consent they can add CCRIS data to their own reports [1].'],
      table: {
        head: ['', 'CCRIS', 'CTOS'],
        rows: [
          ['Run by', 'Bank Negara Malaysia', 'A private company'],
          ['Shows', 'Loans and 12 months of repayments', 'That, if you agree, plus things like legal records [1]'],
          ['Score?', 'The BNM page describes a record, not a score', 'Yes, from 300 to 850 [2]'],
          ['Cost to you', 'Free [1]', 'A basic report is free. The full one with a score is paid [3]'],
        ],
      },
    },
    {
      h: 'How one late payment travels',
      list: [
        '**You miss a payment:** the amount you should have paid is now in **arrears**.',
        '**Your lender reports it:** participating institutions must send in accurate updates. Changes appear on the 10th of the following month, subject to public holidays [1].',
        '**You catch up:** the next month’s record shows that you have settled it.',
        '**The late month stays for a while:** the report shows 12 months of facts, so the old arrears remain visible until they drop off the end [1].',
      ],
    },
    {
      h: 'What is not in CCRIS',
      p: ['CCRIS only holds financing from participating institutions. Some lenders do not take part [1]. That means a clean report does not prove that you owe nothing, and a debt that is missing from CCRIS is still a debt.',
        'PTPTN does take part. It says every borrower who should be repaying, from 12 months after the loan period ends, is listed in CCRIS [4]. Being listed is normal. Having months of arrears is the part that can hurt a loan application.'],
    },
    {
      h: 'How to check your own record',
      list: [
        '**Try eCCRIS:** Bank Negara’s free website. When we checked, a notice said it was temporarily unavailable [1], so look at the page first.',
        '**Visit a kiosk:** you can find CCRIS kiosks at AKPK offices around the country [1].',
        '**Ask for a free CTOS basic report:** CTOS says verified users get one in January and one in July. It does not include your score or CCRIS records [3].',
        '**Read every line:** check the lender’s name, the balance and the months marked late.',
      ],
    },
    {
      h: 'Found a mistake?',
      p: ['Go to the lender named beside the entry. Only the institution that reported the information can change it in CCRIS [1]. Bring proof, such as a receipt or a settlement letter. For a legal record in a CTOS report, CTOS asks you to contact its team with documents [3].'],
    },
  ],
  examples: [
    {
      title: 'Three late months, one year of memory',
      lines: [
        'Farah misses PTPTN payments in January, February and March.',
        'In April, Farah pays everything that was due and stays on time.',
        'In August, the 12-month report still shows all three late months.',
        'By the following April, all three have dropped out of the 12-month window.',
      ],
      note: 'Farah is not a real person. Exact dates depend on when the lender sends its update.',
    },
  ],
  mistakes: [
    ['“I’m blacklisted by Bank Negara.”', 'CCRIS has no blacklist. A bank may turn you down because of what your record shows, but that is the bank’s own decision [1].'],
    ['“Checking my own report lowers my score.”', 'CTOS says checking your own report has no effect on your score. Applying to lenders is what leaves a mark [2].'],
    ['“No record is the best record.”', 'With no history, a bank simply has less to go on. You do not need to borrow just to build one, though.'],
    ['“I settled it, so it vanishes today.”', 'The late months stay visible until they are more than 12 months old.'],
  ],
  tips: [
    'Put every repayment on autopay, a few days after money comes in.',
    'About to be late? Call the lender before the due date, not after.',
    'Do not send loan applications to five banks in one week to see who says yes.',
    'Ignore anyone who offers to “clean” your CCRIS for a fee. Only the reporting lender can correct an entry.',
    'Look at your record a few months before a big application, so there is time to fix errors.',
  ],
  takeaways: [
    'CCRIS is a 12-month factual record, not a blacklist.',
    'CTOS is a private agency. Its report can include a score.',
    'PTPTN borrowers who should be repaying are listed in CCRIS.',
    'Mistakes are fixed by the lender that reported them.',
  ],
  faqs: [
    { q: 'I’m 19 with no loans. Do I have a report?', a: 'You may have little or nothing in CCRIS. That is normal at your age.' },
    { q: 'Can my employer or friend look at my CCRIS?', a: 'Not freely. Bank Negara says it is confidential and can only be accessed by participating financial institutions, and by approved agencies with your consent [1].' },
    { q: 'What is a good CTOS score?', a: 'CTOS calls 697 and above “Good” or better [2]. Each bank still sets its own rules, and a score never guarantees approval.' },
  ],
  limits: ['We could not find an official list of exactly how each bank uses these reports. CTOS score bands come from CTOS itself, which also sells reports, and can change.'],
  refs: [R.ccris, R.ctosAvg, R.ctosFaq, R.ptptnRepay],
} satisfies Article
