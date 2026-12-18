import { ENV, supabaseConfigured } from '../config'
import { readLocal, writeLocal } from './storage'

/**
 * Anonymous engagement tracking.
 * - GA4 (if VITE_GA_MEASUREMENT_ID is set) receives every event.
 * - Supabase (if configured) stores a small anonymous copy so the campaign dashboard can show real totals.
 * No names, emails or other personal details are ever sent. The session id is a random value
 * kept in this browser only, used to count unique visitors.
 */

export type EventName =
  | 'page_view' | 'topic_view' | 'quiz_start' | 'quiz_complete'
  | 'calculator_interaction' | 'calculator_complete'
  | 'scenario_select' | 'poll_submit' | 'feedback_submit' | 'instagram_click'

export interface EventParams {
  path?: string; topic?: string; tool?: string; score?: number; total?: number; choice?: string
  referrer?: 'instagram' | 'other' | 'direct'
}

declare global {
  interface Window { dataLayer?: unknown[]; gtag?: (...args: unknown[]) => void }
}

function uuid() {
  if (crypto?.randomUUID) return crypto.randomUUID()
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, c => {
    const r = (Math.random() * 16) | 0
    return (c === 'x' ? r : (r & 0x3) | 0x8).toString(16)
  })
}
export function sessionId(): string {
  let id = readLocal<string>('sid', '')
  if (!/^[0-9a-f-]{36}$/i.test(id)) { id = uuid(); writeLocal('sid', id) }
  return id
}

let gaReady = false
export function initAnalytics() {
  if (!ENV.gaId || gaReady || typeof document === 'undefined') return
  if (!/^G-[A-Z0-9]{4,}$/i.test(ENV.gaId)) { console.warn('[analytics] VITE_GA_MEASUREMENT_ID does not look like a GA4 ID; GA4 disabled.'); return }
  gaReady = true
  const s = document.createElement('script')
  s.async = true
  s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(ENV.gaId)}`
  document.head.appendChild(s)
  window.dataLayer = window.dataLayer || []
  window.gtag = function gtag() { window.dataLayer!.push(arguments) } // eslint-disable-line prefer-rest-params
  window.gtag('js', new Date())
  // page views are sent manually on every route change
  window.gtag('config', ENV.gaId, { send_page_view: false, anonymize_ip: true })
}

/** Where did this visit come from? Detected once per browser session. */
export function trafficSource(): 'instagram' | 'other' | 'direct' {
  const cached = sessionStorage.getItem('dd:src') as 'instagram' | 'other' | 'direct' | null
  if (cached) return cached
  const params = new URLSearchParams(location.search)
  const utm = (params.get('utm_source') || '').toLowerCase()
  const ref = document.referrer.toLowerCase()
  const src = utm.includes('instagram') || utm === 'ig' || /(^|\.)instagram\.com|l\.instagram\.com/.test(ref) ? 'instagram'
    : ref && !ref.includes(location.host) ? 'other' : 'direct'
  sessionStorage.setItem('dd:src', src)
  return src
}

const SUPABASE_EVENTS: EventName[] = ['page_view', 'topic_view', 'quiz_start', 'quiz_complete', 'calculator_interaction',
  'calculator_complete', 'scenario_select', 'instagram_click']

export function track(name: EventName, params: EventParams = {}) {
  try {
    if (gaReady && window.gtag) {
      window.gtag('event', name, name === 'page_view'
        ? { page_path: params.path, page_location: location.href, page_title: document.title, traffic_source: params.referrer }
        : params)
    }
    if (supabaseConfigured() && SUPABASE_EVENTS.includes(name)) {
      void insertRow('events', { session_id: sessionId(), name, ...clean(params) })
    }
  } catch (e) {
    console.warn('[analytics] could not record event', e)
  }
}

/** Fire an event at most once per browser session for the given key (avoids flooding on every keystroke). */
export function trackOnce(key: string, name: EventName, params: EventParams = {}) {
  const k = 'dd:once:' + key
  if (sessionStorage.getItem(k)) return
  sessionStorage.setItem(k, '1')
  track(name, params)
}

function clean(p: EventParams) {
  const out: Record<string, string | number> = {}
  for (const [k, v] of Object.entries(p)) if (v !== undefined && v !== null && v !== '') out[k] = typeof v === 'string' ? v.slice(0, 200) : v
  return out
}

/** Insert one row through Supabase's REST API with the public anon key. RLS only allows inserts. */
export async function insertRow(table: 'events' | 'poll_responses' | 'feedback', row: Record<string, unknown>): Promise<void> {
  if (!supabaseConfigured()) throw new Error('not-configured')
  const res = await fetch(`${ENV.supabaseUrl}/rest/v1/${table}`, {
    method: 'POST',
    headers: {
      apikey: ENV.supabaseAnonKey,
      Authorization: `Bearer ${ENV.supabaseAnonKey}`,
      'Content-Type': 'application/json',
      Prefer: 'return=minimal',
    },
    body: JSON.stringify(row),
    keepalive: true,
  })
  if (!res.ok) throw new Error(`Supabase insert failed (${res.status})`)
}

export interface CampaignStats {
  total_visitors: number; total_page_views: number; instagram_visitors: number; instagram_clicks: number
  quiz_starts: number; quiz_completions: number; average_quiz_score: number | null
  calculator_interactions: number; calculator_completions: number
  scenario_selections: number; poll_responses: number; feedback_submissions: number; average_rating: number | null
  top_topics: { topic: string; views: number }[]
  calculators: { tool: string; interactions: number; completions: number }[]
  poll_breakdown: { topic: string; votes: number }[]
  since: string | null
}

/** Reads aggregate totals only, through a security-definer database function. */
export async function fetchStats(): Promise<CampaignStats> {
  const res = await fetch(`${ENV.supabaseUrl}/rest/v1/rpc/campaign_stats`, {
    method: 'POST',
    headers: { apikey: ENV.supabaseAnonKey, Authorization: `Bearer ${ENV.supabaseAnonKey}`, 'Content-Type': 'application/json' },
    body: '{}',
  })
  if (!res.ok) throw new Error(`Could not load stats (${res.status})`)
  return (await res.json()) as CampaignStats
}
