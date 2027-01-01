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
