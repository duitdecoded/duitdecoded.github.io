import type { Article } from './types'
import { R } from './refs'

export default {
  intro: [
    'A brand pays you RM300 for a video. No payslip, no EPF line, no HR. Just a transfer and a thumbs-up emoji. Congratulations: you are now the worker, the boss and the accounts department.',
  ],
  why: [
    'Editing, tutoring, designing and content creation often start small. If you keep records from the first job, tax time takes an hour. If you don’t, you will be scrolling through a year of transfers wondering what “thanks bro RM80” was for.',
  ],
  sections: [
    {
      h: 'Employee or self-employed?',
      table: {
        head: ['', 'Employee', 'Freelancer'],
        rows: [
          ['Agreement', 'Contract of service', 'Paid by task or project'],
          ['Proof of pay', 'Payslip from employer', 'Your own invoices and records'],
          ['EPF, SOCSO, EIS', 'Employer deducts and contributes', 'You arrange your own savings and cover'],
          ['Income tax', 'Often deducted monthly as PCB', 'You report it yourself'],
          ['Tax form', 'BE [1]', 'B, if you are a resident with business income [1]'],
        ],
      },
      after: ['You can be both. If you have a part-time job and freelance at weekends, use Form B and include both types of income [1].'],
    },
    {
      h: 'Does freelance money count for tax?',
      p: [
        'Yes. LHDN treats freelance and gig earnings as business income [2]. Its own examples include influencers, online businesses and tuition [1]. You need a tax number if you run a business, even if you make a loss [3].',
        'That does not mean you will owe tax. You are taxed on profit after allowed expenses and reliefs, not on every ringgit that comes in. Form B is normally due by 30 June, with extra time for online filing [4].',
      ],
    },
    {
      h: 'Which expenses can you deduct?',
      p: ['The test is whether the cost was wholly and exclusively for earning that income [5].'],
      list: [
        '**Can usually count:** advertising, materials, website costs, internet used for the business, and repairs [5].',
        '**Does not count:** personal spending, travel from home to your workplace, and money you withdraw for yourself [5].',
        '**Needs care:** a laptop or camera. Buying equipment is a capital cost and has separate rules, so ask LHDN or a licensed tax agent.',
      ],
      after: ['If you use your phone or internet for both work and personal life, only claim a fair share for work and note how you worked it out.'],
    },
    {
      h: 'Bookkeeping, the simple version',
      p: ['One spreadsheet is enough to begin. Make five columns: date, client or shop, what it was for, money in, money out. Update it once a week. Save invoices and receipts in monthly folders. Keep everything for seven years [2].'],
      list: [
        '**Invoice:** asks a client to pay you.',
        '**Receipt:** proves that money was paid.',
        '**e-Invoice:** LHDN’s digital system. Businesses with yearly sales below RM1 million are generally exempt, with some exceptions [2].',
      ],
    },
    {
      h: 'Do you need to register with SSM?',
      p: [
        'If you do paid work regularly for profit in Peninsular Malaysia or the Federal Territories, look at this early. SSM’s guideline says [6]:',
      ],
      list: [
        'Register within 30 days of starting the business.',
        'You must be at least 18, and a Malaysian citizen or permanent resident.',
        'It costs RM30 a year using your own IC name, or RM60 with a trade name.',
        'Carrying on a business without registering is an offence.',
      ],
      after: [
        'SSM has also run a scheme that gives full-time students one free year of registration [7]. It was set up in 2017 with 10 years of funding, so ask whether it is still open.',
        'International students should check their visa conditions with their university before taking any paid work.',
      ],
    },
    {
      h: 'Getting paid, and getting protected',
      p: [
        'The Gig Workers Act 2025 came into force on 31 March 2026. It covers certain gig workers, who can bring complaints about payment and unfair treatment [8]. If a service agreement does not say when you will be paid, payment is due within seven days of finishing the work [9]. Check whether your type of work is covered.',
        'PERKESO also has a self-employment scheme for injuries at work, covering areas such as online business, IT and the arts [10].',
      ],
    },
  ],
  examples: [
    {
      title: 'Wei Han’s first freelance year',
      lines: [
        'Video editing income: RM9,600',
        'Editing software: RM600. Work share of internet: RM300. Music licences: RM250. Advertising: RM150.',
        'Total expenses: RM1,300',
        'Profit: RM9,600 − RM1,300 = RM8,300',
        'Take off the RM9,000 individual relief for 2026 income and nothing is left to tax.',
        'He still keeps his records and files Form B.',
      ],
      note: 'Wei Han is not a real person. This assumes he has no other income, and that every cost was only for work.',
    },
  ],
  mistakes: [
    ['“They paid cash, so it doesn’t count.”', 'Income is income, whether it arrives by cash, transfer or e-wallet. Write it down.'],
    ['“SSM registration and tax registration are the same.”', 'They are separate. SSM registers the business. LHDN handles your tax.'],
    ['“I can deduct my new outfit because I wore it in a video.”', 'Personal spending is not deductible [5]. If you are not sure, leave it out or ask.'],
  ],
  tips: [
    'Open a second account just for freelance money. Pay yourself from it.',
    'Move a fixed share of each payment aside for tax and quiet months, then adjust it once you know your real bill.',
    'Number your invoices: 2027-001, 2027-002.',
    'Get the scope, fee and payment date in writing before you start.',
    'Add voluntary EPF savings if your budget allows. Nobody else is contributing for you.',
  ],
  takeaways: [
    'Freelance income is business income, even when it is small.',
    'You are taxed on profit, so good records can lower your bill.',
    'Check SSM, LHDN and PERKESO separately. Each covers a different thing.',
  ],
  faqs: [
    { q: 'I made one logo for a friend. Is that a business?', a: 'A single favour is not the same as regular paid work, but there is no simple number that decides it. LHDN’s guide for Form BE has a space for “other income”, such as occasional writing or lecturing [11]. If you advertise or keep taking jobs, ask LHDN and SSM which rules fit.' },
    { q: 'What if a client refuses to pay?', a: 'Send a polite written reminder with the invoice and agreement. If you are covered by the Gig Workers Act, you can complain through the Human Resources Ministry [8].' },
    { q: 'Do I need an accountant?', a: 'Not usually for a few small jobs. Get professional help if your income grows, you hire someone or you buy expensive equipment.' },
  ],
  limits: [
    'We read a labour law summary and news reports on the Gig Workers Act, not its full official text, so we cannot say exactly which student work it covers.',
    'SSM’s guideline is from 2018. It does not cover Sabah and Sarawak, where you should ask your local authority. We could not confirm whether the free student scheme continues in 2027.',
  ],
  refs: [R.hasilIntro, R.hasilNav, R.hasilFaq, R.hasilFiling, R.hasilEb, R.ssmNew, R.ssm1s1b, R.starGig, R.iloGig, R.perkSps, R.beNotes],
} satisfies Article
