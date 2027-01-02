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
}

/** Every public page address, starting with the homepage. */
export const PUBLIC_PATHS = ['/', ...STATIC_ROUTES.map(r => `/${r}`), ...TOPICS.map(t => `/decode/${t.slug}`)]

/** Real pages that search engines shouldn't list. Left out of public/sitemap.xml. */
export const NOINDEX = ['/search']

/** GitHub Pages serves each page at an address ending in "/", so that is the official (canonical) one. */
export const canonicalUrl = (path: string) => SITE_URL + (path === '/' ? '/' : `${path}/`)

export const cleanPath = (pathname: string) => pathname.replace(/\/+$/, '') || '/'
export const seoFor = (pathname: string): Seo | undefined => SEO[cleanPath(pathname)]
