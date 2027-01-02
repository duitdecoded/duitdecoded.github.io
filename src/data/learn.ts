import type { CATEGORIES, TopicSlug } from './topics'
import type { Lesson } from './lessons/types'

/** The four parts of every guide. */
export const PARTS = ['Learn', 'See it', 'Use it', 'Check'] as const
export const PART_NEXT = ['Next: see it in numbers', 'Next: use it in real life', 'Next: check yourself'] as const

export type Level = 'Beginner' | 'Step further'
/** How hard a guide is, and about how many minutes it takes. `npm test` checks the minutes against the words. */
export const LEARN: Record<TopicSlug, { level: Level; min: number; load: () => Promise<Lesson> }> = {
  'emergency-funds': { level: 'Beginner', min: 2, load: () => import('./lessons/money').then(m => m.EMERGENCY) },
  'epf-i-simpan': { level: 'Beginner', min: 4, load: () => import('./lessons/money').then(m => m.EPF) },
  subscriptions: { level: 'Beginner', min: 2, load: () => import('./lessons/money').then(m => m.SUBSCRIPTIONS) },
  'concert-instalments': { level: 'Beginner', min: 2, load: () => import('./lessons/money').then(m => m.CONCERT) },
  'budi95-petrol': { level: 'Beginner', min: 3, load: () => import('./lessons/money').then(m => m.PETROL) },
  'social-spending': { level: 'Beginner', min: 3, load: () => import('./lessons/money').then(m => m.SOCIAL) },
  'buy-now-pay-later': { level: 'Beginner', min: 3, load: () => import('./lessons/money').then(m => m.BNPL) },
  'credit-cards': { level: 'Beginner', min: 3, load: () => import('./lessons/money').then(m => m.CARDS) },
  'internship-scams': { level: 'Beginner', min: 3, load: () => import('./lessons/life').then(m => m.INTERNSHIP) },
  'marketplace-rights': { level: 'Beginner', min: 8, load: () => import('./lessons/life').then(m => m.MARKETPLACE) },
  'renting-first-room': { level: 'Beginner', min: 7, load: () => import('./lessons/life').then(m => m.RENTING) },
  'scholarships-and-aid': { level: 'Beginner', min: 7, load: () => import('./lessons/life').then(m => m.SCHOLARSHIPS) },
  'e-wallets': { level: 'Beginner', min: 7, load: () => import('./lessons/life').then(m => m.WALLETS) },
  'foreign-exchange': { level: 'Step further', min: 7, load: () => import('./lessons/life').then(m => m.EXCHANGE) },
  'insurance-and-takaful': { level: 'Step further', min: 7, load: () => import('./lessons/life').then(m => m.INSURANCE) },
  'first-payslip': { level: 'Beginner', min: 8, load: () => import('./lessons/work').then(m => m.PAYSLIP) },
  'socso-and-eis': { level: 'Step further', min: 7, load: () => import('./lessons/work').then(m => m.SOCSO) },
  'pcb-income-tax': { level: 'Step further', min: 8, load: () => import('./lessons/work').then(m => m.TAX) },
  'side-hustle-pricing': { level: 'Beginner', min: 8, load: () => import('./lessons/work').then(m => m.PRICING) },
  'freelancing-malaysia': { level: 'Step further', min: 8, load: () => import('./lessons/work').then(m => m.FREELANCING) },
  'ccris-and-ctos': { level: 'Beginner', min: 7, load: () => import('./lessons/borrowing').then(m => m.CCRIS) },
  'paying-off-debt': { level: 'Beginner', min: 7, load: () => import('./lessons/borrowing').then(m => m.DEBT) },
  'ptptn-repayment': { level: 'Beginner', min: 7, load: () => import('./lessons/borrowing').then(m => m.PTPTN) },
  'car-loans-hire-purchase': { level: 'Step further', min: 7, load: () => import('./lessons/borrowing').then(m => m.CARLOAN) },
  'lending-and-guarantors': { level: 'Beginner', min: 7, load: () => import('./lessons/borrowing').then(m => m.GUARANTOR) },
  'money-mules': { level: 'Beginner', min: 7, load: () => import('./lessons/borrowing').then(m => m.MULES) },
  'inflation-explained': { level: 'Beginner', min: 7, load: () => import('./lessons/investing').then(m => m.INFLATION) },
  'compound-interest': { level: 'Beginner', min: 7, load: () => import('./lessons/investing').then(m => m.COMPOUND) },
  'investing-and-risk': { level: 'Step further', min: 7, load: () => import('./lessons/investing').then(m => m.RISK) },
  'diversification': { level: 'Step further', min: 7, load: () => import('./lessons/investing').then(m => m.DIVERSIFY) },
  'asb-asm-fixed-deposit': { level: 'Beginner', min: 7, load: () => import('./lessons/investing').then(m => m.ASNB) },
  'investment-scams': { level: 'Beginner', min: 7, load: () => import('./lessons/investing').then(m => m.INVSCAM) },
  'first-car-costs': { level: 'Beginner', min: 7, load: () => import('./lessons/everyday').then(m => m.CAR) },
  'where-to-keep-savings': { level: 'Beginner', min: 7, load: () => import('./lessons/everyday').then(m => m.SAFE) },
  'monthly-budget': { level: 'Beginner', min: 7, load: () => import('./lessons/everyday').then(m => m.BUDGET) },
  'discounts-and-sales': { level: 'Beginner', min: 7, load: () => import('./lessons/everyday').then(m => m.SALES) },
  'first-job-offer': { level: 'Beginner', min: 7, load: () => import('./lessons/everyday').then(m => m.OFFER) },
  'debit-vs-credit-cards': { level: 'Beginner', min: 7, load: () => import('./lessons/banking').then(m => m.DEBIT_CREDIT) },
  'duitnow-explained': { level: 'Beginner', min: 7, load: () => import('./lessons/banking').then(m => m.DUITNOW) },
  'personal-loans-moneylenders': { level: 'Step further', min: 7, load: () => import('./lessons/banking').then(m => m.LOANS) },
  'banking-fees': { level: 'Beginner', min: 7, load: () => import('./lessons/banking').then(m => m.FEES) },
  'splitting-bills': { level: 'Beginner', min: 6, load: () => import('./lessons/daily').then(m => m.SPLIT) },
  'cost-per-use': { level: 'Beginner', min: 6, load: () => import('./lessons/daily').then(m => m.PER_USE) },
  'refunds-and-returns': { level: 'Beginner', min: 8, load: () => import('./lessons/daily').then(m => m.REFUNDS) },
  'student-travel-budget': { level: 'Beginner', min: 7, load: () => import('./lessons/daily').then(m => m.TRAVEL) },
  'reits-explained': { level: 'Step further', min: 7, load: () => import('./lessons/growing').then(m => m.REIT) },
  'investment-fees': { level: 'Step further', min: 6, load: () => import('./lessons/growing').then(m => m.INVEST_FEES) },
  'bonds-and-sukuk': { level: 'Step further', min: 7, load: () => import('./lessons/growing').then(m => m.BONDS) },
  'robo-advisors': { level: 'Step further', min: 7, load: () => import('./lessons/growing').then(m => m.ROBO) },
  'part-time-jobs': { level: 'Beginner', min: 7, load: () => import('./lessons/earning').then(m => m.PART_TIME) },
  'freelance-invoices': { level: 'Step further', min: 6, load: () => import('./lessons/earning').then(m => m.INVOICES) },
  'salary-negotiation': { level: 'Beginner', min: 6, load: () => import('./lessons/earning').then(m => m.NEGOTIATE) },
  'student-business': { level: 'Beginner', min: 6, load: () => import('./lessons/earning').then(m => m.BUSINESS) },
  'pidm-explained': { level: 'Beginner', min: 6, load: () => import('./lessons/banking').then(m => m.PIDM) },
  'hospital-bills': { level: 'Beginner', min: 6, load: () => import('./lessons/daily').then(m => m.HOSPITAL) },
  'identity-theft': { level: 'Beginner', min: 7, load: () => import('./lessons/banking').then(m => m.IDENTITY) },
  'financial-paperwork': { level: 'Beginner', min: 7, load: () => import('./lessons/daily').then(m => m.PAPERWORK) },
}

/** One line about each category, its picture, and its guides in an order that makes sense to read them in. */
export const SHELVES: { name: typeof CATEGORIES[number]; blurb: string; icon: string; guides: TopicSlug[] }[] = [
  { name: 'Spending', blurb: 'Where everyday money goes, and how to keep more of it.', icon: 'subscriptions', guides: ['subscriptions', 'monthly-budget', 'discounts-and-sales', 'budi95-petrol', 'concert-instalments', 'first-car-costs', 'cost-per-use', 'refunds-and-returns'] },
  { name: 'Saving', blurb: 'A cushion for now, then something for later.', icon: 'epf-i-simpan', guides: ['emergency-funds', 'where-to-keep-savings', 'epf-i-simpan', 'pidm-explained'] },
  { name: 'Credit', blurb: 'What borrowing really costs before you tap “pay later”.', icon: 'credit-cards', guides: ['buy-now-pay-later', 'credit-cards', 'paying-off-debt', 'ccris-and-ctos', 'ptptn-repayment', 'car-loans-hire-purchase', 'personal-loans-moneylenders'] },
  { name: 'Investing', blurb: 'How money grows, what can go wrong, and what to check first.', icon: 'compound-interest', guides: ['compound-interest', 'investing-and-risk', 'diversification', 'asb-asm-fixed-deposit', 'investment-fees', 'bonds-and-sukuk', 'reits-explained', 'robo-advisors'] },
  { name: 'Scams', blurb: 'Spot a trap early, and know what to do if it caught you.', icon: 'internship-scams', guides: ['internship-scams', 'investment-scams', 'money-mules', 'marketplace-rights', 'identity-theft'] },
  { name: 'Work & Income', blurb: 'From your first payslip to working for yourself.', icon: 'first-payslip', guides: ['first-job-offer', 'first-payslip', 'socso-and-eis', 'pcb-income-tax', 'side-hustle-pricing', 'freelancing-malaysia', 'part-time-jobs', 'salary-negotiation', 'freelance-invoices', 'student-business'] },
  { name: 'Lifestyle', blurb: 'Friends, funding your studies and a room of your own.', icon: 'renting-first-room', guides: ['social-spending', 'lending-and-guarantors', 'scholarships-and-aid', 'renting-first-room', 'splitting-bills', 'student-travel-budget'] },
  { name: 'Financial Basics', blurb: 'How paying, protecting and exchanging money works.', icon: 'e-wallets', guides: ['inflation-explained', 'e-wallets', 'insurance-and-takaful', 'foreign-exchange', 'debit-vs-credit-cards', 'duitnow-explained', 'banking-fees', 'hospital-bills', 'financial-paperwork'] },
]

/** A gentle first path through the library. */
export const START_HERE: TopicSlug[] = ['subscriptions', 'emergency-funds', 'buy-now-pay-later', 'internship-scams', 'first-payslip']
