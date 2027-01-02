import { useEffect, useMemo } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { search, type ResultType } from '../lib/search'
import { PageHeader, usePageTitle } from '../components/ui'
import { SiteMap } from '../components/SiteMap'
import { SearchBox } from '../components/SearchBox'
import { TopicIcon } from '../components/TopicIcon'

const ORDER: ResultType[] = ['Guide', 'Tool', 'Money word', 'Challenge', 'Story']
const HEAD: Record<ResultType, string> = { Guide: 'Guides', Tool: 'Tools', 'Money word': 'Money words', Challenge: 'Challenges', Story: 'Stories' }

export default function Search() {
  usePageTitle('Search')
  const [params, setParams] = useSearchParams()
  const q = params.get('q') ?? ''
  const set = (v: string) => setParams(v ? { q: v } : {}, { replace: true })
  const results = useMemo(() => search(q), [q])
  useEffect(() => { document.getElementById('site-search')?.focus({ preventScroll: true }) }, [])
  return (
    <>
      <PageHeader eyebrow="Search" title="What do you want to decode?" />
      <div className="container-dd">
        <SearchBox id="site-search" label="Search Duit Decoded" placeholder="Try “instalment”, “scam” or “allowance”" value={q} onChange={set} />
        <p className="mt-3 text-sm font-semibold text-taupe" aria-live="polite">{q.trim() ? `${results.length} ${results.length === 1 ? 'result' : 'results'}` : 'Popular searches'}</p>
        {!q.trim() && <div className="mt-2 flex flex-wrap gap-2">{['BNPL', 'concert', 'emergency', 'scam', 'EPF', 'budget', 'petrol', 'interest'].map(w => <button key={w} type="button" className="chip-btn" onClick={() => set(w)}>{w}</button>)}</div>}
        {q.trim() && !results.length && <div className="card mt-4 p-8 text-center"><p className="text-xl font-extrabold">Nothing matches that yet.</p><p className="mt-1 text-taupe">Try one shorter word, or browse the <Link className="font-bold text-forest underline" to="/decode">money guides</Link>.</p></div>}
        {ORDER.map(t => { const rs = results.filter(r => r.type === t); return rs.length > 0 && (
          <section key={t} className="mt-6" aria-label={HEAD[t]}>
            <h2 className="text-3xl">{HEAD[t]}</h2>
            <ul className="mt-3 grid gap-3 md:grid-cols-2 xl:grid-cols-3">{rs.map(r => <li key={r.to}><Link to={r.to} className="card card-link flex h-full items-center gap-4 p-4 "><TopicIcon slug={r.icon} className="h-11 w-11 shrink-0" /><span className="min-w-0"><span className="block font-extrabold">{r.title}</span><span className="line-clamp-2 text-[15px] leading-snug text-taupe">{r.text}</span></span></Link></li>)}</ul>
          </section>) })}
      </div>
      {!q.trim() && <SiteMap title="Or pick a page" id="map-h" />}
    </>
  )
}
