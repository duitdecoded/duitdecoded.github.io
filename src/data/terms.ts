import { GLOSSARY } from './glossary'

/** A word someone can tap to understand. The meaning comes from the glossary, or from the guide that explains it. */
export interface Word { id: string; term: string; meaning: string; example?: string; find: string[] }

/** Other ways a glossary word is written in the guides. */
const ALSO: Record<string, string[]> = {
  epf: ['EPF', 'KWSP'], 'i-simpan': ['i-Simpan'], dividend: ['dividends', 'dividend'], instalment: ['instalments', 'instalment'], bnpl: ['BNPL', 'Buy Now, Pay Later'],
  'emergency-fund': ['emergency fund'], 'minimum-payment': ['minimum payment'], 'credit-limit': ['credit limit', 'limit of up to'], interest: ['interest'], pds: ['product disclosure sheet'],
  'auto-renewal': ['recurring payments'], budget: ['budget'], otp: ['OTP', 'one-time code'], ccris: ['CCRIS'], 'late-payment-charge': ['late fees', 'late payments'], 'needs-wants': ['essential expenses'],
}

const w = (id: string, term: string, meaning: string, ...find: string[]): Word => ({ id, term, meaning, find: find.length ? find : [term] })

/** Words the glossary doesn't have. Each meaning repeats what one of the guides says. */
const MORE: Word[] = [
  w('voluntary', 'Voluntary contribution', 'Money you choose to add to your EPF savings yourself, on top of anything that goes in through a salary.', 'voluntary contributions', 'voluntary contribution'),
  w('quota', 'Quota', 'The most you can have at the special price. For BUDI95, it is a set number of litres each month.', 'quota'),
  w('subsidy', 'Subsidy', 'Help from the government that lowers the price you pay.', 'targeted RON95 subsidy', 'subsidy'),
  w('creditworthiness', 'Creditworthiness', 'Whether you’re likely to be able to repay what you borrow.', 'creditworthiness'),
  w('credit', 'Credit', 'Borrowing now and paying back later.', 'credit'),
  w('full-balance', 'Full balance', 'Everything you owe on the card statement. Paying all of it on time generally avoids finance charges on purchases.', 'full balance', 'full statement balance'),
  w('finance-charge', 'Finance charge', 'The extra cost of owing money on a card, such as interest on a balance you didn’t pay.', 'finance charges'),
  w('nsrc', 'NSRC (997)', 'The National Scam Response Centre. Call 997 as soon as you can if you’ve been scammed.', 'National Scam Response Centre', 'NSRC'),
  w('semak-mule', 'Semak Mule', 'A police (PDRM) website for checking a bank account, phone number or company. “No record found” does not prove an account is safe.', 'Semak Mule'),
  w('basic', 'Basic salary', 'The fixed pay in your contract, before anything is added.', 'basic salary', 'basic pay'),
  w('gross', 'Gross pay', 'Basic salary plus extras such as allowances, overtime and commission.', 'gross pay'),
  w('net', 'Net pay', 'What reaches your bank account after deductions.', 'net pay'),
  w('deduction', 'Deduction', 'An amount taken off your pay before it reaches you.', 'deductions', 'deduction'),
  w('pcb', 'PCB (MTD)', 'Income tax paid in small pieces. Your employer takes it from your pay and sends it to LHDN.', 'PCB', 'Monthly Tax Deduction'),
  w('socso', 'SOCSO (PERKESO)', 'Protection for employees who are injured or seriously ill. SOCSO and PERKESO are the same organisation.', 'SOCSO', 'PERKESO'),
  w('eis', 'EIS (SIP)', 'The Employment Insurance System. It helps people who lose their job, with cash support, job matching and training.', 'EIS'),
  w('invalidity', 'Invalidity', 'Being seriously and permanently unable to work.', 'invalidity'),
  w('assumed-wage', 'Assumed wage', 'The wage figure PERKESO uses to work out a benefit. It may not be exactly your real salary.', 'assumed monthly wage', 'assumed daily wage', 'assumed wage'),
  w('jsa', 'Job Search Allowance', 'The main EIS benefit: part of your assumed wage, paid for a few months while you look for work.', 'Job Search Allowance'),
  w('relief', 'Relief', 'An amount taken off your income before tax is worked out.', 'reliefs', 'relief'),
  w('rebate', 'Rebate', 'An amount taken off the tax bill itself.', 'rebate'),
  w('chargeable', 'Chargeable income', 'What is left of your income after reliefs. Tax is worked out on this.', 'chargeable income'),
  w('lhdn', 'LHDN (HASiL)', 'Malaysia’s tax authority, the Inland Revenue Board.', 'LHDN'),
  w('bond', 'Bond', 'An agreement to work for your sponsor, or an approved organisation, for a set time.', 'bond'),
  w('ujrah', 'Ujrah', 'The yearly charge on a PTPTN loan.', 'ujrah'),
  w('security-deposit', 'Security deposit', 'Money the landlord holds in case of unpaid rent or damage.', 'security deposit'),
  w('utility-deposit', 'Utility deposit', 'Money the landlord holds for unpaid bills.', 'utility deposit'),
  w('tenancy', 'Tenancy agreement', 'The signed contract between you and the landlord. It decides most arguments.', 'tenancy agreement'),
  w('stamped', 'Stamping', 'Paying stamp duty on an agreement to LHDN. For a tenancy it should be done within 30 days of signing.', 'stamped', 'stamp duty'),
  w('premium', 'Premium', 'The regular amount you pay to an insurance company.', 'premium'),
  w('takaful', 'Takaful', 'Shariah-compliant protection, where participants put money into a shared fund and help one another.', 'takaful'),
  w('deductible', 'Deductible', 'A fixed amount you pay first, before the plan pays.', 'deductible'),
  w('co-payment', 'Co-payment', 'A share of the bill you pay yourself.', 'co-payment'),
  w('exclusion', 'Exclusion', 'Something the plan will not pay for.', 'exclusions', 'excluded'),
  w('waiting-period', 'Waiting period', 'Time after you join when you cannot claim yet.', 'waiting periods', 'waiting period'),
  w('e-money', 'E-money', 'Electronic money: the balance you get when you top up an e-wallet. It is not a bank deposit.', 'electronic money', 'e-money'),
  w('trust-account', 'Trust account', 'A separate account that holds customers’ money apart from the company’s own money.', 'trust account'),
  w('pidm', 'PIDM', 'The Malaysian body that protects bank deposits, and eligible insurance and takaful benefits, if a member institution fails.', 'PIDM'),
  w('spread', 'Spread', 'The gap between a money changer’s selling and buying rates. It is how they earn.', 'spread'),
  w('dcc', 'DCC', 'Dynamic currency conversion: an offer to charge your card in ringgit abroad, at its own exchange rate and with possible extra fees.', 'dynamic currency conversion', 'DCC'),
  w('middle-rate', 'Middle rate', 'The rate between buying and selling. Useful for comparing, but not normally the price you get at the counter.', 'middle rates', 'middle rate'),
  w('buffer', 'Buffer', 'A little extra added for surprises.', 'buffer'),
  w('profit', 'Profit', 'What remains of your income after your costs.', 'profit'),
  w('ssm', 'SSM', 'The Companies Commission of Malaysia, where businesses are registered.', 'SSM'),
  w('invoice', 'Invoice', 'A document that asks a client to pay you.', 'invoices', 'invoice'),
  w('kpdn', 'KPDN', 'The ministry that handles consumer complaints.', 'KPDN'),
  w('dispute', 'Dispute', 'A complaint you open about an order, inside the app, before the deadline.', 'dispute'),
  w('in-trade', 'In trade', 'Selling as a business, not a one-off sale of your own old things.', 'in trade'),
  w('credit-report', 'Credit report', 'A record of your loans and how you have repaid them.', 'credit report'),
  w('credit-agency', 'Credit reporting agency', 'A company that puts together and sells credit reports, such as CTOS.', 'credit reporting agencies'),
  w('arrears', 'Arrears', 'Payments that are overdue.', 'arrears'),
  w('dmp', 'Debt Management Programme', 'AKPK’s plan that rearranges what you owe into repayments you can manage.', 'Debt Management Programme'),
  w('flat-rate', 'Flat rate', 'A charge worked out on the full starting amount for every year, even though you owe less each month.', 'flat rate'),
  w('eir', 'Effective rate (EIR)', 'The true yearly cost of a loan, worked out on what you still owe.', 'effective rate', 'EIR'),
  w('hire-purchase', 'Hire purchase', 'You use something while you pay for it in instalments. The lender keeps a claim on it until you finish.', 'hire purchase'),
  w('rule-78', 'Rule of 78', 'An old method that collected most of a loan’s interest early. New rules from June 2026 end it.', 'Rule of 78'),
  w('ncd', 'No-Claim Discount (NCD)', 'Money off your car insurance for each year without a claim.', 'No-Claim Discount', 'NCD'),
  w('comprehensive', 'Comprehensive cover', 'Insurance that also pays for damage to your own car, not only for harm to others.', 'comprehensive'),
  w('excess', 'Excess', 'The part of a claim that you pay yourself.', 'excess'),
  w('road-tax', 'Road tax', 'A yearly fee to use your car on public roads, based mainly on engine size.', 'road tax'),
  w('purchasing-power', 'Purchasing power', 'How much your money can buy.', 'purchasing power', 'buying power'),
  w('cpi', 'Consumer Price Index (CPI)', 'The price of a big basket of things people buy, tracked over time.', 'Consumer Price Index', 'CPI'),
  w('opr', 'Overnight Policy Rate (OPR)', 'Bank Negara’s main interest rate. It affects what you pay on loans and earn on savings.', 'Overnight Policy Rate', 'OPR'),
  w('return', 'Return', 'What you gain or lose on your money, usually shown as a percentage a year.', 'return'),
  w('reinvest', 'Reinvest', 'Leaving what you earned in, so that it can earn too.', 'reinvesting', 'reinvest'),
  w('risk', 'Risk', 'The chance that you end up with less than you expected.', 'risk'),
  w('unit-trust', 'Unit trust', 'Many people’s money, pooled together and invested by a fund manager for a fee.', 'unit trusts', 'unit trust'),
  w('etf', 'ETF', 'An exchange-traded fund. It usually follows an index and is bought and sold on the stock exchange like a share.', 'exchange-traded fund', 'ETF'),
  w('cooling-off', 'Cooling-off', 'A short time when you can change your mind and get a refund, under conditions.', 'cooling-off'),
  w('diversification', 'Diversification', 'Spreading money so that one bad result can’t ruin you.', 'diversification'),
  w('portfolio', 'Portfolio', 'Everything you have invested in, seen together.', 'portfolio'),
  w('bond-loan', 'Bond (investment)', 'A loan you make to a company or government, which pays you for lending.', 'bonds'),
  w('fixed-deposit', 'Fixed deposit', 'Money you leave with a bank for a set time, at a rate agreed on day one.', 'fixed deposits', 'fixed deposit'),
  w('distribution', 'Distribution', 'Income that a fund shares out to the people who hold its units. It can change, or be nothing.', 'distributions', 'distribution'),
  w('deposit', 'Deposit', 'Money that you keep with a bank.', 'bank deposits', 'deposits'),
  w('basic-account', 'Basic savings account', 'A simple bank account for eligible customers, with a low first deposit and free core services.', 'basic savings account'),
  w('fixed-cost', 'Fixed cost', 'Something that costs about the same every month, such as rent.', 'fixed costs'),
  w('anchor-price', 'Crossed-out price', 'A higher price shown first, so that the sale price looks small.', 'crossed-out price'),
  w('bait-ad', 'Bait advertising', 'Promoting a price without meaning to supply a reasonable amount at that price.', 'bait advertising'),
  w('unit-price', 'Price per unit', 'The price for the same amount, such as 100ml, so that you can compare sizes.', 'price per unit'),
  w('guarantor', 'Guarantor', 'Someone who promises to pay a loan if the borrower doesn’t.', 'guarantor'),
  w('social-guarantor', 'Social guarantor', 'A person who guarantees, without profit, a loan for study, a car for personal use or a home to live in.', 'social guarantors', 'social guarantor'),
  w('default', 'Stops paying', 'When a borrower no longer makes the repayments, a lender calls it a default.', 'stops paying', 'stop paying'),
  w('bankruptcy', 'Bankruptcy', 'A legal status for someone who can’t pay large debts. It limits what they can do with money.', 'bankruptcy'),
  w('ponzi', 'Ponzi scheme', 'A scam that pays old members with new members’ money. It collapses when new people stop joining.', 'Ponzi scheme', 'Ponzi schemes'),
  w('clone-firm', 'Clone firm', 'Scammers who pretend to be a real licensed company.', 'clone firm'),
  w('alert-list', 'Investor Alert List', 'The Securities Commission’s list of unauthorised companies and websites. It is not complete.', 'Investor Alert List'),
  w('account-freeze', 'Frozen account', 'A bank account that is blocked, so that you can’t use the money in it.', 'closed or frozen', 'frozen account'),
  w('notice-period', 'Notice period', 'How long you keep working after you resign, or after your job is ended.', 'notice period'),
  w('probation', 'Probation', 'A trial period at the start of a job.', 'probation'),
  w('bond-job', 'Training bond', 'An agreement to pay the company if you leave before a set time.', 'training bond'),
  w('hold', 'Hold', 'An amount that a hotel, petrol pump or shop keeps locked on your card before the final price is known.', 'hold an amount'),
  w('duitnow-id', 'DuitNow ID', 'A nickname for your bank account or e-wallet, such as your phone or MyKad number.', 'DuitNow ID'),
  w('tenure', 'Tenure', 'How long you have to pay back a loan.', 'tenure'),
  w('member-bank', 'Member bank', 'A bank that belongs to PIDM. All commercial and Islamic banks licensed in Malaysia must be members.', 'member banks', 'member bank'),
  w('sim-swap', 'SIM swap', 'When someone moves your phone number to their own SIM card, so they receive your calls and codes.', 'SIM swap'),
  w('service-charge', 'Service charge', 'An extra percentage that a restaurant adds for service. It goes to the business, and it is not a government tax.', 'service charge'),
  w('sst', 'SST', 'Sales and service tax. At a restaurant, it is the service tax line on the receipt.', 'SST'),
  w('cost-per-use', 'Cost per use', 'What something really costs, divided by the number of times you use it.', 'Cost per use', 'cost per use'),
  w('resale', 'Resale value', 'What you could get by selling something later.', 'resale value', 'sell it after', 'sell it for'),
  w('acceptable-quality', 'Acceptable quality', 'The legal standard for goods: they work, are safe, have no hidden faults and last a reasonable time.', 'acceptable quality'),
  w('tribunal', 'Consumer Claims Tribunal', 'A simple, low-cost place to settle consumer claims, without a lawyer.', 'Tribunal for Consumer Claims', 'Consumer Claims Tribunal', 'Tribunal'),
  w('guarantee-letter', 'Guarantee letter (GL)', 'A promise from your insurer or employer to pay a hospital, up to what the policy covers.', 'guarantee letters', 'guarantee letter'),
  w('itemised-bill', 'Itemised bill', 'A bill that lists every single charge.', 'itemised bill'),
  w('nomination', 'Nomination', 'Naming the person who receives or manages your savings if you die.', 'nomination'),
  w('wasi', 'Wasi', 'For Muslims, the person who receives the EPF money in order to share it out under Islamic inheritance rules.', 'wasi'),
  w('ea-form', 'EA form', 'A yearly summary of your pay and deductions, from your employer. You use it for your tax return.', 'EA form'),
  w('reit', 'REIT', 'A real estate investment trust: a fund that owns buildings and shares most of the profit from rent.', 'REITs', 'REIT'),
  w('yield', 'Yield', 'One year of payments as a percentage of the price.', 'yield'),
  w('nav', 'Net asset value (NAV)', 'What a fund owns minus what it owes, for each unit.', 'Net asset value', 'NAV'),
  w('mer', 'Management expense ratio (MER)', 'A fund’s yearly running costs as a percentage of its size.', 'management expense ratio', 'MER'),
  w('sales-charge', 'Sales charge', 'A fee taken when you buy into a fund.', 'sales charges', 'sales charge'),
  w('sukuk', 'Sukuk', 'An Islamic investment certificate. You own a share in an asset, service or project, and earn from it.', 'sukuk'),
  w('coupon', 'Coupon', 'The interest that a bond pays.', 'coupon'),
  w('maturity', 'Maturity', 'The date when a bond ends and the original amount is paid back.', 'maturity'),
  w('robo', 'Robo-advisor', 'An online service that uses software to choose and manage investments for you.', 'robo-advisors', 'robo-advisor'),
  w('rebalance', 'Rebalancing', 'Buying and selling a little to bring a portfolio back to its planned mix.', 'rebalances', 'rebalancing'),
  w('part-timer', 'Part-time employee', 'Someone who works more than 30% and up to 70% of a full-timer’s hours in a similar job.', 'part-time employees', 'part-time employee'),
  w('rest-day', 'Rest day', 'Your weekly day off.', 'rest day'),
  w('scope', 'Scope', 'Exactly what work is included in the price.', 'Scope', 'scope'),
  w('small-claims', 'Small claims', 'A simple court process for claims below RM5,000, without lawyers.', 'small claims procedure', 'small claims', 'small claim'),
  w('median', 'Median', 'The middle value: half are higher and half are lower.', 'median'),
  w('break-even', 'Break-even', 'The point where sales have covered every cost, and you have made exactly nothing.', 'break-even', 'break even'),
  w('margin', 'Margin', 'What you keep from each sale after the cost of making it.', 'margin'),
  w('cash-flow', 'Cash flow', 'When money really comes in and goes out, which can be different from profit.', 'cash flow'),
]

export const WORDS = new Map<string, Word>([
  ...GLOSSARY.map(g => [g.id, { id: g.id, term: g.term, meaning: g.meaning, example: g.example, find: ALSO[g.id] ?? [g.term] }] as const),
  ...MORE.map(x => [x.id, x] as const),
])

/** Cuts text at the first place each word appears: plain strings, and [text as written, word]. */
export function cutWords(text: string, words: Word[], used: Set<string>): (string | [string, Word])[] {
  const finds = words.flatMap(x => x.find.map(f => [f, x] as const)).sort((a, b) => b[0].length - a[0].length)
  if (!finds.length) return [text]
  const re = new RegExp(`(?<![\\p{L}\\p{N}-])(${finds.map(([f]) => f.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})(?![\\p{L}\\p{N}-])`, 'giu')
  const out: (string | [string, Word])[] = []
  let from = 0
  for (const m of text.matchAll(re)) {
    const word = finds.find(([f]) => f.toLowerCase() === m[0].toLowerCase())![1]
    if (used.has(word.id)) continue
    used.add(word.id)
    if (m.index > from) out.push(text.slice(from, m.index))
    out.push([m[0], word])
    from = m.index + m[0].length
  }
  if (from < text.length) out.push(text.slice(from))
  return out
}
