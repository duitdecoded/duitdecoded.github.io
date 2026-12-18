const rmFmt = new Intl.NumberFormat('en-MY', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
const rmFmt0 = new Intl.NumberFormat('en-MY', { maximumFractionDigits: 0 })

/** RM1,234.50 */
export const rm = (n: number) => `RM${rmFmt.format(Number.isFinite(n) ? n : 0)}`
/** RM1,235 (no decimals) */
export const rm0 = (n: number) => `RM${rmFmt0.format(Number.isFinite(n) ? n : 0)}`
export const pct = (n: number, digits = 1) => `${(Number.isFinite(n) ? n : 0).toFixed(digits)}%`

/** Parse a user-typed amount. Empty string means 0; anything invalid returns NaN. */
export function parseAmount(raw: string): number {
  const s = raw.replace(/,/g, '').trim()
  if (s === '') return 0
  if (!/^\d*\.?\d*$/.test(s)) return NaN
  const n = Number(s)
  return Number.isFinite(n) ? n : NaN
}
