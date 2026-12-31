import { useEffect, useState } from 'react'
import { usePageTitle } from '../../components/ui'
import { EXAMPLES } from '../../features/shield/examples'
import { MAX_MESSAGE, checkMessage, messageProblem, type MessageResult as Result } from '../../features/shield/message'
import { MessageResult } from '../../features/shield/MessageResult'
import { Lock, ShieldPage } from '../../features/shield/ui'
import { clearHandOver, peekHandOver, useReveal } from '../../features/shield/hooks'
import { trackOnce } from '../../lib/analytics'

const run = (text: string): { result: Result | null; error: string } => {
  const error = messageProblem(text)
  if (error) return { result: null, error }
  try { return { result: checkMessage(text), error: '' } } catch { return { result: null, error: 'Something went wrong and this message was not checked. Please try again, or verify it another way.' } }
}

export default function Message() {
  usePageTitle('Check a Message')
  const [text, setText] = useState(() => peekHandOver() ?? '')
  const [{ result, error }, setOut] = useState(() => (text ? run(text) : { result: null, error: '' }))
  const box = useReveal(result)
  useEffect(clearHandOver, [])
  const check = (t: string) => { setText(t); setOut(run(t)); trackOnce('shield-message', 'calculator_interaction', { tool: 'scam-shield-message' }) }
  const reset = () => { setText(''); setOut({ result: null, error: '' }); document.getElementById('msg')?.focus() }
  return (
    <ShieldPage icon="shield-message" title="Check a message" intro="SMS, WhatsApp, Telegram, Instagram, email or any other chat.">
      <div className="grid items-start gap-5 lg:grid-cols-[1.1fr_1fr] lg:gap-6">
        <form className="card p-5 sm:p-7 lg:sticky lg:top-28" noValidate onSubmit={e => { e.preventDefault(); check(text) }}>
          <label htmlFor="msg" className="field-label">The message</label>
          <textarea id="msg" className="field min-h-44 resize-y text-[17px] leading-relaxed lg:min-h-64" placeholder="Paste a suspicious message here..." value={text} autoComplete="off" spellCheck={false}
            aria-invalid={Boolean(error)} aria-describedby={error ? 'msg-err' : 'msg-tip'} onChange={e => { setText(e.target.value); setOut({ result: null, error: '' }) }} />
          {error ? <p id="msg-err" role="alert" className="mt-1.5 text-[15px] font-semibold text-clay">{error}</p>
            : <p id="msg-tip" className="mt-1.5 flex justify-between gap-3 text-sm text-taupe"><span>Remove OTPs, passwords and account numbers first.</span>{text.length > MAX_MESSAGE * 0.8 && <span>{text.length.toLocaleString('en-MY')} / {MAX_MESSAGE.toLocaleString('en-MY')}</span>}</p>}
          <div className="mt-4 flex flex-wrap gap-3"><button className="btn-primary grow uppercase tracking-wide">Check this message</button>{text && <button type="button" className="btn-secondary" onClick={reset}>Clear</button>}</div>
          <div className="mt-4"><Lock>Checked on your device. Your message is never saved or sent.</Lock></div>
        </form>
        <div ref={box} tabIndex={-1} aria-live="polite" className="card p-5 outline-none sm:p-7">
          {result ? <MessageResult r={result} /> : (
            <>
              <h2 className="text-3xl">Nothing to check yet? Try one.</h2>
              <p className="mt-1 text-[15px] text-taupe">Made-up messages based on scams students see.</p>
              <ul className="mt-4 flex flex-wrap gap-2">{EXAMPLES.map(x => <li key={x.id}><button type="button" className="chip-btn" onClick={() => check(x.text)}>{x.name}</button></li>)}</ul>
              <p className="mt-6 border-t border-beige/60 pt-4 text-sm text-taupe">We read the whole message in English, Malay or a mix: who it says it’s from, what it wants and how it pushes you. It runs on your device and can’t understand everything.</p>
            </>
          )}
        </div>
      </div>
    </ShieldPage>
  )
}
