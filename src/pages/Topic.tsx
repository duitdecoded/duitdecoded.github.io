import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { SITE } from '../config'
import { GENERAL_DISCLAIMER, TOPICS, topicBySlug } from '../data/topics'
import { REELS } from '../data/reels'
import { QUIZ } from '../data/quiz'
import { TopicIcon } from '../components/TopicIcon'
import { ReelCard } from '../components/ReelCard'
import { Feedback } from '../components/Feedback'
import { Disclaimer, usePageTitle } from '../components/ui'
import { track } from '../lib/analytics'
import NotFound from './NotFound'

export default function Topic() {
  const { slug } = useParams()
  const t = topicBySlug(slug)
  usePageTitle(t?.title ?? 'Topic not found')
  useEffect(() => { if (t) track('topic_view', { topic: t.slug, path: `/decode/${t.slug}` }) }, [t])
  if (!t) return <NotFound />

  const reels = REELS.filter(r => r.topic === t.slug)
  const qCount = QUIZ.filter(q => q.topic === t.slug).length
  const i = TOPICS.indexOf(t)
  const nextT = TOPICS[(i + 1) % TOPICS.length]

  return (
    <article>
      <header className="container-dd pt-10 pb-6 sm:pt-16">
        <nav aria-label="Breadcrumb" className="text-sm font-semibold text-taupe">
          <Link to="/decode" className="hover:text-forest hover:underline">Decode Your Money</Link> <span aria-hidden="true">/</span> {t.title}
        </nav>
        <div className="mt-6 flex flex-col gap-6 sm:flex-row sm:items-center">
          <TopicIcon slug={t.slug} className="h-24 w-24 shrink-0 rounded-3xl bg-paper p-3 ring-1 ring-beige/60" />
          <div>
            <span className="chip">{t.category}</span>
            <h1 className="mt-3 text-4xl sm:text-6xl">{t.title}</h1>
          </div>
        </div>
        <p className="mt-6 max-w-3xl font-serif text-2xl leading-snug text-taupe sm:text-3xl">{t.intro}</p>
      </header>

      <div className="container-dd grid gap-10 pt-6 lg:grid-cols-[1fr_340px]">
        <div className="space-y-12">
          <section aria-labelledby="explain">
            <h2 id="explain" className="text-3xl">The simple explanation</h2>
            <div className="prose-dd mt-4 max-w-2xl text-lg">{t.explanation.map((p, k) => <p key={k}>{p}</p>)}</div>
          </section>

          <section aria-labelledby="example" className="card overflow-hidden">
            <div className="bg-forest px-6 py-4 text-cream sm:px-8"><p className="text-sm font-bold uppercase tracking-[.14em] text-gold">Student example</p><h2 id="example" className="text-2xl text-cream">{t.example.title}</h2></div>
            <ul className="space-y-3 p-6 sm:p-8">
              {t.example.lines.map((l, k) => <li key={k} className="flex gap-3 text-lg"><span className="mt-2 h-2.5 w-2.5 shrink-0 rounded-full bg-gold" aria-hidden="true" />{l}</li>)}
            </ul>
            <p className="mx-6 mb-6 rounded-2xl bg-sand px-4 py-3 text-sm font-semibold text-taupe sm:mx-8"><span className="text-clay">Illustrative example.</span> {t.example.note}</p>
          </section>

          <div className="grid gap-6 md:grid-cols-2">
            <section aria-labelledby="remember" className="card p-6 sm:p-8">
              <h2 id="remember" className="text-2xl">Remember this</h2>
              <ul className="mt-4 space-y-3">{t.remember.map((r, k) => <li key={k} className="flex gap-3"><span className="mt-1 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-forest text-sm text-cream" aria-hidden="true">✓</span>{r}</li>)}</ul>
            </section>
            <section aria-labelledby="mistakes" className="card p-6 sm:p-8">
              <h2 id="mistakes" className="text-2xl">Common mistakes</h2>
              <ul className="mt-4 space-y-3">{t.mistakes.map((m, k) => <li key={k} className="flex gap-3"><span className="mt-1 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-clay text-sm text-cream" aria-hidden="true">!</span>{m}</li>)}</ul>
            </section>
          </div>

          {reels.length > 0 && (
            <section aria-labelledby="reels">
              <h2 id="reels" className="text-3xl">Watch the Reel</h2>
              <ul className="mt-5 grid gap-5 sm:grid-cols-2">{reels.map(r => <li key={r.id}><ReelCard reel={r} /></li>)}</ul>
            </section>
          )}

          <section aria-labelledby="sources" className="card p-6 sm:p-8">
            <h2 id="sources" className="text-2xl">Official sources</h2>
            <p className="mt-1 text-sm text-taupe">Checked on {SITE.sourcesCheckedOn}. Rules and rates change, so always confirm the latest details at the source.</p>
            <ul className="mt-4 space-y-4">
              {t.sources.map(s => (
                <li key={s.url}>
                  <a href={s.url} target="_blank" rel="noopener noreferrer" className="font-bold text-forest underline-offset-4 hover:underline">{s.label} ↗</a>
                  <p className="text-sm text-taupe">{s.publisher}{s.note ? `. ${s.note}` : ''}</p>
                </li>
              ))}
            </ul>
          </section>

          <div className="space-y-3">
            {t.extraDisclaimer && <Disclaimer>{t.extraDisclaimer}</Disclaimer>}
            <Disclaimer>{GENERAL_DISCLAIMER}</Disclaimer>
          </div>

          <section aria-label="Feedback"><Feedback page={t.slug} /></section>
        </div>

        <aside className="space-y-5 lg:sticky lg:top-24 lg:self-start">
          <div className="card p-6">
            <p className="eyebrow">Try it yourself</p>
            <h2 className="mt-2 text-xl">{t.tool.label}</h2>
            <p className="mt-2 text-[15px] text-taupe">{t.tool.blurb}</p>
            <Link to={t.tool.to} className="btn-primary mt-4 w-full">Open the tool</Link>
          </div>
          <div className="card p-6">
            <p className="eyebrow">Test yourself</p>
            <h2 className="mt-2 text-xl">Money IQ Quiz</h2>
            <p className="mt-2 text-[15px] text-taupe">{qCount > 0 ? `Includes ${qCount} question${qCount > 1 ? 's' : ''} on this topic.` : 'Questions across budgeting, savings, credit and scams.'}</p>
            <Link to="/quiz" className="btn-secondary mt-4 w-full">Take the quiz</Link>
          </div>
          <Link to={`/decode/${nextT.slug}`} className="card group flex items-center gap-4 p-5 transition hover:ring-forest">
            <TopicIcon slug={nextT.slug} className="h-12 w-12" />
            <span><span className="block text-sm font-semibold text-taupe">Next topic</span><span className="font-bold text-forest group-hover:underline">{nextT.title} →</span></span>
          </Link>
        </aside>
      </div>
    </article>
  )
}
