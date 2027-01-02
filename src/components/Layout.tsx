import { useEffect, useRef, useState } from 'react'
import { useGlassLight, useScrollReveals } from '../lib/glass'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { SITE } from '../config'
import { track, trafficSource } from '../lib/analytics'
import { GENERAL_DISCLAIMER } from '../data/topics'
import { NAV_GROUPS, type NavGroup } from '../data/nav'
import { Wordmark } from './Wordmark'
import { scrollBehavior } from '../lib/motion'
import { TopicIcon } from './TopicIcon'
import { NewTag } from './ui'
import { InstagramLink } from './InstagramLink'

function useRouteEffects() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (!hash) { window.scrollTo({ top: 0 }); return }
    // The page may still be loading, so wait briefly for the section to exist
    let tries = 0, t = 0
    const go = () => {
      const el = document.getElementById(decodeURIComponent(hash.slice(1)))
      if (el) el.scrollIntoView({ behavior: scrollBehavior(), block: 'start' })
      else if (tries++ < 30) t = window.setTimeout(go, 100)
    }
    go()
    return () => clearTimeout(t)
  }, [pathname, hash])
  useEffect(() => {
    // wait a tick so the page can set its title first
    const t = setTimeout(() => track('page_view', { path: pathname, referrer: trafficSource() }), 50)
    return () => clearTimeout(t)
  }, [pathname])
}

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  `inline-flex min-h-11 items-center rounded-full px-3.5 text-[15px] font-semibold whitespace-nowrap transition ${isActive ? 'chip-btn is-on' : 'text-ink hover:bg-white/80'}`

const SearchIcon = () => <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="M20 20l-3.5-3.5" /></svg>

/** Desktop menu group. Opens on click or keyboard; closes on Escape, outside click or when a link is chosen. */
function Group({ g, pathname }: { g: NavGroup; pathname: string }) {
  const [openOn, setOpenOn] = useState<string | null>(null)
  const open = openOn === pathname
  if (openOn && !open) setOpenOn(null) // forget it after leaving, so Back and Forward never reopen it
  const box = useRef<HTMLLIElement>(null)
  const here = g.items.some(i => pathname.startsWith(i.to))
  useEffect(() => {
    if (!open) return
    const away = (e: Event) => { if (!box.current?.contains(e.target as Node)) setOpenOn(null) }
    const esc = (e: KeyboardEvent) => { if (e.key === 'Escape') { setOpenOn(null); box.current?.querySelector('button')?.focus() } }
    document.addEventListener('pointerdown', away); document.addEventListener('focusin', away); document.addEventListener('keydown', esc)
    return () => { document.removeEventListener('pointerdown', away); document.removeEventListener('focusin', away); document.removeEventListener('keydown', esc) }
  }, [open])
  return (
    <li ref={box} className="relative">
      <button type="button" aria-expanded={open} aria-controls={`menu-${g.id}`} onClick={() => setOpenOn(open ? null : pathname)}
        className={`inline-flex min-h-11 items-center gap-1.5 rounded-full px-4 font-semibold transition ${here ? 'chip-btn is-on' : 'text-ink hover:bg-white/80'}`}>
        {g.label}<svg width="12" height="12" viewBox="0 0 12 12" className={`transition ${open ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true"><path d="M2 4l4 4 4-4" /></svg>
      </button>
      {open && (
        <ul id={`menu-${g.id}`} className={`menu animate-rise absolute top-14 max-h-[calc(100dvh-6rem)] w-96 overflow-y-auto p-2 ${g.id === 'protect' ? 'right-0' : 'left-0'}`}>
          {g.items.map(i => (
            <li key={i.to}><NavLink to={i.to} end={i.end} onClick={() => setOpenOn(null)} className={({ isActive }) => `flex items-center gap-3 rounded-2xl p-3 transition hover:bg-sand/70 ${isActive || location.pathname.replace(/\/+$/, '') === i.to ? 'tile-green' : ''}`}>
              <TopicIcon slug={i.icon} className="h-10 w-10 shrink-0" />
              <span className="min-w-0"><span className="flex items-center gap-2 font-bold leading-tight">{i.label}{i.isNew && <NewTag />}</span><span className="mt-0.5 block text-sm leading-snug text-taupe">{i.blurb}</span></span>
            </NavLink></li>
          ))}
        </ul>
      )}
    </li>
  )
}

export function Layout() {
  const { pathname } = useLocation()
  const [openOn, setOpenOn] = useState<string | null>(null)
  const open = openOn === pathname // the menu closes automatically when the route changes
  if (openOn && !open) setOpenOn(null) // and stays closed on Back and Forward
  const main = useRef<HTMLElement>(null)
  const menuButton = useRef<HTMLButtonElement>(null)
  useRouteEffects()
  useGlassLight()
  useScrollReveals(main, pathname)
  useEffect(() => {
    if (!open) return
    const close = () => setOpenOn(null)
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') { close(); menuButton.current?.focus() } }
    const desktop = window.matchMedia('(min-width: 64rem)') // the full menu bar takes over here, so this one must let go
    window.addEventListener('keydown', onKey); desktop.addEventListener('change', close)
    // Stop the page scrolling behind the open menu. This must go on <html>, never <body>: <html> already sets
    // overflow-x, so hiding overflow on <body> turns it into its own scroll box and the sticky header jumps to the top of the page.
    const root = document.documentElement
    root.style.overflow = 'hidden'
    return () => { window.removeEventListener('keydown', onKey); desktop.removeEventListener('change', close); root.style.overflow = '' }
  }, [open])

  return (
    <div className="flex min-h-screen flex-col">
      <div key={pathname} className="ambient" aria-hidden="true"><i /><i /><i /><i /></div>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-forest focus:px-4 focus:py-2 focus:text-cream">Skip to content</a>
      <header className="sticky top-0 z-40 px-3 pt-3 sm:px-6">
        {/* Catches taps outside the menu, so they close it without also pressing what is underneath */}
        {open && <div className="fixed inset-0 touch-none lg:hidden" aria-hidden="true" onClick={() => setOpenOn(null)} />}
        <nav className="glass-bar mx-auto flex h-16 page-w items-center justify-between gap-3 pl-5 pr-2.5 sm:pl-7" aria-label="Main">
          <Link to="/" onClick={() => setOpenOn(null)} className="inline-flex min-h-11 shrink-0 items-center" aria-label={`${SITE.name} home`}><Wordmark /></Link>
          <ul className="hidden items-center gap-1 lg:flex">
            <li><NavLink to="/" end className={navLinkClass}>Home</NavLink></li>
            {NAV_GROUPS.map(g => <Group key={g.id} g={g} pathname={pathname} />)}
            <li><NavLink to="/about" className={navLinkClass}>About</NavLink></li>
            <li><NavLink to="/search" className={({ isActive }) => `ml-1 inline-flex min-h-11 items-center gap-2 rounded-full px-4 font-semibold ring-1 transition ${isActive ? 'chip-btn is-on ring-transparent' : 'bg-white/60 text-ink ring-beige hover:ring-forest'}`}><SearchIcon />Search</NavLink></li>
          </ul>
          <div className="flex items-center gap-1 lg:hidden">
            <Link to="/search" onClick={() => setOpenOn(null)} className="grid h-11 w-11 place-items-center rounded-full text-forest hover:bg-white/80" aria-label="Search"><SearchIcon /></Link>
            <button ref={menuButton} type="button" className="grid h-11 w-11 place-items-center rounded-full text-forest hover:bg-white/80" aria-expanded={open} aria-controls="mobile-menu"
              onClick={() => setOpenOn(open ? null : pathname)}>
              <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
              <svg width="26" height="26" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
                {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
              </svg>
            </button>
          </div>
        </nav>
        {open && (
          <div id="mobile-menu" className="menu animate-rise absolute inset-x-3 top-full mx-auto mt-2 sm:inset-x-6 max-h-[calc(100dvh-6.5rem-env(safe-area-inset-bottom))] page-w overflow-y-auto overscroll-contain lg:hidden">
            <div className="grid gap-5 p-4 sm:grid-cols-2 sm:p-6">
              {NAV_GROUPS.map(g => (
                <section key={g.id} aria-labelledby={`m-${g.id}`}>
                  <h2 id={`m-${g.id}`} className="eyebrow px-2">{g.label}</h2>
                  <ul className="mt-1">
                    {g.items.map(i => <li key={i.to}><NavLink to={i.to} end={i.end} onClick={() => setOpenOn(null)} className={({ isActive }) => `flex min-h-12 items-center gap-3 rounded-2xl px-2 text-[17px] font-bold leading-tight ${isActive || location.pathname.replace(/\/+$/, '') === i.to ? 'tile-green' : 'text-ink hover:bg-sand/70'}`}><TopicIcon slug={i.icon} className="h-8 w-8 shrink-0" /><span>{i.label}</span>{i.isNew && <NewTag />}</NavLink></li>)}
                  </ul>
                </section>
              ))}
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3 px-6 border-t border-beige/60 py-4">
              <span onClick={() => setOpenOn(null)}><InstagramLink placement="menu" /></span>
              <span className="flex gap-5"><Link to="/" onClick={() => setOpenOn(null)} className="link-arrow">Home</Link><Link to="/about" onClick={() => setOpenOn(null)} className="link-arrow">About</Link></span>
            </div>
          </div>
        )}
      </header>

      <main id="main" ref={main} className="flex-1"><Outlet /></main>

      <footer className="deep mt-14 rounded-t-[2.25rem] sm:mt-20 sm:rounded-t-[3rem]">
        <div className="container-dd grid grid-cols-2 gap-x-6 gap-y-9 py-12 sm:grid-cols-3 lg:grid-cols-[1.5fr_1fr_1fr_1fr_1.15fr_1.1fr]">
          <div className="col-span-full lg:col-span-1">
            <Wordmark light />
            <p className="mt-2 lead text-lg text-gold-soft">{SITE.tagline}</p>
            <p className="mt-4 max-w-sm text-[15px] text-cream/75">Real money lessons for real student life, made for Malaysian university students.</p>
            <div className="mt-4"><InstagramLink placement="footer" light /></div>
          </div>
          {NAV_GROUPS.map(g => (
            <div key={g.id}>
              <h2 className="eyebrow-light">{g.label}</h2>
              <ul className="mt-2">{g.items.map(i => <li key={i.to}><Link className="inline-flex min-h-11 items-center py-1.5 leading-snug lg:min-h-10 lg:py-1 text-cream/85 hover:text-cream hover:underline" to={i.to}>{i.label}</Link></li>)}</ul>
            </div>
          ))}
          <div>
            <h2 className="eyebrow-light">More</h2>
            <ul className="mt-2">
              <li><Link className="inline-flex min-h-11 items-center py-1.5 leading-snug lg:min-h-10 lg:py-1 text-cream/85 hover:text-cream hover:underline" to="/about">About</Link></li>
              <li><Link className="inline-flex min-h-11 items-center py-1.5 leading-snug lg:min-h-10 lg:py-1 text-cream/85 hover:text-cream hover:underline" to="/about#help">Where to get help</Link></li>
              <li><Link className="inline-flex min-h-11 items-center py-1.5 leading-snug lg:min-h-10 lg:py-1 text-cream/85 hover:text-cream hover:underline" to="/privacy">Privacy notice</Link></li>
              <li><Link className="inline-flex min-h-11 items-center py-1.5 leading-snug lg:min-h-10 lg:py-1 text-cream/85 hover:text-cream hover:underline" to="/about#disclaimer">Educational disclaimer</Link></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-cream/10">
          <p className="container-dd py-6 text-[13px] leading-relaxed text-cream/65">{GENERAL_DISCLAIMER} {SITE.name} is an independent student campaign and is not affiliated with, or endorsed by, the Ministry of Finance, Bank Negara Malaysia, KWSP (EPF), any university or any other institution mentioned on this site.</p>
        </div>
      </footer>
    </div>
  )
}
