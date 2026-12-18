import { useState, type FormEvent } from 'react'
import { supabaseConfigured } from '../config'
import { insertRow, sessionId, track } from '../lib/analytics'
import { readLocal, writeLocal } from '../lib/storage'

type Status = 'idle' | 'sending' | 'done' | 'error'
const YesNo = ({ name, legend, value, set }: { name: string; legend: string; value: boolean | null; set: (v: boolean) => void }) => (
  <fieldset>
    <legend className="field-label">{legend}</legend>
    <div className="flex gap-2">
      {[true, false].map(v => (
        <label key={String(v)} className={`cursor-pointer rounded-full px-5 py-2 font-bold ring-2 transition ${value === v ? 'bg-forest text-cream ring-forest' : 'bg-white/60 text-ink ring-beige hover:ring-forest'}`}>
          <input type="radio" name={name} className="sr-only" checked={value === v} onChange={() => set(v)} />{v ? 'Yes' : 'Not really'}
        </label>
      ))}
    </div>
  </fieldset>
)

/** Anonymous feedback. No names or contact details are asked for or stored. */
export function Feedback({ page }: { page: string }) {
  const doneKey = `fb:${page}`
  const [helpful, setHelpful] = useState<boolean | null>(null)
  const [learned, setLearned] = useState<boolean | null>(null)
  const [rating, setRating] = useState(0)
  const [next, setNext] = useState('')
  const [comment, setComment] = useState('')
  const [status, setStatus] = useState<Status>(() => (readLocal(doneKey, false) ? 'done' : 'idle'))
  const [err, setErr] = useState('')

  async function submit(e: FormEvent) {
    e.preventDefault()
    if (helpful === null && learned === null && !rating && !next && !comment.trim()) { setErr('Answer at least one question before sending.'); return }
    if (comment.length > 500) { setErr('Please keep your comment under 500 characters.'); return }
    if (/\b\d{6}\b|\b\d{10,}\b|@\S+\.\S+/.test(comment)) { setErr('Please don’t include phone numbers, account numbers, OTPs or emails. Feedback is anonymous.'); return }
    setErr(''); setStatus('sending')
    try {
      if (supabaseConfigured()) {
        await insertRow('feedback', { session_id: sessionId(), page, helpful, learned, rating: rating || null, next_topic: next || null, comment: comment.trim() || null })
      }
      track('feedback_submit', { topic: page, score: rating || undefined })
      writeLocal(doneKey, true)
      setStatus('done')
    } catch {
      setStatus('error')
    }
  }

  if (status === 'done') {
    return (
      <div className="card p-8 text-center" role="status">
        <p className="text-3xl" aria-hidden="true">🌿</p>
        <h3 className="mt-2 text-2xl">Thank you for your feedback!</h3>
        <p className="mt-2 text-taupe">It helps us decide what to decode next.</p>
      </div>
    )
  }

  return (
    <form onSubmit={submit} className="card space-y-6 p-6 sm:p-8" noValidate>
      <div>
        <h3 className="text-2xl">Was this helpful?</h3>
        <p className="mt-1 text-sm text-taupe">Anonymous. Every question is optional, and we never ask for your name or contact details.</p>
      </div>
      <div className="grid gap-6 sm:grid-cols-2">
        <YesNo name={`${page}-helpful`} legend="Did you find this topic helpful?" value={helpful} set={setHelpful} />
        <YesNo name={`${page}-learned`} legend="Did you learn something new?" value={learned} set={setLearned} />
      </div>
      <fieldset>
        <legend className="field-label">Rate it (optional)</legend>
        <div className="flex gap-1.5">
          {[1, 2, 3, 4, 5].map(n => (
            <button key={n} type="button" aria-label={`${n} out of 5`} aria-pressed={rating === n} onClick={() => setRating(rating === n ? 0 : n)}
              className={`grid h-11 w-11 place-items-center rounded-full text-lg font-extrabold ring-2 transition ${n <= rating ? 'bg-gold text-forest-dark ring-gold' : 'bg-white/60 text-taupe ring-beige hover:ring-gold'}`}>{n}</button>
          ))}
        </div>
      </fieldset>
      <div>
        <label htmlFor={`${page}-next`} className="field-label">Which financial topic should we cover next?</label>
        <select id={`${page}-next`} className="field" value={next} onChange={e => setNext(e.target.value)}>
          <option value="">Choose a topic (optional)</option>
          {['Part-time income and tax basics', 'PTPTN loans', 'Investing basics and scams', 'Insurance for students', 'Renting and roommates', 'Online shopping habits', 'Takaful and protection', 'Other'].map(t => <option key={t}>{t}</option>)}
        </select>
      </div>
      <div>
        <label htmlFor={`${page}-comment`} className="field-label">Anything else? (optional)</label>
        <textarea id={`${page}-comment`} className="field min-h-24" maxLength={500} value={comment} onChange={e => setComment(e.target.value)} placeholder="What should we explain better?" />
        <p className="mt-1 text-right text-[13px] text-taupe">{comment.length}/500</p>
      </div>
      {err && <p className="font-semibold text-clay" role="alert">{err}</p>}
      {status === 'error' && <p className="font-semibold text-clay" role="alert">Sorry, we couldn’t send that. Check your connection and try again.</p>}
      <button className="btn-primary" disabled={status === 'sending'}>{status === 'sending' ? 'Sending…' : 'Send feedback'}</button>
    </form>
  )
}

/** One-tap poll: which topic should we cover next? */
export function Poll() {
  const [voted, setVoted] = useState<string>(() => readLocal('poll:v1', ''))
  const [sending, setSending] = useState(false)
  const [error, setError] = useState(false)
  const topics = ['PTPTN loans', 'Part-time income', 'Investing basics', 'Insurance and takaful', 'Renting and roommates', 'Online shopping habits']

  async function vote(topic: string) {
    setSending(true); setError(false)
    try {
      if (supabaseConfigured()) await insertRow('poll_responses', { session_id: sessionId(), topic })
      track('poll_submit', { choice: topic })
      writeLocal('poll:v1', topic); setVoted(topic)
    } catch { setError(true) } finally { setSending(false) }
  }

  return (
    <div className="card p-6 sm:p-8">
      <p className="eyebrow">Quick poll</p>
      <h3 className="mt-2 text-2xl sm:text-3xl">What should we decode next?</h3>
      {voted ? (
        <p className="mt-4 text-lg" role="status">Thanks! You voted for <strong className="text-forest">{voted}</strong>. We’ll use the results to plan the next Reels.</p>
      ) : (
        <div className="mt-5 grid gap-2 sm:grid-cols-2">
          {topics.map(t => (
            <button key={t} type="button" disabled={sending} onClick={() => vote(t)}
              className="rounded-2xl bg-white/70 px-4 py-3 text-left font-bold ring-2 ring-beige transition hover:bg-sand hover:ring-forest disabled:opacity-60">{t}</button>
          ))}
        </div>
      )}
      {error && <p className="mt-3 font-semibold text-clay" role="alert">Couldn’t save your vote. Please try again.</p>}
    </div>
  )
}
