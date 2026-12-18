import { Link } from 'react-router-dom'
import { SCENARIOS } from '../data/scenarios'
import { topicBySlug } from '../data/topics'
import { useLocalState } from '../lib/storage'
import { track } from '../lib/analytics'
import { PageHeader, usePageTitle } from '../components/ui'
import { Feedback } from '../components/Feedback'

export default function Scenarios() {
  usePageTitle('What Would You Do?')
  const [picks, setPicks] = useLocalState<Record<string, number>>('scenarios', {})
  const done = Object.keys(picks).length
  const best = SCENARIOS.filter(s => picks[s.id] !== undefined && s.options[picks[s.id]].best).length

  const choose = (id: string, k: number) => {
    if (picks[id] !== undefined) return
    setPicks(prev => (prev[id] !== undefined ? prev : { ...prev, [id]: k }))
    track('scenario_select', { choice: `${id}:${k + 1}${SCENARIOS.find(s => s.id === id)!.options[k].best ? ':best' : ''}`, topic: SCENARIOS.find(s => s.id === id)?.topic })
  }

  return (
    <>
      <PageHeader eyebrow="What would you do?" title="Real situations. Your call.">
        Six very Malaysian student moments. Pick what you’d honestly do, then see what happens next.
      </PageHeader>
      <div className="container-dd">
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-sand/70 px-5 py-4" aria-live="polite">
          <p className="font-bold">{done}/{SCENARIOS.length} answered · <span className="text-forest">{best} smart move{best === 1 ? '' : 's'}</span></p>
          {done > 0 && <button type="button" className="btn-ghost py-1.5" onClick={() => setPicks({})}>Try them all again</button>}
        </div>
        <ol className="mt-8 space-y-8">
          {SCENARIOS.map((sc, n) => {
            const p = picks[sc.id]
            const topic = topicBySlug(sc.topic)
            return (
              <li key={sc.id} className="card p-6 sm:p-10">
                <p className="eyebrow">Scenario {n + 1}</p>
                <h2 className="mt-2 text-3xl">{sc.title}</h2>
                <p className="mt-3 max-w-3xl font-serif text-2xl leading-snug text-taupe">{sc.setup}</p>
                <fieldset className="mt-6">
                  <legend className="field-label">What would you do?</legend>
                  <div className="grid gap-3 md:grid-cols-3">
                    {sc.options.map((o, k) => {
                      const isPick = p === k
                      const st = p === undefined ? 'bg-white/70 ring-beige hover:ring-forest hover:-translate-y-0.5'
                        : o.best ? 'bg-forest/10 ring-forest' : isPick ? 'bg-clay/10 ring-clay' : 'bg-white/40 ring-beige opacity-70'
                      return (
                        <button key={k} type="button" disabled={p !== undefined} aria-pressed={isPick} onClick={() => choose(sc.id, k)}
                          className={`rounded-2xl p-5 text-left ring-2 transition disabled:cursor-default ${st}`}>
                          <span className="font-bold">{o.label}</span>
                          {p !== undefined && (isPick || o.best) && (
                            <span className="mt-3 block text-[15px]">
                              <span className={`mb-1 block text-sm font-extrabold uppercase tracking-wider ${o.best ? 'text-forest' : 'text-clay'}`}>{isPick ? (o.best ? 'Your pick: smart move' : 'Your pick') : 'The smarter move'}</span>
                              {o.outcome}
                            </span>
                          )}
                        </button>
                      )
                    })}
                  </div>
                </fieldset>
                {p !== undefined && (
                  <div className="mt-6 rounded-2xl bg-forest px-5 py-4 text-cream animate-rise" role="status">
                    <p className="text-sm font-bold uppercase tracking-[.14em] text-gold">Decoded</p>
                    <p className="mt-1 text-lg">{sc.takeaway}</p>
                    {topic && <Link to={`/decode/${topic.slug}`} className="mt-2 inline-block font-bold text-cream underline underline-offset-4">Read: {topic.title} →</Link>}
                  </div>
                )}
              </li>
            )
          })}
        </ol>
        <p className="mt-6 text-sm text-taupe">All scenarios are illustrative and for education only.</p>
        <section className="mx-auto mt-10 max-w-3xl" aria-label="Feedback"><Feedback page="scenarios" /></section>
      </div>
    </>
  )
}
