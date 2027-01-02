import type { TopicSlug } from './topics'

export type TermGroup = 'Borrowing' | 'Saving' | 'Everyday money' | 'Scams & safety'
export interface Term {
  id: string
  term: string
  aka?: string
  group: TermGroup
  /** Plain-English meaning. General information only: no official rates or rules. */
  meaning: string
  /** Student example. Amounts are illustrative. */
  example: string
  topic?: TopicSlug
  source?: { label: string; url: string }
}

export const TERM_GROUPS: TermGroup[] = ['Borrowing', 'Saving', 'Everyday money', 'Scams & safety']

export const GLOSSARY: Term[] = [
  {
    id: 'apr', term: 'APR', aka: 'Annual Percentage Rate', group: 'Borrowing',
    meaning: 'The cost of borrowing money for a year, shown as a percentage. Providers can calculate and present it differently, so compare offers using the same measure and read the full terms.',
    example: 'Two phone instalment plans both say “easy monthly payments”. Checking the yearly rate and total repayment shows which one actually costs more.',
    topic: 'credit-cards',
  },
  {
    id: 'bnpl', term: 'BNPL', aka: 'Buy Now, Pay Later', group: 'Borrowing',
    meaning: 'A way to split a purchase into smaller payments over time. It’s still borrowing: you owe the full amount, and late payments can bring fees.',
    example: 'RM300 earphones split into 3 × RM100. You still owe RM300 in total, plus any fees.',
    topic: 'buy-now-pay-later',
  },
  {
    id: 'instalment', term: 'Instalment', group: 'Borrowing',
    meaning: 'One of several regular payments you make to pay off a purchase or loan.',
    example: 'A RM600 concert ticket paid as RM100 × 6 months means six instalments.',
    topic: 'concert-instalments',
  },
  {
    id: 'interest', term: 'Interest', group: 'Borrowing',
    meaning: 'The extra money you pay for borrowing, or the extra money you earn for saving or lending. It’s usually shown as a percentage.',
    example: 'If you carry a credit card balance instead of paying it in full, the bank may charge interest on what’s left.',
    topic: 'credit-cards',
  },
  {
    id: 'simple-interest', term: 'Simple interest', group: 'Saving',
    meaning: 'Interest calculated only on the original amount (the principal), not on interest you’ve already earned or owe.',
    example: 'Illustration: RM1,000 at 5% simple interest for 2 years earns RM50 + RM50 = RM100.',
    topic: 'compound-interest',
  },
  {
    id: 'compound-interest', term: 'Compound interest', group: 'Saving',
    meaning: 'Interest on the original amount and on interest already added. It helps savings grow faster over time, and makes unpaid debt grow faster too.',
    example: 'Illustration: RM1,000 at 5% a year compounded yearly becomes RM1,050 after year 1, then RM1,102.50 after year 2: RM2.50 more than simple interest.',
    topic: 'compound-interest',
  },
  {
    id: 'principal', term: 'Principal', group: 'Borrowing',
    meaning: 'The original amount you borrow or save, before any interest or fees.',
    example: 'Borrow RM2,000 for a laptop: the principal is RM2,000. Anything you pay above that is interest or fees.',
  },
  {
    id: 'credit-limit', term: 'Credit limit', group: 'Borrowing',
    meaning: 'The maximum amount a bank or provider lets you borrow on a credit card or credit line. It’s borrowed money, not income.',
    example: 'A RM2,000 limit doesn’t mean you have RM2,000 to spend. It means you could owe up to RM2,000.',
    topic: 'credit-cards',
  },
  {
    id: 'credit-utilisation', term: 'Credit utilisation', group: 'Borrowing',
    meaning: 'How much of your available credit you’re using, often shown as a percentage. Using a large share of your limit can be a sign of stretched finances.',
    example: 'Owing RM800 on a RM2,000 limit means you’re using 40% of your credit.',
    topic: 'credit-cards',
  },
  {
    id: 'minimum-payment', term: 'Minimum payment', group: 'Borrowing',
    meaning: 'The smallest amount you must pay on a credit card statement by the due date. Paying only this leaves a balance that can keep collecting interest.',
    example: 'Your statement says RM600 owed, minimum RM30. Paying RM30 avoids missing the payment, but RM570 is still owed.',
    topic: 'paying-off-debt',
  },
  {
    id: 'late-payment-charge', term: 'Late payment charge', group: 'Borrowing',
    meaning: 'A fee for paying after the due date. The amount depends on the provider’s terms.',
    example: 'Forgetting a BNPL due date during exam week can add a fee on top of the instalment.',
    topic: 'buy-now-pay-later',
  },
  {
    id: 'ccris', term: 'CCRIS', aka: 'Central Credit Reference Information System', group: 'Borrowing',
    meaning: 'A credit reporting system run by Bank Negara Malaysia that keeps records of people’s loans and repayments with financial institutions. Lenders can check it when you apply for credit.',
    example: 'Paying instalments on time now helps your credit history look healthier later, for example when you apply for a car loan after graduating.',
    topic: 'ccris-and-ctos',
    source: { label: 'Bank Negara Malaysia', url: 'https://www.bnm.gov.my/' },
  },
  {
    id: 'pds', term: 'Product Disclosure Sheet', aka: 'PDS', group: 'Borrowing',
    meaning: 'A summary document that explains a financial product’s key features, fees, charges and risks. Read it before you sign up.',
    example: 'Before applying for your first credit card, read the PDS for the annual fee, interest and late charges.',
    source: { label: 'Bank Negara Malaysia: financial consumers', url: 'https://www.bnm.gov.my/financial-consumers/' },
  },
  {
    id: 'epf', term: 'EPF', aka: 'KWSP, Employees Provident Fund', group: 'Saving',
    meaning: 'Malaysia’s retirement savings fund. Money usually goes in through your salary from you and your employer, and withdrawals follow EPF’s rules.',
    example: 'Your first part-time or full-time job with EPF contributions starts building your retirement savings.',
    topic: 'epf-i-simpan',
    source: { label: 'KWSP (EPF)', url: 'https://www.kwsp.gov.my/' },
  },
  {
    id: 'i-simpan', term: 'i-Simpan', group: 'Saving',
    meaning: 'An EPF option for voluntary contributions. It’s available to eligible Malaysian citizens and permanent residents who are registered EPF members and below 75 years old, subject to EPF terms and conditions.',
    example: 'Setting aside RM20 a month adds up to RM240 in contributions after a year, before any dividends.',
    topic: 'epf-i-simpan',
    source: { label: 'KWSP (EPF)', url: 'https://www.kwsp.gov.my/' },
  },
  {
    id: 'dividend', term: 'Dividend', group: 'Saving',
    meaning: 'A share of profits paid out. EPF declares a dividend on members’ savings each year, and the rate changes from year to year, so it isn’t guaranteed.',
    example: 'Don’t assume last year’s EPF dividend rate will repeat this year.',
    topic: 'epf-i-simpan',
  },
  {
    id: 'emergency-fund', term: 'Emergency fund', group: 'Saving',
    meaning: 'Money kept aside only for unexpected, important expenses, separate from your spending money.',
    example: 'Your laptop charger dies before a deadline. The emergency fund pays for a new one, so you don’t need BNPL.',
    topic: 'emergency-funds',
  },
  {
    id: 'sinking-fund', term: 'Sinking fund', group: 'Saving',
    meaning: 'Money you save bit by bit for a planned future expense, so it doesn’t hit your budget all at once.',
    example: 'Saving RM50 a month for 6 months so you can pay for semester-break travel in full.',
    topic: 'social-spending',
  },
  {
    id: 'inflation', term: 'Inflation', group: 'Everyday money',
    meaning: 'The general rise in prices over time, which means the same amount of money buys a little less than before.',
    example: 'If your favourite meal costs more next year but your allowance stays the same, inflation is eating into your budget.',
    topic: 'inflation-explained',
  },
  {
    id: 'budget', term: 'Budget', group: 'Everyday money',
    meaning: 'A plan for how you’ll use your money: what comes in, what goes out and what you save.',
    example: 'RM500 allowance: RM300 essentials, RM100 savings, RM100 fun money.',
    topic: 'emergency-funds',
  },
  {
    id: 'needs-wants', term: 'Needs vs wants', group: 'Everyday money',
    meaning: 'Needs are things you must pay for to live and study, like food and transport. Wants are nice to have. Budgeting usually funds needs first.',
    example: 'Bus fare to class is a need. A third streaming service is a want.',
    topic: 'monthly-budget',
  },
  {
    id: 'opportunity-cost', term: 'Opportunity cost', group: 'Everyday money',
    meaning: 'What you give up when you choose to spend money on one thing instead of another.',
    example: 'Spending RM150 on concert merch might mean not having RM150 for next month’s textbooks.',
    topic: 'social-spending',
  },
  {
    id: 'auto-renewal', term: 'Auto-renewal', group: 'Everyday money',
    meaning: 'When a subscription or free trial automatically continues, and charges you, unless you cancel before the renewal date.',
    example: 'A 30-day free trial that becomes a monthly charge because you forgot to cancel.',
    topic: 'subscriptions',
  },
  {
    id: 'money-mule', term: 'Money mule', group: 'Scams & safety',
    meaning: 'Someone who lets their bank account be used to receive and move money for others, often scammers. It can lead to serious legal trouble, even if you were tricked.',
    example: '“Just let us use your account for transfers and keep RM200.” That’s a red flag. Say no.',
    topic: 'money-mules',
    source: { label: 'Semak Mule (PDRM)', url: 'https://semakmule.rmp.gov.my/' },
  },
  {
    id: 'otp', term: 'OTP', aka: 'One-Time Password', group: 'Scams & safety',
    meaning: 'A short code sent to you to approve a login or transaction. Never share it with anyone, even someone who says they’re from your bank.',
    example: 'A caller says they need your OTP to “cancel a transaction”. That’s a scam. Hang up and call your bank’s official number.',
    topic: 'internship-scams',
  },
  {
    id: 'phishing', term: 'Phishing', group: 'Scams & safety',
    meaning: 'Fake messages, emails or websites that pretend to be real organisations to trick you into giving personal or banking details.',
    example: 'A text says your parcel is held and asks you to pay RM4.50 through a link. Check the courier’s official app instead.',
    topic: 'internship-scams',
    source: { label: 'NSRC hotline 997 (MyGOV)', url: 'https://www.malaysia.gov.my/en/topics/hotline-nsrc-997' },
  },
]
