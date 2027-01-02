import type { TopicSlug } from '../data/topics'

/** Simple geometric icons in the campaign palette. */
export function TopicIcon({ slug, className = 'h-14 w-14' }: { slug: TopicSlug | string; className?: string }) {
  const g = '#1C6E47', d = '#0F3B28', c = '#F6F0E2', gold = '#DDB066', clay = '#A9572F', b = '#D4C4A3'
  const art: Record<string, React.ReactNode> = {
    'scam-shield': <>
      <path d="M32 6l22 8v16c0 14-9 23-22 28C19 53 10 44 10 30V14z" fill={g} stroke={gold} strokeWidth="3" strokeLinejoin="round" /><path d="M22 31l7 7 14-15" fill="none" stroke={c} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" /></>,
    'shield-message': <>
      <path d="M8 12h48v32H28L16 55V44H8z" fill={g} /><path d="M17 23h30M17 32h18" stroke={c} strokeWidth="4" strokeLinecap="round" /><circle cx="50" cy="46" r="9" fill={clay} /><path d="M50 41v5" stroke={c} strokeWidth="3" strokeLinecap="round" /><circle cx="50" cy="50" r="1.7" fill={c} /></>,
    'shield-screenshot': <>
      <rect x="16" y="6" width="32" height="52" rx="7" fill={d} /><rect x="20" y="13" width="24" height="36" rx="3" fill={c} /><path d="M25 21h14M25 28h9" stroke={b} strokeWidth="3.5" strokeLinecap="round" /><path d="M10 38h44" stroke={gold} strokeWidth="4" strokeLinecap="round" /></>,
    'shield-link': <>
      <path d="M28 36l8-8M24 28l-7 7a9 9 0 0 0 13 13l6-6M40 36l7-7a9 9 0 0 0-13-13l-6 6" fill="none" stroke={g} strokeWidth="5.5" strokeLinecap="round" /><circle cx="50" cy="50" r="8" fill={gold} /><path d="M47 50h6" stroke={d} strokeWidth="3" strokeLinecap="round" /></>,
    'shield-help': <>
      <circle cx="32" cy="32" r="24" fill={c} stroke={d} strokeWidth="3" /><path d="M23 19c-4 3-2 11 5 18s15 9 18 5l-6-7-5 2c-3-2-5-4-7-7l2-5z" fill={clay} /></>,
    'shield-alerts': <>
      <path d="M16 44c4-4 4-9 4-15a12 12 0 0 1 24 0c0 6 0 11 4 15z" fill={gold} /><path d="M26 49a6 6 0 0 0 12 0z" fill={d} /><path d="M10 26c0-6 3-11 7-14M54 26c0-6-3-11-7-14" fill="none" stroke={g} strokeWidth="4" strokeLinecap="round" /></>,
    'shield-checkup': <>
      <rect x="13" y="12" width="38" height="46" rx="7" fill={g} /><rect x="23" y="7" width="18" height="10" rx="4" fill={gold} /><path d="M20 28l3 3 5-6M20 43l3 3 5-6" fill="none" stroke={c} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" /><path d="M34 29h10M34 44h10" stroke={c} strokeWidth="3.5" strokeLinecap="round" /></>,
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
    'first-payslip': <>
      <path d="M14 8h36v48l-6-4-6 4-6-4-6 4-6-4-6 4z" fill={c} stroke={d} strokeWidth="3" strokeLinejoin="round" />
      <rect x="20" y="15" width="24" height="7" rx="3" fill={g} /><path d="M21 29h13M21 36h13" stroke={b} strokeWidth="3.5" strokeLinecap="round" /><path d="M39 29h4M39 36h4" stroke={clay} strokeWidth="3.5" strokeLinecap="round" /><rect x="20" y="42" width="24" height="5" rx="2.5" fill={gold} /></>,
    'socso-and-eis': <>
      <path d="M32 7l21 7v16c0 13-8 22-21 27-13-5-21-14-21-27V14z" fill={g} /><path d="M32 13l15 5v12c0 9-5 16-15 20z" fill={d} opacity=".45" />
      <path d="M32 21v20M22 31h20" stroke={c} strokeWidth="6" strokeLinecap="round" /></>,
    'pcb-income-tax': <>
      <path d="M14 8h26l10 10v38H14z" fill={c} stroke={d} strokeWidth="3" strokeLinejoin="round" /><path d="M40 8v10h10" fill={b} stroke={d} strokeWidth="3" strokeLinejoin="round" />
      <path d="M24 46l16-18" stroke={g} strokeWidth="4" strokeLinecap="round" /><circle cx="25" cy="30" r="4.5" fill={gold} /><circle cx="39" cy="44" r="4.5" fill={clay} /></>,
    'scholarships-and-aid': <>
      <path d="M32 13L4 26l28 13 28-13z" fill={g} /><path d="M16 34v11c8 8 24 8 32 0V34l-16 7z" fill={d} />
      <path d="M54 29v15" stroke={gold} strokeWidth="3.5" strokeLinecap="round" /><circle cx="54" cy="47" r="4.5" fill={gold} /></>,
    'renting-first-room': <>
      <path d="M8 31L32 10l24 21v3H8z" fill={clay} /><rect x="13" y="32" width="38" height="23" rx="3" fill={c} stroke={d} strokeWidth="3" />
      <rect x="27" y="38" width="11" height="17" rx="2" fill={g} /><circle cx="35" cy="47" r="1.6" fill={gold} /><rect x="17.5" y="38" width="6" height="7" rx="1.5" fill={gold} /></>,
    'insurance-and-takaful': <>
      <circle cx="21" cy="45" r="7" fill={gold} /><circle cx="43" cy="45" r="7" fill={gold} /><path d="M10 58c1-6 5-8 11-8s10 2 11 8zM32 58c1-6 5-8 11-8s10 2 11 8z" fill={d} />
      <path d="M8 30a24 22 0 0 1 48 0c-4-4-8-4-12 0-4-4-8-4-12 0-4-4-8-4-12 0-4-4-8-4-12 0z" fill={g} /><path d="M32 30v8" stroke={d} strokeWidth="3" strokeLinecap="round" /></>,
    'e-wallets': <>
      <rect x="17" y="6" width="30" height="52" rx="7" fill={d} /><rect x="21" y="12" width="22" height="38" rx="2" fill={c} />
      <rect x="24" y="17" width="7" height="7" rx="1.5" fill={g} /><rect x="33" y="17" width="7" height="7" rx="1.5" fill={g} /><rect x="24" y="26" width="7" height="7" rx="1.5" fill={g} /><rect x="33" y="26" width="3" height="3" fill={clay} /><rect x="37" y="30" width="3" height="3" fill={clay} /><rect x="24" y="39" width="16" height="6" rx="3" fill={gold} /></>,
    'foreign-exchange': <>
      <circle cx="22" cy="24" r="14" fill={gold} /><circle cx="42" cy="40" r="14" fill={g} /><text x="22" y="29" textAnchor="middle" fontSize="12" fontWeight="800" fill={d}>RM</text><text x="42" y="46.5" textAnchor="middle" fontSize="18" fontWeight="800" fill={c}>$</text>
      <path d="M42 12c7 0 11 4 11 10M53 22l-4-4M53 22l4-4M22 52c-7 0-11-4-11-10M11 42l-4 4M11 42l4 4" fill="none" stroke={clay} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /></>,
    'side-hustle-pricing': <>
      <path d="M33 8h20a3 3 0 0 1 3 3v20L31 56a4 4 0 0 1-6 0L8 39a4 4 0 0 1 0-6z" fill={gold} /><circle cx="46" cy="18" r="4.5" fill={c} stroke={d} strokeWidth="2.5" /><text x="28" y="40" textAnchor="middle" fontSize="14" fontWeight="800" fill={d}>RM</text></>,
    'freelancing-malaysia': <>
      <rect x="12" y="10" width="40" height="27" rx="5" fill={d} /><rect x="17" y="15" width="30" height="17" rx="2" fill={c} /><path d="M22 27l5-5 5 4 9-8" fill="none" stroke={g} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M6 40h52l-4 7H10z" fill={g} /><rect x="38" y="42" width="18" height="15" rx="2.5" fill={gold} /><path d="M42 47h10M42 52h6" stroke={d} strokeWidth="2.5" strokeLinecap="round" /></>,
    'marketplace-rights': <>
      <path d="M12 22h34l4 34H8z" fill={g} /><path d="M21 27v-8a8 8 0 0 1 16 0v8" fill="none" stroke={d} strokeWidth="3.5" strokeLinecap="round" />
      <circle cx="45" cy="42" r="13" fill={clay} /><path d="M45 35v8" stroke={c} strokeWidth="4" strokeLinecap="round" /><circle cx="45" cy="48.5" r="2.3" fill={c} /></>,
    'reality-check': <>
      <rect x="10" y="10" width="44" height="44" rx="10" fill={c} stroke={d} strokeWidth="3" />
      <rect x="17" y="36" width="7" height="11" rx="2" fill={b} /><rect x="28.5" y="28" width="7" height="19" rx="2" fill={gold} /><rect x="40" y="20" width="7" height="27" rx="2" fill={g} />
      <path d="M16 22l8-5 6 4 10-7" fill="none" stroke={clay} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /></>,
    glossary: <>
      <path d="M12 14h18a4 4 0 0 1 4 4v34a4 4 0 0 0-4-4H12z" fill={g} /><path d="M52 14H34a4 4 0 0 0-4 4v34a4 4 0 0 1 4-4h18z" fill={gold} />
      <path d="M38 24h9M38 30h9M38 36h6" stroke={d} strokeWidth="2.5" strokeLinecap="round" /><path d="M17 26l4 8 4-8M18.5 31h5" fill="none" stroke={c} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" /></>,
    dashboard: <>
      <rect x="9" y="12" width="46" height="40" rx="9" fill={c} stroke={d} strokeWidth="3" />
      <path d="M26 24a10 10 0 1 0 10 10H26z" fill={g} /><path d="M30 20a10 10 0 0 1 10 10H30z" fill={gold} />
      <path d="M44 38h5M44 44h5" stroke={clay} strokeWidth="3" strokeLinecap="round" /></>,
    forecast: <>
      <rect x="9" y="12" width="46" height="40" rx="9" fill={c} stroke={d} strokeWidth="3" />
      <path d="M16 25l8 5 8-3" fill="none" stroke={g} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" /><path d="M37 30l4 4M45 38l3 4" stroke={gold} strokeWidth="4" strokeLinecap="round" />
      <circle cx="32" cy="27" r="4.5" fill={d} /><path d="M16 45h32" stroke={clay} strokeWidth="2.5" strokeLinecap="round" /></>,
    goals: <>
      <path d="M8 54l16-26 9 13 7-10 16 23z" fill={g} /><path d="M24 28l5 8-5 3-4-4z" fill={c} />
      <path d="M40 31V10" stroke={d} strokeWidth="3.5" strokeLinecap="round" /><path d="M41 11l14 5-14 6z" fill={gold} /></>,
    challenges: <>
      <path d="M22 34l-6 20 9-4 6 8 4-20zM42 34l6 20-9-4-6 8-4-20z" fill={clay} />
      <circle cx="32" cy="25" r="17" fill={gold} /><circle cx="32" cy="25" r="11" fill={c} /><path d="M26 25l4 4 8-8" fill="none" stroke={d} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" /></>,
    multiverse: <>
      <path d="M12 32h10c10 0 8-18 20-18h4M22 32c10 0 8 18 20 18h4M22 32h24" fill="none" stroke={d} strokeWidth="3.5" strokeLinecap="round" />
      <circle cx="12" cy="32" r="6" fill={g} /><circle cx="50" cy="14" r="6" fill={gold} /><circle cx="50" cy="32" r="6" fill={b} /><circle cx="50" cy="50" r="6" fill={clay} /></>,
    'money-mirror': <>
      <path d="M12 54V28a20 20 0 0 1 40 0v26z" fill={gold} /><path d="M17 50V28a15 15 0 0 1 30 0v22z" fill={c} />
      <circle cx="32" cy="29" r="6" fill={g} /><path d="M21 50c1-9 5-12 11-12s10 3 11 12z" fill={g} />
      <path d="M22 30a10 10 0 0 1 5-9" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" /><rect x="8" y="52" width="48" height="5" rx="2.5" fill={d} /></>,
    'ccris-and-ctos': <><rect x="12" y="8" width="32" height="44" rx="5" fill={c} stroke={d} strokeWidth="3" /><path d="M20 20h16M20 28h16M20 36h9" stroke={b} strokeWidth="4" strokeLinecap="round" /><circle cx="43" cy="42" r="11" fill={gold} stroke={d} strokeWidth="3" /><path d="M51 51l6 6" stroke={d} strokeWidth="5" strokeLinecap="round" /></>,
    'paying-off-debt': <><path d="M8 54h48" stroke={d} strokeWidth="4" strokeLinecap="round" /><rect x="10" y="14" width="10" height="36" rx="3" fill={clay} /><rect x="24" y="24" width="10" height="26" rx="3" fill={gold} /><rect x="38" y="36" width="10" height="14" rx="3" fill={g} /><path d="M28 10l22 14M50 24l-2-9M50 24l-9 1" fill="none" stroke={d} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" /></>,
    'ptptn-repayment': <><path d="M4 24L32 12l28 12-28 12z" fill={g} /><path d="M16 31v10c4 5 28 5 32 0V31l-16 7z" fill={d} /><path d="M54 27v14" stroke={gold} strokeWidth="3.5" strokeLinecap="round" /><circle cx="54" cy="47" r="7" fill={gold} /></>,
    'first-car-costs': <><path d="M14 30l6-13h22l8 13z" fill={d} /><path d="M21 28l4-8h6v8zM35 20h5l5 8H35z" fill={c} /><rect x="6" y="28" width="52" height="17" rx="7" fill={g} /><circle cx="19" cy="46" r="7" fill={d} /><circle cx="45" cy="46" r="7" fill={d} /><circle cx="19" cy="46" r="2.6" fill={gold} /><circle cx="45" cy="46" r="2.6" fill={gold} /></>,
    'car-loans-hire-purchase': <><circle cx="20" cy="22" r="13" fill={gold} /><circle cx="20" cy="22" r="5" fill={c} /><path d="M30 31l22 22M42 43l6-6M48 49l5-5" stroke={d} strokeWidth="5" strokeLinecap="round" /><path d="M38 12h18M38 21h12" stroke={g} strokeWidth="4.5" strokeLinecap="round" /></>,
    'inflation-explained': <><path d="M10 24h44l-5 28H15z" fill={g} /><path d="M20 24l8-14M44 24l-8-14" stroke={d} strokeWidth="4" strokeLinecap="round" /><path d="M32 47V32M25 38l7-7 7 7" fill="none" stroke={c} strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" /></>,
    'compound-interest': <><path d="M32 56V30" stroke={d} strokeWidth="4" strokeLinecap="round" /><path d="M32 34C18 34 12 26 12 14c13 0 20 7 20 20z" fill={g} /><path d="M32 42c0-12 7-18 20-18 0 12-7 18-20 18z" fill={gold} /><path d="M14 57h36" stroke={d} strokeWidth="4.5" strokeLinecap="round" /></>,
    'investing-and-risk': <><rect x="7" y="9" width="50" height="46" rx="8" fill={c} stroke={d} strokeWidth="3" /><path d="M14 42l10-12 8 8 7-17 11 9" fill="none" stroke={g} strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" /><circle cx="39" cy="21" r="4" fill={gold} /><circle cx="32" cy="38" r="4" fill={clay} /></>,
    'diversification': <><path d="M32 32V8a24 24 0 0 1 22.8 16.6z" fill={gold} /><path d="M32 32l22.8-7.4A24 24 0 0 1 32 56z" fill={g} /><path d="M32 32v24A24 24 0 0 1 9.2 24.6z" fill={d} /><path d="M32 32L9.2 24.6A24 24 0 0 1 32 8z" fill={clay} /><circle cx="32" cy="32" r="7" fill={c} /></>,
    'asb-asm-fixed-deposit': <><path d="M8 24L32 9l24 15z" fill={d} /><rect x="13" y="28" width="8" height="19" rx="2" fill={g} /><rect x="28" y="28" width="8" height="19" rx="2" fill={gold} /><rect x="43" y="28" width="8" height="19" rx="2" fill={clay} /><rect x="8" y="50" width="48" height="6" rx="3" fill={d} /></>,
    'where-to-keep-savings': <><rect x="8" y="12" width="48" height="38" rx="8" fill={g} /><rect x="14" y="18" width="36" height="26" rx="4" fill={c} /><circle cx="33" cy="31" r="9" fill={gold} stroke={d} strokeWidth="3" /><path d="M33 31V25M33 31l5 3" stroke={d} strokeWidth="3" strokeLinecap="round" /><path d="M16 50v6M48 50v6" stroke={d} strokeWidth="5" strokeLinecap="round" /></>,
    'monthly-budget': <><path d="M8 30L32 10l24 20v24a3 3 0 0 1-3 3H11a3 3 0 0 1-3-3z" fill={g} /><rect x="17" y="32" width="30" height="7" rx="3.5" fill={gold} /><rect x="17" y="43" width="18" height="7" rx="3.5" fill={c} /></>,
    'discounts-and-sales': <><path d="M10 12h22l24 24a4 4 0 0 1 0 6L42 56a4 4 0 0 1-6 0L10 32z" fill={clay} /><circle cx="20" cy="22" r="4" fill={c} /><path d="M30 42l10-12" stroke={c} strokeWidth="3.5" strokeLinecap="round" /><circle cx="30" cy="32" r="3" fill={gold} /><circle cx="40" cy="41" r="3" fill={gold} /></>,
    'lending-and-guarantors': <><rect x="12" y="7" width="40" height="38" rx="5" fill={c} stroke={d} strokeWidth="3" /><path d="M20 17h24M20 25h16" stroke={b} strokeWidth="4" strokeLinecap="round" /><path d="M18 38c5-7 8 3 12-2s5-2 8 0" fill="none" stroke={clay} strokeWidth="3" strokeLinecap="round" /><path d="M36 53l17-17 6 6-17 17-8 1z" fill={g} /></>,
    'investment-scams': <><path d="M8 50l14-16 9 8 18-26" fill="none" stroke={g} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" /><path d="M38 15h12v12" fill="none" stroke={g} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" /><path d="M46 32l13 23H33z" fill={clay} stroke={c} strokeWidth="2.5" strokeLinejoin="round" /><path d="M46 41v6" stroke={c} strokeWidth="3" strokeLinecap="round" /><circle cx="46" cy="51" r="1.7" fill={c} /></>,
    'money-mules': <><rect x="6" y="16" width="44" height="29" rx="5" fill={g} /><path d="M6 25h44" stroke={d} strokeWidth="6" /><path d="M13 37h12" stroke={c} strokeWidth="3.5" strokeLinecap="round" /><circle cx="46" cy="45" r="12" fill={clay} stroke={c} strokeWidth="2.5" /><path d="M39 52l14-14" stroke={c} strokeWidth="4" strokeLinecap="round" /></>,
    'first-job-offer': <><rect x="6" y="20" width="52" height="34" rx="7" fill={g} /><path d="M24 20v-5a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v5" fill="none" stroke={d} strokeWidth="4.5" /><path d="M6 34h52" stroke={d} strokeWidth="3.5" /><rect x="26" y="29" width="12" height="11" rx="3" fill={gold} /></>,
    'debit-vs-credit-cards': <><rect x="4" y="10" width="42" height="27" rx="5" fill={g} /><rect x="4" y="17" width="42" height="6" rx="0" fill={d} /><rect x="18" y="28" width="42" height="27" rx="5" fill={gold} stroke={c} strokeWidth="2.5" /><rect x="24" y="35" width="9" height="7" rx="2" fill={d} /><path d="M24 48h16" fill="none" stroke={d} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" /></>,
    'duitnow-explained': <><rect x="8" y="7" width="26" height="46" rx="6" fill={d} /><rect x="12" y="13" width="18" height="30" rx="2" fill={c} /><circle cx="21" cy="48" r="2.2" fill={gold} /><path d="M28 28h26M46 19l9 9-9 9" fill="none" stroke={g} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" /><path d="M40 47h14" fill="none" stroke={gold} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" /></>,
    'personal-loans-moneylenders': <><rect x="8" y="7" width="34" height="46" rx="5" fill={c} stroke={d} strokeWidth="3" /><path d="M16 17h18M16 25h12" fill="none" stroke={b} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" /><path d="M17 43l14-9" fill="none" stroke={clay} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" /><circle cx="18" cy="35" r="2.6" fill={clay} /><circle cx="30" cy="42" r="2.6" fill={clay} /><circle cx="47" cy="44" r="12" fill={gold} stroke={d} strokeWidth="3" /><path d="M47 38v7l4 3" fill="none" stroke={d} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /></>,
    'banking-fees': <><rect x="10" y="6" width="38" height="50" rx="4" fill={c} stroke={d} strokeWidth="3" /><path d="M18 16h22M18 24h22M18 32h12" fill="none" stroke={b} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" /><rect x="18" y="40" width="22" height="8" rx="3" fill={clay} /><circle cx="49" cy="47" r="10" fill={gold} stroke={d} strokeWidth="3" /><path d="M45 47h8" fill="none" stroke={d} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" /></>,
    'splitting-bills': <><path d="M12 6h17v52l-4-4-4 4-4-4-5 4z" fill={g} /><path d="M35 6h17v52l-5-4-4 4-4-4-4 4z" fill={gold} /><path d="M17 17h7M17 25h7" fill="none" stroke={c} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" /><path d="M40 17h7M40 25h7" fill="none" stroke={d} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" /><path d="M32 4v56" stroke={clay} strokeWidth="3" strokeDasharray="4 5" strokeLinecap="round" /></>,
    'cost-per-use': <><path d="M6 40c8 0 12-4 14-14l9 6c4 7 12 10 25 11 3 0 4 3 4 6H6z" fill={g} /><rect x="6" y="48" width="52" height="6" rx="3" fill={d} /><path d="M27 34l-4 4M33 38l-4 4" fill="none" stroke={c} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /><path d="M38 12h16M38 20h10" fill="none" stroke={gold} strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" /><circle cx="30" cy="16" r="4" fill={clay} /></>,
    'refunds-and-returns': <><rect x="16" y="22" width="36" height="32" rx="4" fill={gold} /><rect x="29" y="22" width="10" height="12" rx="0" fill={clay} /><path d="M16 54h36" fill="none" stroke={d} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" /><path d="M50 14H22a9 9 0 0 0-9 9M22 6l-8 8 8 8" fill="none" stroke={g} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" /></>,
    'student-travel-budget': <><rect x="10" y="20" width="44" height="34" rx="7" fill={g} /><path d="M24 20v-6a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v6" fill="none" stroke={d} strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" /><rect x="18" y="20" width="5" height="34" rx="0" fill={gold} /><rect x="41" y="20" width="5" height="34" rx="0" fill={gold} /><path d="M19 57h3M42 57h3" fill="none" stroke={d} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" /><circle cx="32" cy="37" r="6" fill={c} /></>,
    'reits-explained': <><rect x="8" y="24" width="20" height="32" rx="3" fill={g} /><rect x="30" y="10" width="24" height="46" rx="3" fill={d} /><path d="M14 33h8M14 42h8" fill="none" stroke={c} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" /><path d="M37 20h3M45 20h3M37 29h3M45 29h3M37 38h3M45 38h3" fill="none" stroke={gold} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" /><path d="M4 57h56" fill="none" stroke={d} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" /></>,
    'investment-fees': <><circle cx="30" cy="34" r="22" fill={g} /><path d="M30 34V12a22 22 0 0 1 13 4.2z" fill={clay} /><circle cx="30" cy="34" r="8" fill={c} /><path d="M50 8l-8 8" fill="none" stroke={clay} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" /><path d="M49 18h9" fill="none" stroke={gold} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" /></>,
    'bonds-and-sukuk': <><path d="M32 34l11 20H21z" fill={d} /><path d="M8 40L56 24" fill="none" stroke={g} strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" /><circle cx="14" cy="29" r="8" fill={gold} stroke={d} strokeWidth="3" /><path d="M41 6h14v12H41z" fill={clay} /><path d="M44 12h8" fill="none" stroke={c} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /></>,
    'robo-advisors': <><path d="M32 16V8" fill="none" stroke={d} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" /><circle cx="32" cy="7" r="3.5" fill={gold} /><rect x="10" y="16" width="44" height="32" rx="9" fill={g} /><rect x="16" y="22" width="32" height="18" rx="5" fill={c} /><circle cx="25" cy="31" r="3.6" fill={d} /><circle cx="39" cy="31" r="3.6" fill={d} /><path d="M24 56V48M40 56V48" fill="none" stroke={d} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" /><path d="M27 44h10" fill="none" stroke={gold} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" /></>,
    'part-time-jobs': <><circle cx="30" cy="32" r="23" fill={c} stroke={d} strokeWidth="3" /><path d="M30 18v14l10 6" fill="none" stroke={g} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" /><path d="M30 32V9a23 23 0 0 1 23 23z" fill={gold} opacity=".55" /><circle cx="30" cy="32" r="3" fill={d} /><rect x="42" y="42" width="16" height="14" rx="4" fill={clay} /><path d="M47 42v-3h6v3" fill="none" stroke={d} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" /></>,
    'freelance-invoices': <><path d="M12 6h28l12 12v40H12z" fill={c} stroke={d} strokeWidth="3" strokeLinejoin="round" /><path d="M40 6v12h12" fill="none" stroke={d} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /><path d="M20 24h14M20 32h22" fill="none" stroke={b} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" /><rect x="20" y="40" width="24" height="10" rx="4" fill={g} /><path d="M27 45h10" fill="none" stroke={c} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" /></>,
    'salary-negotiation': <><path d="M6 10h32v20H22l-8 8v-8H6z" fill={g} /><path d="M13 20h17" fill="none" stroke={c} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" /><path d="M26 34h32v17h-6v8l-9-8H26z" fill={gold} /><path d="M42 48V38M38 41l4-4 4 4" fill="none" stroke={d} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" /></>,
    'student-business': <><path d="M8 12h48l4 14H4z" fill={clay} /><path d="M18 12h10l-2 14H15zM38 12h9l4 14H38z" fill={c} /><rect x="8" y="28" width="48" height="28" rx="3" fill={g} /><rect x="14" y="34" width="18" height="13" rx="2" fill={c} /><rect x="38" y="34" width="12" height="22" rx="2" fill={d} /><circle cx="47" cy="45" r="1.8" fill={gold} /></>,
    'pidm-explained': <><path d="M6 24L28 9l22 15z" fill={d} /><rect x="10" y="27" width="7" height="18" rx="2" fill={g} /><rect x="24" y="27" width="7" height="18" rx="2" fill={g} /><rect x="6" y="48" width="30" height="6" rx="3" fill={d} /><path d="M46 28l13 5v9c0 8-5 13-13 16-8-3-13-8-13-16v-9z" fill={gold} stroke={c} strokeWidth="2.5" /><path d="M40 43l4 4 8-8" fill="none" stroke={d} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" /></>,
    'hospital-bills': <><rect x="8" y="14" width="34" height="42" rx="4" fill={c} stroke={d} strokeWidth="3" /><rect x="20" y="20" width="10" height="26" rx="2" fill={clay} /><rect x="12" y="28" width="26" height="10" rx="2" fill={clay} /><path d="M40 26h18v32l-4.5-3-4.5 3-4.5-3-4.5 3z" fill={gold} /><path d="M45 35h8M45 43h8" fill="none" stroke={d} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /></>,
    'identity-theft': <><rect x="4" y="14" width="46" height="32" rx="5" fill={c} stroke={d} strokeWidth="3" /><circle cx="17" cy="27" r="5.5" fill={g} /><path d="M8 40c1-6 4-8 9-8s8 2 9 8z" fill={g} /><path d="M32 25h11M32 33h8" fill="none" stroke={b} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" /><path d="M36 40h24c0 10-4 17-12 17s-12-7-12-17z" fill={d} /><circle cx="43" cy="47" r="2.4" fill={gold} /><circle cx="53" cy="47" r="2.4" fill={gold} /></>,
    'financial-paperwork': <><path d="M6 16a4 4 0 0 1 4-4h14l5 6h25a4 4 0 0 1 4 4v30a4 4 0 0 1-4 4H10a4 4 0 0 1-4-4z" fill={d} /><rect x="13" y="9" width="34" height="32" rx="3" fill={c} /><path d="M20 17h20M20 25h13" fill="none" stroke={b} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" /><path d="M6 30h52v22a4 4 0 0 1-4 4H10a4 4 0 0 1-4-4z" fill={g} /><rect x="24" y="38" width="16" height="7" rx="3.5" fill={gold} /></>,
    phone: <>
      <rect x="18" y="7" width="28" height="50" rx="7" fill={d} /><rect x="22" y="13" width="20" height="34" rx="2" fill={c} /><circle cx="32" cy="52" r="2.2" fill={gold} /><path d="M27 30l4 4 7-8" fill="none" stroke={g} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" /></>,
    laptop: <>
      <rect x="13" y="15" width="38" height="27" rx="5" fill={d} /><rect x="18" y="20" width="28" height="17" rx="2" fill={c} /><path d="M7 46h50l-4 6H11z" fill={g} /></>,
    holiday: <>
      <circle cx="44" cy="20" r="9" fill={gold} /><path d="M6 52c10-8 18-8 26-3s17 4 26-1v8H6z" fill={g} />
      <path d="M24 48c0-10 1-17 5-23" fill="none" stroke={d} strokeWidth="3.5" strokeLinecap="round" /><path d="M29 25c-7-6-14-4-17 1 6-1 11-1 17-1zM29 25c-1-8-7-12-13-11 5 3 9 6 13 11zM29 25c7-3 12 0 13 6-4-3-8-5-13-6z" fill={clay} /></>,
    tools: <>
      <rect x="15" y="8" width="34" height="48" rx="7" fill={g} /><rect x="21" y="14" width="22" height="10" rx="3" fill={c} />
      {[0, 1, 2].flatMap(y => [0, 1, 2].map(x => <rect key={`${x}${y}`} x={21 + x * 8} y={29 + y * 8} width="6" height="6" rx="2" fill={x === 2 && y === 2 ? clay : gold} />))}</>,
    quiz: <>
      <path d="M10 12h44a5 5 0 0 1 5 5v24a5 5 0 0 1-5 5H30L18 56V46h-8a5 5 0 0 1-5-5V17a5 5 0 0 1 5-5z" fill={g} />
      <path d="M26 23c1-8 13-7 12 1-1 5-6 4-6 9" fill="none" stroke={c} strokeWidth="4" strokeLinecap="round" /><circle cx="32" cy="40" r="2.6" fill={gold} /></>,
    scenarios: <>
      <path d="M8 12h34v20H22l-8 8v-8H8z" fill={gold} /><path d="M26 36h30v14h-6v7l-8-7H26z" fill={g} /></>,
    'no-spend-weekend': <>
      <rect x="8" y="22" width="44" height="30" rx="7" fill={g} /><rect x="38" y="32" width="18" height="11" rx="5" fill={gold} /><path d="M12 54L52 14" stroke={clay} strokeWidth="5" strokeLinecap="round" /></>,
    rm50: <>
      <rect x="6" y="18" width="52" height="30" rx="5" fill={g} /><rect x="11" y="23" width="42" height="20" rx="3" fill={c} /><text x="32" y="38.5" textAnchor="middle" fontSize="15" fontWeight="800" fill={d}>50</text></>,
  }
  const alias: Record<string, string> = { 'spot-the-scam': 'internship-scams', 'subscription-audit': 'subscriptions', 'emergency-starter': 'emergency-funds', concert: 'concert-instalments', emergency: 'emergency-funds', goal: 'goals' }
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      {art[alias[slug] ?? slug] ?? <circle cx="32" cy="32" r="20" fill={g} />}
    </svg>
  )
}
