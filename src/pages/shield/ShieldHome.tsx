import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { SITE } from '../../config'
import { TopicIcon } from '../../components/TopicIcon'
import { usePageTitle } from '../../components/ui'
import { newestFirst, showDate } from '../../features/shield/alerts'
import { EXAMPLES } from '../../features/shield/examples'
import { messageProblem } from '../../features/shield/message'
import { OFFICIAL } from '../../features/shield/sources'
import { Lock, ShieldTabs } from '../../features/shield/ui'
import { handOver } from '../../features/shield/hooks'

const ACTIONS = [
  ['/scam-shield/screenshot', 'shield-screenshot', 'Check a screenshot', 'We read the text on your device.'],
  ['/scam-shield/link', 'shield-link', 'Check a link', 'See who really owns it. We never open it.'],
]

export default function ShieldHome() {
  usePageTitle('Scam Shield')
  const go = useNavigate()
  const [text, setText] = useState(''), [error, setError] = useState('')
  const check = (t: string) => { const p = messageProblem(t); if (p) { setError(p); return } handOver(t); go('/scam-shield/message') }
  return (
    <>
      <div className="container-dd pt-5 sm:pt-7">
        <ShieldTabs />
        <section className="deep mt-4 grid gap-6 rounded-[2rem] p-5 sm:p-9 lg:grid-cols-[1fr_1.15fr] lg:items-center lg:gap-12 lg:p-12">
          <div>
            <div className="flex items-center gap-4">
              <TopicIcon slug="scam-shield" className="h-20 w-20 shrink-0 sm:h-28 sm:w-28" />
              <h1 className="text-[3.6rem] leading-[.9] sm:text-8xl">Scam Shield</h1>
            </div>
            <p className="mt-4 figure text-3xl tracking-wide text-gold-soft sm:text-4xl">Pause. Check. Protect.</p>
            <p className="mt-3 max-w-md text-lg text-cream/85">Not sure if something is a scam? Check before you click, pay or share your information.</p>
          </div>
          <form className="rounded-[1.75rem] bg-cream p-5 text-charcoal shadow-xl sm:p-6" noValidate onSubmit={e => { e.preventDefault(); check(text) }}>
            <h2 className="text-3xl text-forest-dark sm:text-4xl"><label htmlFor="quick">Check a message</label></h2>
            <textarea id="quick" className="field mt-3 min-h-32 resize-y sm:min-h-36" placeholder="Paste a suspicious message here..." value={text} autoComplete="off" spellCheck={false} aria-invalid={Boolean(error)} aria-describedby={error ? 'quick-err' : undefined} onChange={e => { setText(e.target.value); setError('') }} />
            {error && <p id="quick-err" role="alert" className="mt-1.5 text-[15px] font-semibold text-clay">{error}</p>}
            <button className="btn-primary mt-3 w-full uppercase tracking-wide">Check this message</button>
            <div className="mt-3"><Lock>Stays on your device. Remove OTPs and passwords first.</Lock></div>
          </form>
        </section>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {ACTIONS.map(([to, icon, h, t]) => <li key={to}><Link to={to} className="card card-link flex h-full items-center gap-4 p-5"><TopicIcon slug={icon} className="h-14 w-14 shrink-0" /><span><span className="block text-xl font-extrabold leading-tight text-ink">{h}</span><span className="mt-1 block text-[15px] leading-snug text-taupe">{t}</span></span></Link></li>)}
          <li className="sm:col-span-2 lg:col-span-1"><Link to="/scam-shield/help" className="card-link flex h-full items-center gap-4 rounded-[1.75rem] p-5 badge-clay"><TopicIcon slug="shield-help" className="h-14 w-14 shrink-0" /><span><span className="block text-xl font-extrabold leading-tight">I’ve been scammed</span><span className="mt-1 block text-[15px] font-medium leading-snug">Who to call, and what to do first.</span></span></Link></li>
        </ul>
      </div>

      <section className="container-dd section-gap" aria-labelledby="al-h">
        <div className="flex flex-wrap items-end justify-between gap-x-4"><h2 id="al-h" className="text-4xl sm:text-5xl">Latest Malaysian scam alerts</h2><Link to="/scam-shield/alerts" className="link-arrow">All alerts →</Link></div>
        <ul className="card mt-4 grid gap-x-10 px-5 py-1 max-md:divide-y max-md:divide-beige/50 sm:px-7 md:grid-cols-2 md:*:nth-[n+3]:border-t md:*:border-beige/50">{newestFirst.slice(0, 4).map(a => (
          <li key={a.id}><a href={a.url} target="_blank" rel="noopener noreferrer" className="group block py-4"><span className="block font-bold leading-snug text-ink group-hover:text-forest group-hover:underline">{a.title} ↗</span><span className="mt-0.5 block text-sm text-taupe">{showDate(a.date)} · {a.source}</span></a></li>
        ))}</ul>
        <p className="mt-2 text-sm text-taupe">Last updated {SITE.shieldCheckedOn}. Added by hand from official sources, not a live feed.</p>
      </section>

      <section className="container-dd section-gap" aria-labelledby="ex-h">
        <h2 id="ex-h" className="text-4xl sm:text-5xl">Scams students meet</h2>
        <p className="mt-1.5 text-taupe">Open one to see the giveaway. All messages are made up.</p>
        <ul className="mt-4 grid items-start gap-3 sm:grid-cols-2 lg:grid-cols-3">{EXAMPLES.map(x => {
          const a = newestFirst.find(n => n.id === x.alert), src = a ? { url: a.url, by: a.source } : OFFICIAL[x.source ?? 'nsrc']
          return (
            <li key={x.id}><details name="shield-examples" className="card group p-0"><summary className="flex min-h-14 list-none items-center justify-between gap-3 rounded-[1.75rem] px-5 py-3 text-lg font-extrabold text-ink [&::-webkit-details-marker]:hidden">{x.name}<span className="text-forest transition group-open:rotate-45" aria-hidden="true">+</span></summary>
              <div className="px-5 pb-5"><p className="tile-warm p-3.5 text-[15px]">“{x.text}”</p><p className="mt-3 text-[15px]"><strong>The giveaway:</strong> {x.tell}</p><p className="mt-1 text-[15px]"><strong>Do instead:</strong> {x.move}</p>
                <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2"><button type="button" className="btn-ghost" onClick={() => check(x.text)}>Run the check</button><a href={src.url} target="_blank" rel="noopener noreferrer" className="text-sm font-bold text-forest hover:underline">{src.by} ↗</a></div></div>
            </details></li>
          )
        })}</ul>
      </section>

      <section className="container-dd section-gap" aria-labelledby="ck-h">
        <div className="glass flex flex-col gap-5 p-6 sm:flex-row sm:items-center sm:p-9">
          <TopicIcon slug="shield-checkup" className="h-20 w-20 shrink-0" />
          <div className="grow"><h2 id="ck-h" className="text-4xl sm:text-5xl">How strong are your habits?</h2><p className="mt-1.5 text-taupe">Eight questions, a profile and your own checklist.</p></div>
          <Link to="/scam-shield/checkup" className="btn-primary shrink-0">Take the hygiene check</Link>
        </div>
        <p className="mt-10 text-center figure text-4xl text-forest sm:text-6xl">Your money is worth protecting.</p>
        <p className="mx-auto mt-3 max-w-2xl text-center text-sm text-taupe">Scam Shield checks with written rules and a small word model on your device, not an online AI service. No tool can guarantee that something is safe or fake. <Link to="/privacy" className="font-bold underline">What happens to your data</Link></p>
      </section>
    </>
  )
}
