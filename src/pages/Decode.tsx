import { useMemo } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { LEARN, PARTS, SHELVES, START_HERE } from '../data/learn'
import { CATEGORIES, TOPICS, topicBySlug, topicText, type Topic, type TopicSlug } from '../data/topics'
import { SITE } from '../config'
import { TopicIcon } from '../components/TopicIcon'
import { NewTag, PageHeader, usePageTitle } from '../components/ui'
import { SearchBox } from '../components/SearchBox'
import { progressLine, unfinished, type LearnState } from '../lib/learn'
import { splitTitle } from '../lib/reading'
import { useLearn } from '../lib/useLearn'

/** The words of every guide, put together once, so searching stays quick while someone types. */
const words = new Map<string, string>()
const haystack = (t: Topic) => {
  let all = words.get(t.slug)
  if (all === undefined) words.set(t.slug, (all = [t.title, t.short, topicText(t)].join(' ').toLowerCase()))
  return all
}
const toTop = () => window.scrollTo({ top: 0, behavior: 'instant' })

/** Guides in one list. The small line says how hard and how long, or how far someone got. */
function Guides({ topics, state, one = false }: { topics: Topic[]; state: LearnState; one?: boolean }) {
  return (
    <ul className={`mt-3 grid gap-x-12 border-t border-beige/70 ${one ? '' : 'md:grid-cols-2'}`}>
      {topics.map(t => (
        <li key={t.slug} className="border-b border-beige/70">
          <Link to={`/decode/${t.slug}`} className="group flex h-full items-center gap-4 py-4 sm:gap-5 sm:py-5">
            <TopicIcon slug={t.slug} className="h-12 w-12 shrink-0 transition group-hover:scale-110 sm:h-14 sm:w-14" />
            <span className="min-w-0 flex-1">
              <span className="flex flex-wrap items-center gap-2 text-sm font-bold text-forest">{progressLine(state[t.slug]) || `${LEARN[t.slug].level} · ${LEARN[t.slug].min} min`}{t.added && <NewTag />}</span>
              <span className="block text-lg font-extrabold leading-tight text-ink group-hover:text-forest sm:text-xl">{splitTitle(t.title)[0]}</span>
              <span className="mt-0.5 block text-[15px] leading-snug text-taupe">{t.short}</span>
            </span>
            <span className="font-bold text-forest" aria-hidden="true">→</span>
          </Link>
        </li>
      ))}
    </ul>
  )
}

const SHOW = ['New', 'Beginner', 'Step further', 'Not finished', 'Finished'] as const

export default function Decode() {
  usePageTitle('Decode Your Money')
  const [params, setParams] = useSearchParams()
  const q = params.get('q') ?? '', cat = params.get('cat') ?? '', show = SHOW.find(x => x === params.get('show')) ?? ''
  const shelf = cat === 'all' || (CATEGORIES as readonly string[]).includes(cat) ? cat : ''
  const [state] = useLearn()
  const set = (key: string, value: string) => {
    const next = new URLSearchParams(params)
    if (value) next.set(key, value); else next.delete(key)
    setParams(next, { replace: true })
  }
  const typing = Boolean(q.trim())
  const found = useMemo(() => {
    const typed = q.toLowerCase().split(/\s+/).filter(Boolean)
    // A guide named after the word comes before one that only mentions it.
    const inTitle = (t: Topic) => { const title: string[] = t.title.toLowerCase().match(/[\p{L}\p{N}]+/gu) ?? []; return typed.every(w => title.includes(w)) ? 0 : typed.every(w => title.some(x => x.startsWith(w))) ? 1 : 2 }
    return typed.length ? TOPICS.filter(t => typed.every(w => haystack(t).includes(w))).sort((a, b) => inTitle(a) - inTitle(b)) : []
  }, [q])
  const count = (n: number) => `${n} ${n === 1 ? 'guide' : 'guides'}`

  if (shelf && !typing) {
    const info = SHELVES.find(s => s.name === shelf)
    const fits = (t: Topic) => !show || (show === 'New' ? Boolean(t.added) : show === 'Finished' ? Boolean(state[t.slug]?.done) : show === 'Not finished' ? !state[t.slug]?.done : LEARN[t.slug].level === show)
    const topics = (info ? info.guides : SHELVES.flatMap(s => s.guides)).map(s => topicBySlug(s)!).filter(fits)
    return (
      <div key={shelf}>
        <PageHeader eyebrow={<Link to="/decode" onClick={toTop} className="inline-flex min-h-11 items-center hover:underline">← All categories</Link>} title={info ? info.name : 'Every guide'}>{info ? info.blurb : 'The whole library, grouped by topic.'}</PageHeader>
        <div className="container-dd">
          <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 py-1 sm:mx-0 sm:flex-wrap sm:px-0" role="group" aria-label="Show">
            <button type="button" className="chip-btn shrink-0" aria-pressed={!show} onClick={() => set('show', '')}>{info ? 'All' : `All ${TOPICS.length}`}</button>
            {SHOW.map(x => <button key={x} type="button" className="chip-btn shrink-0" aria-pressed={show === x} onClick={() => set('show', show === x ? '' : x)}>{x}</button>)}
          </div>
          <p className="mt-3 text-sm font-semibold text-taupe" aria-live="polite">{count(topics.length)}{info && !show && topics.length > 1 ? ', best read in this order' : ''}</p>
          {topics.length ? <Guides topics={topics} state={state} /> : <div className="card mt-4 px-6 py-12 text-center"><p className="text-xl font-extrabold">No guides here yet.</p><button type="button" className="btn-secondary mt-4" onClick={() => set('show', '')}>Show all</button></div>}
        </div>
      </div>
    )
  }

  return (
    <div key="front">
      <PageHeader eyebrow="Decode your money" title="Money, finally explained">Short guides with real student examples. Learn it, see it in numbers, then use it.</PageHeader>
      <div className="container-dd">
        <SearchBox id="topic-search" label="Search guides" placeholder="Try “payslip”, “scam” or “tax”" value={q} onChange={v => set('q', v)} />
        {typing ? (
          <>
            <p className="mt-3 text-sm font-semibold text-taupe" aria-live="polite">{count(found.length)} found</p>
            {found.length ? <Guides topics={found} state={state} /> : (
              <div className="card mt-4 px-6 py-12 text-center">
                <p className="text-xl font-extrabold">No guides match that yet.</p>
                <p className="mt-1 text-taupe">Try another word, or search everything.</p>
                <div className="mt-4 flex flex-wrap justify-center gap-2">
                  <button type="button" className="btn-secondary" onClick={() => set('q', '')}>Clear search</button>
                  <Link to={`/search?q=${encodeURIComponent(q)}`} className="btn-primary">Search everything</Link>
                </div>
              </div>
            )}
          </>
        ) : <Front state={state} />}
      </div>
    </div>
  )
}

/** A few of the new guides, one from each side of money. */
const NEW_PICKS: TopicSlug[] = ['debit-vs-credit-cards', 'splitting-bills', 'part-time-jobs', 'investment-fees', 'identity-theft']

function Front({ state }: { state: LearnState }) {
  const next = topicBySlug(unfinished(state)[0])
  const added = TOPICS.filter(t => t.added)
  const done = TOPICS.filter(t => state[t.slug]?.done).length
  const tiles = [...SHELVES.map(s => ({ name: s.name as string, icon: s.icon, line: `${s.guides.length} guides`, to: `/decode?cat=${encodeURIComponent(s.name)}` })), { name: 'Money Slang', icon: 'glossary', line: 'Words decoded', to: '/glossary' }]
  return (
    <div className="mt-7 space-y-10 sm:space-y-12">
      {(next || done > 0) && (
        <section aria-label="Your progress">
          {next && (
            <Link to={`/decode/${next.slug}`} className="tile-green group flex items-center gap-4 px-4 py-3.5 sm:px-5">
              <TopicIcon slug={next.slug} className="h-11 w-11 shrink-0" />
              <span className="min-w-0 flex-1"><span className="block text-sm font-bold text-forest">Continue · {PARTS[state[next.slug].part]}</span><span className="block text-lg font-extrabold leading-snug text-ink">{splitTitle(next.title)[0]}</span></span>
              <span className="font-bold text-forest group-hover:underline">Open →</span>
            </Link>
          )}
          <div className="mt-3 flex items-center gap-3">
            <div className="track h-2 flex-1 overflow-hidden rounded-full" role="progressbar" aria-label="Guides finished" aria-valuemin={0} aria-valuemax={TOPICS.length} aria-valuenow={done}><div className="fill h-full rounded-full" style={{ width: `${(done / TOPICS.length) * 100}%` }} /></div>
            <p className="text-sm font-semibold text-taupe">{done} of {TOPICS.length} finished</p>
          </div>
        </section>
      )}

      <section aria-labelledby="shelves">
        <h2 id="shelves" className="text-3xl sm:text-4xl">What’s on your mind?</h2>
        <ul className="mt-4 grid grid-cols-2 gap-2.5 sm:gap-3 lg:grid-cols-3">
          {tiles.map(x => (
            <li key={x.name} className="last:odd:col-span-2 lg:last:odd:col-span-1">
              <Link to={x.to} onClick={toTop} className="tile group flex h-full min-h-16 items-center gap-2 px-2.5 py-3 transition hover:brightness-[1.03] sm:gap-4 sm:px-5 sm:py-4">
                <TopicIcon slug={x.icon} className="h-7 w-7 shrink-0 sm:h-11 sm:w-11" />
                <span className="min-w-0"><span className="block text-[15px] font-extrabold leading-tight text-ink group-hover:text-forest sm:text-lg">{x.name}</span><span className="block text-[13px] leading-snug text-taupe sm:text-sm">{x.line}</span></span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <div className="grid gap-10 lg:grid-cols-2 lg:gap-14">
      <section aria-labelledby="new">
        <h2 id="new" className="text-3xl sm:text-4xl">Just added</h2>
        <p className="mt-1 text-taupe">{added.length} new guides, from splitting bills to salary talks.</p>
        <Guides topics={NEW_PICKS.map(s => topicBySlug(s)!)} state={state} one />
        <Link to="/decode?cat=all&show=New" onClick={toTop} className="btn-secondary mt-5 w-full sm:w-auto">See all {added.length} new guides</Link>
      </section>

      <section aria-labelledby="start">
        <h2 id="start" className="text-3xl sm:text-4xl">New here? Start with these</h2>
        <p className="mt-1 text-taupe">Five easy guides, in a good order.</p>
        <Guides topics={START_HERE.map(s => topicBySlug(s)!)} state={state} one />
        <Link to="/decode?cat=all" onClick={toTop} className="btn-secondary mt-5 w-full sm:w-auto">See all {TOPICS.length} guides</Link>
      </section>
      </div>

      <div>
        <Link to="/scam-shield" className="tile-green card-link group flex items-center gap-4 px-5 py-4 sm:px-6 sm:py-5">
          <TopicIcon slug="scam-shield" className="h-12 w-12 shrink-0" />
          <span className="min-w-0 flex-1"><span className="block text-lg font-extrabold text-ink group-hover:text-forest">Scam Shield</span><span className="block text-taupe">Got a suspicious message or link? Check it.</span></span>
          <span className="font-bold text-forest" aria-hidden="true">→</span>
        </Link>
        <p className="mt-3 text-sm text-taupe">Sources checked {SITE.sourcesCheckedOn}. Each guide shows its own date.</p>
      </div>
    </div>
  )
}
