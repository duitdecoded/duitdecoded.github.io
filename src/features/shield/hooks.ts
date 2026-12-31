import { useEffect, useRef, type RefObject } from 'react'
import { scrollBehavior } from '../../lib/motion'

/** Moves the visitor to a new result, for eyes and for screen readers. */
export function useReveal<T>(value: T | null): RefObject<HTMLDivElement | null> {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!value || !ref.current) return
    ref.current.focus({ preventScroll: true })
    const top = ref.current.getBoundingClientRect().top
    if (top < 90 || top > innerHeight * 0.6) window.scrollTo({ top: top + scrollY - 100, behavior: scrollBehavior() })
  }, [value])
  return ref
}

/** Hands text from one Scam Shield page to the next in memory only, so it never appears in the address or browser history. */
let waiting: string | null = null
export const handOver = (text: string) => { waiting = text }
export const peekHandOver = () => waiting
export const clearHandOver = () => { waiting = null }
