import { useCallback, useEffect, useMemo, useState, useSyncExternalStore } from 'react'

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
export const DEVICE_KEYS = { dashboard: 'dashboard-v1', forecast: 'forecast-v1', goals: 'goals-v1', challenges: 'challenges-v1', multiverse: 'multiverse-v1', learn: 'learn-v1' }

/* One shared copy of each saved entry, so two parts of a page (such as the forecast and its forms) always agree. */
const memory = new Map<string, unknown>()
let canSave = true
const listeners = new Set<() => void>()
const tell = () => listeners.forEach(l => l())
const subscribe = (l: () => void) => { listeners.add(l); return () => void listeners.delete(l) }
const current = (key: string) => {
  if (!memory.has(key)) memory.set(key, readLocal<unknown>(key, null))
  return memory.get(key)
}
// Another tab changed something: read it again, so an old copy never overwrites newer numbers.
if (typeof window !== 'undefined') window.addEventListener('storage', e => {
  if (e.key === null) memory.clear()
  else if (e.key.startsWith(PREFIX)) memory.delete(e.key.slice(PREFIX.length))
  tell()
})

/** Removes everything the visitor entered. Keeps only the random visitor id, which holds nothing they typed. */
export function clearDevice() {
  try { for (const k of Object.keys(localStorage)) if (k.startsWith(PREFIX) && k !== `${PREFIX}sid`) localStorage.removeItem(k) } catch { /* storage blocked: nothing saved */ }
  memory.clear()
  tell()
}

/**
 * Like useLocalState, for the planners, games and guides: checks saved data before using it,
 * leaves nothing behind once it is empty, and reports whether the browser allowed saving.
 */
export function useDeviceState<T>(key: string, clean: (raw: unknown) => T, isEmpty: (v: T) => boolean) {
  const raw = useSyncExternalStore(subscribe, () => current(key))
  const saved = useSyncExternalStore(subscribe, () => canSave)
  const value = useMemo(() => clean(raw), [clean, raw])
  const set = useCallback((next: T | ((v: T) => T)) => {
    const v = typeof next === 'function' ? (next as (v: T) => T)(clean(current(key))) : next
    memory.set(key, isEmpty(v) ? null : v)
    if (isEmpty(v)) removeLocal(key); else canSave = writeLocal(key, v)
    tell()
  }, [key, clean, isEmpty])
  return [value, set, saved] as const
}
