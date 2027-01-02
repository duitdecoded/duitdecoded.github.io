import { useEffect, useRef, type ReactNode } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { TopicIcon } from '../../components/TopicIcon'
import { LEVELS, type Level, type Sign } from './levels'
import { OFFICIAL, type SourceId } from './sources'

const TABS = [['', 'Home'], ['/message', 'Message'], ['/screenshot', 'Screenshot'], ['/link', 'Link'], ['/help', 'I’ve been scammed'], ['/alerts', 'Alerts'], ['/checkup', 'Checkup']]

/** Shared top of every Scam Shield page: tabs, then a compact heading. */
export function ShieldPage({ icon, title, intro, children }: { icon: string; title: string; intro: string; children: ReactNode }) {
  return (
    <>
      <div className="container-dd pt-5 sm:pt-7">
        <ShieldTabs />
        <header className="mt-4 flex items-center gap-4 sm:mt-6 sm:gap-6">
          <TopicIcon slug={icon} className="h-14 w-14 shrink-0 tile p-2 sm:h-22 sm:w-22" />
          <div className="min-w-0"><h1 className="text-4xl sm:text-6xl xl:text-7xl">{title}</h1><p className="mt-1.5 text-taupe sm:text-lg">{intro}</p></div>
        </header>
      </div>
      <div className="container-dd mt-5 sm:mt-7">{children}</div>
    </>
  )
}

export function ShieldTabs() {
  const box = useRef<HTMLElement>(null)
  // Published addresses end in "/", so compare without it
  const here = useLocation().pathname.replace(/\/+$/, '')
  // On phones the tabs scroll sideways, so bring the current one into view
  useEffect(() => { const on = box.current?.querySelector<HTMLElement>('[aria-current="page"]'); if (on && box.current) box.current.scrollLeft = on.offsetLeft - 24 }, [])
  return (
    <nav ref={box} aria-label="Scam Shield" className="no-scrollbar relative -mx-4 overflow-x-auto px-4 py-1 sm:mx-0 sm:px-0">
      <ul className="flex w-max gap-2 sm:w-auto sm:flex-wrap sm:max-lg:gap-1.5">{TABS.map(([to, label]) => { const on = here === `/scam-shield${to}`; return <li key={to}><Link to={`/scam-shield${to}`} aria-current={on ? 'page' : undefined} className={`chip-btn whitespace-nowrap sm:max-lg:px-[.7rem] sm:max-lg:text-[.85rem] ${on ? 'is-on' : to === '/help' ? 'text-clay' : ''}`}>{label}</Link></li> })}</ul>
    </nav>
  )
}

export function Verdict({ level, children }: { level: Level; children?: ReactNode }) {
  const l = LEVELS[level]
  return (
    <div className={`${l.tile} p-5`}>
      <p className="text-sm font-semibold text-taupe">Our assessment</p>
      <div className="mt-1.5 flex items-center gap-3">
        <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-full text-xl font-extrabold ${l.badge}`} aria-hidden="true">{l.mark}</span>
        <h2 className="text-3xl uppercase sm:text-4xl">{l.label}</h2>
      </div>
      <p className="mt-2 font-semibold">{l.say}</p>
      {children}
    </div>
  )
}

export function Signs({ signs }: { signs: Sign[] }) {
  if (!signs.length) return null
  return (
    <section>
      <h3 className="text-lg">What we noticed</h3>
      <ul className="mt-2 divide-y divide-beige/50">
        {signs.map(s => (
          <li key={s.id} className="flex gap-3 py-3">
            <span className={`mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full text-sm font-extrabold ${s.weight >= 5 ? 'badge-clay' : s.weight >= 2 ? 'badge-gold' : 'badge'}`} aria-hidden="true">!</span>
            <div className="min-w-0">
              <p className="font-bold leading-snug">{s.title}{s.weight >= 5 && <span className="ml-2 text-sm font-semibold text-clay">strong sign</span>}</p>
              <p className="text-[15px] leading-snug text-taupe">{s.why}</p>
              {s.found && <p className="mt-1 text-sm [overflow-wrap:anywhere]"><span className="font-semibold text-taupe">Found: </span>“{s.found}”</p>}
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}

export function Steps({ title, items }: { title: string; items: string[] }) {
  return (
    <section>
      <h3 className="text-lg">{title}</h3>
      <ol className="mt-2 space-y-2.5">{items.map((t, i) => <li key={t} className="flex gap-3 text-[15px] leading-snug"><span className="badge h-7 w-7 text-[13px]" aria-hidden="true">{i + 1}</span><span className="pt-0.5">{t}</span></li>)}</ol>
    </section>
  )
}

export function Sources({ ids, title = 'Official help' }: { ids: SourceId[]; title?: string }) {
  return (
    <section>
      <h3 className="text-lg">{title}</h3>
      <ul className="mt-1">{ids.map(id => { const s = OFFICIAL[id]; return <li key={id} className="py-1.5"><a href={s.url} target="_blank" rel="noopener noreferrer" className="font-bold text-forest underline-offset-4 hover:underline">{s.name} ↗</a><span className="block text-sm text-taupe">{s.by}</span></li> })}</ul>
    </section>
  )
}

export const Limits = ({ children }: { children?: ReactNode }) => (
  <p className="border-t border-beige/60 pt-4 text-sm text-taupe">{children} This is an automatic check, not an official investigation. It uses written rules and a small word model on your device, not an online AI service. It can miss scams and can flag real messages. <strong>No tool can guarantee that something is safe or fake.</strong></p>
)

export const Lock = ({ children }: { children: ReactNode }) => (
  <p className="flex gap-2 text-sm font-medium text-taupe"><svg className="mt-0.5 h-4 w-4 shrink-0 text-forest" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true"><rect x="5" y="11" width="14" height="9" rx="2" /><path d="M8 11V8a4 4 0 0 1 8 0v3" /></svg><span>{children}</span></p>
)

export const AlreadyLost = () => (
  <Link to="/scam-shield/help" className="tile-clay flex items-center justify-between gap-3 p-4 font-bold text-ink"><span>Already paid, clicked or shared something?</span><span className="shrink-0 text-clay">Get help →</span></Link>
)
