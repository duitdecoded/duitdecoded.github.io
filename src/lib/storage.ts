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
export function writeLocal<T>(key: string, value: T) {
  try { localStorage.setItem(PREFIX + key, JSON.stringify(value)) } catch { /* storage full or blocked: ignore */ }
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
