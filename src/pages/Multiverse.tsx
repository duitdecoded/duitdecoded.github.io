import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { availableChoices, canAfford, choose, currentNode, endingOf, isEnding, nextMonth, replay } from '../features/multiverse/engine'
import { AINAS_MONTH as STORY } from '../features/multiverse/story'
import type { PlayerState, Theme } from '../features/multiverse/types'
import { DEVICE_KEYS, useDeviceState } from '../lib/storage'
import { rm, rm0 } from '../lib/format'
import { trackOnce } from '../lib/analytics'
import { scrollBehavior } from '../lib/motion'
import { Disclaimer, Fit, PageHeader, usePageTitle } from '../components/ui'
import { TopicIcon } from '../components/TopicIcon'

/** Only the choices made and the endings found are saved, in this browser. The balances belong to a fictional student. */
interface Save { path: string[]; found: string[] }
const strs = (x: unknown) => (Array.isArray(x) ? x.filter((s): s is string => typeof s === 'string') : [])
const clean = (raw: unknown): Save => {
  const r = (raw ?? {}) as Partial<Save>
  return { path: replay(STORY, strs(r.path)).history.map(h => h.choice), found: strs(r.found).filter(f => STORY.endings.some(e => e.id === f)) }
}
const isEmpty = (s: Save) => !s.path.length && !s.found.length
const ICON: Record<Theme, string> = { allowance: 'dashboard', everyday: 'budi95-petrol', social: 'social-spending', instalments: 'concert-instalments', unexpected: 'emergency-funds', scams: 'internship-scams', saving: 'epf-i-simpan' }
const NODE_ICON: Record<string, string> = { charger: 'laptop', food: 'scenarios', 'last-week': 'scenarios', sale: 'no-spend-weekend' }

const choiceOf = (node: string, id: string) => STORY.nodes[node].choices.find(c => c.id === id)!
const Delta = ({ label, from, to }: { label: string; from: number; to: number }) => from === to ? null
  : <li className="rounded-full bg-paper px-3 py-1 text-[15px] font-bold tabular-nums">{label} {rm0(from)} → {rm0(to)}</li>

function Status({ s, day }: { s: PlayerState; day: number }) {
  return (
    <div className="bg-forest-dark px-5 py-4 text-cream sm:px-8">
      <div className="flex items-center gap-3"><span className="shrink-0 font-extrabold text-gold">Day {day}</span>
        <div className="h-2 flex-1 overflow-hidden rounded-full bg-cream/20" role="progressbar" aria-label="Day of the month" aria-valuemin={1} aria-valuemax={31} aria-valuenow={day}><div className="h-full rounded-full bg-gold transition-all duration-700" style={{ width: `${(day / 31) * 100}%` }} /></div></div>
      <dl className="mt-3 grid grid-cols-3 gap-3">
        {[['Spending money', rm0(s.cash)], ['Savings', rm0(s.savings)], ['Monthly payments', rm0(s.commitments)]].map(([l, v]) => <div key={l} className="flex min-w-0 flex-col justify-between"><dt className="text-[13px] leading-tight text-cream/75">{l}</dt><dd><Fit max={1.6} className="font-extrabold">{v}</Fit></dd></div>)}
      </dl>
      {s.owes > 0 && <p className="mt-2 text-[15px] font-semibold text-gold">To pay back: {rm0(s.owes)}</p>}
    </div>
  )
}

function Result({ s, found, rewind, restart }: { s: PlayerState; found: string[]; rewind: (i: number) => void; restart: () => void }) {
  const end = endingOf(STORY, s), n = nextMonth(STORY, s)
  const points = [{ day: 0, cash: STORY.start.cash }, ...s.history.map(h => ({ day: STORY.nodes[h.node].day, cash: h.cash }))]
  const max = Math.max(...points.map(p => p.cash), 1)
  return (
    <div className="space-y-5 animate-rise">
      <section className="card overflow-hidden" aria-labelledby="end-h">
        <div className="bg-forest px-6 py-9 text-cream sm:px-10">
          <p className="text-sm font-bold uppercase tracking-[.14em] text-gold">You landed in</p>
          <h2 id="end-h" tabIndex={-1} className="mt-2 text-4xl text-cream focus:outline-none sm:text-5xl">{end.title}</h2>
          <p className="mt-3 max-w-xl text-lg text-cream/85">{end.summary}</p>
          <p className="mt-3 max-w-xl font-serif text-2xl italic text-beige">{end.reflect}</p>
        </div>
        <div className="grid gap-8 p-6 sm:p-10 md:grid-cols-2">
          <div className="min-w-0">
            <h3 className="text-xl">Next month, before food or fun</h3>
            <dl className="mt-3 space-y-2">
              {([['Allowance', n.allowance], ['Rent', -n.rent], ...(n.commitments ? [['Instalments', -n.commitments]] : []), ...(n.owes ? [['Paying people back', -n.owes]] : [])] as [string, number][]).map(([l, v]) => <div key={l} className="flex justify-between gap-3"><dt>{l}</dt><dd className="font-semibold tabular-nums">{rm(v)}</dd></div>)}
              <div className="flex justify-between gap-3 border-t-2 border-beige pt-2 text-lg font-extrabold"><dt>Left to live on</dt><dd className="tabular-nums text-forest">{rm(n.free)}</dd></div>
            </dl>
            <p className="mt-2 text-[15px] text-taupe">Plus {rm(s.cash)} rolled over and {rm(s.savings)} in savings.</p>
          </div>
          <div className="min-w-0">
            <h3 className="text-xl">Spending money through the month</h3>
            <ol className="mt-3 flex h-36 items-end gap-0.5 border-b-2 border-beige" aria-label="Spending money after each decision">
              {points.map((p, i) => <li key={i} className="group relative flex h-full flex-1 items-end" title={`${i ? `Day ${p.day}` : 'Start'}: ${rm(p.cash)}`}><span className="sr-only">{i ? `Day ${p.day}` : 'Start'}: {rm(p.cash)}</span><span className="w-full rounded-t bg-forest group-hover:bg-gold" style={{ height: `${(p.cash / max) * 100}%` }} /></li>)}
            </ol>
            <p className="mt-1 flex justify-between text-[13px] font-semibold text-taupe"><span>Start: {rm0(points[0].cash)}</span><span>Day 30: {rm0(s.cash)}</span></p>
          </div>
        </div>
      </section>

      <section className="card p-6 sm:p-10" aria-labelledby="map-h">
        <h2 id="map-h" className="text-3xl">Change one decision</h2>
        <p className="mt-1 text-taupe">Go back to any moment and see which universe you end up in.</p>
        <ol className="mt-5 space-y-2 border-l-4 border-beige pl-4">
          {s.history.map((h, i) => (
            <li key={i} className="relative flex flex-wrap items-center justify-between gap-x-3 rounded-2xl bg-white/60 px-4 py-2 ring-1 ring-beige/60">
              <span className="absolute -left-[1.6rem] h-3.5 w-3.5 rounded-full bg-forest ring-4 ring-paper" aria-hidden="true" />
              <span className="min-w-0 flex-1 basis-48"><span className="block text-sm text-taupe">Day {STORY.nodes[h.node].day} · {STORY.nodes[h.node].title}</span><span className="font-bold leading-snug">{choiceOf(h.node, h.choice).label}</span></span>
              <button type="button" className="link-arrow" onClick={() => rewind(i)} aria-label={`Rewind to day ${STORY.nodes[h.node].day}: ${STORY.nodes[h.node].title}`}>↺ Rewind here</button>
            </li>
          ))}
        </ol>
        <button type="button" className="btn-primary mt-6" onClick={restart}>Replay the whole month</button>
      </section>
      <Universes found={found} />
      <nav aria-label="Try it with your own numbers" className="grid gap-3 sm:grid-cols-3">
        {[['/dashboard', 'Your real month', 'Open My Money Dashboard'], ['/reality-check', 'Your real purchase', 'Run a Reality Check'], ['/goals', 'Your real goal', 'Plan it in Goal Getter']].map(([to, a, b]) => <Link key={to} to={to} className="card p-5 transition hover:ring-forest"><span className="block text-taupe">{a}</span><span className="block font-extrabold text-forest">{b} →</span></Link>)}
      </nav>
    </div>
  )
}

const Universes = ({ found }: { found: string[] }) => (
  <section className="card p-6 sm:p-8" aria-labelledby="uni-h">
    <h2 id="uni-h" className="text-2xl">Universes found: {found.length} of {STORY.endings.length}</h2>
    <ul className="mt-4 flex flex-wrap gap-2">{STORY.endings.map(e => <li key={e.id} className={`rounded-full px-4 py-2 text-[15px] font-bold ${found.includes(e.id) ? 'bg-gold/40' : 'border-2 border-dashed border-beige text-taupe'}`}>{found.includes(e.id) ? e.title : 'Not found yet'}</li>)}</ul>
  </section>
)

export default function Multiverse() {
  usePageTitle('Money Multiverse')
  const [save, setSave] = useDeviceState(DEVICE_KEYS.multiverse, clean, isEmpty)
  const [playing, setPlaying] = useState(false)
  const [reveal, setReveal] = useState(false) // showing what the last choice did
  const top = useRef<HTMLDivElement>(null)
  const s = replay(STORY, save.path)
  const last = s.history.at(-1)
  const before = replay(STORY, save.path.slice(0, -1))
  const done = isEnding(STORY, s) && !reveal
  const node = currentNode(STORY, reveal ? before : s)

  const toTop = () => requestAnimationFrame(() => { top.current?.scrollIntoView({ behavior: scrollBehavior(), block: 'start' }); (document.getElementById('mv-title') ?? document.getElementById('end-h'))?.focus({ preventScroll: true }) })
  const go = (path: string[]) => { setSave(x => ({ ...x, path })); setReveal(false); setPlaying(true); toTop() }
  const pick = (id: string) => {
    const n = choose(STORY, s, id)
    const end = isEnding(STORY, n) ? endingOf(STORY, n).id : null
    setSave(x => ({ path: [...x.path, id], found: end && !x.found.includes(end) ? [...x.found, end] : x.found }))
    setReveal(true)
    trackOnce('calc-int:multiverse', 'calculator_interaction', { tool: 'multiverse' })
    if (end) trackOnce('calc-done:multiverse', 'calculator_complete', { tool: 'multiverse' })
  }

  return (
    <>
      <PageHeader eyebrow="Play" title="Money Multiverse">One student, one month, a lot of small decisions. Change one and the whole month changes with it.</PageHeader>
      <div ref={top} className="container-dd scroll-mt-20">
        {!playing ? (
          <div className="space-y-5">
            <section className="relative overflow-hidden rounded-[2rem] bg-forest p-6 text-cream sm:p-10">
              <svg viewBox="60 0 220 200" className="absolute -right-4 bottom-0 hidden h-full opacity-90 lg:block" aria-hidden="true" fill="none" strokeWidth="5" strokeLinecap="round">
                <path d="M80 100c50 0 40-60 100-60h60M80 100c50 0 40 60 100 60h60M80 100h160M180 40c25 0 25-20 60-20M180 160c25 0 25 20 60 20" stroke="#0f3b28" />
                <circle cx="80" cy="100" r="12" fill="#ddb066" />{[[240, 40, '#ddb066'], [240, 100, '#f6f0e2'], [240, 160, '#a9572f'], [240, 20, '#d4c4a3'], [240, 180, '#d4c4a3']].map(([x, y, c]) => <circle key={y} cx={x} cy={y} r="9" fill={c as string} />)}
              </svg>
              <div className="relative lg:max-w-[58%]">
                <p className="text-sm font-bold uppercase tracking-[.14em] text-gold">{STORY.title}</p>
                <h2 className="mt-2 text-3xl text-cream sm:text-4xl">Meet {STORY.character.name}.</h2>
                <p className="mt-2 text-lg text-cream/85">{STORY.character.detail}. RM800 allowance, RM280 rent and RM150 in savings. Friends, a flash sale, a concert and one very bad charger are on the way.</p>
                <div className="mt-6 flex flex-wrap gap-3">
                  {save.path.length > 0 && <button type="button" className="btn bg-gold text-forest-dark hover:bg-cream" onClick={() => go(save.path)}>{isEnding(STORY, s) ? 'See my last month' : `Continue from day ${currentNode(STORY, s).day}`}</button>}
                  <button type="button" className="btn bg-cream text-forest hover:bg-gold" onClick={() => go([])}>{save.path.length ? 'Start a new month' : 'Start the month'}</button>
                </div>
                <p className="mt-4 text-[15px] text-cream/75">About 4 minutes · {STORY.endings.length} different endings · no right answers</p>
              </div>
            </section>
            {save.found.length > 0 && <Universes found={save.found} />}
          </div>
        ) : done ? <Result s={s} found={save.found} rewind={i => go(save.path.slice(0, i))} restart={() => go([])} /> : (
          <article className="card overflow-hidden">
            <Status s={s} day={node.day} />
            <div key={`${node.id}${reveal}`} className="p-5 animate-rise sm:p-10">
              <div className="flex items-start gap-4"><TopicIcon slug={NODE_ICON[node.id] ?? ICON[node.theme]} className="h-14 w-14 shrink-0 sm:h-20 sm:w-20" />
                <div className="min-w-0"><h2 id="mv-title" tabIndex={-1} className="text-2xl focus:outline-none sm:text-4xl">{node.title}</h2>{!reveal && <p className="mt-2 font-serif text-[1.35rem] leading-snug sm:text-2xl">{node.text}</p>}</div></div>
              {reveal && last ? (
                <div className="mt-5" role="status">
                  <p className="font-bold text-taupe">You chose: {choiceOf(last.node, last.choice).label}</p>
                  <div className="mt-3 rounded-2xl bg-sand p-5"><p className="text-lg">{choiceOf(last.node, last.choice).feedback}</p>
                    <ul className="mt-4 flex flex-wrap gap-2"><Delta label="Spending money" from={before.cash} to={s.cash} /><Delta label="Savings" from={before.savings} to={s.savings} /><Delta label="Monthly payments" from={before.commitments} to={s.commitments} /><Delta label="To pay back" from={before.owes} to={s.owes} /></ul></div>
                  <button type="button" autoFocus className="btn-primary mt-5 w-full sm:w-auto" onClick={() => { setReveal(false); toTop() }}>{isEnding(STORY, s) ? 'See how the month ended' : 'Continue →'}</button>
                </div>
              ) : (
                <ul className="mt-6 grid gap-3" aria-label="Your choices">
                  {availableChoices(STORY, s).map(c => { const ok = canAfford(s, c); return (
                    <li key={c.id}><button type="button" disabled={!ok} onClick={() => pick(c.id)} className="w-full rounded-2xl bg-white/70 p-4 text-left font-bold ring-2 ring-beige transition enabled:hover:-translate-y-0.5 enabled:hover:ring-forest disabled:cursor-not-allowed disabled:bg-sand/50 disabled:text-taupe sm:p-5">{c.label}{!ok && <span className="block text-[15px] font-normal">Not enough {(c.effects.savings ?? 0) < 0 ? 'savings' : 'spending money'} left for this one.</span>}</button></li>) })}
                </ul>
              )}
            </div>
            <div className="flex flex-wrap justify-between gap-2 border-t border-beige/50 px-4 py-2">
              <button type="button" className="btn-ghost" disabled={!save.path.length} onClick={() => go(save.path.slice(0, -1))}>↺ Undo last choice</button>
              <button type="button" className="btn-ghost" onClick={() => { setPlaying(false); setReveal(false) }}>Pause</button>
            </div>
          </article>
        )}
        <Disclaimer className="mt-5">Aina is fictional and every price is illustrative. Not financial advice. Your choices are saved in this browser so you can continue later. Going through something like this yourself? See <Link className="font-bold underline" to="/about#help">where to get help</Link>.</Disclaimer>
      </div>
    </>
  )
}
