import type { ReactNode } from 'react'
import type { PersonalityId } from './questions'
import { EMBLEMS } from './emblems'

export function Emblem({ id, className = '' }: { id: PersonalityId; className?: string }) {
  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
      {EMBLEMS[id].map((s, i) => <path key={i} d={s.d} fill={s.fill ?? 'none'} stroke={s.stroke} strokeWidth={s.w} strokeLinecap="round" strokeLinejoin="round" />)}
    </svg>
  )
}

/** A gold arched mirror. Whatever is inside is the "reflection". */
export function Mirror({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`mm-mirror ${className}`} aria-hidden="true"><div className="mm-mirror-glass">{children}</div></div>
}

export const Orbs = () => <div className="mm-orbs" aria-hidden="true"><i /><i /><i /><i /><i /></div>
