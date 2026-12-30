import { useEffect, useRef, useState, type RefObject } from 'react'

export const reducedMotion = () => typeof window !== 'undefined' && Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches)

/**
 * Fades sections in as they scroll into view. Only touches things that start below the screen when a page opens,
 * so nothing on the first screen, and nothing that appears later (answers, results), is ever held back.
 */
export function useScrollReveals(main: RefObject<HTMLElement | null>, pathname: string) {
  useEffect(() => {
    const root = main.current
    if (!root || reducedMotion() || !('IntersectionObserver' in window)) return
    const release = (el: Element) => {
      el.setAttribute('data-reveal', 'in')
      setTimeout(() => el.removeAttribute('data-reveal'), 800)
    }
    const io = new IntersectionObserver(es => { for (const e of es) if (e.isIntersecting) { io.unobserve(e.target); release(e.target) } }, { rootMargin: '0px 0px -6% 0px' })
    const scan = () => {
      const seen: Element[] = []
      for (const el of root.querySelectorAll('.card, .glass, .deep, h2')) {
        if (seen.some(s => s.contains(el))) continue // the panel around it already moves
        const r = el.getBoundingClientRect()
        if (r.height && r.top > window.innerHeight) { el.setAttribute('data-reveal', 'wait'); io.observe(el); seen.push(el) }
      }
    }
    // Pages load on demand, so wait for this page's heading before looking
    let tries = 0, t = 0
    const wait = () => { if (root.querySelector('h1')) scan(); else if (tries++ < 60) t = window.setTimeout(wait, 50) }
    t = window.setTimeout(wait, 60)
    return () => { clearTimeout(t); io.disconnect(); root.querySelectorAll('[data-reveal]').forEach(el => el.removeAttribute('data-reveal')) }
  }, [main, pathname])
}

/** Moves the soft highlight on a glass panel to where the pointer is. Mouse only. */
export function useGlassLight() {
  useEffect(() => {
    if (!window.matchMedia?.('(hover: hover)').matches || reducedMotion()) return
    let frame = 0
    const move = (e: PointerEvent) => {
      if (frame) return
      frame = requestAnimationFrame(() => {
        frame = 0
        const el = (e.target as Element | null)?.closest?.<HTMLElement>('.card, .glass, .deep')
        if (!el) return
        const r = el.getBoundingClientRect()
        el.style.setProperty('--mx', `${Math.round(e.clientX - r.left)}px`)
        el.style.setProperty('--my', `${Math.round(e.clientY - r.top)}px`)
      })
    }
    document.addEventListener('pointermove', move, { passive: true })
    return () => { document.removeEventListener('pointermove', move); cancelAnimationFrame(frame) }
  }, [])
}

const NUM = /^(\D*?)(\d[\d,]*(?:\.\d+)?)(\D*)$/
/** Splits "RM1,234.50 a month" into its number and the words around it. Null when there isn't exactly one number. */
export function splitNumber(text: string) {
  const m = NUM.exec(text)
  if (!m) return null
  const raw = m[2].replace(/,/g, '')
  return { before: m[1], after: m[3], value: Number(raw), decimals: raw.split('.')[1]?.length ?? 0, commas: m[2].includes(',') || Number(raw) >= 1000 }
}

/** Counts smoothly from the last amount to the new one. Always finishes on exactly the text it was given. */
export function useCountTo(text: string, ms = 450) {
  const [shown, setShown] = useState(text)
  const current = useRef(text) // what is on screen right now
  useEffect(() => {
    if (text === current.current) return
    const a = splitNumber(current.current), b = splitNumber(text)
    let frame = 0
    const show = (v: string) => { current.current = v; setShown(v) }
    const done = () => show(text)
    if (!a || !b || a.before !== b.before || a.after !== b.after || reducedMotion() || document.hidden) { frame = requestAnimationFrame(done); return () => cancelAnimationFrame(frame) }
    const t0 = performance.now()
    const step = (t: number) => {
      const k = Math.min(1, Math.max(0, (t - t0) / ms))
      if (k === 1) { done(); return }
      const v = a.value + (b.value - a.value) * (1 - (1 - k) ** 3)
      show(b.before + v.toLocaleString('en-MY', { minimumFractionDigits: b.decimals, maximumFractionDigits: b.decimals, useGrouping: b.commas }) + b.after)
      frame = requestAnimationFrame(step)
    }
    frame = requestAnimationFrame(step)
    return () => cancelAnimationFrame(frame)
  }, [text, ms])
  return shown
}
