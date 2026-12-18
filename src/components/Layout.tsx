import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { SITE, instagramProfileUrl } from '../config'
import { track, trafficSource } from '../lib/analytics'
import { GENERAL_DISCLAIMER } from '../data/topics'
import { Wordmark } from './Wordmark'
import { InstagramLink } from './InstagramLink'

export const NAV = [
  { to: '/', label: 'Home', end: true },
  { to: '/decode', label: 'Decode Your Money' },
  { to: '/tools', label: 'Money Tools' },
  { to: '/quiz', label: 'Money IQ Quiz' },
  { to: '/scenarios', label: 'What Would You Do?' },
  { to: '/about', label: 'About Us' },
]

function useRouteEffects() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1))
      if (el) { el.scrollIntoView({ behavior: 'smooth', block: 'start' }); return }
    }
    window.scrollTo({ top: 0 })
  }, [pathname, hash])
  useEffect(() => {
    // wait a tick so the page can set its title first
    const t = setTimeout(() => track('page_view', { path: pathname, referrer: trafficSource() }), 50)
    return () => clearTimeout(t)
  }, [pathname])
}

export function Layout() {
  const { pathname } = useLocation()
  const [openOn, setOpenOn] = useState<string | null>(null)
  const open = openOn === pathname // menu closes automatically when the route changes
  const setOpen = (v: boolean | ((o: boolean) => boolean)) => setOpenOn((typeof v === 'function' ? v(open) : v) ? pathname : null)
  useRouteEffects()
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpenOn(null)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <div className="flex min-h-screen flex-col">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-forest focus:px-4 focus:py-2 focus:text-cream">Skip to content</a>
      <header className="sticky top-0 z-40 border-b border-beige/60 bg-cream/90 backdrop-blur">
        <nav className="container-dd flex h-16 items-center justify-between gap-4" aria-label="Main">
          <Link to="/" className="shrink-0" aria-label={`${SITE.name} home`}><Wordmark /></Link>
          <ul className="hidden items-center gap-1 lg:flex">
            {NAV.map(n => (
              <li key={n.to}>
                <NavLink to={n.to} end={n.end} className={({ isActive }) => `rounded-full px-3.5 py-2 text-[15px] font-semibold transition ${isActive ? 'bg-forest text-cream' : 'text-ink hover:bg-sand'}`}>{n.label}</NavLink>
              </li>
            ))}
          </ul>
          <button type="button" className="btn-ghost -mr-2 lg:hidden" aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(o => !o)}>
            <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
            <svg width="26" height="26" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
              {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </nav>
        {open && (
          <div id="mobile-menu" className="border-t border-beige/60 bg-cream lg:hidden">
            <ul className="container-dd flex flex-col gap-1 py-4">
              {NAV.map(n => (
                <li key={n.to}>
                  <NavLink to={n.to} end={n.end} className={({ isActive }) => `block rounded-2xl px-4 py-3 text-lg font-bold ${isActive ? 'bg-forest text-cream' : 'text-ink hover:bg-sand'}`}>{n.label}</NavLink>
                </li>
              ))}
            </ul>
          </div>
        )}
      </header>

      <main id="main" className="flex-1"><Outlet /></main>

      <footer className="mt-24 bg-forest-dark text-cream">
        <div className="container-dd grid gap-10 py-14 md:grid-cols-[1.3fr_1fr_1fr]">
          <div>
            <Wordmark light />
            <p className="mt-2 font-serif text-2xl italic text-beige">{SITE.tagline}</p>
            <p className="mt-4 max-w-sm text-[15px] text-cream/75">Real money lessons for real student life, made for Malaysian university students.</p>
            <div className="mt-5"><InstagramLink placement="footer" light /></div>
          </div>
          <div>
            <h2 className="text-sm font-bold uppercase tracking-[.14em] text-gold">Explore</h2>
            <ul className="mt-4 space-y-2">
              {NAV.map(n => <li key={n.to}><Link className="text-cream/85 hover:text-cream hover:underline" to={n.to}>{n.label}</Link></li>)}
            </ul>
          </div>
          <div>
            <h2 className="text-sm font-bold uppercase tracking-[.14em] text-gold">Campaign</h2>
            <ul className="mt-4 space-y-2">
              <li><Link className="text-cream/85 hover:text-cream hover:underline" to="/privacy">Privacy notice</Link></li>
              <li><Link className="text-cream/85 hover:text-cream hover:underline" to="/about#disclaimer">Educational disclaimer</Link></li>
              <li><Link className="text-cream/85 hover:text-cream hover:underline" to="/dashboard">Campaign dashboard</Link></li>
              {!instagramProfileUrl() && <li className="text-cream/50 text-sm">Instagram link: add your username in src/config.ts</li>}
            </ul>
          </div>
        </div>
        <div className="border-t border-cream/10">
          <p className="container-dd py-6 text-[13px] leading-relaxed text-cream/60">{GENERAL_DISCLAIMER}</p>
        </div>
      </footer>
    </div>
  )
}
