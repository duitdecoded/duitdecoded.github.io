import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { SITE } from '../config'
import { track, trafficSource } from '../lib/analytics'
import { GENERAL_DISCLAIMER } from '../data/topics'
import { NAV } from '../data/nav'
import { Wordmark } from './Wordmark'
import { scrollBehavior } from '../lib/motion'
import { InstagramLink } from './InstagramLink'

function useRouteEffects() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1))
      if (el) { el.scrollIntoView({ behavior: scrollBehavior(), block: 'start' }); return }
    }
    window.scrollTo({ top: 0 })
  }, [pathname, hash])
  useEffect(() => {
    // wait a tick so the page can set its title first
    const t = setTimeout(() => track('page_view', { path: pathname, referrer: trafficSource() }), 50)
    return () => clearTimeout(t)
  }, [pathname])
}

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  `inline-flex min-h-11 items-center rounded-full px-3.5 text-[15px] font-semibold whitespace-nowrap transition ${isActive ? 'bg-forest text-cream' : 'text-ink hover:bg-sand'}`

export function Layout() {
  const { pathname } = useLocation()
  const [openOn, setOpenOn] = useState<string | null>(null)
  const open = openOn === pathname // the menu closes automatically when the route changes
  useRouteEffects()
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpenOn(null)
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden' // stop the page scrolling behind the open menu
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = '' }
  }, [open])

  return (
    <div className="flex min-h-screen flex-col">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-forest focus:px-4 focus:py-2 focus:text-cream">Skip to content</a>
      <header className="sticky top-0 z-40 border-b border-beige/60 bg-cream/90 backdrop-blur">
        <nav className="container-dd flex h-16 items-center justify-between gap-3" aria-label="Main">
          <Link to="/" className="inline-flex min-h-11 shrink-0 items-center" aria-label={`${SITE.name} home`}><Wordmark /></Link>
          <ul className="hidden items-center gap-0.5 xl:flex">
            {NAV.map(n => <li key={n.to}><NavLink to={n.to} end={n.end} className={navLinkClass}>{n.label}</NavLink></li>)}
          </ul>
          <div className="flex items-center gap-2 xl:hidden">
            <Link to="/reality-check" className="hidden min-h-11 items-center rounded-full bg-forest px-4 text-sm font-bold text-cream sm:inline-flex">Reality Check</Link>
            <button type="button" className="grid h-11 w-11 place-items-center rounded-full text-forest hover:bg-sand" aria-expanded={open} aria-controls="mobile-menu"
              onClick={() => setOpenOn(open ? null : pathname)}>
              <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
              <svg width="26" height="26" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
                {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
              </svg>
            </button>
          </div>
        </nav>
        {open && (
          <div id="mobile-menu" className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-beige/60 bg-cream xl:hidden">
            <ul className="container-dd grid gap-1 py-4 sm:grid-cols-2 sm:gap-2">
              {NAV.map((n, i) => (
                <li key={n.to} className="animate-rise" style={{ animationDelay: `${i * 25}ms` }}>
                  <NavLink to={n.to} end={n.end} className={({ isActive }) => `flex min-h-13 items-center justify-between gap-3 rounded-2xl px-4 text-lg font-bold ${isActive ? 'bg-forest text-cream' : 'text-ink hover:bg-sand'}`}>
                    {({ isActive }) => <>
                      <span>{n.label}</span>
                      {n.hint && <span className={`text-sm font-semibold ${isActive ? 'text-cream/80' : n.hint === 'New' ? 'rounded-full bg-gold px-2 py-0.5 text-forest-dark' : 'text-taupe'}`}>{n.hint}</span>}
                    </>}
                  </NavLink>
                </li>
              ))}
            </ul>
            <div className="container-dd flex flex-wrap items-center justify-between gap-3 border-t border-beige/60 py-4">
              <InstagramLink placement="menu" />
              <Link to="/glossary" className="link-arrow">Money Slang Decoder →</Link>
            </div>
          </div>
        )}
      </header>

      <main id="main" className="flex-1"><Outlet /></main>

      <footer className="mt-20 bg-forest-dark text-cream sm:mt-24">
        <div className="container-dd grid gap-10 py-12 sm:py-14 md:grid-cols-[1.3fr_1fr_1fr]">
          <div>
            <Wordmark light />
            <p className="mt-2 font-serif text-2xl italic text-beige">{SITE.tagline}</p>
            <p className="mt-4 max-w-sm text-[15px] text-cream/75">Real money lessons for real student life, made for Malaysian university students.</p>
            <div className="mt-4"><InstagramLink placement="footer" light /></div>
          </div>
          <div>
            <h2 className="text-sm font-bold uppercase tracking-[.14em] text-gold">Explore</h2>
            <ul className="mt-2 grid grid-cols-2 gap-x-4 md:grid-cols-1">
              {NAV.map(n => <li key={n.to}><Link className="inline-flex min-h-11 items-center text-cream/85 hover:text-cream hover:underline" to={n.to}>{n.label}</Link></li>)}
            </ul>
          </div>
          <div>
            <h2 className="text-sm font-bold uppercase tracking-[.14em] text-gold">More</h2>
            <ul className="mt-2">
              <li><Link className="inline-flex min-h-11 items-center text-cream/85 hover:text-cream hover:underline" to="/glossary">Money Slang Decoder</Link></li>
              <li><Link className="inline-flex min-h-11 items-center text-cream/85 hover:text-cream hover:underline" to="/privacy">Privacy notice</Link></li>
              <li><Link className="inline-flex min-h-11 items-center text-cream/85 hover:text-cream hover:underline" to="/about#disclaimer">Educational disclaimer</Link></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-cream/10">
          <p className="container-dd py-6 text-[13px] leading-relaxed text-cream/65">{GENERAL_DISCLAIMER} {SITE.name} is an independent student campaign and is not affiliated with, or endorsed by, the Ministry of Finance, Bank Negara Malaysia, KWSP (EPF) or any other institution mentioned on this site.</p>
        </div>
      </footer>
    </div>
  )
}
