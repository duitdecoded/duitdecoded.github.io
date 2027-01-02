/** Pure calculation helpers used by the Money Tools. Kept free of React so they can be tested directly. */

const round2 = (n: number) => Math.round((n + Number.EPSILON) * 100) / 100

export interface BudgetInput {
  allowance: number; partTime: number; internship?: number
  /** Essentials */
  housing?: number; food: number; transport: number; phone: number; education: number
  /** Other spending */
  subscriptions: number; other: number
  savings: number
}
export interface BudgetResult {
  totalIncome: number; essentials: number; otherSpending: number; totalExpenses: number; savings: number
  remaining: number; savingsPct: number
  breakdown: { key: string; label: string; amount: number; share: number; group: 'essential' | 'other' | 'savings' }[]
}
export function budget(i: BudgetInput): BudgetResult {
  const totalIncome = round2(i.allowance + i.partTime + (i.internship ?? 0))
  const ess: [string, string, number][] = [
    ['housing', 'Rent and housing', i.housing ?? 0], ['food', 'Food', i.food], ['transport', 'Transport', i.transport],
    ['phone', 'Phone and internet', i.phone], ['education', 'Education', i.education],
  ]
  const oth: [string, string, number][] = [['subscriptions', 'Subscriptions', i.subscriptions], ['other', 'Fun and other spending', i.other]]
  const sum = (xs: [string, string, number][]) => round2(xs.reduce((a, [, , v]) => a + v, 0))
  const essentials = sum(ess), otherSpending = sum(oth)
  const totalExpenses = round2(essentials + otherSpending)
  const remaining = round2(totalIncome - totalExpenses - i.savings)
  const savingsPct = totalIncome > 0 ? (i.savings / totalIncome) * 100 : 0
  const base = totalExpenses + i.savings
  const row = (group: 'essential' | 'other' | 'savings') => ([key, label, amount]: [string, string, number]) => ({ key, label, amount, group, share: base > 0 ? amount / base : 0 })
  const breakdown = [...ess.map(row('essential')), ...oth.map(row('other')), row('savings')(['savings', 'Savings', i.savings])]
  return { totalIncome, essentials, otherSpending, totalExpenses, savings: round2(i.savings), remaining, savingsPct, breakdown }
}

export interface InstalmentResult { monthly: number; totalRepayment: number; extraCost: number }
/** Splits price + fees evenly over n instalments. Illustrative only: real providers may round or schedule differently. */
export function instalment(price: number, n: number, fees: number): InstalmentResult {
  if (!(n >= 1)) return { monthly: 0, totalRepayment: 0, extraCost: 0 }
  const totalRepayment = round2(price + fees)
  return { monthly: round2(totalRepayment / n), totalRepayment, extraCost: round2(fees) }
}

export interface SaveFirstResult {
  /** Months needed to save the price if you set aside the same amount as the instalment each month. */
  monthsToSave: number
  /** Total paid when saving first (the price, with no instalment fees). */
  totalSaveFirst: number
  /** Fees avoided by saving first. */
  feesAvoided: number
}
/** Buy now vs save first: save the same monthly amount as the instalment, then pay in full. Illustrative. */
export function saveFirst(price: number, n: number, fees: number): SaveFirstResult {
  const { monthly } = instalment(price, n, fees)
  if (!(monthly > 0) || !(price > 0)) return { monthsToSave: 0, totalSaveFirst: 0, feesAvoided: 0 }
  return { monthsToSave: Math.ceil(round2(price / monthly) - 1e-9), totalSaveFirst: round2(price), feesAvoided: round2(fees) }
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

/** Clears a card balance. Without `pay`, only the minimum is paid: 5% of the balance or RM50, whichever is more. */
export function payoff(balance: number, rate: number, pay?: number): { months: number; interest: number; clears: boolean } {
  let owed = balance, interest = 0, months = 0
  while (owed > 0.005) {
    const charge = (owed * rate) / 1200
    const amount = pay ?? Math.max(owed * 0.05, 50)
    if (amount <= charge || months >= 1200) return { months, interest: round2(interest), clears: false }
    interest += charge
    owed = Math.max(0, owed + charge - amount)
    months++
  }
  return { months, interest: round2(interest), clears: true }
}

/** Adds the same amount at the end of every month, with growth added monthly. */
export function grow(month: number, years: number, rate: number): { total: number; put: number; growth: number } {
  let total = 0
  for (let m = 0; m < years * 12; m++) total = total * (1 + rate / 1200) + month
  const put = month * years * 12
  return { total: round2(total), put, growth: round2(total - put) }
}

/** The equal monthly payment on a reducing-balance loan. */
export function loanPayment(loan: number, rate: number, years: number): number {
  const i = rate / 1200, n = years * 12
  return i === 0 ? loan / n : (loan * i) / (1 - (1 + i) ** -n)
}

/** A flat-rate loan, and the yearly reducing-balance rate that would give the same payment. */
export function flatLoan(loan: number, flat: number, years: number): { interest: number; monthly: number; effective: number } {
  const interest = (loan * flat * years) / 100, monthly = (loan + interest) / (years * 12)
  let low = 0, high = 100
  for (let k = 0; k < 60; k++) {
    const mid = (low + high) / 2
    if (loanPayment(loan, mid, years) > monthly) high = mid; else low = mid
  }
  return { interest: round2(interest), monthly: round2(monthly), effective: round2((low + high) / 2) }
}
