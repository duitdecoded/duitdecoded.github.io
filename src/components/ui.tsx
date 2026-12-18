import { useEffect, type ReactNode } from 'react'
import { SITE } from '../config'

export function usePageTitle(title: string) {
  useEffect(() => { document.title = title ? `${title} | ${SITE.name}` : `${SITE.name} | ${SITE.tagline}` }, [title])
}

export function PageHeader({ eyebrow, title, children }: { eyebrow?: string; title: ReactNode; children?: ReactNode }) {
  return (
    <section className="container-dd pt-14 pb-8 sm:pt-20">
      {eyebrow && <p className="eyebrow animate-rise">{eyebrow}</p>}
      <h1 className="mt-3 max-w-3xl text-4xl sm:text-6xl animate-rise" style={{ animationDelay: '60ms' }}>{title}</h1>
      {children && <div className="mt-5 max-w-2xl text-lg text-taupe animate-rise" style={{ animationDelay: '120ms' }}>{children}</div>}
    </section>
  )
}

export function Disclaimer({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <p className={`flex gap-3 rounded-2xl bg-sand/80 p-4 text-sm leading-relaxed text-taupe ${className}`}>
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
    <div>
      <label htmlFor={id} className="field-label">{label}</label>
      <div className="relative">
        {prefix && <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 font-bold text-taupe">{prefix}</span>}
        <input id={id} inputMode="decimal" autoComplete="off" value={value} placeholder="0"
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

export function Stat({ label, value, tone = 'ink', big = false }: { label: string; value: ReactNode; tone?: 'ink' | 'forest' | 'clay'; big?: boolean }) {
  const c = tone === 'forest' ? 'text-forest' : tone === 'clay' ? 'text-clay' : 'text-ink'
  return (
    <div className="rounded-2xl bg-white/60 p-4 ring-1 ring-beige/60">
      <p className="text-sm font-semibold text-taupe">{label}</p>
      <p className={`mt-1 font-extrabold tabular-nums ${big ? 'text-3xl sm:text-4xl' : 'text-2xl'} ${c}`}>{value}</p>
    </div>
  )
}
