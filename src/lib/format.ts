const rmFmt = new Intl.NumberFormat('en-MY', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
const rmFmt0 = new Intl.NumberFormat('en-MY', { maximumFractionDigits: 0 })

const fin = (n: number) => (Number.isFinite(n) ? n : 0)
/** RM1,234.50; negatives as −RM110.00 */
export const rm = (n: number) => `${fin(n) < -0.004 ? '−' : ''}RM${rmFmt.format(Math.abs(fin(n)))}`
/** RM1,235 (no decimals) */
export const rm0 = (n: number) => `${fin(n) <= -0.5 ? '−' : ''}RM${rmFmt0.format(Math.abs(fin(n)))}`
export const pct = (n: number, digits = 1) => `${(Number.isFinite(n) ? n : 0).toFixed(digits)}%`

/** Parse a user-typed amount. Empty string means 0; anything invalid returns NaN. */
export function parseAmount(raw: string): number {
  const s = raw.replace(/,/g, '').trim()
  if (s === '') return 0
  if (!/^\d*\.?\d*$/.test(s)) return NaN
  const n = Number(s)
  return Number.isFinite(n) ? n : NaN
}
