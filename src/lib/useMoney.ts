import { useCallback, useSyncExternalStore } from 'react'
import { cleanSettings, settingsEmpty } from './forecast'
import { cleanDashboard, emptyMonth, type Dashboard, type Month } from './money'
import { DEVICE_KEYS, useDeviceState } from './storage'
import { dayOf } from './today'

/* Saved numbers shared by My Money Dashboard and Money Forecast. Everything stays in this browser. */

/** What Money Forecast adds: expected income, one-off payments and an optional weekly estimate. */
export const useSettings = () => useDeviceState(DEVICE_KEYS.forecast, cleanSettings, settingsEmpty)

const noMonths = (d: Dashboard) => Object.keys(d.months).length === 0
/** The dashboard's own records, and a safe way to change one month of them. */
export function useMonths() {
  const [data, setData, saved] = useDeviceState(DEVICE_KEYS.dashboard, cleanDashboard, noMonths)
  const change = useCallback((key: string, f: (m: Month) => Month) => setData(d => ({ months: { ...d.months, [key]: f(d.months[key] ?? emptyMonth()) } })), [setData])
  return { data, setData, change, saved }
}

/** Today's date, which moves on by itself if the page is left open past midnight. */
const watchDay = (tell: () => void) => {
  const t = setInterval(tell, 60_000)
  document.addEventListener('visibilitychange', tell)
  return () => { clearInterval(t); document.removeEventListener('visibilitychange', tell) }
}
export const useToday = () => useSyncExternalStore(watchDay, () => dayOf(new Date()))
