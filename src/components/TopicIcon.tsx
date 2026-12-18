import type { TopicSlug } from '../data/topics'

/** Simple geometric icons in the campaign palette. */
export function TopicIcon({ slug, className = 'h-14 w-14' }: { slug: TopicSlug | string; className?: string }) {
  const g = '#1C6E47', d = '#0F3B28', c = '#F6F0E2', gold = '#DDB066', clay = '#A9572F', b = '#D4C4A3'
  const art: Record<string, React.ReactNode> = {
    'epf-i-simpan': <>
      <rect x="14" y="22" width="36" height="34" rx="9" fill={c} stroke={d} strokeWidth="3" />
      <rect x="18" y="16" width="28" height="8" rx="4" fill={d} />
      <circle cx="26" cy="46" r="6" fill={gold} /><circle cx="38" cy="47" r="6" fill={gold} /><circle cx="32" cy="40" r="6" fill={gold} />
      <path d="M32 30c0-6 4-10 9-11-1 5-4 9-9 11z" fill={g} /></>,
    'budi95-petrol': <>
      <rect x="14" y="14" width="26" height="40" rx="6" fill={g} /><rect x="19" y="20" width="16" height="10" rx="3" fill={c} />
      <path d="M40 24h6l4 6v16a4 4 0 0 1-8 0V36" fill="none" stroke={d} strokeWidth="3.5" strokeLinecap="round" />
      <rect x="10" y="52" width="34" height="5" rx="2.5" fill={d} /></>,
    'credit-cards': <>
      <rect x="8" y="18" width="48" height="30" rx="6" fill={g} /><rect x="8" y="24" width="48" height="6" fill={d} />
      <rect x="14" y="36" width="12" height="7" rx="2" fill={gold} /><rect x="30" y="38" width="18" height="3" rx="1.5" fill={c} /></>,
    'buy-now-pay-later': <>
      <rect x="10" y="14" width="44" height="40" rx="8" fill={c} stroke={d} strokeWidth="3" /><rect x="10" y="14" width="44" height="11" rx="5" fill={g} />
      <rect x="16" y="31" width="9" height="9" rx="2.5" fill={gold} /><rect x="28" y="31" width="9" height="9" rx="2.5" fill={gold} /><rect x="40" y="31" width="9" height="9" rx="2.5" fill={b} />
      <rect x="16" y="43" width="9" height="6" rx="2" fill={b} /></>,
    'concert-instalments': <>
      <path d="M8 22h48v7a5 5 0 0 0 0 10v7H8v-7a5 5 0 0 0 0-10z" fill={gold} />
      <path d="M42 22v24" stroke={d} strokeWidth="2.5" strokeDasharray="3 3" />
      <path d="M24 26l2.6 5.3 5.8.8-4.2 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8-4.2-4.1 5.8-.8z" fill={d} /></>,
    'internship-scams': <>
      <rect x="10" y="26" width="38" height="28" rx="6" fill={g} /><rect x="22" y="20" width="14" height="8" rx="3" fill="none" stroke={d} strokeWidth="3" />
      <rect x="44" y="10" width="3.5" height="30" rx="1.5" fill={d} /><path d="M47 11c6-3 9 3 14 0v12c-5 3-8-3-14 0z" fill={clay} /></>,
    subscriptions: <>
      <rect x="10" y="12" width="44" height="34" rx="8" fill={d} /><path d="M28 22v14l12-7z" fill={c} />
      <path d="M20 54a14 6 0 0 0 24 0" fill="none" stroke={gold} strokeWidth="3.5" strokeLinecap="round" /><path d="M42 50l3 4-5 1" fill="none" stroke={gold} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" /></>,
    'emergency-funds': <>
      <path d="M10 34a22 22 0 0 1 44 0z" fill={g} /><path d="M32 12v40a5 5 0 0 1-10 0" fill="none" stroke={d} strokeWidth="3.5" strokeLinecap="round" />
      <path d="M10 34c4-4 7-4 11 0 4-4 7-4 11 0 4-4 7-4 11 0 4-4 7-4 11 0" fill={c} /></>,
    'social-spending': <>
      <circle cx="22" cy="26" r="9" fill={g} /><circle cx="42" cy="26" r="9" fill={gold} />
      <path d="M8 54c1-9 7-14 14-14s13 5 14 14z" fill={g} /><path d="M28 54c1-9 7-14 14-14s13 5 14 14z" fill={gold} />
      <rect x="26" y="8" width="12" height="9" rx="3" fill={c} stroke={d} strokeWidth="2.5" /><path d="M30 12.5h4" stroke={clay} strokeWidth="2.5" strokeLinecap="round" /></>,
    'reality-check': <>
      <rect x="10" y="10" width="44" height="44" rx="10" fill={c} stroke={d} strokeWidth="3" />
      <rect x="17" y="36" width="7" height="11" rx="2" fill={b} /><rect x="28.5" y="28" width="7" height="19" rx="2" fill={gold} /><rect x="40" y="20" width="7" height="27" rx="2" fill={g} />
      <path d="M16 22l8-5 6 4 10-7" fill="none" stroke={clay} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /></>,
    glossary: <>
      <path d="M12 14h18a4 4 0 0 1 4 4v34a4 4 0 0 0-4-4H12z" fill={g} /><path d="M52 14H34a4 4 0 0 0-4 4v34a4 4 0 0 1 4-4h18z" fill={gold} />
      <path d="M38 24h9M38 30h9M38 36h6" stroke={d} strokeWidth="2.5" strokeLinecap="round" /><path d="M17 26l4 8 4-8M18.5 31h5" fill="none" stroke={c} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" /></>,
  }
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      {art[slug] ?? <circle cx="32" cy="32" r="20" fill={g} />}
    </svg>
  )
}
