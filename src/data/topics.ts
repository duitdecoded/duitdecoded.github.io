import { SITE } from '../config'
import type { Article } from './articles/types'
import { READING, type Reading } from './reading'

export type TopicSlug =
  | 'epf-i-simpan' | 'budi95-petrol' | 'credit-cards' | 'buy-now-pay-later'
  | 'concert-instalments' | 'internship-scams' | 'subscriptions' | 'emergency-funds' | 'social-spending'
  | 'first-payslip'
  | 'socso-and-eis'
  | 'pcb-income-tax'
  | 'scholarships-and-aid'
  | 'renting-first-room'
  | 'insurance-and-takaful'
  | 'e-wallets'
  | 'foreign-exchange'
  | 'side-hustle-pricing'
  | 'freelancing-malaysia'
  | 'marketplace-rights'
  | 'ccris-and-ctos'
  | 'paying-off-debt'
  | 'ptptn-repayment'
  | 'first-car-costs'
  | 'car-loans-hire-purchase'
  | 'inflation-explained'
  | 'compound-interest'
  | 'investing-and-risk'
  | 'diversification'
  | 'asb-asm-fixed-deposit'
  | 'where-to-keep-savings'
  | 'monthly-budget'
  | 'discounts-and-sales'
  | 'lending-and-guarantors'
  | 'investment-scams'
  | 'money-mules'
  | 'first-job-offer'
  | 'debit-vs-credit-cards'
  | 'duitnow-explained'
  | 'personal-loans-moneylenders'
  | 'banking-fees'
  | 'splitting-bills'
  | 'cost-per-use'
  | 'refunds-and-returns'
  | 'student-travel-budget'
  | 'reits-explained'
  | 'investment-fees'
  | 'bonds-and-sukuk'
  | 'robo-advisors'
  | 'part-time-jobs'
  | 'freelance-invoices'
  | 'salary-negotiation'
  | 'student-business'
  | 'pidm-explained'
  | 'hospital-bills'
  | 'identity-theft'
  | 'financial-paperwork'

export interface Source { label: string; url: string; publisher: string; note?: string }

interface TopicBase {
  slug: TopicSlug
  title: string
  short: string
  category: string
  intro: string
  tool: { label: string; to: string; blurb: string }
  extraDisclaimer?: string
  /** Date the content and sources were last reviewed. Defaults to SITE.sourcesCheckedOn. */
  updated?: string
  /** Marks a guide as new in the library. Take it off when it is no longer new. */
  added?: boolean
}
/** A short guide. Its explanation is in reading.ts and the rest is in this file. */
export interface ShortGuide extends TopicBase {
  load?: undefined
  example: { title: string; lines: string[]; note: string }
  remember: string[]
  mistakes: string[]
  sources: Source[]
}
/** A long article. `keywords` are extra words the search bar should find it by. */
export interface LongArticle extends TopicBase {
  keywords: string
  load: () => Promise<{ default: Article }>
}
export type Topic = ShortGuide | LongArticle

const S = {
  kwsp: { label: 'KWSP (EPF) official website: search "i-Simpan"', url: 'https://www.kwsp.gov.my/', publisher: 'Employees Provident Fund (KWSP)' },
  kwspSimpan: { label: 'i-Simpan: contribute voluntarily', url: 'https://www.kwsp.gov.my/en/member/savings/self-contribution', publisher: 'Employees Provident Fund (KWSP)' },
  kwspTerms: { label: 'Terms and conditions (voluntary contributions)', url: 'https://www.kwsp.gov.my/en/others/terms-and-conditions', publisher: 'Employees Provident Fund (KWSP)', note: 'Includes the RM100,000 yearly cap on combined voluntary contributions.' },
  kwspDividend: { label: 'EPF dividend: past rates and how it works', url: 'https://www.kwsp.gov.my/en/others/resource-centre/dividend', publisher: 'Employees Provident Fund (KWSP)', note: 'Past rates do not promise future ones.' },
  akpk: { label: 'AKPK: free money management education and counselling', url: 'https://www.akpk.org.my/', publisher: 'Agensi Kaunseling dan Pengurusan Kredit (AKPK)' },
  mofQuota: { label: 'BUDI95 quota restored to 300 litres a month', url: 'https://mof.gov.my/portal/en/news/press-citations/budi95-quota-restored-to-300-litres-a-month', publisher: 'Ministry of Finance Malaysia', note: 'Quota of 300 litres a month effective 1 September 2026.' },
  mofRm199: { label: 'Malaysians eligible for 300L RON95 petrol a month at RM1.99', url: 'https://mof.gov.my/portal/en/news/press-citations/malaysians-eligible-for-300l-ron95-petrol-a-month-at-rm1-99-mof', publisher: 'Ministry of Finance Malaysia' },
  budiPortal: { label: 'BUDI MADANI portal: check your eligibility', url: 'https://www.budimadani.gov.my/', publisher: 'Government of Malaysia' },
  bnmCard: { label: 'New eligibility criteria for credit cards', url: 'https://www.bnm.gov.my/-/new-eligibility-criteria-for-credit-cards', publisher: 'Bank Negara Malaysia', note: 'Issued in 2011. Check with BNM and your bank for the requirements that apply today.' },
  bnmConsumers: { label: 'Financial consumers: information and guides', url: 'https://www.bnm.gov.my/financial-consumers/', publisher: 'Bank Negara Malaysia' },
  mofBnpl: { label: 'BNPL still under control, regulatory measures enhanced to protect consumers', url: 'https://mof.gov.my/portal/en/news/press-citations/bnpl-still-under-control-regulatory-measures-enhanced-to-protect-consumers-amir-hamzah', publisher: 'Ministry of Finance Malaysia' },
  dfdl: { label: 'Malaysia: a summary of the Consumer Credit Act 2025', url: 'https://www.dfdl.com/insights/content-hub/articles/malaysia-a-summary-of-the-consumer-credit-act-2025/', publisher: 'DFDL (law firm commentary, not an official source)', note: 'Read the Act itself for the exact legal wording.' },
  nsrc: { label: 'National Scam Response Centre (NSRC) hotline 997', url: 'https://www.malaysia.gov.my/en/topics/hotline-nsrc-997', publisher: 'MyGOV, Government of Malaysia' },
  semakMule: { label: 'Semak Mule: check a bank account, phone number or company', url: 'https://semakmule.rmp.gov.my/', publisher: 'Royal Malaysia Police (PDRM)', note: '"No record found" does not prove an account is safe.' },
  finEd: { label: 'Financial education (government portal)', url: 'https://www.malaysia.gov.my/en/categories/finance-tax-and-zakat/financial-education', publisher: 'MyGOV, Government of Malaysia' },
} satisfies Record<string, Source>

export const TOPICS: Topic[] = [
  {
    slug: 'epf-i-simpan',
    title: 'EPF and i-Simpan',
    short: 'Can you save for retirement before your first salary?',
    category: 'Saving',
    intro: 'Retirement sounds like a problem for 60-year-old you. But a small habit started on an allowance can quietly work for future you, even before you have a job.',
    example: {
      title: 'The RM20 habit',
      lines: ['Monthly allowance: RM500', 'Voluntary i-Simpan contribution: RM20', 'Kept for the month: RM480', 'After 12 months: RM20 × 12 = RM240', 'After 10 years: RM20 × 120 = RM2,400'],
      note: 'These are total contributions before dividends, not a guaranteed future balance.',
    },
    remember: [
      'Check your eligibility and the current rules on KWSP’s official channels before contributing.',
      'Only contribute what you can comfortably set aside. Your essential expenses come first.',
      'Build an emergency fund you can reach quickly before locking money away for retirement.',
      'Dividend rates vary from year to year. Past rates don’t promise future ones.',
    ],
    mistakes: [
      'Treating EPF like an emergency fund, then finding you can’t withdraw when something urgent happens.',
      'Assuming last year’s dividend rate will repeat.',
      'Contributing money you actually need for food, rent or transport.',
      'Paying through links sent by strangers instead of official KWSP channels.',
    ],
    tool: { label: 'EPF Contribution Calculator', to: '/tools#epf', blurb: 'See how small monthly contributions add up, before dividends.' },
    sources: [S.kwspSimpan, S.kwspTerms, S.kwspDividend, S.kwsp],
  },
  {
    slug: 'budi95-petrol',
    title: 'BUDI95 and petrol expenses',
    short: 'What does RM20 of petrol actually get you?',
    category: 'Spending',
    intro: 'If you’re the only friend with a car, you already know the feeling: everyone needs a lift, and somehow the petrol is always on you.',
    example: {
      title: 'Same RM20, different petrol',
      lines: ['At RM1.99/L (BUDI95): RM20 ≈ 10.05 litres', 'At RM3.37/L (unsubsidised, 17–23 Dec 2026): RM20 ≈ 5.93 litres'],
      note: 'RON95 prices shown are for 17–23 December 2026 and may change weekly. Always check the current week’s price.',
    },
    remember: [
      'Petrol is a regular monthly cost: put it in your budget like food or phone bills.',
      'Track your litres if you drive a lot, so you know when you’re close to the quota.',
      'If you drive friends around often, agree on fair petrol sharing early. It’s easier than awkward reminders later.',
      'Check eligibility only through official government portals.',
    ],
    mistakes: [
      'Assuming every litre is subsidised, even after the quota is used up.',
      'Forgetting to budget for petrol because it’s paid in small top-ups.',
      'Sharing MyKad or personal details through unofficial “subsidy check” links.',
    ],
    tool: { label: 'Student Budget Calculator', to: '/tools#budget', blurb: 'Add petrol to your transport costs and see what’s left.' },
    sources: [S.mofQuota, S.mofRm199, S.budiPortal],
    extraDisclaimer: 'Fuel prices and subsidy rules can change. Confirm the latest details with official government sources.',
  },
  {
    slug: 'credit-cards',
    title: 'Credit cards',
    short: 'Your first credit card is not free money.',
    category: 'Credit',
    intro: 'A shiny card, a credit limit bigger than your allowance, and suddenly everything feels affordable. That’s exactly the trap.',
    example: {
      title: 'The minimum payment illusion',
      lines: ['You spend RM800 on your card this month.', 'The statement shows a small “minimum payment”.', 'Paying only the minimum keeps the account in good standing…', '…but the unpaid balance stays, and can be charged interest under your card’s terms.'],
      note: 'Illustrative example. Interest, fees and minimum payments depend on each card’s terms.',
    },
    remember: [
      'Your credit limit is not your income.',
      'Aim to pay the full statement balance every month.',
      'Read the product disclosure sheet for fees and charges.',
      'Missed payments can affect your credit record and future applications.',
    ],
    mistakes: [
      'Paying only the minimum every month.',
      'Using the card for things you couldn’t afford with cash.',
      'Ignoring statements until the due date has passed.',
    ],
    tool: { label: 'Student Budget Calculator', to: '/tools#budget', blurb: 'Check what you can really afford before you reach for credit.' },
    sources: [S.bnmCard, S.bnmConsumers, S.akpk],
  },
  {
    slug: 'buy-now-pay-later',
    title: 'Buy Now, Pay Later',
    short: 'Small instalments, big commitments.',
    category: 'Credit',
    intro: 'Three easy payments sounds harmless. Then there’s a second plan, then a third, and next month’s allowance is spoken for before it arrives.',
    example: {
      title: 'Three “small” plans',
      lines: ['Plan A: a pair of shoes in instalments', 'Plan B: earphones in instalments', 'Plan C: a concert ticket in instalments', 'Each looks small alone. Together they become one big monthly commitment.'],
      note: 'Illustrative example. Actual terms, fees and payment conditions vary by provider.',
    },
    remember: [
      'Splitting a payment changes when you pay, not the total you owe.',
      'Add up all your active instalment plans before starting a new one.',
      'Read the provider’s terms on late payments and fees.',
      'Ask: would I still buy this if I had to pay in full today?',
    ],
    mistakes: [
      'Running several BNPL plans at once without tracking them.',
      'Using BNPL for everyday spending you can’t cover with your allowance.',
      'Missing a payment because the due date wasn’t in your calendar.',
    ],
    tool: { label: 'Concert Instalment Calculator', to: '/tools#instalment', blurb: 'See the monthly amount and the full total side by side.' },
    sources: [S.mofBnpl, S.dfdl, S.bnmConsumers, S.akpk],
  },
  {
    slug: 'concert-instalments',
    title: 'Concert ticket instalments',
    short: 'The concert is 3 hours. The instalments are 6 months.',
    category: 'Spending',
    intro: 'Your favourite artist is finally coming to Malaysia. The ticket is RM600, and you’re a student. Then you see it: “RM100 a month.” Suddenly it feels possible.',
    example: {
      title: 'RM600 ticket, split six ways',
      lines: ['Ticket price: RM600', 'Instalment: RM100 × 6 months', 'Total: RM600 (plus any fees the provider charges)', 'Concert: about one night. Payments: six months.'],
      note: 'Illustrative amounts. Actual instalment terms, fees and payment conditions vary by provider. Check the total repayment amount and terms before committing.',
    },
    remember: [
      'Look at the total repayment, not just the monthly amount.',
      'Check your other commitments for the same months.',
      'Saving up first means the memories come without monthly reminders.',
    ],
    mistakes: [
      'Deciding based only on “only RM100 a month”.',
      'Forgetting the payments continue long after the event is over.',
      'Stacking a ticket plan on top of other instalment plans.',
    ],
    tool: { label: 'Concert Instalment Calculator', to: '/tools#instalment', blurb: 'Enter the ticket price, number of instalments and any fees.' },
    sources: [S.mofBnpl, S.dfdl, S.bnmConsumers, S.akpk],
  },
  {
    slug: 'internship-scams',
    title: 'Internship scams',
    short: 'When the offer is too good to be true.',
    category: 'Scams',
    intro: 'RM2,500 a month, work from home, no experience needed, accepted immediately… and all you have to do is pay a RM150 “registration fee” first. Sound familiar?',
    example: {
      title: 'The RM150 “registration fee”',
      lines: ['Offer: RM2,500 monthly allowance, work from home', 'Requirement: no experience, immediate acceptance', 'The catch: “Pay RM150 to secure your placement.”', 'Better move: verify the company through its official website first.'],
      note: 'Illustrative scenario for educational purposes. Always verify internship opportunities through official company channels.',
    },
    remember: [
      'Verify the company through its official website.',
      'Contact the company using details you found yourself, not ones the recruiter gave you.',
      'Never share your OTP, banking password or other sensitive information.',
      'Don’t transfer money to secure an unverified placement.',
    ],
    mistakes: [
      'Paying quickly because the offer says “limited slots”.',
      'Trusting a recruiter only because they have a logo and a professional-looking message.',
      'Waiting too long to report after transferring money.',
    ],
    tool: { label: 'What Would You Do? scenarios', to: '/scenarios', blurb: 'Practise spotting red flags in realistic situations.' },
    sources: [S.nsrc, S.semakMule],
    extraDisclaimer: 'Not every placement programme that involves a fee is a scam, but always verify independently before paying anything.',
  },
  {
    slug: 'subscriptions',
    title: 'Subscriptions',
    short: 'Small monthly payments that quietly add up.',
    category: 'Spending',
    intro: 'Music, video, cloud storage, that app you used once during finals week. Each one feels small, until you add them all together.',
    example: {
      title: 'The forgotten trial',
      lines: ['You start a free trial for a study app.', 'Exams end. You stop using it.', 'The trial quietly turns into a paid plan.', 'Months later, you’re still paying for something you don’t open.'],
      note: 'Illustrative example. Renewal terms depend on each service.',
    },
    remember: [
      'Set a reminder a few days before every free trial ends.',
      'Check your app store and bank statements for recurring charges.',
      'Share family or student plans only where the service’s terms allow it.',
      'Look at the yearly total, not just the monthly price.',
    ],
    mistakes: [
      'Signing up for a free trial without checking the renewal date.',
      'Keeping overlapping services that do the same thing.',
      'Never reviewing subscriptions after signing up.',
    ],
    tool: { label: 'Subscription Cost Calculator', to: '/tools#subscriptions', blurb: 'List your subscriptions and see the monthly and yearly total.' },
    sources: [S.bnmConsumers, S.finEd],
  },
  {
    slug: 'emergency-funds',
    title: 'Emergency funds',
    short: 'Money for when life happens.',
    category: 'Saving',
    intro: 'Your laptop dies the week before submission. Your phone screen cracks. A family emergency means a last-minute trip home. Life doesn’t check your bank balance first.',
    example: {
      title: 'Start small, stay consistent',
      lines: ['Set aside a fixed small amount whenever your allowance or pay arrives.', 'Pick a first target, for example one month of your essential expenses.', 'Only use it for genuine emergencies, then rebuild it.'],
      note: 'Illustrative approach. Choose amounts that fit your own situation.',
    },
    remember: [
      'Emergencies are urgent and necessary. Sales and concerts are not emergencies.',
      'Keep the fund separate from your spending money.',
      'Refill it after you use it.',
      'Build this before locking money away in long-term savings.',
    ],
    mistakes: [
      'Waiting until you “earn more” to start.',
      'Mixing the emergency fund with everyday spending money.',
      'Using it for wants, then having nothing when a real emergency hits.',
    ],
    tool: { label: 'Student Budget Calculator', to: '/tools#budget', blurb: 'Find a realistic monthly amount to set aside.' },
    sources: [S.bnmConsumers, S.finEd],
  },
  {
    slug: 'social-spending',
    title: 'Financial pressure and social spending',
    short: 'When keeping up with friends costs more than you planned.',
    category: 'Lifestyle',
    intro: 'Mamak at midnight, a birthday dinner, a weekend trip, matching concert tickets. None of it feels expensive on its own, until you check your balance in week three.',
    example: {
      title: 'One weekend, three invites',
      lines: [
        'Friday: birthday dinner, your share RM45',
        'Saturday: movie and snacks, RM30',
        'Sunday: café hangout, RM25',
        'Weekend total: RM100, which could be a fifth of a RM500 monthly allowance',
        'A planned alternative: join the dinner, suggest a picnic instead of the café, skip one. Total: about RM55',
      ],
      note: 'Illustrative amounts. Your own costs and allowance will be different.',
    },
    remember: [
      'Decide a monthly “fun money” amount when your allowance or pay arrives, and stick to it.',
      'It’s okay to say: “I’m on a budget this month, can we do something cheaper?” Most friends understand.',
      'Suggest low-cost plans: potluck, picnic, campus events, study sessions with snacks.',
      'Don’t use BNPL or instalments just to keep up with a group plan.',
      'If money worries are affecting your studies or wellbeing, talk to someone you trust or your university’s counselling service.',
    ],
    mistakes: [
      'Saying yes to everything, then cutting back on food or transport later in the month.',
      'Splitting bills equally when you ordered much less, every single time.',
      'Comparing your spending to curated social media posts.',
      'Borrowing from friends to cover outings, then feeling stressed about paying them back.',
    ],
    tool: { label: 'Money Reality Check', to: '/reality-check', blurb: 'Before you say yes, see how a plan fits with the rest of your month.' },
    sources: [S.finEd, S.akpk, S.bnmConsumers],
  },
  // Long, researched articles. The text of each one is in src/data/articles/ and downloads when it is opened.
  {
    slug: 'first-payslip',
    title: 'Your First Payslip: Understanding Every Deduction',
    short: 'Why your bank balance is smaller than your offer letter.',
    category: 'Work & Income',
    intro: 'Basic, gross, net, EPF, SOCSO, EIS and PCB: what every line on a Malaysian payslip means, and how to spot a mistake.',
    keywords: 'salary wages basic gross net pay deduction allowance overtime epf kwsp socso perkeso eis pcb minimum wage internship first job slip gaji',
    tool: { label: 'Student Budget Calculator', to: '/tools#budget', blurb: 'Plan your month with net pay, not the number in your offer letter.' },
    updated: SITE.articlesCheckedOn,
    load: () => import('./articles/payslip'),
  },
  {
    slug: 'socso-and-eis',
    title: 'SOCSO and EIS Explained: What Protection Do Employees Get?',
    short: 'Two small payslip lines that matter on a bad day.',
    category: 'Work & Income',
    intro: 'What PERKESO’s SOCSO and EIS schemes cover, who pays what, what changed in 2026, and how to claim in time.',
    keywords: 'perkeso socso eis sip lindung 24 jam kerjaya job loss retrenchment retrenched accident injury invalidity claim job search allowance insurance',
    tool: { label: 'Goal Getter', to: '/goals', blurb: 'Set a target for an emergency fund, so a gap between jobs hurts less.' },
    updated: SITE.articlesCheckedOn,
    load: () => import('./articles/socso-eis'),
  },
  {
    slug: 'pcb-income-tax',
    title: 'PCB and Income Tax: Does a Student or Intern Need to Pay Tax?',
    short: 'What those three letters mean, and whether you owe anything.',
    category: 'Work & Income',
    intro: 'How income tax and PCB work in Malaysia, what counts as income, and when students and interns should file.',
    keywords: 'tax cukai lhdn hasil pcb mtd monthly tax deduction intern internship relief rebate filing e-filing be form mytax refund taxable income part-time',
    tool: { label: 'My Money Dashboard', to: '/dashboard', blurb: 'Track income from work and allowance in one place, privately in your browser.' },
    updated: SITE.articlesCheckedOn,
    load: () => import('./articles/student-tax'),
  },
  {
    slug: 'scholarships-and-aid',
    title: 'Scholarships, Bursaries and Financial Aid: Understanding Your Options',
    short: 'Free money, borrowed money, or money with strings?',
    category: 'Lifestyle',
    intro: 'How scholarships, bursaries, grants and education loans differ, and what to check before you sign.',
    keywords: 'scholarship bursary grant loan ptptn jpa biasiswa pinjaman financial aid sponsor bond ujrah repayment cgpa university fees ekasih',
    tool: { label: 'Goal Getter', to: '/goals', blurb: 'Work out how much to put aside for the part your funding does not cover.' },
    updated: SITE.articlesCheckedOn,
    load: () => import('./articles/scholarships'),
  },
  {
    slug: 'renting-first-room',
    title: 'Renting Your First Room: Deposits, Agreements and Hidden Costs',
    short: 'Why a RM600 room can cost over RM2,000 to move into.',
    category: 'Lifestyle',
    intro: 'What you pay upfront, what a tenancy agreement should say, and how to keep your deposit safe.',
    keywords: 'rent rental room hostel tenant tenancy landlord deposit security utility stamp duty agreement roommate housemate rumah sewa agent scam accommodation',
    tool: { label: 'Student Budget Calculator', to: '/tools#budget', blurb: 'See if the rent fits before you fall in love with the room.' },
    updated: SITE.articlesCheckedOn,
    load: () => import('./articles/first-room'),
  },
  {
    slug: 'insurance-and-takaful',
    title: 'Insurance and Takaful: What Should Young Adults Understand?',
    short: 'Decode the medical card before you sign for one.',
    category: 'Financial Basics',
    intro: 'What insurance and takaful do, how they differ, and the words that decide whether a claim gets paid.',
    keywords: 'insurance takaful medical card life personal accident premium contribution deductible co-payment exclusion waiting period policy claim agent',
    tool: { label: 'Goal Getter', to: '/goals', blurb: 'Build a small fund that could cover a deductible or co-payment.' },
    updated: SITE.articlesCheckedOn,
    load: () => import('./articles/insurance-takaful'),
  },
  {
    slug: 'e-wallets',
    title: 'E-Wallets Explained: How Digital Payments Actually Work',
    short: 'Where your balance sits, and what to do when a scan fails.',
    category: 'Financial Basics',
    intro: 'What happens when you scan to pay, how your balance is protected, and what to do when a payment goes wrong.',
    keywords: 'e-wallet ewallet wallet duitnow qr touch n go tng grabpay e-money digital payment cashless debit card transfer failed transaction refund otp limit',
    tool: { label: 'Subscription Cost Calculator', to: '/tools#subscriptions', blurb: 'Find the small automatic payments hiding in your wallet.' },
    updated: SITE.articlesCheckedOn,
    load: () => import('./articles/e-wallets'),
  },
  {
    slug: 'foreign-exchange',
    title: 'Foreign Currency Exchange: Understanding Rates Before Travelling',
    short: 'Buy rate, sell rate and the button that costs you extra.',
    category: 'Financial Basics',
    intro: 'How exchange rates work, what cards really charge overseas, and how to plan travel money in ringgit.',
    keywords: 'currency exchange rate forex money changer travel overseas singapore dollar yen usd thai baht holiday trip dcc dynamic currency conversion foreign transaction fee atm',
    tool: { label: 'Goal Getter', to: '/goals', blurb: 'Set a travel target and see how much to save each month.' },
    updated: SITE.articlesCheckedOn,
    load: () => import('./articles/foreign-exchange'),
  },
  {
    slug: 'side-hustle-pricing',
    title: 'Starting a Side Hustle: How to Price Your Skills and Services',
    short: 'Stop charging RM20 for six hours of work.',
    category: 'Work & Income',
    intro: 'A simple way to price photography, design, editing or tutoring, so your side hustle pays you properly.',
    keywords: 'side hustle price pricing freelance photography graphic design video editing tutoring tuition rate quote invoice deposit client business part-time',
    tool: { label: 'My Money Dashboard', to: '/dashboard', blurb: 'Log side hustle income and see what a slow month does to your budget.' },
    updated: SITE.articlesCheckedOn,
    load: () => import('./articles/side-hustle'),
  },
  {
    slug: 'freelancing-malaysia',
    title: 'Freelancing in Malaysia: Income Records, Tax and Financial Responsibilities',
    short: 'You are the worker, the boss and the accounts department.',
    category: 'Work & Income',
    intro: 'Records, receipts, Form B, SSM and protection: the money admin behind freelance work in Malaysia.',
    keywords: 'freelance freelancer self-employed gig ssm business registration tax form b lhdn invoice receipt bookkeeping expenses content creator influencer records',
    tool: { label: 'My Money Dashboard', to: '/dashboard', blurb: 'Start with a simple monthly view of money in and money out.' },
    updated: SITE.articlesCheckedOn,
    load: () => import('./articles/freelancing'),
  },
  {
    slug: 'marketplace-rights',
    title: 'Financial Scams in Online Marketplaces: Understanding Your Consumer Rights',
    short: 'The parcel is wrong and the seller is gone. Now what?',
    category: 'Scams',
    intro: 'Fake listings, refunds, evidence and complaints: what to do when an online purchase goes wrong in Malaysia.',
    keywords: 'online shopping marketplace shopee lazada carousell seller fake listing refund return consumer rights kpdn tribunal ttpm complaint scam buyer protection 997',
    tool: { label: 'Spot the Scam', to: '/challenges#spot-the-scam', blurb: 'Practise telling a scam message from a normal one.' },
    updated: SITE.articlesCheckedOn,
    load: () => import('./articles/marketplace-rights'),
  },
  // guides added January 2027
  {
    slug: 'ccris-and-ctos',
    title: 'CCRIS and CTOS Explained: Does Your Financial Record Matter?',
    short: 'What banks can see about you, and how to check it yourself.',
    category: 'Credit',
    intro: 'What CCRIS and CTOS are, how a late payment shows up, who can see it, and how to fix a mistake.',
    keywords: 'ccris ctos credit report score blacklist blacklisted eccris experian credit bureau bank loan rejected arrears history',
    tool: { label: 'Money Reality Check', to: '/reality-check', blurb: 'Thinking of a new instalment? See what it does to your month first.' },
    updated: SITE.newArticlesCheckedOn,
    load: () => import('./articles/ccris-and-ctos'),
  },
  {
    slug: 'paying-off-debt',
    title: 'Paying Off Debt: Why the Minimum Payment Takes So Long',
    short: 'See what the minimum really costs, then build a way out.',
    category: 'Credit',
    intro: 'How interest grows on a card balance, what happens when you pay only the minimum, and two simple ways to clear debt.',
    keywords: 'debt minimum payment credit card interest balance snowball avalanche akpk dmp debt management repay late payment owe',
    tool: { label: 'My Money Dashboard', to: '/dashboard', blurb: 'Find out how much you could really put towards a debt each month.' },
    updated: SITE.newArticlesCheckedOn,
    load: () => import('./articles/paying-off-debt'),
  },
  {
    slug: 'ptptn-repayment',
    title: 'PTPTN Repayment: What Happens After You Graduate?',
    short: 'When it starts, how the 1% works, and what to do on a low salary.',
    category: 'Credit',
    intro: 'When PTPTN repayment starts, how your monthly amount is worked out, and the help available for 2027.',
    keywords: 'ptptn repayment loan graduate ujrah discount defer postpone rm50 restructure first class exemption ccris salary deduction direct debit',
    tool: { label: 'Money Forecast', to: '/forecast', blurb: 'Add the repayment to your month and see if your money still lasts.' },
    updated: SITE.newArticlesCheckedOn,
    load: () => import('./articles/ptptn-repayment'),
  },
  {
    slug: 'first-car-costs',
    title: 'Your First Car: The Real Cost Beyond the Price Tag',
    short: 'The loan is only part of it. Add up the whole month first.',
    category: 'Spending',
    intro: 'Fuel, tolls, parking, insurance, road tax and servicing: what a first car really costs each month.',
    keywords: 'car kereta first car cost petrol toll parking insurance road tax roadtax ncd service maintenance perodua bezza myvi used car motorcycle',
    tool: { label: 'Money Reality Check', to: '/reality-check', blurb: 'Put the full monthly cost in and see what is left of your pay.' },
    updated: SITE.newArticlesCheckedOn,
    load: () => import('./articles/first-car-costs'),
  },
  {
    slug: 'car-loans-hire-purchase',
    title: 'Car Loans in Malaysia: How Hire Purchase Works',
    short: 'Flat rates, effective rates and the new rules from 2026.',
    category: 'Credit',
    intro: 'Who owns the car while you pay, why a “3%” loan can really cost about 5.5%, and what changed in June 2026.',
    keywords: 'car loan hire purchase hp flat rate effective interest rate eir rule of 78 reducing balance early settlement repossess kereta tarik deposit tenure',
    tool: { label: 'Instalment calculator', to: '/tools#instalment', blurb: 'Split a price into monthly payments and see the total you repay.' },
    updated: SITE.newArticlesCheckedOn,
    load: () => import('./articles/car-loans-hire-purchase'),
  },
  {
    slug: 'inflation-explained',
    title: 'Inflation Explained: Why RM50 Buys Less Than It Used To',
    short: 'What the official number means, and why your lunch feels worse.',
    category: 'Financial Basics',
    intro: 'What inflation is, how Malaysia measures it, and what it does to your cash, your savings and your pay rise.',
    keywords: 'inflation cpi price prices rising cost of living dosm purchasing power expensive nasi lemak real return pay rise',
    tool: { label: 'My Money Dashboard', to: '/dashboard', blurb: 'Compare this month’s food and transport with last month’s.' },
    updated: SITE.newArticlesCheckedOn,
    load: () => import('./articles/inflation-explained'),
  },
  {
    slug: 'compound-interest',
    title: 'Compound Interest: How Small Amounts Grow Over Time',
    short: 'Why starting early can beat starting big.',
    category: 'Investing',
    intro: 'How growth can earn its own growth, why time matters so much, and what can slow it down.',
    keywords: 'compound compounding interest dividend growth time early monthly rule of 72 epf asb savings calculator return',
    tool: { label: 'Goal Getter', to: '/goals', blurb: 'Turn “I should save” into an amount for each week or month.' },
    updated: SITE.newArticlesCheckedOn,
    load: () => import('./articles/compound-interest'),
  },
  {
    slug: 'investing-and-risk',
    title: 'Investing for Beginners: Understand Risk Before Returns',
    short: 'What you can lose comes before what you can earn.',
    category: 'Investing',
    intro: 'What investing is, the kinds of risk you take, and how to tell whether you are ready to begin.',
    keywords: 'invest investing investment risk return unit trust etf shares stocks bursa robo beginner risk appetite cooling off volatility crypto',
    extraDisclaimer: 'This guide explains how investing works. It does not recommend any product, and it is not financial advice.',
    tool: { label: 'Goal Getter', to: '/goals', blurb: 'Build your cushion first. Set an amount and a date.' },
    updated: SITE.newArticlesCheckedOn,
    load: () => import('./articles/investing-and-risk'),
  },
  {
    slug: 'diversification',
    title: 'Diversification: Don’t Put All Your Money in One Place',
    short: 'Ten eggs, one basket, and what happens when it falls.',
    category: 'Investing',
    intro: 'How spreading your money limits the damage from one bad choice, and what it cannot protect you from.',
    keywords: 'diversification diversify spread risk portfolio eggs basket etf index fund balanced shares one company mix',
    extraDisclaimer: 'This guide explains an idea. It does not recommend any product or mix, and it is not financial advice.',
    tool: { label: 'Money IQ', to: '/quiz', blurb: 'Test what you know about money, with the “why” behind each answer.' },
    updated: SITE.newArticlesCheckedOn,
    load: () => import('./articles/diversification'),
  },
  {
    slug: 'asb-asm-fixed-deposit',
    title: 'ASB, ASM and Fixed Deposits: What’s the Difference?',
    short: 'Who can join, what they paid, and what each one promises.',
    category: 'Investing',
    intro: 'Three places Malaysians often put money, side by side: eligibility, returns, protection and getting your money out.',
    keywords: 'asb asm asnb amanah saham bumiputera malaysia fixed deposit fd unit trust sen per unit distribution dividend pidm maybank rate eligibility',
    extraDisclaimer: 'We compare how these products work. We do not recommend one, and past distributions do not tell you what the next one will be.',
    tool: { label: 'Goal Getter', to: '/goals', blurb: 'Work out how much to put aside each month for your goal.' },
    updated: SITE.newArticlesCheckedOn,
    load: () => import('./articles/asb-asm-fixed-deposit'),
  },
  {
    slug: 'where-to-keep-savings',
    title: 'Where to Keep Your Savings: Accounts, E-Wallets and PIDM',
    short: 'You have saved it. Now give it a safe home.',
    category: 'Saving',
    intro: 'Which place suits which money, what PIDM protects, and what it does not cover.',
    keywords: 'savings account bank pidm protected deposit insurance rm250000 e-wallet digital bank basic savings account where keep money safe',
    tool: { label: 'Goal Getter', to: '/goals', blurb: 'Give each pot a target and a date.' },
    updated: SITE.newArticlesCheckedOn,
    load: () => import('./articles/where-to-keep-savings'),
  },
  {
    slug: 'monthly-budget',
    title: 'Moving Out: A Realistic Monthly Budget for Living on Your Own',
    short: 'After the deposit, what does an ordinary month cost?',
    category: 'Spending',
    intro: 'Food, transport, bills and all the small things: how to plan an ordinary month, with Malaysian city estimates.',
    keywords: 'budget monthly living expenses moving out cost of living belanjawanku city klang valley johor penang kuching kota kinabalu food transport groceries hostel',
    tool: { label: 'My Money Dashboard', to: '/dashboard', blurb: 'Type in your real month and see where the money goes.' },
    updated: SITE.newArticlesCheckedOn,
    load: () => import('./articles/monthly-budget'),
  },
  {
    slug: 'discounts-and-sales',
    title: 'Sales and Discounts: How Offers Influence What You Spend',
    short: 'Was it a good price, or a good story about a price?',
    category: 'Spending',
    intro: 'The tricks behind countdowns, free shipping and “70% off”, plus what Malaysian rules say about sales.',
    keywords: 'sale discount 11.11 12.12 voucher free shipping flash sale countdown shopee lazada tiktok shop impulse cheap sale kpdn misleading price anchoring',
    tool: { label: 'Money Reality Check', to: '/reality-check', blurb: 'About to check out? Ask it what the purchase does to your month.' },
    updated: SITE.newArticlesCheckedOn,
    load: () => import('./articles/discounts-and-sales'),
  },
  {
    slug: 'lending-and-guarantors',
    title: 'Lending to Friends and Being a Guarantor: Know Before You Say Yes',
    short: 'Two kind favours that can cost much more than you expect.',
    category: 'Lifestyle',
    intro: 'How to lend, or refuse, without losing a friend, and what you really promise when you sign as a guarantor.',
    keywords: 'lend borrow money friend family guarantor penjamin loan sign boundaries say no iou utang hutang social guarantor bankrupt',
    tool: { label: 'What Would You Do?', to: '/scenarios', blurb: 'Practise more money decisions with friends and family.' },
    updated: SITE.newArticlesCheckedOn,
    load: () => import('./articles/lending-and-guarantors'),
  },
  {
    slug: 'investment-scams',
    title: 'Investment Scams: Red Flags Every Young Investor Should Know',
    short: '“Guaranteed 10% a month” is not an opportunity.',
    category: 'Scams',
    intro: 'How investment scams work, the questions that expose them, and how to check a company with the Securities Commission.',
    keywords: 'investment scam ponzi pelaburan scheme telegram guaranteed return clone firm alert list securities commission crypto usdt forex passive income fake platform',
    tool: { label: 'Scam Shield', to: '/scam-shield', blurb: 'Paste a suspicious message or link and see which warning signs it has.' },
    updated: SITE.newArticlesCheckedOn,
    load: () => import('./articles/investment-scams'),
  },
  {
    slug: 'money-mules',
    title: 'Money Mules: Why You Should Never Lend Your Bank Account',
    short: 'Easy RM300 for a week? It can come with a court date.',
    category: 'Scams',
    intro: 'How students get pulled into moving stolen money, what the law says since October 2024, and what to do if it is already happening.',
    keywords: 'money mule akaun keldai rent bank account atm card transfer job commission penal code 424 student arrested frozen account laundering',
    tool: { label: 'Check a Message', to: '/scam-shield/message', blurb: 'Got a strange “easy job” offer? Paste it and check the warning signs.' },
    updated: SITE.newArticlesCheckedOn,
    load: () => import('./articles/money-mules'),
  },
  {
    slug: 'first-job-offer',
    title: 'Your First Job Offer: Contract, Benefits and What to Ask',
    short: 'Read past the salary before you sign.',
    category: 'Work & Income',
    intro: 'What a job contract should say, the minimum the Employment Act gives you, and how to compare two offers fairly.',
    keywords: 'job offer letter contract employment act probation notice period bonus benefits annual leave overtime negotiate salary fresh graduate bond resign',
    tool: { label: 'Money Forecast', to: '/forecast', blurb: 'See whether the take-home pay would last the whole month.' },
    updated: SITE.newArticlesCheckedOn,
    load: () => import('./articles/first-job-offer'),
  },
  // end of guides added January 2027
  // second set of guides, added 2 January 2027. Each one cites its sources in APA style.
  {
    slug: 'debit-vs-credit-cards',
    title: 'Debit vs Credit Cards: Same Plastic, Very Different Money',
    short: 'Whose money are you tapping with?',
    category: 'Financial Basics',
    intro: 'Two cards that look the same and work very differently: what happens when you tap, what each one costs, and when to use which.',
    keywords: 'debit card credit card difference visa mastercard tap paywave annual fee interest 18% overseas block lost card',
    tool: { label: 'Money Reality Check', to: '/reality-check', blurb: 'Before you tap, see what the purchase does to your month.' },
    added: true,
    updated: SITE.newArticlesCheckedOn,
    load: () => import('./articles/debit-vs-credit-cards'),
  },
  {
    slug: 'duitnow-explained',
    title: 'DuitNow Explained: Sending Money in Seconds',
    short: 'How it works, and what to do about a wrong transfer.',
    category: 'Financial Basics',
    intro: 'What a DuitNow ID is, what happens in the three seconds after you press send, and how to handle a mistake or a trick.',
    keywords: 'duitnow id qr transfer request wrong account mistaken transfer paynet instant transfer limit phone number',
    tool: { label: 'Scam Shield', to: '/scam-shield', blurb: 'Got a strange payment message? Paste it and check the warning signs.' },
    added: true,
    updated: SITE.newArticlesCheckedOn,
    load: () => import('./articles/duitnow-explained'),
  },
  {
    slug: 'personal-loans-moneylenders',
    title: 'Personal Loans and Licensed Moneylenders: The Real Cost',
    short: 'Look past “only RM106 a month”.',
    category: 'Credit',
    intro: 'What a loan really costs, why a flat rate looks cheaper than it is, and how to tell a licensed moneylender from an Ah Long.',
    keywords: 'personal loan moneylender ah long pinjaman flat rate effective rate loan calculator tenure illegal lender interest akpk',
    tool: { label: 'Money Forecast', to: '/forecast', blurb: 'Add the repayment to your month and see if your money still lasts.' },
    extraDisclaimer: 'This guide does not tell you whether you would be approved for a loan or whether you should take one.',
    added: true,
    updated: SITE.newArticlesCheckedOn,
    load: () => import('./articles/personal-loans-moneylenders'),
  },
  {
    slug: 'banking-fees',
    title: 'Banking Fees Nobody Tells You About',
    short: 'Small charges, and how to avoid them.',
    category: 'Financial Basics',
    intro: 'Card fees, ATM fees, overseas fees and quiet little charges: what they are, and how a student can skip most of them.',
    keywords: 'bank charges atm fee rm1 annual card fee maintenance fee basic savings account overseas withdrawal interbank',
    tool: { label: 'My Money Dashboard', to: '/dashboard', blurb: 'Log your fees as their own category and see what they add up to.' },
    added: true,
    updated: SITE.newArticlesCheckedOn,
    load: () => import('./articles/banking-fees'),
  },
  {
    slug: 'splitting-bills',
    title: 'Splitting Bills Without Making It Awkward',
    short: 'Fair shares, SST and getting paid back.',
    category: 'Lifestyle',
    intro: 'Four fair ways to split a bill, what to say when you are on a budget, and how to ask for your money back without drama.',
    keywords: 'split bill friends dinner share restaurant sst service charge group trip owe money back calculator',
    tool: { label: 'Student Budget Calculator', to: '/tools#budget', blurb: 'Find out how much you have for eating out this month.' },
    added: true,
    updated: SITE.newArticlesCheckedOn,
    load: () => import('./articles/splitting-bills'),
  },
  {
    slug: 'cost-per-use',
    title: 'Cost Per Use: Is It Worth the Price?',
    short: 'A simple sum for clothes, gadgets and gym memberships.',
    category: 'Spending',
    intro: 'How to work out what something costs each time you use it, and the ways your brain will try to cheat.',
    keywords: 'cost per use cost per wear quality cheap expensive worth it buy less fast fashion gadget gym membership value',
    tool: { label: 'Money Reality Check', to: '/reality-check', blurb: 'It may be good value. Now see if it fits your month.' },
    added: true,
    updated: SITE.newArticlesCheckedOn,
    load: () => import('./articles/cost-per-use'),
  },
  {
    slug: 'refunds-and-returns',
    title: 'Refunds, Returns and Exchanges: What Are Your Rights?',
    short: '“No refund” signs don’t always win.',
    category: 'Spending',
    intro: 'When Malaysian law gives you a repair, replacement or refund, when it is only shop policy, and how to ask.',
    keywords: 'refund return exchange no refund sign consumer protection act kpdn tribunal warranty faulty goods store credit repair',
    tool: { label: 'Scam Shield', to: '/scam-shield', blurb: 'Worried that a shop or message is fake? Check it here.' },
    extraDisclaimer: 'This guide is general information about consumer law. It is not legal advice.',
    added: true,
    updated: SITE.newArticlesCheckedOn,
    load: () => import('./articles/refunds-and-returns'),
  },
  {
    slug: 'student-travel-budget',
    title: 'Travelling on a Student Budget',
    short: 'The ticket is RM99. The trip isn’t.',
    category: 'Lifestyle',
    intro: 'How to price a whole trip, spend less abroad, and know what you can ask for when a flight is late.',
    keywords: 'travel trip holiday budget flight delay refund travel insurance hostel cheap semester break overseas card exchange',
    tool: { label: 'Goal Getter', to: '/goals', blurb: 'Set your trip as a goal and see how much to save each month.' },
    added: true,
    updated: SITE.newArticlesCheckedOn,
    load: () => import('./articles/student-travel-budget'),
  },
  {
    slug: 'reits-explained',
    title: 'What Are REITs? Owning a Tiny Piece of a Mall',
    short: 'How property funds earn, pay and fall.',
    category: 'Investing',
    intro: 'What a REIT is, how the rent reaches you, and why a good payment can still come with a loss.',
    keywords: 'reit real estate investment trust property mall rent dividend yield nav gearing bursa units',
    tool: { label: 'Money IQ', to: '/quiz', blurb: 'Test what you know about money, with the “why” behind each answer.' },
    extraDisclaimer: 'This guide explains how things work. It does not recommend any product, fund or company, and investments can lose money.',
    added: true,
    updated: SITE.newArticlesCheckedOn,
    load: () => import('./articles/reits-explained'),
  },
  {
    slug: 'investment-fees',
    title: 'Investment Fees Explained: The Small % That Isn’t Small',
    short: 'What you pay, where it hides and what it costs.',
    category: 'Investing',
    intro: 'Sales charges, yearly fees and expense ratios, with a calculator that shows what a small percentage does over 20 years.',
    keywords: 'investment fee sales charge management fee trustee fee expense ratio mer ter fund cost unit trust calculator',
    tool: { label: 'Goal Getter', to: '/goals', blurb: 'Turn “I should save” into an amount for each month.' },
    extraDisclaimer: 'This guide explains how things work. It does not recommend any product, fund or company, and investments can lose money.',
    added: true,
    updated: SITE.newArticlesCheckedOn,
    load: () => import('./articles/investment-fees'),
  },
  {
    slug: 'bonds-and-sukuk',
    title: 'Bonds and Sukuk Explained',
    short: 'Lending to giants, and the Islamic alternative.',
    category: 'Investing',
    intro: 'What a bond is, how sukuk are different, and why prices fall when interest rates rise.',
    keywords: 'bond bonds sukuk coupon maturity interest rates fixed income shariah islamic ijarah retail bond default',
    tool: { label: 'Money IQ', to: '/quiz', blurb: 'Test what you know about money, with the “why” behind each answer.' },
    extraDisclaimer: 'This guide explains how things work. It does not recommend any product, fund or company, and investments can lose money.',
    added: true,
    updated: SITE.newArticlesCheckedOn,
    load: () => import('./articles/bonds-and-sukuk'),
  },
  {
    slug: 'robo-advisors',
    title: 'Robo-Advisors Explained: Who’s Really Managing Your Money?',
    short: 'What the app does, costs and doesn’t know.',
    category: 'Investing',
    intro: 'How a robo-advisor picks a portfolio, who is responsible for it, and why a minimum fee matters with a small balance.',
    keywords: 'robo advisor roboadvisor digital investment management stashaway wahed app algorithm portfolio etf licence securities commission',
    tool: { label: 'Goal Getter', to: '/goals', blurb: 'Build your cushion first. Set an amount and a date.' },
    extraDisclaimer: 'This guide explains how things work. It does not recommend any product, fund or company, and investments can lose money.',
    added: true,
    updated: SITE.newArticlesCheckedOn,
    load: () => import('./articles/robo-advisors'),
  },
  {
    slug: 'part-time-jobs',
    title: 'Part-Time Jobs: Hourly Pay, Overtime and Rest Days',
    short: 'Yes, part-timers have rights.',
    category: 'Work & Income',
    intro: 'The minimum hourly pay, how extra hours are paid, and the leave that part-time employees get by law.',
    keywords: 'part time job hourly pay overtime rest day public holiday minimum wage cafe retail student work shift jtksm',
    tool: { label: 'My Money Dashboard', to: '/dashboard', blurb: 'Track what you earn from shifts in one place, privately in your browser.' },
    extraDisclaimer: 'This guide is general information about employment law. It is not legal advice.',
    added: true,
    updated: SITE.newArticlesCheckedOn,
    load: () => import('./articles/part-time-jobs'),
  },
  {
    slug: 'freelance-invoices',
    title: 'Freelance Payments: Invoice Clients and Get Paid Properly',
    short: 'Quote, deposit, invoice, done.',
    category: 'Work & Income',
    intro: 'How to write a quote and an invoice, why a deposit matters, and what to do when a client goes quiet.',
    keywords: 'invoice client late payment deposit quotation freelance gig workers act small claims court e-invoice getting paid',
    tool: { label: 'My Money Dashboard', to: '/dashboard', blurb: 'Log each payment as it arrives, and see who still owes you.' },
    extraDisclaimer: 'This guide is general information about getting paid. It is not legal or tax advice.',
    added: true,
    updated: SITE.newArticlesCheckedOn,
    load: () => import('./articles/freelance-invoices'),
  },
  {
    slug: 'salary-negotiation',
    title: 'Salary Negotiation for Fresh Graduates',
    short: 'Know your worth, then say it out loud.',
    category: 'Work & Income',
    intro: 'How to find a fair number, what to say when they ask for yours, and what to ask for when pay can’t move.',
    keywords: 'salary negotiation expected salary fresh graduate starting pay offer interview raise median graduate pay',
    tool: { label: 'Money Forecast', to: '/forecast', blurb: 'See how long each offer would last in a real month.' },
    added: true,
    updated: SITE.newArticlesCheckedOn,
    load: () => import('./articles/salary-negotiation'),
  },
  {
    slug: 'student-business',
    title: 'Starting a Small Business While Studying: The Money Side',
    short: 'Sales aren’t profit. Profit isn’t cash.',
    category: 'Work & Income',
    intro: 'Break-even, profit, cash flow and registration, explained with a tray of brownies.',
    keywords: 'small business student startup bazaar break even profit cash flow margin ssm register selling food stall',
    tool: { label: 'My Money Dashboard', to: '/dashboard', blurb: 'Keep business money visible, separate from your allowance.' },
    added: true,
    updated: SITE.newArticlesCheckedOn,
    load: () => import('./articles/student-business'),
  },
  {
    slug: 'pidm-explained',
    title: 'PIDM Explained: Is Your Bank Money Protected?',
    short: 'RM250,000, and what it doesn’t cover.',
    category: 'Saving',
    intro: 'What happens to your savings if a bank fails, how the limit is counted, and what PIDM does not protect.',
    keywords: 'pidm deposit insurance bank fail bankrupt 250000 protected savings fixed deposit limit member bank',
    tool: { label: 'Goal Getter', to: '/goals', blurb: 'Work out how much to put aside each month for your goal.' },
    added: true,
    updated: SITE.newArticlesCheckedOn,
    load: () => import('./articles/pidm-explained'),
  },
  {
    slug: 'hospital-bills',
    title: 'Medical Bills 101: What Happens When You Need a Hospital?',
    short: 'Government, private, deposits and guarantee letters.',
    category: 'Financial Basics',
    intro: 'What a hospital visit costs, how a private bill works, and what to do if you can’t pay.',
    keywords: 'hospital bill medical cost government private ward deposit guarantee letter emergency clinic itemised bill surgery admission',
    tool: { label: 'Goal Getter', to: '/goals', blurb: 'Build a small fund for medical surprises.' },
    extraDisclaimer: 'This guide is about money. It is not medical advice. In an emergency, call 999.',
    added: true,
    updated: SITE.newArticlesCheckedOn,
    load: () => import('./articles/hospital-bills'),
  },
  {
    slug: 'identity-theft',
    title: 'Financial Identity Theft: When Someone Becomes You',
    short: 'Spot it early and fix it in order.',
    category: 'Scams',
    intro: 'How someone can borrow in your name, the signs to look for, and what to do in the first 24 hours.',
    keywords: 'identity theft stolen mykad ic lost sim swap loan in my name data leak credit report phishing impersonation',
    tool: { label: 'Scam Shield', to: '/scam-shield', blurb: 'Got a form or message that asks for too much? Check it.' },
    added: true,
    updated: SITE.newArticlesCheckedOn,
    load: () => import('./articles/identity-theft'),
  },
  {
    slug: 'financial-paperwork',
    title: 'Your Financial Paperwork Starter Kit',
    short: 'What to keep, for how long, and where.',
    category: 'Financial Basics',
    intro: 'The documents every young adult should understand, how long to keep them, and what to check before you sign.',
    keywords: 'documents paperwork payslip contract ea form keep records tax receipts epf nomination wasi will filing tenancy sign',
    tool: { label: 'My Money Dashboard', to: '/dashboard', blurb: 'Put the numbers from your payslip to work in a monthly view.' },
    added: true,
    updated: SITE.newArticlesCheckedOn,
    load: () => import('./articles/financial-paperwork'),
  },
]

/** Related topics shown at the bottom of each topic page. */
export const RELATED: Record<TopicSlug, TopicSlug[]> = {
  'epf-i-simpan': ['emergency-funds', 'subscriptions', 'social-spending'],
  'budi95-petrol': ['social-spending', 'emergency-funds', 'subscriptions'],
  'credit-cards': ['buy-now-pay-later', 'concert-instalments', 'emergency-funds'],
  'buy-now-pay-later': ['credit-cards', 'concert-instalments', 'social-spending'],
  'concert-instalments': ['buy-now-pay-later', 'social-spending', 'credit-cards'],
  'internship-scams': ['emergency-funds', 'credit-cards', 'subscriptions'],
  subscriptions: ['social-spending', 'buy-now-pay-later', 'emergency-funds'],
  'emergency-funds': ['epf-i-simpan', 'social-spending', 'internship-scams'],
  'social-spending': ['concert-instalments', 'buy-now-pay-later', 'emergency-funds'],
  'first-payslip': ['socso-and-eis', 'pcb-income-tax', 'epf-i-simpan'],
  'socso-and-eis': ['first-payslip', 'insurance-and-takaful', 'emergency-funds'],
  'pcb-income-tax': ['first-payslip', 'freelancing-malaysia', 'scholarships-and-aid'],
  'scholarships-and-aid': ['pcb-income-tax', 'internship-scams', 'renting-first-room'],
  'renting-first-room': ['emergency-funds', 'marketplace-rights', 'scholarships-and-aid'],
  'insurance-and-takaful': ['socso-and-eis', 'emergency-funds', 'first-payslip'],
  'e-wallets': ['foreign-exchange', 'marketplace-rights', 'credit-cards'],
  'foreign-exchange': ['e-wallets', 'credit-cards', 'social-spending'],
  'side-hustle-pricing': ['freelancing-malaysia', 'pcb-income-tax', 'emergency-funds'],
  'freelancing-malaysia': ['side-hustle-pricing', 'pcb-income-tax', 'socso-and-eis'],
  'marketplace-rights': ['internship-scams', 'e-wallets', 'renting-first-room'],
  'ccris-and-ctos': ['paying-off-debt', 'ptptn-repayment', 'credit-cards'],
  'paying-off-debt': ['credit-cards', 'ccris-and-ctos', 'buy-now-pay-later'],
  'ptptn-repayment': ['ccris-and-ctos', 'first-job-offer', 'scholarships-and-aid'],
  'first-car-costs': ['car-loans-hire-purchase', 'budi95-petrol', 'insurance-and-takaful'],
  'car-loans-hire-purchase': ['first-car-costs', 'ccris-and-ctos', 'lending-and-guarantors'],
  'inflation-explained': ['compound-interest', 'where-to-keep-savings', 'monthly-budget'],
  'compound-interest': ['investing-and-risk', 'inflation-explained', 'epf-i-simpan'],
  'investing-and-risk': ['diversification', 'investment-scams', 'compound-interest'],
  'diversification': ['investing-and-risk', 'asb-asm-fixed-deposit', 'investment-scams'],
  'asb-asm-fixed-deposit': ['where-to-keep-savings', 'investing-and-risk', 'compound-interest'],
  'where-to-keep-savings': ['emergency-funds', 'e-wallets', 'asb-asm-fixed-deposit'],
  'monthly-budget': ['renting-first-room', 'discounts-and-sales', 'emergency-funds'],
  'discounts-and-sales': ['marketplace-rights', 'buy-now-pay-later', 'monthly-budget'],
  'lending-and-guarantors': ['social-spending', 'money-mules', 'car-loans-hire-purchase'],
  'investment-scams': ['money-mules', 'investing-and-risk', 'internship-scams'],
  'money-mules': ['investment-scams', 'internship-scams', 'lending-and-guarantors'],
  'first-job-offer': ['first-payslip', 'socso-and-eis', 'ptptn-repayment'],
  'debit-vs-credit-cards': ['credit-cards', 'banking-fees', 'duitnow-explained'],
  'duitnow-explained': ['e-wallets', 'money-mules', 'pidm-explained'],
  'personal-loans-moneylenders': ['paying-off-debt', 'ccris-and-ctos', 'car-loans-hire-purchase'],
  'banking-fees': ['debit-vs-credit-cards', 'where-to-keep-savings', 'e-wallets'],
  'splitting-bills': ['social-spending', 'lending-and-guarantors', 'monthly-budget'],
  'cost-per-use': ['discounts-and-sales', 'refunds-and-returns', 'subscriptions'],
  'refunds-and-returns': ['marketplace-rights', 'discounts-and-sales', 'cost-per-use'],
  'student-travel-budget': ['foreign-exchange', 'splitting-bills', 'discounts-and-sales'],
  'reits-explained': ['investing-and-risk', 'investment-fees', 'bonds-and-sukuk'],
  'investment-fees': ['investing-and-risk', 'robo-advisors', 'compound-interest'],
  'bonds-and-sukuk': ['diversification', 'asb-asm-fixed-deposit', 'reits-explained'],
  'robo-advisors': ['investment-fees', 'investing-and-risk', 'investment-scams'],
  'part-time-jobs': ['first-payslip', 'first-job-offer', 'socso-and-eis'],
  'freelance-invoices': ['freelancing-malaysia', 'side-hustle-pricing', 'student-business'],
  'salary-negotiation': ['first-job-offer', 'first-payslip', 'part-time-jobs'],
  'student-business': ['side-hustle-pricing', 'freelance-invoices', 'freelancing-malaysia'],
  'pidm-explained': ['where-to-keep-savings', 'asb-asm-fixed-deposit', 'banking-fees'],
  'hospital-bills': ['insurance-and-takaful', 'emergency-funds', 'socso-and-eis'],
  'identity-theft': ['ccris-and-ctos', 'money-mules', 'internship-scams'],
  'financial-paperwork': ['first-payslip', 'pcb-income-tax', 'renting-first-room'],
}

/** Topic categories, in display order, for the Decode Your Money filters. */
export const CATEGORIES = ['Saving', 'Spending', 'Credit', 'Investing', 'Scams', 'Lifestyle', 'Work & Income', 'Financial Basics'] as const

const frontText = (r: Reading) => [...r.simple, ...r.cards.flatMap(c => c.slice(1)), ...(r.steps?.items.flat() ?? [])]

/** Everything about a topic that the search boxes look through. */
export const topicText = (t: Topic) =>
  [t.category, t.intro, ...frontText(READING[t.slug]), ...(t.load ? [t.keywords] : [...t.remember, ...t.mistakes])].join(' ')

export const topicBySlug = (slug: string | undefined) => TOPICS.find(t => t.slug === slug)

export const GENERAL_DISCLAIMER = `${SITE.name} is an educational campaign, not a financial advisory service. Content is general information for learning only and is not personal financial, investment, tax or legal advice. Calculator results are estimates, examples are illustrative, and what really happens may differ. Rules, rates and prices can change, so always check official sources before making decisions.`
