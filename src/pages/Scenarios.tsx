import { useRef } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { SCENARIOS } from '../data/scenarios'
import { topicBySlug } from '../data/topics'
import { useLocalState } from '../lib/storage'
import { track } from '../lib/analytics'
import { PageHeader, usePageTitle } from '../components/ui'
import { Feedback } from '../components/Feedback'
import { scrollBehavior } from '../lib/motion'

/** Saved on this device only (not sensitive): which choice was picked per scenario, and the current scenario. */
interface Progress { picks: Record<string, number>; at: number }

const Avatar = ({ name }: { name: string }) => (
  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-forest text-lg font-extrabold text-cream ring-4 ring-cream" aria-hidden="true">{name.slice(0, 1)}</span>
)

export default function Scenarios() {
  usePageTitle('What Would You Do?')
  const [p, setP] = useLocalState<Progress>('scenarios-v2', { picks: {}, at: 0 })
  const [params, setParams] = useSearchParams()
  const linked = SCENARIOS.findIndex(s => s.id === params.get('s')) // e.g. /scenarios?s=concert from search
  const top = useRef<HTMLDivElement>(null)
  const picks = p.picks ?? {}
  const at = linked >= 0 ? linked : Math.min(Math.max(p.at ?? 0, 0), SCENARIOS.length) // SCENARIOS.length = summary screen
  const done = Object.keys(picks).length
  const best = SCENARIOS.filter(s => picks[s.id] !== undefined && s.options[picks[s.id]]?.best).length

  const go = (i: number) => {
    if (linked >= 0) setParams({}, { replace: true })
    setP(prev => ({ ...prev, at: i }))
    requestAnimationFrame(() => top.current?.scrollIntoView({ behavior: scrollBehavior(), block: 'start' }))
  }
  const choose = (id: string, k: number) => {
    if (picks[id] !== undefined) return
    setP(prev => (prev.picks[id] !== undefined ? prev : { ...prev, picks: { ...prev.picks, [id]: k } }))
    const sc = SCENARIOS.find(s => s.id === id)!
    track('scenario_select', { choice: `${id}:${k + 1}${sc.options[k].best ? ':best' : ''}`, topic: sc.topic })
  }

  const sc = SCENARIOS[at]
  const pick = sc ? picks[sc.id] : undefined
  const topic = sc ? topicBySlug(sc.topic) : undefined
  const bestOpt = sc?.options.find(o => o.best)

  return (
    <>
      <PageHeader eyebrow="What would you do?" title="Real student moments. Your call.">
        Six short stories. Step into someone’s shoes, make a choice, and see what happens next.
      </PageHeader>

      <div ref={top} className="container-dd max-w-3xl scroll-mt-24">
        {/* Progress */}
        <nav aria-label="Scenarios" className="flex items-center gap-2">
          <ol className="flex flex-1 gap-1.5">
            {SCENARIOS.map((s, i) => {
              const answered = picks[s.id] !== undefined
              return (
                <li key={s.id} className="flex-1">
                  <button type="button" onClick={() => go(i)} aria-current={i === at ? 'step' : undefined}
                    aria-label={`Scenario ${i + 1}: ${s.title}${answered ? ' (answered)' : ''}`}
                    className="group flex h-11 w-full items-center">
                    <span className={`h-2.5 w-full rounded-full transition ${i === at ? 'bg-forest' : answered ? 'bg-forest/40' : 'bg-beige'} group-hover:bg-forest/70`} />
                  </button>
                </li>
              )
            })}
          </ol>
          <span className="shrink-0 text-sm font-bold text-taupe">{Math.min(at + 1, SCENARIOS.length)}/{SCENARIOS.length}</span>
        </nav>

        {sc ? (
          <article key={sc.id} className="card mt-3 overflow-hidden animate-rise">
            {/* Story */}
            <div className="bg-forest px-5 pb-6 pt-5 text-cream sm:px-8">
              <p className="text-sm font-bold uppercase tracking-[.14em] text-gold">Scenario {at + 1} · {sc.title}</p>
              <div className="mt-4 flex items-center gap-3">
                <Avatar name={sc.who} />
                <div>
                  <p className="font-extrabold">You’re {sc.who}</p>
                  <p className="text-[15px] text-cream/75">{sc.scene}</p>
                </div>
              </div>
              <p className="mt-4 max-w-[30rem] rounded-2xl rounded-tl-md bg-cream px-4 py-3 font-semibold text-ink shadow">{sc.bubble}</p>
            </div>
            <div className="p-5 sm:p-8">
              <p className="font-serif text-[1.35rem] leading-snug text-ink sm:text-2xl">{sc.setup}</p>

              <fieldset className="mt-6">
                <legend className="text-lg font-extrabold">What do you do?</legend>
                <div className="mt-3 grid gap-3">
                  {sc.options.map((o, k) => {
                    const isPick = pick === k
                    const revealed = pick !== undefined
                    const style = !revealed ? 'bg-white/70 ring-beige hover:-translate-y-0.5 hover:ring-forest'
                      : o.best ? 'bg-forest/10 ring-forest' : isPick ? 'bg-clay/10 ring-clay' : 'bg-white/50 ring-beige'
                    return (
                      <button key={k} type="button" disabled={revealed} aria-pressed={isPick} onClick={() => choose(sc.id, k)}
                        className={`flex gap-3 rounded-2xl p-4 text-left ring-2 transition disabled:cursor-default sm:p-5 ${style}`}>
                        <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-full text-sm font-extrabold ${revealed && o.best ? 'bg-forest text-cream' : revealed && isPick ? 'bg-clay text-cream' : 'bg-sand text-taupe'}`} aria-hidden="true">{String.fromCharCode(65 + k)}</span>
                        <span className="min-w-0">
                          <span className="block font-bold">{o.label}</span>
                          {revealed && (
                            <span className="mt-2 block text-[15px] animate-rise">
                              <span className={`mb-1 block text-[13px] font-extrabold uppercase tracking-wider ${o.best ? 'text-forest' : isPick ? 'text-clay' : 'text-taupe'}`}>
                                {isPick && o.best ? 'Your choice · the more informed move' : isPick ? 'Your choice · what happens' : o.best ? 'The more informed move' : 'What would happen'}
                              </span>
                              {o.outcome}
                            </span>
                          )}
                        </span>
                      </button>
                    )
                  })}
                </div>
              </fieldset>

              {pick !== undefined && (
                <div className="mt-6 space-y-4 animate-rise" role="status">
                  {bestOpt && !sc.options[pick].best && (
                    <p className="rounded-2xl bg-sand/70 p-4 text-[15px]"><strong className="text-forest">Why option {String.fromCharCode(65 + sc.options.indexOf(bestOpt))} is the more informed choice: </strong>{bestOpt.outcome}</p>
                  )}
                  <div className="rounded-2xl bg-forest-dark px-5 py-4 text-cream">
                    <p className="text-sm font-bold uppercase tracking-[.14em] text-gold">Decoded</p>
                    <p className="mt-1 text-lg">{sc.takeaway}</p>
                    {topic && <Link to={`/decode/${topic.slug}`} className="mt-1 inline-flex min-h-11 items-center font-bold text-cream underline underline-offset-4">Read: {topic.title} →</Link>}
                  </div>
                </div>
              )}

              <div className="mt-6 flex items-center justify-between gap-3">
                <button type="button" className="btn-ghost" onClick={() => go(at - 1)} disabled={at === 0}>← Back</button>
                <button type="button" className={pick !== undefined ? 'btn-primary' : 'btn-ghost ring-2 ring-beige'} onClick={() => go(at + 1)}>
                  {at === SCENARIOS.length - 1 ? 'See my results' : pick !== undefined ? 'Next story →' : 'Skip →'}
                </button>
              </div>
            </div>
          </article>
        ) : (
          <div className="card mt-3 overflow-hidden text-center animate-rise">
            <div className="bg-forest px-6 py-10 text-cream">
              <p className="text-sm font-bold uppercase tracking-[.14em] text-gold">Your results</p>
              <p className="mt-3 text-6xl font-extrabold">{best}<span className="text-cream/60">/{SCENARIOS.length}</span></p>
              <p className="mt-2 text-xl font-bold">more informed moves</p>
              <p className="mx-auto mt-3 max-w-md text-cream/80">{done < SCENARIOS.length ? `You answered ${done} of ${SCENARIOS.length}. Go back to finish the rest.` : best >= 5 ? 'You read situations like a pro. Share these stories with a friend who needs them.' : 'Every story is a chance to practise. The “Decoded” notes are the part worth remembering.'}</p>
            </div>
            <div className="flex flex-col gap-3 p-6 sm:flex-row sm:justify-center">
              <button type="button" className="btn-secondary" onClick={() => { setP({ picks: {}, at: 0 }); requestAnimationFrame(() => top.current?.scrollIntoView({ behavior: scrollBehavior() })) }}>Play again</button>
              <Link to="/multiverse" className="btn-primary">Play a whole month: Money Multiverse</Link>
            </div>
          </div>
        )}

        <p className="mt-4 text-sm text-taupe">Fictional, illustrative stories for education only.</p>
        <section className="mt-10" aria-label="Feedback"><Feedback page="scenarios" /></section>
      </div>
    </>
  )
}
