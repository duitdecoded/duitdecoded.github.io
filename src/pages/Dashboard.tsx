import { useCallback, useEffect, useState } from 'react'
import { ENV, supabaseConfigured } from '../config'
import { fetchStats, type CampaignStats } from '../lib/analytics'
import { topicBySlug } from '../data/topics'
import { PageHeader, Stat, usePageTitle } from '../components/ui'

type State = { kind: 'off' } | { kind: 'loading' } | { kind: 'error'; msg: string } | { kind: 'ok'; data: CampaignStats; at: Date }
const n = (v: number | null | undefined) => (typeof v === 'number' ? v.toLocaleString('en-MY') : '—')
const rate = (a: number, b: number) => (b > 0 ? `${Math.round((a / b) * 100)}%` : '—')

function Bars({ rows, empty }: { rows: { label: string; value: number }[]; empty: string }) {
  const max = Math.max(1, ...rows.map(r => r.value))
  if (!rows.length) return <p className="text-taupe">{empty}</p>
  return (
    <ul className="space-y-3">
      {rows.map(r => (
        <li key={r.label}>
          <div className="flex justify-between gap-3 text-[15px] font-semibold"><span>{r.label}</span><span className="tabular-nums">{n(r.value)}</span></div>
          <div className="mt-1 h-3 rounded-full bg-sand"><div className="h-full rounded-full bg-forest" style={{ width: `${(r.value / max) * 100}%` }} /></div>
        </li>
      ))}
    </ul>
  )
}

export default function Dashboard() {
  usePageTitle('Campaign dashboard')
  const [st, setSt] = useState<State>(supabaseConfigured() ? { kind: 'loading' } : { kind: 'off' })
  const load = useCallback(async () => {
    if (!supabaseConfigured()) return setSt({ kind: 'off' })
    setSt({ kind: 'loading' })
    try { setSt({ kind: 'ok', data: await fetchStats(), at: new Date() }) }
    catch (e) { setSt({ kind: 'error', msg: (e as Error).message }) }
  }, [])
  useEffect(() => { void load() }, [load])

  const d = st.kind === 'ok' ? st.data : null
  const toolName: Record<string, string> = { budget: 'Budget', instalment: 'Concert instalment', epf: 'EPF contribution', subscriptions: 'Subscription cost' }

  return (
    <>
      <PageHeader eyebrow="Campaign analytics" title="Engagement dashboard">
        Real totals from anonymous on-site events. Nothing here is estimated or made up: until data exists, values show as 0 or “—”.
      </PageHeader>
      <div className="container-dd space-y-6">
        <div className="flex flex-wrap items-center gap-3">
          <span className={`chip ${supabaseConfigured() ? 'bg-forest/15 text-forest' : ''}`}>Supabase: {supabaseConfigured() ? 'connected' : 'not configured'}</span>
          <span className={`chip ${ENV.gaId ? 'bg-forest/15 text-forest' : ''}`}>GA4: {ENV.gaId ? 'enabled' : 'not configured'}</span>
          {st.kind === 'ok' && <span className="text-sm text-taupe">Updated {st.at.toLocaleTimeString('en-MY')}{d?.since ? ` · data since ${new Date(d.since).toLocaleDateString('en-MY')}` : ''}</span>}
          {supabaseConfigured() && <button className="btn-ghost ring-2 ring-beige py-1.5" onClick={() => void load()} disabled={st.kind === 'loading'}>{st.kind === 'loading' ? 'Loading…' : 'Refresh'}</button>}
        </div>
        {st.kind === 'off' && <p className="rounded-2xl bg-sand p-5">Data unavailable: add your Supabase URL and anon key (see <code>README.md</code>) to start collecting anonymous engagement data. GA4 reports live in your Google Analytics property.</p>}
        {st.kind === 'error' && <p className="rounded-2xl bg-clay/10 p-5 font-semibold text-clay" role="alert">Couldn’t load the dashboard ({st.msg}). Check that <code>supabase/schema.sql</code> has been run.</p>}

        <div className="grid grid-cols-2 gap-3 md:grid-cols-4" aria-busy={st.kind === 'loading'}>
          <Stat label="Total visitors" value={n(d?.total_visitors ?? (st.kind === 'off' ? null : 0))} big tone="forest" />
          <Stat label="Page views" value={n(d?.total_page_views ?? (st.kind === 'off' ? null : 0))} big />
          <Stat label="Visitors from Instagram" value={n(d?.instagram_visitors ?? (st.kind === 'off' ? null : 0))} big />
          <Stat label="Clicks to Instagram" value={n(d?.instagram_clicks ?? (st.kind === 'off' ? null : 0))} big />
          <Stat label="Quiz starts" value={n(d?.quiz_starts ?? (st.kind === 'off' ? null : 0))} />
          <Stat label="Quiz completion rate" value={d ? rate(d.quiz_completions, d.quiz_starts) : '—'} tone="forest" />
          <Stat label="Average quiz score" value={d?.average_quiz_score != null ? `${Math.round(d.average_quiz_score)}%` : '—'} />
          <Stat label="Scenario choices" value={n(d?.scenario_selections ?? (st.kind === 'off' ? null : 0))} />
          <Stat label="Calculator interactions" value={n(d?.calculator_interactions ?? (st.kind === 'off' ? null : 0))} />
          <Stat label="Calculator completions" value={n(d?.calculator_completions ?? (st.kind === 'off' ? null : 0))} />
          <Stat label="Poll votes" value={n(d?.poll_responses ?? (st.kind === 'off' ? null : 0))} />
          <Stat label="Feedback submissions" value={n(d?.feedback_submissions ?? (st.kind === 'off' ? null : 0))} />
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          <section className="card p-6"><h2 className="text-xl">Most visited topics</h2><div className="mt-4"><Bars empty="No topic views yet." rows={(d?.top_topics ?? []).map(t => ({ label: topicBySlug(t.topic)?.title ?? t.topic, value: t.views }))} /></div></section>
          <section className="card p-6"><h2 className="text-xl">Calculator usage</h2><div className="mt-4"><Bars empty="No calculator use yet." rows={(d?.calculators ?? []).map(c => ({ label: `${toolName[c.tool] ?? c.tool} (${c.completions} completed)`, value: c.interactions }))} /></div></section>
          <section className="card p-6"><h2 className="text-xl">Poll: what to cover next</h2><div className="mt-4"><Bars empty="No votes yet." rows={(d?.poll_breakdown ?? []).map(p => ({ label: p.topic, value: p.votes }))} /></div>
            {d?.average_rating != null && <p className="mt-4 text-sm text-taupe">Average feedback rating: <strong className="text-ink">{d.average_rating.toFixed(1)}/5</strong></p>}</section>
        </div>
        <p className="text-sm text-taupe">Visitors are counted by an anonymous random browser ID, so one person on two devices counts twice. “Visitors from Instagram” counts sessions that arrived with an Instagram referrer or <code>utm_source=instagram</code>. Add <code>?utm_source=instagram</code> to links in your bio and stories to measure this reliably.</p>
      </div>
    </>
  )
}
