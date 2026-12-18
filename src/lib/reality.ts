/**
 * Money Reality Check: pure, local calculations. Educational only. This is not financial advice,
 * a credit assessment or a loan eligibility decision. Nothing here is stored or sent anywhere.
 */

const round2 = (n: number) => Math.round((n + Number.EPSILON) * 100) / 100

export type PayMethod = 'income' | 'savings' | 'instalments'

export interface RealityInput {
  income: number        // monthly allowance or income
  savings: number       // savings available right now
  essentials: number    // essential monthly expenses
  commitments: number   // existing monthly instalments and commitments
  price: number         // purchase price
  method: PayMethod
  months: number        // instalment duration (used when method = instalments)
  fees: number          // any additional fees
}

export interface MonthRow { month: number; payment: number; left: number }
export type Tone = 'warn' | 'info' | 'good'
export interface Note { tone: Tone; text: string }

export interface RealityResult {
  available: number         // income − essentials − commitments
  totalCost: number         // price + fees
  monthlyPayment: number    // this purchase's payment per month (0 if paid from savings)
  paymentMonths: number     // how many months the purchase takes from your monthly money
  leftThisMonth: number     // available − this month's payment for the purchase
  savingsAfter: number      // savings after the purchase
  shareOfIncome: number     // (commitments + monthlyPayment) / income, as a percentage
  timeline: MonthRow[]      // month-by-month cash flow, plus one month after the plan ends
  saveFirst: { monthly: number; months: number | null; total: number; feesAvoided: number }
  notes: Note[]
  tradeOffs: string[]
}

const fmt = (n: number) => `RM${round2(n).toLocaleString('en-MY', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`

export function realityCheck(i: RealityInput): RealityResult {
  const months = i.method === 'instalments' ? Math.max(1, Math.floor(i.months) || 1) : 1
  const available = round2(i.income - i.essentials - i.commitments)
  const totalCost = round2(i.price + i.fees)
  const monthlyPayment = i.method === 'instalments' ? round2(totalCost / months) : i.method === 'income' ? totalCost : 0
  const paymentMonths = i.method === 'savings' ? 0 : months
  const leftThisMonth = round2(available - monthlyPayment)
  const savingsAfter = round2(i.savings - (i.method === 'savings' ? totalCost : 0))
  const shareOfIncome = i.income > 0 ? round2(((i.commitments + monthlyPayment) / i.income) * 100) : 0

  const timeline: MonthRow[] = []
  const shown = Math.min(Math.max(paymentMonths, 1), 24)
  for (let m = 1; m <= shown + 1; m++) {
    const payment = m <= paymentMonths ? monthlyPayment : 0
    timeline.push({ month: m, payment, left: round2(available - payment) })
  }

  // Save first: set aside the instalment amount (or, for full payment, what's left each month) until you can pay the price in full.
  const sfMonthly = i.method === 'instalments' ? monthlyPayment : Math.max(0, available)
  const sfMonths = sfMonthly > 0 && i.price > 0 ? Math.ceil(round2(i.price / sfMonthly) - 1e-9) : null
  const saveFirst = { monthly: round2(sfMonthly), months: sfMonths, total: round2(i.price), feesAvoided: i.method === 'instalments' ? round2(i.fees) : 0 }

  const notes: Note[] = []
  const tight = Math.max(50, i.income * 0.15)
  if (i.income <= 0) notes.push({ tone: 'info', text: 'Add your monthly allowance or income to see how this purchase fits into your month.' })
  if (available <= 0 && i.income > 0) notes.push({ tone: 'warn', text: 'Your essential expenses and existing commitments already use all of your monthly income. A new purchase would need to come from savings or more borrowing.' })
  if (i.method !== 'savings' && leftThisMonth < 0 && available > 0) notes.push({ tone: 'warn', text: `This purchase would take ${fmt(-leftThisMonth)} more than you have left this month after essentials and commitments.` })
  else if (i.method !== 'savings' && leftThisMonth >= 0 && leftThisMonth < tight && i.income > 0) notes.push({ tone: 'warn', text: 'This purchase could leave you with very little money for the rest of the month.' })
  if (i.commitments > 0) notes.push({ tone: 'info', text: `You have existing commitments to consider: ${fmt(i.commitments)} a month already goes to other instalments or payments.` })
  if (i.method === 'instalments') {
    notes.push({ tone: 'info', text: `Check the full repayment amount before committing: ${fmt(totalCost)} over ${months} month${months > 1 ? 's' : ''}${i.fees > 0 ? `, including ${fmt(i.fees)} in fees` : ''}.` })
    if (months > 1) notes.push({ tone: 'info', text: 'Saving first may give you more flexibility: no monthly payments to keep up with if your income changes.' })
  }
  if (i.method === 'savings') {
    if (savingsAfter < 0) notes.push({ tone: 'warn', text: `Your current savings don’t cover this purchase. You’d be ${fmt(-savingsAfter)} short.` })
    else if (i.essentials > 0 && savingsAfter < i.essentials) notes.push({ tone: 'warn', text: 'Paying from savings would leave less than one month of essential expenses as a safety buffer.' })
  }
  if (!notes.some(n => n.tone === 'warn') && i.income > 0 && totalCost > 0)
    notes.push({ tone: 'good', text: 'On these numbers, this purchase fits within your monthly budget. It’s still worth asking: will you use it, and is now the right time?' })

  const tradeOffs: string[] = []
  if (i.method === 'instalments' && monthlyPayment > 0) {
    tradeOffs.push(`${fmt(monthlyPayment)} a month for ${months} month${months > 1 ? 's' : ''} won’t be available for savings, outings or surprises.`)
    if (i.essentials > 0) tradeOffs.push(`Each payment is about ${Math.round((monthlyPayment / i.essentials) * 100)}% of your essential monthly expenses.`)
  }
  if (i.method === 'income' && totalCost > 0) tradeOffs.push(`Paying ${fmt(totalCost)} this month leaves ${fmt(Math.max(0, leftThisMonth))} for everything else until your next allowance or pay.`)
  if (i.method === 'savings' && totalCost > 0 && savingsAfter >= 0) tradeOffs.push(`Your savings would drop from ${fmt(i.savings)} to ${fmt(savingsAfter)}, so there’s less cushion for emergencies.`)
  if (saveFirst.months) tradeOffs.push(`Saving first: setting aside ${fmt(saveFirst.monthly)} a month gets you to ${fmt(i.price)} in about ${saveFirst.months} month${saveFirst.months > 1 ? 's' : ''}${saveFirst.feesAvoided > 0 ? `, and avoids ${fmt(saveFirst.feesAvoided)} in fees` : ''}.`)

  return { available, totalCost, monthlyPayment, paymentMonths, leftThisMonth, savingsAfter, shareOfIncome, timeline, saveFirst, notes, tradeOffs }
}
