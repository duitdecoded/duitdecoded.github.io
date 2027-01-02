import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { usePageTitle } from '../../components/ui'
import { CHECKUP, MAX_POINTS, PROFILES, hygiene } from '../../features/shield/checkup'
import { Lock, ShieldPage } from '../../features/shield/ui'
import { useReveal } from '../../features/shield/hooks'
import { trackOnce } from '../../lib/analytics'

function Result({ answers, again }: { answers: Record<string, number>; again: () => void }) {
  const [r] = useState(() => hygiene(answers))
  const [done, setDone] = useState<string[]>([])
  const box = useReveal(r)
  const p = PROFILES[r.profile]
  return (
    <div ref={box} tabIndex={-1} className="space-y-5 outline-none">
      <section className="deep rounded-[1.75rem] p-6 sm:p-9">
        <p className="eyebrow-light">Your digital safety profile</p>
        <h2 className="mt-2 text-5xl sm:text-7xl">{p.name}</h2>
        <p className="mt-2 max-w-xl text-lg text-cream/85">{p.line}</p>
        <div className="mt-5 flex items-center gap-3"><div className="track h-3 max-w-sm grow"><div className="fill-gold h-full" style={{ width: `${(r.points / MAX_POINTS) * 100}%` }} /></div><span className="font-bold">{r.points} of {MAX_POINTS}</span></div>
      </section>
      <div className="grid items-start gap-5 md:grid-cols-2">
        <section className="card p-5 sm:p-7">
          <h3 className="text-xl">Good habits you have</h3>
          {r.good.length ? <ul className="mt-3 space-y-2">{r.good.map(q => <li key={q.id} className="flex gap-2 font-semibold"><span className="text-forest" aria-hidden="true">✓</span>{q.good}</li>)}</ul> : <p className="mt-2 text-taupe">Finishing this check is the first one.</p>}
          {r.improve.length > 0 && <><h3 className="mt-6 text-xl">Worth improving</h3><ul className="mt-3 flex flex-wrap gap-2">{r.improve.map(q => <li key={q.id} className="chip">{q.improve}</li>)}</ul></>}
        </section>
        <section className="card p-5 sm:p-7">
          <h3 className="text-xl">Your safety checklist</h3>
          <ul className="mt-3 space-y-2">{(r.improve.length ? r.improve.map(q => [q.id, q.todo]) : [['recheck', 'Review your app permissions every few months.'], ['share', 'Show a friend how to check a link.']]).map(([id, todo]) => (
            <li key={id}><label className="tile flex cursor-pointer gap-3 p-3.5"><input type="checkbox" className="mt-0.5 h-5 w-5 shrink-0 accent-forest" checked={done.includes(id)} onChange={() => setDone(d => (d.includes(id) ? d.filter(x => x !== id) : [...d, id]))} /><span className={done.includes(id) ? 'text-taupe line-through' : 'font-semibold'}>{todo}</span></label></li>
          ))}</ul>
          <p className="mt-3 text-sm text-taupe">Not saved. Take a screenshot if you want to keep it.</p>
        </section>
      </div>
      <p className="tile-warm p-4 text-sm text-taupe">This is a friendly self-check for learning. It’s not a security test, a certificate or a promise that you’re protected.</p>
      <div className="flex flex-wrap gap-3"><button type="button" className="btn-secondary" onClick={again}>Start again</button><Link to="/challenges#spot-the-scam" className="btn-primary">Practise: Spot the Scam</Link></div>
    </div>
  )
}

export default function Checkup() {
  usePageTitle('Cyber Hygiene Check')
  const [i, setI] = useState(0)
  const [answers, setAnswers] = useState<Record<string, number>>({})
  const [moved, setMoved] = useState(false)
  const head = useRef<HTMLHeadingElement>(null)
  useEffect(() => { if (moved) head.current?.focus({ preventScroll: true }) }, [i, moved])
  const q = CHECKUP[i]
  const pick = (n: number) => { setMoved(true); setAnswers(a => ({ ...a, [q.id]: n })); setI(i + 1); trackOnce('shield-checkup', 'calculator_interaction', { tool: 'scam-shield-checkup' }) }
  return (
    <ShieldPage icon="shield-checkup" title="Cyber hygiene check" intro="Eight quick questions about your everyday habits.">
      {q ? (
        <section className="card p-5 sm:p-9">
          <div className="flex items-center gap-3"><div className="track h-2.5 grow" role="progressbar" aria-label="Progress" aria-valuemin={0} aria-valuemax={CHECKUP.length} aria-valuenow={i}><div className="fill h-full" style={{ width: `${(i / CHECKUP.length) * 100}%` }} /></div><span className="text-sm font-bold text-taupe">{i + 1} of {CHECKUP.length}</span></div>
          <div key={q.id} className={`lg:mt-2 lg:grid lg:grid-cols-2 lg:items-center lg:gap-12 ${moved ? 'slide-next' : ''}`}>
            <h2 ref={head} tabIndex={-1} className="mt-6 font-sans text-2xl font-extrabold leading-snug tracking-tight outline-none sm:text-3xl xl:text-4xl xl:leading-snug">{q.ask}</h2>
            <div className="mt-5 space-y-3">{q.options.map(([t], n) => <button key={t} type="button" className={`option ${answers[q.id] === n ? 'is-right' : ''}`} onClick={() => pick(n)}>{t}</button>)}</div>
          </div>
          <div className="mt-5 flex min-h-11 flex-wrap items-center justify-between gap-3">{i > 0 ? <button type="button" className="btn-ghost" onClick={() => setI(i - 1)}>← Back</button> : <span />}<Lock>Your answers aren’t saved or sent.</Lock></div>
        </section>
      ) : <Result answers={answers} again={() => { setMoved(false); setAnswers({}); setI(0); window.scrollTo({ top: 0 }) }} />}
    </ShieldPage>
  )
}
