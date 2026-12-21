import { useMemo } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { CATEGORIES, TOPICS, type Topic } from '../data/topics'
import { SITE } from '../config'
import { TopicIcon } from '../components/TopicIcon'
import { PageHeader, usePageTitle } from '../components/ui'
import { SearchBox } from '../components/SearchBox'

const haystack = (t: Topic) =>
  [t.title, t.short, t.category, t.intro, ...t.explanation, ...t.remember, ...t.mistakes].join(' ').toLowerCase()

export default function Decode() {
  usePageTitle('Decode Your Money')
  const [params, setParams] = useSearchParams()
  const q = params.get('q') ?? ''
  const cat = params.get('cat') ?? ''
  const set = (key: string, value: string) => {
    const next = new URLSearchParams(params)
    if (value) next.set(key, value); else next.delete(key)
    setParams(next, { replace: true })
  }
  const results = useMemo(() => {
    const words = q.toLowerCase().split(/\s+/).filter(Boolean)
    return TOPICS.filter(t => (!cat || t.category === cat) && words.every(w => haystack(t).includes(w)))
  }, [q, cat])

  return (
    <>
      <PageHeader eyebrow="Decode your money" title="Your student money library">
        Short, honest guides with real student examples, the mistakes to avoid, and links to official sources.
      </PageHeader>
      <div className="container-dd">
        <div className="space-y-3">
          <SearchBox id="topic-search" label="Search topics" placeholder="Try “instalment”, “scam” or “EPF”" value={q} onChange={v => set('q', v)} />
          <div className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:flex-wrap sm:px-0" role="group" aria-label="Filter by category">
            <button type="button" className="chip-btn shrink-0" aria-pressed={!cat} onClick={() => set('cat', '')}>All topics</button>
            {CATEGORIES.map(c => <button key={c} type="button" className="chip-btn shrink-0" aria-pressed={cat === c} onClick={() => set('cat', cat === c ? '' : c)}>{c}</button>)}
          </div>
          <p className="text-sm font-semibold text-taupe" aria-live="polite">{results.length} {results.length === 1 ? 'topic' : 'topics'}{q || cat ? ' found' : ''}</p>
        </div>

        {results.length ? (
          <ul className="mt-4 grid gap-3 md:grid-cols-2">
            {results.map(t => (
              <li key={t.slug}>
                <Link to={`/decode/${t.slug}`} className="card group flex h-full gap-4 p-5 transition hover:-translate-y-0.5 hover:ring-forest sm:p-6">
                  <TopicIcon slug={t.slug} className="h-12 w-12 shrink-0 transition group-hover:scale-110 sm:h-14 sm:w-14" />
                  <span className="min-w-0">
                    <span className="chip">{t.category}</span>
                    <span className="mt-2 block text-xl font-extrabold leading-tight text-ink sm:text-2xl">{t.title}</span>
                    <span className="mt-1 block text-taupe">{t.short}</span>
                    <span className="mt-3 flex flex-wrap items-center gap-x-3 font-bold text-forest">Read the guide → <span className="text-sm font-semibold text-taupe">Updated {t.updated ?? SITE.sourcesCheckedOn}</span></span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <div className="card mt-4 p-8 text-center">
            <p className="text-xl font-extrabold">No topics match that yet.</p>
            <p className="mt-1 text-taupe">Try another word, or search the whole site.</p>
            <div className="mt-4 flex flex-wrap justify-center gap-2">
              <button type="button" className="btn-secondary" onClick={() => setParams({}, { replace: true })}>Clear search</button>
              <Link to={`/search${q ? `?q=${encodeURIComponent(q)}` : ''}`} className="btn-primary">Search everything</Link>
            </div>
          </div>
        )}

        <Link to="/glossary" className="card group mt-8 flex items-center gap-4 p-5 transition hover:ring-forest sm:p-6">
          <TopicIcon slug="glossary" className="h-14 w-14 shrink-0" />
          <span>
            <span className="block text-xl font-extrabold text-ink">Money Slang Decoder</span>
            <span className="block text-taupe">APR, BNPL, inflation, compound interest… explained in plain English.</span>
          </span>
          <span className="ml-auto hidden font-bold text-forest sm:block">Open →</span>
        </Link>
      </div>
    </>
  )
}
