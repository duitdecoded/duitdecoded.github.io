import { TOPICS } from './topics'
import { STATIC_ROUTES } from './nav'

/**
 * Search and sharing details for every public page: edit titles and descriptions here.
 * Used by the app (while browsing), scripts/pages-routes.mjs (the published HTML) and the tests.
 * Aim for titles up to about 60 characters and descriptions up to about 160.
 * New page? Add it here AND in public/sitemap.xml (`npm test` tells you if one is missing).
 */
/** The live address. public/CNAME, index.html, robots.txt and sitemap.xml must use the same one (`npm test` checks). */
export const SITE_URL = 'https://duitdecoded.my'
export const OG_IMAGE = `${SITE_URL}/og-image.png`

export interface Seo { title: string; description: string }

export const SEO: Record<string, Seo> = {
  '/': {
    title: 'Duit Decoded | Financial Literacy for Malaysian Students',
    description: 'Duit Decoded is a student-led campaign making financial literacy simple for Malaysian university students, with money guides, calculators, a quiz and stories.',
  },
  '/decode': {
    title: 'Student Money Guides for Malaysia | Duit Decoded',
    description: 'Simple money guides for Malaysian students: payslips, tax, EPF, PTPTN, CCRIS, car loans, budgeting, investing basics, BNPL, credit cards and scams.',
  },
  '/tools': {
    title: 'Student Budget & Instalment Calculators | Duit Decoded',
    description: 'Free calculators for students in Malaysia: plan your monthly allowance, check instalment costs, estimate EPF contributions and add up your subscriptions.',
  },
  '/quiz': {
    title: 'Money IQ: Financial Literacy Quiz | Duit Decoded',
    description: 'Test your financial literacy with a free quiz for Malaysian students on budgeting, savings, EPF, credit cards, BNPL and scams. Every answer explains why.',
  },
  '/scenarios': {
    title: 'What Would You Do? Student Money Stories | Duit Decoded',
    description: 'Step into real-life student money situations, from concert tickets to suspicious job offers. Make a choice, see what happens and learn the smarter move.',
  },
  '/scam-shield': {
    title: 'Scam Shield: Check for Scams in Malaysia | Duit Decoded',
    description: 'Not sure if it’s a scam? Check a suspicious message, screenshot or link for free, see official Malaysian scam alerts and find out who to call.',
  },
  '/scam-shield/message': {
    title: 'Scam Message Checker (SMS, WhatsApp) | Duit Decoded',
    description: 'Paste a suspicious SMS, WhatsApp, Telegram or email and see the warning signs in seconds. Works in English and Malay, privately on your own device.',
  },
  '/scam-shield/screenshot': {
    title: 'Check a Scam Screenshot Privately | Duit Decoded',
    description: 'Check a screenshot of a chat, email, advert or job offer for scam warning signs. The text is read inside your browser and the picture is never uploaded.',
  },
  '/scam-shield/link': {
    title: 'Suspicious Link Checker for Malaysia | Duit Decoded',
    description: 'Paste a suspicious link to see who really owns it. Spots fake bank and government addresses, misspellings and short links, without opening them.',
  },
  '/scam-shield/help': {
    title: 'I’ve Been Scammed in Malaysia: What Now? | Duit Decoded',
    description: 'Transferred money, shared an OTP or clicked a bad link? Clear steps, bank scam hotlines and the 997 National Scam Response Centre in one place.',
  },
  '/scam-shield/alerts': {
    title: 'Latest Malaysian Scam Alerts Explained | Duit Decoded',
    description: 'Scam alerts from MyCERT, PDRM, Bank Negara Malaysia and the Securities Commission in plain words, with dates, what to do and official links.',
  },
  '/scam-shield/checkup': {
    title: 'Cyber Hygiene Check for Students | Duit Decoded',
    description: 'Eight quick questions on passwords, app permissions, links and payments. Get your digital safety profile and a simple checklist. Nothing is saved.',
  },
  '/reality-check': {
    title: 'Money Reality Check: Can You Afford It? | Duit Decoded',
    description: 'Thinking of buying a phone or concert ticket? See what is left of your monthly allowance, what instalments really cost and whether saving first fits better.',
  },
  '/dashboard': {
    title: 'My Money Dashboard for Students | Duit Decoded',
    description: 'A free monthly money dashboard for students in Malaysia. Track allowance, part-time pay, expenses and savings privately in your own browser, with no account.',
  },
  '/forecast': {
    title: 'Money Forecast: Will My Allowance Last? | Duit Decoded',
    description: 'See if your money may last until your next allowance or payday. A free estimate for students in Malaysia, worked out privately in your own browser.',
  },
  '/goals': {
    title: 'Goal Getter: Student Savings Goal Planner | Duit Decoded',
    description: 'Saving for a laptop, concert ticket, trip or emergency fund? Set a target and date, and see how much to put aside each month and week.',
  },
  '/challenges': {
    title: 'Student Money Challenges | Duit Decoded',
    description: 'Try a No-Spend Weekend, the RM50 Challenge, Spot the Scam and more. Realistic money challenges for students, with progress tracking and badges.',
  },
  '/multiverse': {
    title: 'Money Multiverse: Interactive Student Story | Duit Decoded',
    description: 'Play one month as a Malaysian university student. Friends, flash sales, concerts and surprise costs: every choice changes how the month ends.',
  },
  '/money-mirror': {
    title: 'Money Mirror: Your Money Personality | Duit Decoded',
    description: 'What does your money say about you? Answer 10 quick questions about student life in Malaysia and discover your money personality. Free, private, no account.',
  },
  '/search': {
    title: 'Search | Duit Decoded',
    description: 'Search every Duit Decoded money guide, calculator, challenge, story and money word in one place.',
  },
  '/glossary': {
    title: 'Money Slang Decoder: Finance Terms Explained | Duit Decoded',
    description: 'APR, BNPL, compound interest, inflation and more: confusing finance terms explained in plain English for students in Malaysia.',
  },
  '/about': {
    title: 'About Our Student-Led Money Campaign | Duit Decoded',
    description: 'Meet Duit Decoded, an independent student-led campaign helping Malaysian university students understand money through Reels, guides and free online tools.',
  },
  '/privacy': {
    title: 'Privacy Notice | Duit Decoded',
    description: 'How Duit Decoded handles your information: what stays on your device, what is anonymous and what we never ask for.',
  },
  '/decode/epf-i-simpan': {
    title: 'EPF i-Simpan for Students Explained | Duit Decoded',
    description: 'Can you save in EPF before your first job? A simple guide to voluntary i-Simpan contributions for Malaysian students, with examples and official sources.',
  },
  '/decode/budi95-petrol': {
    title: 'BUDI95 & Student Petrol Costs Explained | Duit Decoded',
    description: 'What does RM20 of petrol actually get you? BUDI95 and petrol expenses explained simply for Malaysian students who drive, with links to official sources.',
  },
  '/decode/credit-cards': {
    title: 'Credit Cards for Students in Malaysia | Duit Decoded',
    description: 'Thinking about your first credit card? Learn how interest and minimum payments work, plus common mistakes to avoid, in plain English for Malaysian students.',
  },
  '/decode/buy-now-pay-later': {
    title: 'Buy Now, Pay Later (BNPL) in Malaysia | Duit Decoded',
    description: 'How Buy Now, Pay Later works in Malaysia, why small instalments add up, and what students should check before splitting a payment.',
  },
  '/decode/concert-instalments': {
    title: 'Paying for Concert Tickets by Instalment | Duit Decoded',
    description: 'The concert is 3 hours. The instalments are 6 months. What Malaysian students should think about before splitting the cost of a concert ticket.',
  },
  '/decode/internship-scams': {
    title: 'Internship Scams: Red Flags for Students | Duit Decoded',
    description: 'Asked to pay a registration fee for an internship? Learn the red flags of internship scams in Malaysia and how to check an offer before you share or pay.',
  },
  '/decode/subscriptions': {
    title: 'Student Subscriptions: The Real Yearly Cost | Duit Decoded',
    description: 'Music, video, cloud storage and forgotten free trials: see how small monthly subscriptions quietly eat into a student budget, and how to take control.',
  },
  '/decode/emergency-funds': {
    title: 'How to Start an Emergency Fund as a Student | Duit Decoded',
    description: 'A broken laptop or a last-minute trip home: learn how Malaysian students can start a small emergency fund on an allowance, one step at a time.',
  },
  '/decode/social-spending': {
    title: 'Social Spending & Peer Pressure for Students | Duit Decoded',
    description: 'Dinners, birthdays, trips and matching tickets: how to handle financial pressure and social spending at university without losing your friends or your budget.',
  },
  '/decode/first-payslip': {
    title: 'Your First Payslip Explained (Malaysia) | Duit Decoded',
    description: 'Basic, gross and net pay, EPF, SOCSO, EIS and PCB: how Malaysian students can read a first payslip, check every deduction and spot salary mistakes.',
  },
  '/decode/socso-and-eis': {
    title: 'SOCSO and EIS Explained for New Workers | Duit Decoded',
    description: 'What do SOCSO and EIS actually cover? Contribution rates, benefits, the 60-day EIS deadline and how to claim, explained simply with PERKESO sources.',
  },
  '/decode/pcb-income-tax': {
    title: 'Do Students and Interns Pay Tax in Malaysia? | Duit Decoded',
    description: 'PCB, reliefs, rebates and filing made simple. Find out when students and interns in Malaysia may need to pay income tax, with worked RM examples.',
  },
  '/decode/scholarships-and-aid': {
    title: 'Scholarships, Bursaries and Student Loans | Duit Decoded',
    description: 'Scholarship, bursary, grant or loan? Compare student funding in Malaysia, understand bonds and PTPTN repayment, and learn to spot fake offers.',
  },
  '/decode/renting-first-room': {
    title: 'Renting Your First Room in Malaysia | Duit Decoded',
    description: 'Security deposits, utility deposits, tenancy agreements, stamp duty and rental scams: what Malaysian students should know before renting a first room.',
  },
  '/decode/insurance-and-takaful': {
    title: 'Insurance and Takaful for Young Adults | Duit Decoded',
    description: 'Premiums, contributions, deductibles, exclusions and waiting periods in plain English: insurance and takaful basics for Malaysian students.',
  },
  '/decode/e-wallets': {
    title: 'How E-Wallets and QR Payments Work | Duit Decoded',
    description: 'How e-wallets and DuitNow QR work in Malaysia, how your balance is protected, and what to do about failed payments or suspicious transactions.',
  },
  '/decode/foreign-exchange': {
    title: 'Currency Exchange Tips Before You Travel | Duit Decoded',
    description: 'Buying and selling rates, overseas card fees and dynamic currency conversion explained for Malaysian students, with clear RM calculations.',
  },
  '/decode/side-hustle-pricing': {
    title: 'How to Price Your Student Side Hustle | Duit Decoded',
    description: 'Photography, design, video editing or tutoring? A simple pricing formula for Malaysian students, with costs, deposits, invoices and RM examples.',
  },
  '/decode/freelancing-malaysia': {
    title: 'Freelancing in Malaysia: Tax and Records | Duit Decoded',
    description: 'Freelance income, bookkeeping, tax, allowable expenses and SSM registration explained simply for Malaysian students, with LHDN and SSM sources.',
  },
  '/decode/marketplace-rights': {
    title: 'Online Marketplace Scams: Your Rights | Duit Decoded',
    description: 'Fake listing or wrong item? Know your consumer rights in Malaysia, what evidence to keep, how platform protection works and where to complain.',
  },
  // guides added January 2027
  '/decode/ccris-and-ctos': {
    title: 'CCRIS and CTOS Explained for Students | Duit Decoded',
    description: 'What CCRIS and CTOS reports show, whether you can be blacklisted, how long a late payment stays visible, and how Malaysians can check their own record.',
  },
  '/decode/paying-off-debt': {
    title: 'Paying Off Debt: The Minimum Payment Trap | Duit Decoded',
    description: 'Try a payoff calculator, see why the 5% minimum payment takes years, compare two ways to clear debt, and learn how AKPK helps Malaysians for free.',
  },
  '/decode/ptptn-repayment': {
    title: 'PTPTN Repayment After Graduation (2027) | Duit Decoded',
    description: 'When PTPTN repayment starts, how the 1% ujrah is calculated, the 2027 deferment and RM50 options, and the 10% discount, with a simple calculator.',
  },
  '/decode/first-car-costs': {
    title: 'The Real Cost of Your First Car in Malaysia | Duit Decoded',
    description: 'Loan, petrol, toll, parking, insurance, road tax and service added up. Use the calculator to see what a first car costs each month in Malaysia.',
  },
  '/decode/car-loans-hire-purchase': {
    title: 'Car Loans and Hire Purchase in Malaysia | Duit Decoded',
    description: 'Flat rate versus effective rate, the 2026 end of Rule of 78, early settlement and repossession rules: Malaysian car loans explained with a calculator.',
  },
  '/decode/inflation-explained': {
    title: 'Inflation Explained for Malaysian Students | Duit Decoded',
    description: 'Why RM50 buys less than before, how Malaysia measures inflation with the CPI, and what rising prices do to savings and salaries. With a calculator.',
  },
  '/decode/compound-interest': {
    title: 'Compound Interest: Small Amounts, Long Time | Duit Decoded',
    description: 'Change the monthly amount, years and return to see compounding at work. A plain-English guide to compound interest for Malaysian students.',
  },
  '/decode/investing-and-risk': {
    title: 'Investing for Beginners: Risk Before Returns | Duit Decoded',
    description: 'Risk, time and cooling-off rights explained for Malaysian students. Test how a market drop would feel, and check if you are ready to start investing.',
  },
  '/decode/diversification': {
    title: 'Diversification Explained for Beginners | Duit Decoded',
    description: 'What diversification means, how it limits losses from one bad choice, and why owning five things is not always spreading your risk. With a calculator.',
  },
  '/decode/asb-asm-fixed-deposit': {
    title: 'ASB vs ASM vs Fixed Deposit in Malaysia | Duit Decoded',
    description: 'ASB, ASM and fixed deposits compared: who is eligible, the latest distributions and rates, PIDM protection and access to your money, in plain words.',
  },
  '/decode/where-to-keep-savings': {
    title: 'Where to Keep Your Savings in Malaysia | Duit Decoded',
    description: 'Savings account, fixed deposit, e-wallet or cash? See what PIDM protects, what it does not, and how to give each part of your savings the right home.',
  },
  '/decode/monthly-budget': {
    title: 'Living on Your Own: A Monthly Student Budget | Duit Decoded',
    description: 'What a month of living on your own costs in Malaysia: city estimates, a sample student budget, and a calculator to test your own plan before moving.',
  },
  '/decode/discounts-and-sales': {
    title: 'How Sales and Discounts Make You Spend | Duit Decoded',
    description: 'Countdowns, free shipping, vouchers and “70% off”: how sales influence you, what Malaysian rules say about prices, and a calculator for real savings.',
  },
  '/decode/lending-and-guarantors': {
    title: 'Lending Money to Friends, and Guarantors | Duit Decoded',
    description: 'How to lend to a friend or say no kindly, and what you promise when you sign as a guarantor in Malaysia, including your right to five days to think.',
  },
  '/decode/investment-scams': {
    title: 'Investment Scams in Malaysia: Red Flags | Duit Decoded',
    description: 'Spot fake investments before you pay. Guaranteed returns, clone firms and withdrawal fees explained, plus how to check the Investor Alert List.',
  },
  '/decode/money-mules': {
    title: 'Money Mules: Never Lend Your Bank Account | Duit Decoded',
    description: 'Renting out your bank account or moving money for a stranger can mean prison in Malaysia. How students get recruited, the law, and how to get out.',
  },
  '/decode/first-job-offer': {
    title: 'Your First Job Offer and Contract (Malaysia) | Duit Decoded',
    description: 'Notice period, probation, leave, overtime and bonds: how to read a first job contract in Malaysia, compare two offers and ask the right questions.',
  },
  // end of guides added January 2027
  '/decode/debit-vs-credit-cards': {
    title: 'Debit vs Credit Card: The Real Difference | Duit Decoded',
    description: 'Same plastic, different money. What happens when you tap, what debit and credit cards cost in Malaysia, and which to use when. With an interest calculator.',
  },
  '/decode/duitnow-explained': {
    title: 'DuitNow Explained: IDs, QR and Wrong Transfers | Duit Decoded',
    description: 'How DuitNow IDs, QR codes and instant transfers work in Malaysia, the limits and fees, what to do after a wrong transfer, and the “scan to receive” scam.',
  },
  '/decode/personal-loans-moneylenders': {
    title: 'Personal Loans and Moneylenders in Malaysia | Duit Decoded',
    description: 'Flat or effective rate? See the real cost of a personal loan with a calculator, and how to tell a licensed moneylender from an Ah Long in Malaysia.',
  },
  '/decode/banking-fees': {
    title: 'Bank Fees in Malaysia and How to Avoid Them | Duit Decoded',
    description: 'Yearly card fees, the RM1 ATM change, overseas withdrawals and dormant accounts: common Malaysian bank fees, added up, and how students can avoid them.',
  },
  '/decode/splitting-bills': {
    title: 'How to Split Bills Fairly With Friends | Duit Decoded',
    description: 'Equal or own orders? Split a bill with SST and service charge using a simple calculator, and learn kind ways to ask friends to pay you back.',
  },
  '/decode/cost-per-use': {
    title: 'Cost Per Use: Is It Really Worth It? | Duit Decoded',
    description: 'A simple sum that shows what clothes, gadgets and memberships cost each time you use them, where it can trick you, and a calculator to try it yourself.',
  },
  '/decode/refunds-and-returns': {
    title: 'Refund and Return Rights in Malaysia | Duit Decoded',
    description: 'Is a “no refund” sign legal? Learn when Malaysian law gives you a repair, replacement or refund, when shop policy decides, and how to complain to KPDN.',
  },
  '/decode/student-travel-budget': {
    title: 'Travel on a Student Budget: The Real Cost | Duit Decoded',
    description: 'Price a whole trip with a simple calculator, avoid bad exchange rates, understand travel insurance and learn your flight delay rights in Malaysia.',
  },
  '/decode/reits-explained': {
    title: 'What Are REITs? A Malaysian Beginner Guide | Duit Decoded',
    description: 'How a REIT turns mall and office rent into payments, what the 2026 tax change means, why prices fall, and a calculator that shows payment versus price.',
  },
  '/decode/investment-fees': {
    title: 'Investment Fees: What 2% a Year Costs You | Duit Decoded',
    description: 'Sales charge, management fee and expense ratio in simple words, with Malaysian averages and a calculator showing what fees take over 20 years.',
  },
  '/decode/bonds-and-sukuk': {
    title: 'Bonds and Sukuk Explained for Beginners | Duit Decoded',
    description: 'Bonds are loans, sukuk are shares in an asset. See how both work in Malaysia, why prices fall when rates rise, and try the interest rate seesaw.',
  },
  '/decode/robo-advisors': {
    title: 'Robo-Advisors in Malaysia: How They Work | Duit Decoded',
    description: 'What a robo-advisor does, who regulates it in Malaysia, how fees and monthly minimums affect small balances, and what the app does not know about you.',
  },
  '/decode/part-time-jobs': {
    title: 'Part-Time Job Rights and Pay in Malaysia | Duit Decoded',
    description: 'RM8.72 an hour, paid holidays, sick leave and overtime: part-time job rights in Malaysia explained simply, with a shift pay calculator for students.',
  },
  '/decode/freelance-invoices': {
    title: 'Freelance Invoices: How to Get Paid on Time | Duit Decoded',
    description: 'What to put in a quote and invoice, how deposits protect you, and what to do about a late client in Malaysia, from reminders to small claims below RM5,000.',
  },
  '/decode/salary-negotiation': {
    title: 'Salary Negotiation for Fresh Graduates | Duit Decoded',
    description: 'What to say when they ask for your expected salary, how to research a fair number in Malaysia, and a calculator that shows what RM200 more is worth.',
  },
  '/decode/student-business': {
    title: 'Starting a Student Business: The Money Side | Duit Decoded',
    description: 'Break-even, margin, cash flow and SSM registration for student businesses in Malaysia, with a calculator that shows how many you must sell to earn.',
  },
  '/decode/pidm-explained': {
    title: 'PIDM Explained: Is Your Money Protected? | Duit Decoded',
    description: 'How PIDM protects up to RM250,000 per person at each member bank, how accounts are counted, and what is not covered, such as scams and unit trusts.',
  },
  '/decode/hospital-bills': {
    title: 'Hospital Bills in Malaysia: A Student Guide | Duit Decoded',
    description: 'What government and private hospitals charge in Malaysia, how deposits and guarantee letters work, and what to do if you cannot pay the bill.',
  },
  '/decode/identity-theft': {
    title: 'Identity Theft in Malaysia: What to Do First | Duit Decoded',
    description: 'A loan you never took? Learn the warning signs of identity theft in Malaysia, what to do in the first 24 hours, and how to protect your MyKad copies.',
  },
  '/decode/financial-paperwork': {
    title: 'Financial Paperwork: What to Keep and Why | Duit Decoded',
    description: 'Payslips, contracts, tax records and EPF nominations: what Malaysian students should keep, for how long, and what to check before signing anything.',
  },
}

/** Every public page address, starting with the homepage. */
export const PUBLIC_PATHS = ['/', ...STATIC_ROUTES.map(r => `/${r}`), ...TOPICS.map(t => `/decode/${t.slug}`)]

/** Real pages that search engines shouldn't list. Left out of public/sitemap.xml. */
export const NOINDEX = ['/search']

/** GitHub Pages serves each page at an address ending in "/", so that is the official (canonical) one. */
export const canonicalUrl = (path: string) => SITE_URL + (path === '/' ? '/' : `${path}/`)

export const cleanPath = (pathname: string) => pathname.replace(/\/+$/, '') || '/'
export const seoFor = (pathname: string): Seo | undefined => SEO[cleanPath(pathname)]
