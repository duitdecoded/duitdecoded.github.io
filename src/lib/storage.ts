import { useEffect, useState } from 'react'

const PREFIX = 'dd:'

export function readLocal<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(PREFIX + key)
    return raw === null ? fallback : (JSON.parse(raw) as T)
  } catch {
    return fallback
  }
}
/** Returns false if the browser refused (storage full, or blocked in private mode). */
export function writeLocal<T>(key: string, value: T): boolean {
  try { localStorage.setItem(PREFIX + key, JSON.stringify(value)); return true } catch { return false }
}
export function removeLocal(key: string) {
  try { localStorage.removeItem(PREFIX + key) } catch { /* ignore */ }
}

/** useState that is saved to localStorage on this device only. */
export function useLocalState<T>(key: string, fallback: T) {
  const [value, setValue] = useState<T>(() => readLocal(key, fallback))
  useEffect(() => { writeLocal(key, value) }, [key, value])
  return [value, setValue] as const
}

/** Everything a visitor can type or do that this site keeps on their device. Listed on the Privacy page. */
export const DEVICE_KEYS = { dashboard: 'dashboard-v1', goals: 'goals-v1', challenges: 'challenges-v1', multiverse: 'multiverse-v1' }

/** Removes everything the visitor entered. Keeps only the random visitor id, which holds nothing they typed. */
export function clearDevice() {
  try { for (const k of Object.keys(localStorage)) if (k.startsWith(PREFIX) && k !== `${PREFIX}sid`) localStorage.removeItem(k) } catch { /* storage blocked: nothing saved */ }
}

/**
 * Like useLocalState, for the planners and games: checks saved data before using it,
 * leaves nothing behind once it is empty, and reports whether the browser allowed saving.
 */
export function useDeviceState<T>(key: string, clean: (raw: unknown) => T, isEmpty: (v: T) => boolean) {
  const [value, setValue] = useState<T>(() => clean(readLocal<unknown>(key, null)))
  const [saved, setSaved] = useState(true)
  useEffect(() => {
    if (isEmpty(value)) { removeLocal(key); return }
    setSaved(writeLocal(key, value))
  }, [key, value, isEmpty])
  return [value, setValue, saved] as const
}
