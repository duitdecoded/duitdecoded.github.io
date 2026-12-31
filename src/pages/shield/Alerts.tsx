import { useState } from 'react'
import { SITE } from '../../config'
import { usePageTitle } from '../../components/ui'
import { ALERT_TOPICS, isOld, newestFirst, showDate, type Alert, type AlertTopic } from '../../features/shield/alerts'
import { ShieldPage, Sources } from '../../features/shield/ui'

export function AlertCard({ a }: { a: Alert }) {
  return (
    <article id={a.id} className="card flex h-full scroll-mt-28 flex-col p-5">
      <p className="flex flex-wrap items-center gap-2 text-sm font-semibold text-taupe"><span className="chip">{a.topics[0]}</span><time dateTime={a.date}>{showDate(a.date)}</time>{isOld(a.date) && <span className="chip">Older alert</span>}</p>
      <h3 className="mt-2.5 text-lg">{a.title}</h3>
      <p className="mt-1.5 text-[15px] leading-snug text-taupe">{a.text}</p>
      <ul className="mt-3 space-y-1.5">{a.do.map(d => <li key={d} className="flex gap-2 text-[15px] font-semibold leading-snug"><span className="text-forest" aria-hidden="true">✓</span>{d}</li>)}</ul>
      <a href={a.url} target="_blank" rel="noopener noreferrer" className="mt-auto pt-3 text-[15px] font-bold text-forest underline-offset-4 hover:underline">{a.source} ↗<span className="sr-only">: read the official alert</span></a>
    </article>
  )
}

export default function Alerts() {
  usePageTitle('Malaysian Scam Alerts')
  const [topic, setTopic] = useState<AlertTopic | ''>('')
  const [all, setAll] = useState(false)
  const list = newestFirst.filter(a => !topic || a.topics.includes(topic)), shown = all || topic ? list : list.slice(0, 9)
  return (
    <ShieldPage icon="shield-alerts" title="Malaysian scam alerts" intro="From official sources, in plain words.">
      <p className="tile-green p-4 text-[15px]"><strong>Last updated: {SITE.shieldCheckedOn}.</strong> Our team reads and adds these by hand. This is not a live feed, so check the official pages below for anything newer.</p>
      <div className="mt-5 flex flex-wrap gap-2" role="group" aria-label="Filter by topic">
        <button type="button" className="chip-btn" aria-pressed={!topic} onClick={() => setTopic('')}>All</button>
        {ALERT_TOPICS.map(t => <button key={t} type="button" className="chip-btn" aria-pressed={topic === t} onClick={() => setTopic(t)}>{t}</button>)}
      </div>
      <p className="mt-4 text-sm font-semibold text-taupe" aria-live="polite">{list.length} {list.length === 1 ? 'alert' : 'alerts'}</p>
      <ul className="mt-2 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{shown.map(a => <li key={a.id}><AlertCard a={a} /></li>)}</ul>
      {shown.length < list.length && <button type="button" className="btn-secondary mt-5 w-full sm:w-auto" onClick={() => setAll(true)}>Show {list.length - shown.length} older alerts</button>}
      <div className="card mt-8 grid gap-x-8 gap-y-5 p-5 sm:p-7 md:grid-cols-2">
        <Sources ids={['cyber999', 'bnm', 'bnmFake']} title="Newest official information" />
        <div><h3 className="text-lg">No alert found yet</h3><p className="mt-1.5 text-[15px] text-taupe">We didn’t find a dated official alert about fake scholarships, so we haven’t listed one. That doesn’t mean they don’t happen. Never pay a fee to receive a scholarship you didn’t apply for.</p></div>
      </div>
    </ShieldPage>
  )
}
