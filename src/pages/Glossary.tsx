import { useMemo } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { GLOSSARY, TERM_GROUPS } from '../data/glossary'
import { topicBySlug } from '../data/topics'
import { SITE } from '../config'
import { Disclaimer, LastUpdated, PageHeader, usePageTitle } from '../components/ui'
import { SearchBox } from '../components/SearchBox'

export default function Glossary() {
  usePageTitle('Money Slang Decoder')
  const [params, setParams] = useSearchParams()
  const q = params.get('q') ?? ''
  const group = params.get('group') ?? ''
  const set = (key: string, value: string) => {
    const next = new URLSearchParams(params)
    if (value) next.set(key, value); else next.delete(key)
    setParams(next, { replace: true })
  }
  const terms = useMemo(() => {
    const s = q.trim().toLowerCase()
    return GLOSSARY
      .filter(t => (!group || t.group === group) && (!s || [t.term, t.aka ?? '', t.meaning, t.example].join(' ').toLowerCase().includes(s)))
      .sort((a, b) => a.term.localeCompare(b.term))
  }, [q, group])

  return (
    <>
      <PageHeader eyebrow="Money Slang Decoder" title="Money words, minus the jargon.">
        {GLOSSARY.length} terms you’ll see on statements, apps and adverts, explained in plain English with student examples.
      </PageHeader>
      <div className="container-dd">
        <div className="grid items-center gap-3 xl:grid-cols-[minmax(0,1fr)_auto]">
          <SearchBox id="glossary-search" label="Search money terms" placeholder="Search APR, inflation, OTP…" value={q} onChange={v => set('q', v)} />
          <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0" role="group" aria-label="Filter terms">
            <button type="button" className="chip-btn shrink-0" aria-pressed={!group} onClick={() => set('group', '')}>All</button>
            {TERM_GROUPS.map(g => <button key={g} type="button" className="chip-btn shrink-0" aria-pressed={group === g} onClick={() => set('group', group === g ? '' : g)}>{g}</button>)}
          </div>
          <p className="text-sm font-semibold text-taupe xl:col-span-2" aria-live="polite">{terms.length} {terms.length === 1 ? 'term' : 'terms'}</p>
        </div>

        {terms.length ? (
          <dl className="mt-4 grid gap-3 md:grid-cols-2 xl:grid-cols-3 xl:gap-4">
            {terms.map(t => {
              const topic = topicBySlug(t.topic)
              return (
                <div key={t.id} id={t.id} className="card scroll-mt-28 p-5 sm:p-6">
                  <dt>
                    <span className="figure block text-4xl text-forest">{t.term}</span>
                    {t.aka && <span className="block text-[15px] font-semibold text-taupe">{t.aka}</span>}
                  </dt>
                  <dd className="mt-2">
                    <p>{t.meaning}</p>
                    <p className="mt-3 tile-warm px-4 py-3 text-[15px]"><span className="font-bold text-clay">Student example: </span>{t.example}</p>
                    {(topic || t.source) && (
                      <p className="mt-2 flex flex-wrap gap-x-4">
                        {topic && <Link to={`/decode/${topic.slug}`} className="link-arrow">Read: {topic.title} →</Link>}
                        {t.source && <a href={t.source.url} target="_blank" rel="noopener noreferrer" className="link-arrow">{t.source.label} ↗</a>}
                      </p>
                    )}
                  </dd>
                </div>
              )
            })}
          </dl>
        ) : (
          <div className="card mt-4 p-8 text-center">
            <p className="text-xl font-extrabold">We haven’t decoded that one yet.</p>
            <p className="mt-1 text-taupe">Suggest it in the feedback form on any topic page and we may add it.</p>
            <button type="button" className="btn-secondary mt-4" onClick={() => setParams({}, { replace: true })}>Clear search</button>
          </div>
        )}

        <div className="mt-8 space-y-3">
          <LastUpdated date={SITE.sourcesCheckedOn} />
          <Disclaimer>General explanations for learning only. Product terms, rates and rules differ between providers and change over time, so check official sources and the provider’s own documents. Amounts in examples are illustrative.</Disclaimer>
        </div>
      </div>
    </>
  )
}
