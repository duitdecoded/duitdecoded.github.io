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
}

/** Topic categories, in display order, for the Decode Your Money filters. */
export const CATEGORIES = ['Saving', 'Spending', 'Credit', 'Scams', 'Lifestyle', 'Work & Income', 'Financial Basics'] as const

const frontText = (r: Reading) => [...r.simple, ...r.cards.flatMap(c => c.slice(1)), ...(r.steps?.items.flat() ?? [])]

/** Everything about a topic that the search boxes look through. */
export const topicText = (t: Topic) =>
  [t.category, t.intro, ...frontText(READING[t.slug]), ...(t.load ? [t.keywords] : [...t.remember, ...t.mistakes])].join(' ')

export const topicBySlug = (slug: string | undefined) => TOPICS.find(t => t.slug === slug)

export const GENERAL_DISCLAIMER = `${SITE.name} is an educational campaign, not a financial advisory service. Content is general information for learning only and is not personal financial, investment, tax or legal advice. Calculator results are estimates, examples are illustrative, and what really happens may differ. Rules, rates and prices can change, so always check official sources before making decisions.`
