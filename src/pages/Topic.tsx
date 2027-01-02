import { useEffect, useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { SITE } from '../config'
import { ApaRef } from '../components/ApaRef'
import { Fold } from '../components/Learn'
import { LessonPart, type Guide } from '../components/LessonParts'
import { TapToUnderstand } from '../components/Rich'
import { CHALLENGES } from '../data/challenges'
import { LEARN, PART_NEXT, PARTS } from '../data/learn'
import { QUIZ } from '../data/quiz'
import { READING } from '../data/reading'
import { REELS } from '../data/reels'
import { GENERAL_DISCLAIMER, RELATED, TOPICS, topicBySlug, type Topic as Info } from '../data/topics'
import { TopicIcon } from '../components/TopicIcon'
import { ReelCard } from '../components/ReelCard'
import { Feedback } from '../components/Feedback'
import { Disclaimer, LastUpdated, usePageTitle } from '../components/ui'
import { track } from '../lib/analytics'
import { finished, movedTo, progressLine } from '../lib/learn'
import { dayOf } from '../lib/today'
import { splitTitle } from '../lib/reading'
import { useLearn } from '../lib/useLearn'
import NotFound from './NotFound'

/** Downloads only this guide's words. Nothing else in the library is opened. */
async function load(t: Info): Promise<Guide> {
  const [l, m] = await Promise.all([LEARN[t.slug].load(), t.load?.()])
  return { t, l, r: READING[t.slug], a: m?.default }
}

/** Guides that link to Scam Shield */
const SCAM_TOPICS: string[] = ['internship-scams', 'investment-scams', 'money-mules', 'marketplace-rights', 'e-wallets', 'scholarships-and-aid', 'renting-first-room', 'concert-instalments', 'identity-theft', 'duitnow-explained', 'personal-loans-moneylenders']

export default function Topic() {
  const { slug } = useParams()
  const t = topicBySlug(slug)
  usePageTitle(t?.title ?? 'Topic not found')
  useEffect(() => { if (t) track('topic_view', { topic: t.slug, path: `/decode/${t.slug}` }) }, [t])
  return t ? <GuidePage key={t.slug} t={t} /> : <NotFound />
}

function GuidePage({ t }: { t: Info }) {
  const [state, setState] = useLearn()
  const mine = state[t.slug]
  // An unfinished guide opens where it was left. A finished one starts again from the top.
  const [part, setPart] = useState(mine && !mine.done ? mine.part : 0)
  const [guide, setGuide] = useState<Guide | 'error'>()
  useEffect(() => {
    let live = true
    load(t).then(g => { if (live) setGuide(g) }, () => { if (live) setGuide('error') })
    return () => { live = false }
  }, [t])

  const top = useRef<HTMLDivElement>(null), panels = useRef<HTMLDivElement>(null)
  const move = (to: number, next = false) => {
    setPart(to)
    setState(s => movedTo(s, t.slug, to, Date.now()))
    // Start reading at the top of the part, not halfway down it.
    requestAnimationFrame(() => {
      if (top.current && top.current.getBoundingClientRect().top < 86) top.current.scrollIntoView({ behavior: 'instant' })
      if (next) panels.current?.querySelector<HTMLElement>(`[data-part="${to}"]`)?.focus({ preventScroll: true })
    })
  }
  const done = (right: number, of: number) => setState(s => finished(s, t.slug, right, of, dayOf(new Date()), Date.now()))

  const [title, subtitle] = splitTitle(t.title)
  const { level, min } = LEARN[t.slug]
  return (
    <article>
      <header className="container-dd pt-4 pb-3 sm:pt-7 sm:pb-5">
        <nav aria-label="Breadcrumb" className="text-sm font-semibold text-taupe">
          <Link to="/decode" className="inline-flex min-h-11 items-center hover:text-forest hover:underline">← Decode Your Money</Link>
        </nav>
        <div className="mt-1 flex items-center gap-4 sm:mt-2 sm:gap-7">
          <TopicIcon slug={t.slug} className="h-14 w-14 shrink-0 sm:h-24 sm:w-24" />
          <div className="min-w-0">
            <p className="text-sm font-semibold text-taupe"><Link to={`/decode?cat=${encodeURIComponent(t.category)}`} className="font-bold text-forest hover:underline">{t.category}</Link> · {level} · about {min} min{mine?.done && ` · ${progressLine(mine)}`}</p>
            <h1 className="mt-1.5 text-[2.4rem] sm:text-6xl xl:text-7xl">{title}</h1>
            {subtitle && <p className="mt-2 text-lg font-bold leading-snug text-forest sm:text-xl">{subtitle}</p>}
          </div>
        </div>
      </header>

      <div className="container-dd grid gap-8 sm:gap-10 lg:grid-cols-[minmax(0,var(--measure))_minmax(18rem,1fr)] lg:gap-12 xl:gap-16">
        <div className="min-w-0">
          <div ref={top} className="scroll-mt-[5.4rem]" />
          <nav className="sticky top-[5.4rem] z-30 measure" aria-label="Parts of this guide">
            <ul className="glass-bar flex p-1.5">
              {PARTS.map((name, i) => (
                <li key={name} className="flex-1">
                  <button type="button" aria-current={i === part ? 'step' : undefined} onClick={() => move(i)} className={`min-h-11 w-full cursor-pointer rounded-full px-1 text-[15px] font-bold transition sm:text-base ${i === part ? 'badge-on' : 'text-taupe hover:text-forest'}`}>{name}</button>
                </li>
              ))}
            </ul>
          </nav>

          {guide === 'error' ? (
            <div className="mt-8" role="alert"><p className="text-xl font-extrabold">This guide didn’t load.</p><p className="mt-1 text-taupe">Check your connection and try again.</p><button type="button" className="btn-primary mt-4" onClick={() => window.location.reload()}>Try again</button></div>
          ) : !guide ? <p className="mt-8 min-h-[70vh] font-bold text-forest" role="status">Opening the guide…</p> : (
            <TapToUnderstand refs={guide.a?.refs}>
              {/* All four parts are on the page, so search engines can read them. Only one is shown. */}
              <div ref={panels}>
                {PARTS.map((name, i) => (
                  <section key={name} data-part={i} hidden={i !== part} tabIndex={-1} aria-label={name} className="animate-rise space-y-10 pt-8 outline-none sm:space-y-12">
                    <LessonPart {...guide} part={i} onDone={done} />
                    {i < 3 && <button type="button" className="btn-primary w-full sm:w-auto" onClick={() => move(i + 1, true)}>{PART_NEXT[i]} →</button>}
                  </section>
                ))}
              </div>
              {part === 3 && <After t={t} />}
              <Sources {...guide} />
            </TapToUnderstand>
          )}
        </div>
        <Aside t={t} className={part === 3 ? '' : 'max-lg:hidden'} />
      </div>
    </article>
  )
}

/** Sources stay one click away in every part. */
function Sources({ t, a }: Guide) {
  const list = t.load ? (a?.refs ?? []).map(x => ({ name: x.title, org: x.org, url: x.url })) : t.sources.map(s => ({ name: s.label, org: `${s.publisher}${s.note ? `. ${s.note}` : ''}`, url: s.url }))
  const date = t.updated ?? SITE.sourcesCheckedOn
  if (a?.refs[0].apa) return (
    <section className="mt-10 measure border-t border-beige pt-6" aria-labelledby="references">
      <h2 id="references" className="scroll-mt-28 text-3xl sm:text-4xl">References</h2>
      <p className="mt-2 text-sm text-taupe">Opened and read on {date}. Rules and rates change, so always confirm the latest details at the source.</p>
      <ul className="mt-4 space-y-3 text-[15px]">{a.refs.map(x => <li key={x.url} className="pl-7 -indent-7"><ApaRef r={x} link /></li>)}</ul>
      <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-taupe"><LastUpdated date={date} /> General information, not personal financial advice.</div>
    </section>
  )
  return (
    <div className="mt-10 measure border-t border-beige">
      <Fold title={`Sources (${list.length})`}>
        <p className="text-sm text-taupe">{t.load ? 'Read and checked' : 'Checked'} on {date}. Rules and rates change, so always confirm the latest details at the source.</p>
        <ol className="mt-3 space-y-3">
          {list.map((s, i) => (
            <li key={s.url} className="flex gap-3">
              <span className="pt-2.5 text-sm font-bold text-taupe">{i + 1}</span>
              <div className="min-w-0"><a href={s.url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center font-bold text-forest underline-offset-4 hover:underline">{s.name} ↗</a><p className="text-sm text-taupe">{s.org}</p></div>
            </li>
          ))}
        </ol>
      </Fold>
      <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-taupe"><LastUpdated date={date} /> General information, not personal financial advice.</div>
    </div>
  )
}

/** What to do after a guide. */
function After({ t }: { t: Info }) {
  const [state] = useLearn()
  const reels = REELS.filter(r => r.topic === t.slug)
  return (
    <div className="mt-10 space-y-10 sm:mt-12 sm:space-y-12">
      {reels.length > 0 && (
        <section aria-labelledby="reels">
          <h2 id="reels" className="text-3xl sm:text-4xl">Watch the Reel</h2>
          <ul className="no-scrollbar mt-5 flex snap-x gap-4 overflow-x-auto pb-2 sm:grid sm:grid-cols-2 sm:overflow-visible">{reels.map(r => <li key={r.id} className="w-[72%] max-w-[18rem] shrink-0 snap-start sm:w-auto sm:max-w-none"><ReelCard reel={r} /></li>)}</ul>
        </section>
      )}
      <section aria-labelledby="related" className="measure">
        <h2 id="related" className="text-3xl sm:text-4xl">Related topics</h2>
        <ul className="mt-3 divide-y divide-beige/70">
          {RELATED[t.slug].map(r => topicBySlug(r)!).map(r => (
            <li key={r.slug}>
              <Link to={`/decode/${r.slug}`} className="group flex items-center gap-4 py-4">
                <TopicIcon slug={r.slug} className="h-11 w-11 shrink-0" />
                <span className="min-w-0">{state[r.slug] && <span className="block text-sm font-bold text-forest">{progressLine(state[r.slug])}</span>}<span className="block text-lg font-bold leading-snug text-ink group-hover:text-forest group-hover:underline">{splitTitle(r.title)[0]}</span><span className="block text-[15px] text-taupe">{r.short}</span></span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <div className="measure"><Disclaimer>{GENERAL_DISCLAIMER}</Disclaimer></div>
      <section aria-label="Feedback" className="measure"><Feedback page={t.slug} /></section>
    </div>
  )
}

/** The matching tool, challenge and quiz. Beside the guide on a large screen, after it on a phone. */
function Aside({ t, className }: { t: Info; className: string }) {
  const qCount = QUIZ.filter(q => q.topic === t.slug).length
  const challenge = CHALLENGES.find(c => c.topic === t.slug)
  const nextT = TOPICS[(TOPICS.indexOf(t) + 1) % TOPICS.length]
  const rows = [
    ...(SCAM_TOPICS.includes(t.slug) ? [{ to: '/scam-shield', icon: 'scam-shield', over: 'Got a suspicious message?', title: 'Check it with Scam Shield' }] : []),
    ...(challenge ? [{ to: `/challenges#${challenge.id}`, icon: challenge.id, over: 'Try the challenge', title: challenge.title }] : []),
    { to: '/quiz', icon: 'quiz', over: qCount > 0 ? `Includes ${qCount} question${qCount > 1 ? 's' : ''} on this topic` : 'Test yourself', title: 'Money IQ Quiz' },
    { to: `/decode/${nextT.slug}`, icon: nextT.slug, over: 'Next topic', title: splitTitle(nextT.title)[0] },
  ]
  return (
    <aside className={`lg:sticky lg:top-28 lg:self-start ${className}`} aria-label="Keep going">
      <div className="card p-5 sm:p-6">
        <p className="text-sm font-semibold text-taupe">Try it with your own numbers</p>
        <h2 className="mt-1 text-2xl">{t.tool.label}</h2>
        <p className="mt-2 text-[15px] text-taupe">{t.tool.blurb}</p>
        <Link to={t.tool.to} className="btn-primary mt-4 w-full">Open the tool</Link>
      </div>
      <ul className="mt-3 divide-y divide-beige/70">
        {rows.map(r => <li key={r.to}><Link to={r.to} className="group flex items-center gap-4 px-1 py-3.5"><TopicIcon slug={r.icon} className="h-10 w-10 shrink-0" /><span className="min-w-0"><span className="block text-sm font-semibold text-taupe">{r.over}</span><span className="block font-bold leading-snug text-forest group-hover:underline">{r.title} →</span></span></Link></li>)}
      </ul>
    </aside>
  )
}
