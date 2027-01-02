import { useEffect, useState, type ReactNode } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { SITE } from '../config'
import { applySeo } from '../lib/head'
import { useCountTo } from '../lib/glass'

/** Sets the page's title and search details from src/data/seo.ts. `title` is only used for pages not listed there. */
export function usePageTitle(title: string) {
  const { pathname } = useLocation()
  useEffect(() => { applySeo(pathname, `${title} | ${SITE.name}`) }, [pathname, title])
}

/** Every page's heading. On large screens the introduction sits beside the title instead of under it. */
export function PageHeader({ eyebrow, title, children }: { eyebrow?: ReactNode; title: ReactNode; children?: ReactNode }) {
  return (
    <section className={`container-dd page-top ${children ? 'lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,24rem)] xl:grid-cols-[minmax(0,1fr)_minmax(0,28rem)] lg:items-end lg:gap-12' : ''}`}>
      <div className="min-w-0">
        {eyebrow && <div className="eyebrow animate-rise">{eyebrow}</div>}
        <h1 className="mt-2 max-w-4xl text-[2.93rem] sm:text-7xl lg:text-[4rem] xl:text-[5.2rem] animate-rise" style={{ animationDelay: '60ms' }}>{title}</h1>
      </div>
      {children && <div className="mt-4 max-w-2xl text-pretty text-lg text-taupe animate-rise lg:mt-0 lg:pb-1.5" style={{ animationDelay: '120ms' }}>{children}</div>}
    </section>
  )
}

export function Disclaimer({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <p className={`flex gap-3 tile-warm p-4 text-sm leading-relaxed text-taupe ${className}`}>
      <svg className="mt-0.5 h-5 w-5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M12 8h.01M11 12h1v4h1" strokeLinecap="round" /></svg>
      <span>{children}</span>
    </p>
  )
}

/** Accessible amount input. Shows a validation message when the value isn't a valid positive number. */
export function MoneyField({ id, label, value, onChange, hint, prefix = 'RM', max, suffix }: {
  id: string; label: string; value: string; onChange: (v: string) => void; hint?: string; prefix?: string; max?: number; suffix?: string
}) {
  const s = value.replace(/,/g, '').trim()
  const n = Number(s)
  const invalid = s !== '' && (!/^\d*\.?\d*$/.test(s) || !Number.isFinite(n))
  const tooBig = !invalid && max !== undefined && n > max
  const err = invalid ? 'Enter a number, like 150 or 12.50' : tooBig ? `Please enter ${max!.toLocaleString('en-MY')} or less` : ''
  return (
    <div className="min-w-0">
      <label htmlFor={id} className="field-label">{label}</label>
      <div className="relative">
        {prefix && <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 font-bold text-taupe">{prefix}</span>}
        <input id={id} inputMode="decimal" autoComplete="off" maxLength={14} value={value} placeholder="0"
          onChange={e => onChange(e.target.value)}
          aria-invalid={Boolean(err)} aria-describedby={err ? `${id}-err` : hint ? `${id}-hint` : undefined}
          className={`field ${prefix ? 'pl-13' : ''} ${suffix ? 'pr-20' : ''} ${err ? 'border-clay' : ''}`} />
        {suffix && <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-sm font-semibold text-taupe">{suffix}</span>}
      </div>
      {err ? <p id={`${id}-err`} className="mt-1 text-sm font-semibold text-clay" role="alert">{err}</p>
        : hint ? <p id={`${id}-hint`} className="mt-1 text-sm text-taupe">{hint}</p> : null}
    </div>
  )
}

/**
 * Text that always fits its box. The size follows the box width and the number of characters,
 * so a long amount such as RM11,999,998.80 gets smaller instead of running outside its card.
 */
export function Fit({ children, max = 1.5, className = '' }: { children: string | number; max?: number; className?: string }) {
  const text = String(children), chars = Math.max(1, text.length)
  const shown = useCountTo(text)
  return (
    <span className="@container block min-w-0">
      <span className={`figure block [overflow-wrap:anywhere] ${className}`} style={{ fontSize: `clamp(.95rem, ${(100 / (chars * 0.5)).toFixed(2)}cqi, ${(max * 1.35).toFixed(2)}rem)` }}>{shown === text ? text : <><span aria-hidden="true">{shown}</span><span className="sr-only">{text}</span></>}</span>
    </span>
  )
}

/** Result cards sit side by side when there is room and stack when there isn't. */
export function StatGrid({ children }: { children: ReactNode }) {
  return <div className="flex flex-wrap gap-3">{children}</div>
}

export function Stat({ label, value, tone = 'ink', big = false, wide = false, note }: { label: string; value: string | number; tone?: 'ink' | 'forest' | 'clay'; big?: boolean; wide?: boolean; note?: string }) {
  const c = tone === 'forest' ? 'text-forest' : tone === 'clay' ? 'text-clay' : 'text-ink'
  return (
    <div className={`min-w-0 grow tile p-4 ${wide ? 'basis-full' : 'basis-32'}`}>
      <p className="text-sm font-semibold leading-snug text-taupe">{label}</p>
      <div className="mt-1.5"><Fit max={big ? 2.25 : 1.5} className={`font-extrabold ${c}`}>{value}</Fit></div>
      {note && <p className="mt-1 text-sm leading-snug text-taupe">{note}</p>}
    </div>
  )
}

export function SectionHead({ eyebrow, title, id, link }: { eyebrow: string; title: ReactNode; id?: string; link?: { to: string; label: string } }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-x-4 gap-y-1">
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h2 id={id} className="mt-2 text-4xl sm:text-6xl">{title}</h2>
      </div>
      {link && <Link to={link.to} className="link-arrow">{link.label} →</Link>}
    </div>
  )
}

/** Page header with optional sub-navigation; mobile-first type scale. */
export function LastUpdated({ date }: { date: string }) {
  return <p className="text-sm font-semibold text-taupe">Last updated: <time>{date}</time></p>
}

/** Small results bar that stays at the bottom of the screen on phones and tablets while the tool is in view. */
export function MobileSummary({ items }: { items: [label: string, value: string, warn: boolean][] }) {
  return (
    <div className="sticky bottom-3 z-10 mt-6 lg:hidden" aria-hidden="true">
      <div className="flex items-center justify-around gap-3 rounded-2xl deep px-4 py-3 text-cream shadow-xl">
        {items.map(([l, v, warn]) => (
          <div key={l} className="min-w-0 flex-1 text-center">
            <p className="text-[13px] font-semibold text-cream/70">{l}</p>
            <Fit max={1.125} className={`font-extrabold ${warn ? 'text-gold-soft' : ''}`}>{v}</Fit>
          </div>
        ))}
      </div>
    </div>
  )
}

/** Deleting takes two taps, so nothing disappears by accident. */
export function ConfirmButton({ children, confirm, onConfirm, className = 'btn-ghost' }: { children: ReactNode; confirm: string; onConfirm: () => void; className?: string }) {
  const [asking, setAsking] = useState(false)
  useEffect(() => {
    if (!asking) return
    const t = setTimeout(() => setAsking(false), 5000)
    return () => clearTimeout(t)
  }, [asking])
  return <button type="button" className={`${className} ${asking ? 'text-clay ring-2 ring-clay' : ''}`} onClick={() => { if (asking) { setAsking(false); onConfirm() } else setAsking(true) }}><span aria-live="polite">{asking ? confirm : children}</span></button>
}

/** Explains, in plain words, where a planner keeps its numbers. */
export function DeviceNote({ what, saved = true, children }: { what: string; saved?: boolean; children?: ReactNode }) {
  return (
    <div className="tile-green p-4 text-[15px]">
      <p className="flex items-center gap-2 font-bold text-forest">
        <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true"><rect x="5" y="11" width="14" height="9" rx="2" /><path d="M8 11V8a4 4 0 0 1 8 0v3" /></svg>
        {saved ? 'Saved only in this browser' : 'Not being saved'}
      </p>
      {saved
        ? <p className="mt-1">{what} stays in this browser’s storage on this device. It is never sent to us, and we can’t see it or recover it. Anyone using this browser could open it, so delete it on a shared computer. <Link className="font-bold underline" to="/privacy">How this works</Link></p>
        : <p className="mt-1">Your browser is blocking storage (private mode can do this). The page still works, but your entries will disappear when you close it.</p>}
      {children && <div className="mt-2 flex flex-wrap gap-2">{children}</div>}
    </div>
  )
}

export const NewTag = () => <span className="badge-gold rounded-full px-2 py-0.5 text-[12px] font-bold leading-snug">New</span>
