import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { CHALLENGES, SCAM_CASES, type Challenge } from '../data/challenges'
import { topicBySlug } from '../data/topics'
import { BADGES, EMPTY_PROGRESS, RM50_LIMIT, cleanProgress, progressOf, spent, weekKey, weeklyFor, withBadges, type Progress } from '../lib/challenges'
import { DEVICE_KEYS, useDeviceState } from '../lib/storage'
import { parseAmount, rm } from '../lib/format'
import { trackOnce } from '../lib/analytics'
import { ConfirmButton, DeviceNote, Disclaimer, PageHeader, usePageTitle } from '../components/ui'
import { TopicIcon } from '../components/TopicIcon'

type Set = (f: (p: Progress) => Progress) => void
const isEmpty = (p: Progress) => JSON.stringify(p) === JSON.stringify(EMPTY_PROGRESS)
const STATE = { new: ['Not started', 'bg-sand text-taupe'], started: ['In progress', 'bg-gold/40 text-ink'], done: ['Completed ✓', 'bg-forest text-cream'] } as const

function SpendLog({ p, set }: { p: Progress; set: Set }) {
  const [label, setLabel] = useState(''), [amt, setAmt] = useState('')
  const total = spent(p), left = RM50_LIMIT - total, n = parseAmount(amt)
  const add = (e: React.FormEvent) => {
    e.preventDefault()
    if (!(n > 0) || n > 10_000) return
    set(x => ({ ...x, log: [...x.log, { id: `e${Date.now().toString(36)}`, label: label.trim() || 'Fun money', amount: Math.round(n * 100) / 100 }].slice(-100) }))
    setLabel(''); setAmt('')
  }
  return (
    <div className="mt-4 rounded-2xl bg-white/60 p-4 ring-1 ring-beige/60">
      <p className="flex flex-wrap justify-between gap-2 font-bold" aria-live="polite"><span>My fun money log</span><span className={left < 0 ? 'text-clay' : 'text-forest'}>{left < 0 ? `${rm(-left)} over` : `${rm(left)} left`}</span></p>
      <div className="mt-2 h-4 overflow-hidden rounded-full bg-sand"><div className={`h-full rounded-full transition-all duration-500 ${left < 0 ? 'bg-clay' : 'bg-forest'}`} style={{ width: `${Math.min(100, (total / RM50_LIMIT) * 100)}%` }} /></div>
      <form className="mt-3 grid grid-cols-[minmax(0,1fr)_6.5rem] gap-2 sm:grid-cols-[minmax(0,1fr)_8rem_auto]" onSubmit={add}>
        <input className="field px-3" maxLength={40} placeholder="e.g. Bubble tea" aria-label="What you bought" value={label} onChange={e => setLabel(e.target.value)} />
        <input className="field px-3" inputMode="decimal" maxLength={8} placeholder="RM 0" aria-label="Amount in ringgit" aria-invalid={!Number.isFinite(n)} value={amt} onChange={e => setAmt(e.target.value)} />
        <button className="btn-primary col-span-full sm:col-auto" disabled={!(n > 0)}>Add</button>
      </form>
      {p.log.length > 0 && <ul className="mt-3 divide-y divide-beige/50">{p.log.map(e => (
        <li key={e.id} className="flex items-center gap-2 text-[15px]"><span className="min-w-0 flex-1 [overflow-wrap:anywhere]">{e.label}</span><span className="font-semibold tabular-nums">{rm(e.amount)}</span>
          <button type="button" className="grid h-11 w-11 place-items-center rounded-full text-taupe hover:bg-sand hover:text-clay" aria-label={`Remove ${e.label}`} onClick={() => set(x => ({ ...x, log: x.log.filter(y => y.id !== e.id) }))}>✕</button></li>))}</ul>}
      {left < 0 && <p className="mt-2 text-[15px] text-taupe">Past RM50. You can still finish the challenge: what surprised you is worth more than the score.</p>}
    </div>
  )
}

function ScamGame({ p, set }: { p: Progress; set: Set }) {
  const right = SCAM_CASES.filter(c => p.scam[c.id] === c.redFlag).length
  const answered = SCAM_CASES.filter(c => c.id in p.scam).length
  return (
    <div className="mt-4 space-y-3">
      {SCAM_CASES.map((c, i) => {
        const a = p.scam[c.id] as boolean | undefined
        return (
          <div key={c.id} className="rounded-2xl bg-white/60 p-4 ring-1 ring-beige/60">
            <p className="text-sm font-bold text-taupe">{i + 1}. {c.from}</p>
            <p className="mt-2 max-w-xl rounded-2xl rounded-tl-md bg-sand px-4 py-3 [overflow-wrap:anywhere]">{c.text}</p>
            {a === undefined ? (
              <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label={`Your call on message ${i + 1}`}>
                <button type="button" className="chip-btn" onClick={() => set(x => ({ ...x, scam: { ...x.scam, [c.id]: true } }))}>🚩 Red flags</button>
                <button type="button" className="chip-btn" onClick={() => set(x => ({ ...x, scam: { ...x.scam, [c.id]: false } }))}>Looks normal</button>
              </div>
            ) : (
              <div className="mt-3 text-[15px]" role="status"><p className={`font-extrabold ${a === c.redFlag ? 'text-forest' : 'text-clay'}`}>{a === c.redFlag ? 'Good call. ' : 'Easy one to miss. '}{c.redFlag ? 'This one has red flags.' : 'This one looks normal.'}</p><p className="mt-1">{c.why}</p></div>
            )}
          </div>
        )
      })}
      {answered === SCAM_CASES.length && <p className="rounded-2xl bg-forest p-4 text-cream" role="status"><strong className="text-gold">{right} of {SCAM_CASES.length}.</strong> Think you’ve been scammed in real life? Contact your bank and call the National Scam Response Centre on 997 as soon as you can. <a className="font-bold underline" href="https://www.malaysia.gov.my/en/topics/hotline-nsrc-997" target="_blank" rel="noopener noreferrer">Official info ↗</a></p>}
    </div>
  )
}

function Card({ c, p, set, open, toggle }: { c: Challenge; p: Progress; set: Set; open: boolean; toggle: () => void }) {
  const s = progressOf(c, p), ticks = p.ticks[c.id] ?? [], topic = topicBySlug(c.topic)
  const tick = (id: string) => set(x => { const t = x.ticks[c.id] ?? []; return { ...x, ticks: { ...x.ticks, [c.id]: t.includes(id) ? t.filter(y => y !== id) : [...t, id] } } })
  const restart = () => set(x => ({ ...x, ticks: { ...x.ticks, [c.id]: [] }, ...(c.kind === 'scam' ? { scam: {} } : {}), ...(c.kind === 'spend' ? { log: [] } : {}) }))
  return (
    <li id={c.id} className="card min-w-0 scroll-mt-24 overflow-hidden">
      <h3 className="font-sans">
        <button type="button" aria-expanded={open} aria-controls={`${c.id}-body`} onClick={toggle} className="flex w-full items-center gap-4 p-5 text-left hover:bg-sand/40 sm:p-6">
          <TopicIcon slug={c.id} className="h-14 w-14 shrink-0 sm:h-16 sm:w-16" />
          <span className="min-w-0 flex-1">
            <span className="block text-xl sm:text-2xl">{c.title}</span>
            <span className="mt-1 block text-[15px] font-normal leading-snug tracking-normal text-taupe">{c.hook}</span>
            <span className="mt-2 flex flex-wrap items-center gap-2 text-sm font-semibold tracking-normal"><span className={`rounded-full px-3 py-1 ${STATE[s.state][1]}`}>{STATE[s.state][0]}</span><span className="text-taupe">{c.time} · {s.done}/{s.total}</span></span>
          </span>
          <span className={`text-2xl text-forest transition ${open ? 'rotate-180' : ''}`} aria-hidden="true">⌄</span>
        </button>
      </h3>
      <div className="h-1.5 bg-sand" role="progressbar" aria-valuemin={0} aria-valuemax={s.total} aria-valuenow={s.done} aria-label={`${c.title} progress`}><div className="h-full bg-forest transition-all duration-500" style={{ width: `${(s.done / s.total) * 100}%` }} /></div>
      {open && (
        <div id={`${c.id}-body`} className="p-5 sm:p-6">
          <p className="text-lg"><strong>Why it helps:</strong> {c.why}</p>
          {c.steps.length > 0 && <ul className="mt-4 space-y-2">{c.steps.map(st => (
            <li key={st.id} className={`rounded-2xl p-3 ring-1 transition ${ticks.includes(st.id) ? 'bg-forest/10 ring-forest/30' : 'bg-white/60 ring-beige/60'}`}>
              <label className="flex min-h-11 cursor-pointer items-start gap-3"><input type="checkbox" className="mt-0.5 h-6 w-6 shrink-0 accent-[#1C6E47]" checked={ticks.includes(st.id)} onChange={() => tick(st.id)} />
                <span><span className="font-bold">{st.label}</span>{st.tip && <span className="block text-[15px] text-taupe">{st.tip}</span>}</span></label>
              {st.link && <Link to={st.link.to} className="link-arrow ml-9">{st.link.label} →</Link>}
            </li>))}</ul>}
          {c.kind === 'spend' && <SpendLog p={p} set={set} />}
          {c.kind === 'scam' && <ScamGame p={p} set={set} />}
          {s.state === 'done' && <p className="mt-4 rounded-2xl bg-gold/30 p-4 font-bold" role="status">Challenge complete. You earned the “{c.badge}” badge.</p>}
          <Disclaimer className="mt-4">{c.fair}</Disclaimer>
          <div className="mt-3 flex flex-wrap items-center gap-x-4">
            {topic && <Link to={`/decode/${topic.slug}`} className="link-arrow">Read: {topic.title} →</Link>}
            {s.state !== 'new' && <ConfirmButton confirm="Tap again to restart" onConfirm={restart}>Restart</ConfirmButton>}
          </div>
        </div>
      )}
    </li>
  )
}

export default function Challenges() {
  usePageTitle('Duit Decoded Challenges')
  const { hash } = useLocation()
  const [p, setP, saved] = useDeviceState(DEVICE_KEYS.challenges, cleanProgress, isEmpty)
  const [openId, setOpenId] = useState<string | null>(null)
  const [seenHash, setSeenHash] = useState('')
  if (hash !== seenHash) { setSeenHash(hash); if (CHALLENGES.some(c => `#${c.id}` === hash)) setOpenId(hash.slice(1)) } // links like /challenges#rm50 open that card
  const set: Set = f => { setP(x => withBadges(f(x))); trackOnce('calc-int:challenges', 'calculator_interaction', { tool: 'challenges' }) }
  const [now] = useState(() => new Date())
  const week = weekKey(now), weekly = weeklyFor(now), weekDone = p.weeks.includes(week)

  return (
    <>
      <PageHeader eyebrow="Play" title="Duit Decoded Challenges">Small experiments with your own money habits. Go at your own pace. Nobody’s keeping score but you.</PageHeader>
      <div className="container-dd grid gap-8 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
        <div className="min-w-0 space-y-6">
          <section aria-labelledby="week-h" className="rounded-[2rem] bg-forest p-6 text-cream sm:p-8">
            <p className="text-sm font-bold uppercase tracking-[.14em] text-gold">This week’s challenge</p>
            <h2 id="week-h" className="mt-2 text-3xl text-cream sm:text-4xl">{weekly.title}</h2>
            <p className="mt-2 max-w-xl text-lg text-cream/85">{weekly.text}</p>
            <div className="mt-5 flex flex-wrap gap-3">
              <button type="button" className="btn bg-cream text-forest hover:bg-gold" aria-pressed={weekDone} onClick={() => set(x => ({ ...x, weeks: weekDone ? x.weeks.filter(w => w !== week) : [...x.weeks, week] }))}>{weekDone ? 'Done this week ✓' : 'I did it'}</button>
              <Link to={weekly.link.to} className="btn text-cream ring-2 ring-cream/60 hover:bg-forest-dark">{weekly.link.label}</Link>
            </div>
            <p className="mt-4 text-[15px] text-cream/75">New one every Monday. {p.weeks.length > 0 && `You’ve finished ${p.weeks.length} so far.`}</p>
          </section>
          <section aria-labelledby="ch-h"><h2 id="ch-h" className="text-3xl">Pick a challenge</h2>
            <ul className="mt-4 space-y-4">{CHALLENGES.map(c => <Card key={c.id} c={c} p={p} set={set} open={openId === c.id} toggle={() => setOpenId(openId === c.id ? null : c.id)} />)}</ul></section>
        </div>
        <aside className="min-w-0 space-y-4 lg:sticky lg:top-24 lg:self-start">
          <section className="card p-5 sm:p-6" aria-labelledby="badge-h">
            <h2 id="badge-h" className="flex items-baseline justify-between text-2xl">Badges <span className="text-base text-taupe" aria-live="polite">{p.badges.length}/{BADGES.length}</span></h2>
            <ul className="mt-4 grid grid-cols-3 gap-x-2 gap-y-5">
              {BADGES.map(b => { const got = p.badges.includes(b.id); return (
                <li key={b.id} className="text-center">
                  <span className={`mx-auto grid h-16 w-16 place-items-center rounded-full ${got ? 'bg-gold/40 ring-4 ring-gold' : 'border-2 border-dashed border-beige opacity-50 grayscale'}`}><TopicIcon slug={b.id === 'all' || b.id === 'first-step' || b.id.startsWith('weekly') ? 'challenges' : b.id} className="h-10 w-10" /></span>
                  <span className="mt-2 block text-sm font-bold leading-tight">{b.name}</span><span className="mt-0.5 block text-[13px] leading-tight text-taupe">{got ? 'Earned' : b.how}</span>
                </li>) })}
            </ul>
          </section>
          <DeviceNote what="Your progress, spending log and badges" saved={saved}>{!isEmpty(p) && <ConfirmButton className="btn-ghost bg-paper" confirm="Tap again to delete all progress" onConfirm={() => setP(EMPTY_PROGRESS)}>Delete my progress</ConfirmButton>}</DeviceNote>
        </aside>
      </div>
    </>
  )
}
