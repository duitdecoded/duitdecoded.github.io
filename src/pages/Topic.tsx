import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { SITE } from '../config'
import { GENERAL_DISCLAIMER, RELATED, TOPICS, topicBySlug, type LongArticle, type ShortGuide } from '../data/topics'
import type { Article } from '../data/articles/types'
import { ArticleView } from '../components/ArticleView'
import { REELS } from '../data/reels'
import { CHALLENGES } from '../data/challenges'
import { QUIZ } from '../data/quiz'
import { TopicIcon } from '../components/TopicIcon'
import { ReelCard } from '../components/ReelCard'
import { Feedback } from '../components/Feedback'
import { Disclaimer, LastUpdated, usePageTitle } from '../components/ui'
import { track } from '../lib/analytics'
import NotFound from './NotFound'

/** Downloads and shows a long article. */
function LongBody({ t }: { t: LongArticle }) {
  const [a, setA] = useState<Article | 'error'>()
  useEffect(() => {
    let live = true
    t.load().then(m => { if (live) setA(m.default) }, () => { if (live) setA('error') })
    return () => { live = false }
  }, [t])
  if (a === 'error') return <div className="card p-8" role="alert"><p className="text-xl font-extrabold">This article didn’t load.</p><p className="mt-1 text-taupe">Check your connection and try again.</p><button type="button" className="btn-primary mt-4" onClick={() => window.location.reload()}>Try again</button></div>
  return a ? <ArticleView a={a} /> : <p className="min-h-[60vh] font-bold text-forest" role="status">Loading the article…</p>
}

function ShortBody({ t }: { t: ShortGuide }) {
  return (
    <>
      <section aria-labelledby="explain">
        <h2 id="explain" className="text-3xl sm:text-4xl">The simple explanation</h2>
        <div className="prose-dd mt-4 max-w-2xl text-lg">{t.explanation.map((p, k) => <p key={k}>{p}</p>)}</div>
      </section>

      <section aria-labelledby="example" className="card overflow-hidden">
        <div className="deep px-5 py-4 text-cream sm:px-8"><p className="eyebrow-light">Student example</p><h2 id="example" className="text-3xl text-cream">{t.example.title}</h2></div>
        <ul className="space-y-3 p-5 sm:p-8">
          {t.example.lines.map((l, k) => <li key={k} className="flex gap-3 text-lg"><span className="mt-2 h-2.5 w-2.5 shrink-0 rounded-full bg-gold" aria-hidden="true" />{l}</li>)}
        </ul>
        <p className="mx-5 mb-5 tile-warm px-4 py-3 text-sm font-semibold text-taupe sm:mx-8 sm:mb-6"><span className="text-clay">Illustrative example.</span> {t.example.note}</p>
      </section>

      <div className="grid gap-6 md:grid-cols-2">
        <section aria-labelledby="remember" className="card p-5 sm:p-8">
          <h2 id="remember" className="text-3xl">Remember this</h2>
          <ul className="mt-4 space-y-3">{t.remember.map((r, k) => <li key={k} className="flex gap-3"><span className="mt-1 badge badge-on h-6 w-6 text-sm" aria-hidden="true">✓</span>{r}</li>)}</ul>
        </section>
        <section aria-labelledby="mistakes" className="card p-5 sm:p-8">
          <h2 id="mistakes" className="text-3xl">Common mistakes</h2>
          <ul className="mt-4 space-y-3">{t.mistakes.map((m, k) => <li key={k} className="flex gap-3"><span className="mt-1 badge badge-clay h-6 w-6 text-sm" aria-hidden="true">!</span>{m}</li>)}</ul>
        </section>
      </div>
    </>
  )
}

/** Guides that link to Scam Shield */
const SCAM_TOPICS: string[] = ['internship-scams', 'marketplace-rights', 'e-wallets', 'scholarships-and-aid', 'renting-first-room', 'concert-instalments']

export default function Topic() {
  const { slug } = useParams()
  const t = topicBySlug(slug)
  usePageTitle(t?.title ?? 'Topic not found')
  useEffect(() => { if (t) track('topic_view', { topic: t.slug, path: `/decode/${t.slug}` }) }, [t])
  if (!t) return <NotFound />

  const reels = REELS.filter(r => r.topic === t.slug)
  const qCount = QUIZ.filter(q => q.topic === t.slug).length
  const challenge = CHALLENGES.find(c => c.topic === t.slug)
  const i = TOPICS.indexOf(t)
  const nextT = TOPICS[(i + 1) % TOPICS.length]

  return (
    <article>
      <header className="container-dd pt-6 pb-4 sm:pt-12 sm:pb-6">
        <nav aria-label="Breadcrumb" className="text-sm font-semibold text-taupe">
          <Link to="/decode" className="inline-flex min-h-11 items-center hover:text-forest hover:underline">← Decode Your Money</Link>
        </nav>
        <div className="mt-3 flex items-center gap-4 sm:mt-6 sm:gap-6">
          <TopicIcon slug={t.slug} className="h-16 w-16 shrink-0 tile p-2 sm:h-24 sm:w-24 sm:rounded-3xl sm:p-3" />
          <div>
            <span className="chip">{t.category}</span>
            <h1 className={t.load ? 'mt-2 text-3xl sm:text-5xl' : 'mt-2 text-[2.6rem] sm:text-7xl'}>{t.title}</h1>
          </div>
        </div>
        <p className="mt-5 max-w-3xl lead text-lg text-taupe sm:text-xl">{t.intro}</p>
        <div className="mt-3"><LastUpdated date={t.updated ?? SITE.sourcesCheckedOn} /></div>
      </header>

      <div className="container-dd grid gap-8 pt-4 sm:gap-10 sm:pt-6 lg:grid-cols-[1fr_340px]">
        <div className="min-w-0 space-y-10 sm:space-y-12">
          {t.load ? <LongBody key={t.slug} t={t} /> : <ShortBody t={t} />}

          {reels.length > 0 && (
            <section aria-labelledby="reels">
              <h2 id="reels" className="text-3xl sm:text-4xl">Watch the Reel</h2>
              <ul className="no-scrollbar mt-5 flex snap-x gap-4 overflow-x-auto pb-2 sm:grid sm:grid-cols-2 sm:overflow-visible">{reels.map(r => <li key={r.id} className="w-[72%] max-w-[18rem] shrink-0 snap-start sm:w-auto sm:max-w-none"><ReelCard reel={r} /></li>)}</ul>
            </section>
          )}

          <section aria-labelledby="related">
            <h2 id="related" className="text-3xl sm:text-4xl">Related topics</h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-3">
              {RELATED[t.slug].map(r => topicBySlug(r)!).map(r => (
                <li key={r.slug}>
                  <Link to={`/decode/${r.slug}`} className="card card-link group flex h-full items-center gap-3 p-4 ">
                    <TopicIcon slug={r.slug} className="h-10 w-10 shrink-0" />
                    <span className="font-bold leading-tight text-ink group-hover:text-forest">{r.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          {!t.load && <section aria-labelledby="sources" className="card p-5 sm:p-8">
            <h2 id="sources" className="text-3xl">Sources and official references</h2>
            <p className="mt-1 text-sm text-taupe">Checked on {SITE.sourcesCheckedOn}. Rules and rates change, so always confirm the latest details at the source.</p>
            <ul className="mt-4 space-y-4">
              {t.sources.map(s => (
                <li key={s.url}>
                  <a href={s.url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center font-bold text-forest underline-offset-4 hover:underline">{s.label} ↗</a>
                  <p className="text-sm text-taupe">{s.publisher}{s.note ? `. ${s.note}` : ''}</p>
                </li>
              ))}
            </ul>
          </section>}

          <div className="space-y-3">
            {t.extraDisclaimer && <Disclaimer>{t.extraDisclaimer}</Disclaimer>}
            <Disclaimer>{GENERAL_DISCLAIMER}</Disclaimer>
          </div>

          <section aria-label="Feedback"><Feedback page={t.slug} /></section>
        </div>

        <aside className="space-y-5 lg:sticky lg:top-28 lg:self-start">
          <div className="card p-6">
            <p className="eyebrow">Try it yourself</p>
            <h2 className="mt-2 text-2xl">{t.tool.label}</h2>
            <p className="mt-2 text-[15px] text-taupe">{t.tool.blurb}</p>
            <Link to={t.tool.to} className="btn-primary mt-4 w-full">Open the tool</Link>
          </div>
          {SCAM_TOPICS.includes(t.slug) && <Link to="/scam-shield" className="card card-link flex items-center gap-4 p-5"><TopicIcon slug="scam-shield" className="h-12 w-12 shrink-0" /><span><span className="block text-sm font-semibold text-taupe">Got a suspicious message?</span><span className="font-bold text-forest">Check it with Scam Shield →</span></span></Link>}
          {challenge && <Link to={`/challenges#${challenge.id}`} className="card card-link flex items-center gap-4 p-5 "><TopicIcon slug={challenge.id} className="h-12 w-12 shrink-0" /><span><span className="block text-sm font-semibold text-taupe">Try the challenge</span><span className="font-bold text-forest">{challenge.title} →</span></span></Link>}
          <div className="card p-6">
            <p className="eyebrow">Test yourself</p>
            <h2 className="mt-2 text-2xl">Money IQ Quiz</h2>
            <p className="mt-2 text-[15px] text-taupe">{qCount > 0 ? `Includes ${qCount} question${qCount > 1 ? 's' : ''} on this topic.` : 'Questions across budgeting, savings, credit and scams.'}</p>
            <Link to="/quiz" className="btn-secondary mt-4 w-full">Take the quiz</Link>
          </div>
          <Link to={`/decode/${nextT.slug}`} className="card card-link group flex items-center gap-4 p-5 ">
            <TopicIcon slug={nextT.slug} className="h-12 w-12 shrink-0" />
            <span><span className="block text-sm font-semibold text-taupe">Next topic</span><span className="font-bold text-forest group-hover:underline">{nextT.title} →</span></span>
          </Link>
        </aside>
      </div>
    </article>
  )
}
