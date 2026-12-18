/** Pure calculation helpers used by the Money Tools. Kept free of React so they can be tested directly. */

const round2 = (n: number) => Math.round((n + Number.EPSILON) * 100) / 100

export interface BudgetInput {
  allowance: number; partTime: number
  food: number; transport: number; phone: number; subscriptions: number; education: number; other: number
  savings: number
}
export interface BudgetResult {
  totalIncome: number; totalExpenses: number; savings: number
  remaining: number; savingsPct: number
  breakdown: { key: string; label: string; amount: number; share: number }[]
}
export function budget(i: BudgetInput): BudgetResult {
  const totalIncome = round2(i.allowance + i.partTime)
  const parts: [string, string, number][] = [
    ['food', 'Food', i.food], ['transport', 'Transport', i.transport], ['phone', 'Phone bills', i.phone],
    ['subscriptions', 'Subscriptions', i.subscriptions], ['education', 'Education', i.education], ['other', 'Other spending', i.other],
  ]
  const totalExpenses = round2(parts.reduce((a, [, , v]) => a + v, 0))
  const remaining = round2(totalIncome - totalExpenses - i.savings)
  const savingsPct = totalIncome > 0 ? (i.savings / totalIncome) * 100 : 0
  const base = totalExpenses + i.savings
  const breakdown = [...parts, ['savings', 'Savings', i.savings] as [string, string, number]]
    .map(([key, label, amount]) => ({ key, label, amount, share: base > 0 ? amount / base : 0 }))
  return { totalIncome, totalExpenses, savings: round2(i.savings), remaining, savingsPct, breakdown }
}

export interface InstalmentResult { monthly: number; totalRepayment: number; extraCost: number }
/** Splits price + fees evenly over n instalments. Illustrative only: real providers may round or schedule differently. */
export function instalment(price: number, n: number, fees: number): InstalmentResult {
  if (!(n >= 1)) return { monthly: 0, totalRepayment: 0, extraCost: 0 }
  const totalRepayment = round2(price + fees)
  return { monthly: round2(totalRepayment / n), totalRepayment, extraCost: round2(fees) }
}

export interface EpfResult {
  totalContributions: number
  projected: number | null
  yearly: { year: number; contributions: number; projected: number | null }[]
}
/**
 * Total contributions = monthly × 12 × years.
 * Optional illustration: a constant annual rate credited once a year on the balance,
 * with each month's contribution earning a pro-rated share for the months it was in the account.
 * This is a simplified illustration, not EPF's official method, and real dividend rates change every year.
 */
export function epf(monthly: number, years: number, ratePct: number | null): EpfResult {
  const y = Math.max(0, Math.floor(years))
  const yearly: EpfResult['yearly'] = []
  let bal = 0
  for (let k = 1; k <= y; k++) {
    if (ratePct !== null) {
      const r = ratePct / 100
      let monthsWeighted = 0
      for (let m = 1; m <= 12; m++) monthsWeighted += (12 - m) / 12
      bal = bal * (1 + r) + monthly * 12 + monthly * monthsWeighted * r
    }
    yearly.push({ year: k, contributions: round2(monthly * 12 * k), projected: ratePct === null ? null : round2(bal) })
  }
  return { totalContributions: round2(monthly * 12 * y), projected: ratePct === null ? null : round2(bal), yearly }
}

export interface SubItem { name: string; price: number }
export function subscriptions(items: SubItem[]) {
  const monthly = round2(items.reduce((a, s) => a + (Number.isFinite(s.price) ? s.price : 0), 0))
  return { count: items.length, monthly, annual: round2(monthly * 12), threeYears: round2(monthly * 36) }
}
