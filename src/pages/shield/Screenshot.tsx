import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { usePageTitle } from '../../components/ui'
import { checkMessage, messageProblem, type MessageResult as Result } from '../../features/shield/message'
import { MessageResult } from '../../features/shield/MessageResult'
import { ACCEPT, MAX_MB, OcrError, fileProblem, readImage, type Stage } from '../../features/shield/ocr'
import { Lock, ShieldPage } from '../../features/shield/ui'
import { useReveal } from '../../features/shield/hooks'
import { trackOnce } from '../../lib/analytics'

const STAGE: Record<Stage, string> = { opening: 'Opening your picture', loading: 'Getting the text reader (about 6 MB)', reading: 'Reading the text' }
const FAIL: Record<OcrError['kind'], string> = {
  image: 'We couldn’t open that picture. It may be damaged. Try another one.',
  download: 'The text reader didn’t load. Check your connection and try again, or paste the message instead.',
  empty: 'We couldn’t find enough readable text. Try a clearer or closer screenshot, or paste the message instead.',
  timeout: 'This is taking too long, so we stopped. Try a smaller picture, or paste the message instead.',
  cancelled: '',
}

export default function Screenshot() {
  usePageTitle('Check a Screenshot')
  const go = useNavigate()
  const [ready, setReady] = useState(false)
  const [file, setFile] = useState<{ name: string; url: string } | null>(null)
  const [busy, setBusy] = useState<{ stage: Stage; percent: number } | null>(null)
  const [error, setError] = useState('')
  const [text, setText] = useState<string | null>(null)
  const [edited, setEdited] = useState(false)
  const [result, setResult] = useState<Result | null>(null)
  const [over, setOver] = useState(false)
  const stop = useRef<AbortController | null>(null), input = useRef<HTMLInputElement>(null)
  const box = useReveal(result)
  useEffect(() => () => stop.current?.abort(), [])
  useEffect(() => () => { if (file) URL.revokeObjectURL(file.url) }, [file])

  const analyse = (t: string, unsure = false) => {
    setEdited(false)
    const p = messageProblem(t)
    if (p) { setResult(null); setError(p); return }
    try { setResult(checkMessage(t, unsure)); setError('') } catch { setResult(null); setError('Something went wrong and this text was not checked. Please try again.') }
  }
  const reset = () => { stop.current?.abort(); setFile(null); setBusy(null); setError(''); setText(null); setEdited(false); setResult(null); if (input.current) input.current.value = '' }
  const choose = async (f?: File) => {
    if (!f) return
    reset()
    const p = fileProblem(f)
    if (p) { setError(p); return }
    const ctl = stop.current = new AbortController()
    setFile({ name: f.name, url: URL.createObjectURL(f) }); setBusy({ stage: 'opening', percent: 0 })
    trackOnce('shield-screenshot', 'calculator_interaction', { tool: 'scam-shield-screenshot' })
    try {
      const { text: t, unsure } = await readImage(f, (stage, percent) => { if (!ctl.signal.aborted) setBusy({ stage, percent }) }, ctl.signal)
      if (ctl.signal.aborted) return
      setText(t); analyse(t, unsure)
    } catch (e) {
      if (ctl.signal.aborted) return
      const kind = e instanceof OcrError ? e.kind : 'image'
      setError(FAIL[kind]); if (kind === 'image') setFile(null)
    }
    setBusy(null)
  }

  return (
    <ShieldPage icon="shield-screenshot" title="Check a screenshot" intro="Chats, emails, posts, adverts, payment requests or job offers.">
      <div className="grid items-start gap-5 lg:grid-cols-[1.1fr_1fr] lg:gap-6">
        <div className="card p-5 sm:p-7">
          {!file && (
            <>
              <label className="tile-warm flex cursor-pointer gap-3 p-4"><input type="checkbox" className="mt-1 h-5 w-5 shrink-0 accent-forest" checked={ready} onChange={e => setReady(e.target.checked)} /><span className="text-[15px]"><strong>I’ve covered or cropped out</strong> any OTP, password, card, account or IC number.</span></label>
              <div onDragOver={e => { e.preventDefault(); setOver(true) }} onDragLeave={() => setOver(false)} onDrop={e => { e.preventDefault(); setOver(false); if (ready) void choose(e.dataTransfer.files[0]); else setError('Tick the box above first.') }}
                className={`mt-4 grid place-items-center gap-3 rounded-[1.25rem] border-2 border-dashed px-5 py-9 text-center ${over ? 'border-forest bg-forest/10' : 'border-beige bg-white/50'}`}>
                <button type="button" className="btn-primary uppercase tracking-wide" disabled={!ready} onClick={() => input.current?.click()}>Choose a screenshot</button>
                <p className="text-sm text-taupe"><span className="hidden lg:inline">Or drop it here. </span>PNG, JPG, WebP, BMP or GIF, up to {MAX_MB} MB.</p>
              </div>
            </>
          )}
          <input ref={input} type="file" accept={ACCEPT} className="hidden" aria-label="Screenshot" tabIndex={-1} onChange={e => void choose(e.target.files?.[0])} />
          {file && (
            <div className="flex items-center gap-4">
              <img src={file.url} alt="Your screenshot" className="h-24 w-20 shrink-0 rounded-xl object-cover object-top ring-1 ring-beige" />
              <div className="min-w-0 grow"><p className="truncate font-bold">{file.name}</p><button type="button" className="btn-ghost mt-2 text-sm" onClick={reset}>{busy ? 'Cancel' : 'Remove and start again'}</button></div>
            </div>
          )}
          {busy && (
            <div className="mt-5" role="status">
              <p className="flex items-center gap-3 font-bold text-forest"><span className="h-5 w-5 shrink-0 animate-spin rounded-full border-4 border-beige border-t-forest" />{STAGE[busy.stage]}{busy.stage !== 'opening' && ` ${busy.percent}%`}</p>
              <div className="track mt-3 h-2.5" aria-hidden="true"><div className="fill h-full" style={{ width: `${Math.max(4, busy.percent)}%` }} /></div>
            </div>
          )}
          {error && <div role="alert" className="tile-clay mt-4 p-4"><p className="font-semibold">{error}</p>{file && text === null && <p className="mt-1 text-[15px]">This picture was <strong>not checked</strong>. That doesn’t mean it’s safe.</p>}</div>}
          {text !== null && (
            <div className="mt-5">
              <label htmlFor="ocr" className="field-label">Text we read from the picture</label>
              <textarea id="ocr" className="field min-h-40 resize-y text-[15px]" value={text} spellCheck={false} autoComplete="off" onChange={e => { setText(e.target.value); setEdited(true) }} />
              <p className="mt-1.5 text-sm text-taupe">Our result is based on this text. Compare it with your screenshot, especially links, and fix any mistakes.</p>
              {edited && result && <p className="mt-2 text-sm font-semibold text-clay" role="status">You changed the text. Check it again to update the result.</p>}
              <button type="button" className={`${edited ? 'btn-primary' : 'btn-secondary'} mt-3`} onClick={() => analyse(text)}>Check the corrected text</button>
            </div>
          )}
          <div className="mt-5 space-y-3 border-t border-beige/60 pt-4">
            <Lock>Read inside your browser. The picture is never uploaded, and it’s forgotten when you leave this page.</Lock>
            <button type="button" className="link-arrow" onClick={() => go('/scam-shield/message')}>Paste the message instead →</button>
          </div>
        </div>
        <div ref={box} tabIndex={-1} aria-live="polite" className="card p-5 outline-none sm:p-7">
          {result ? <MessageResult r={result} /> : (
            <>
              <h2 className="text-3xl">How it works</h2>
              <ol className="mt-3 space-y-3">{['Take a screenshot and crop out private details.', 'Your browser reads the words. Nothing is uploaded.', 'We check the whole message, the same way as the message checker.'].map((t, i) => <li key={t} className="flex gap-3"><span className="badge h-8 w-8" aria-hidden="true">{i + 1}</span><span className="pt-1">{t}</span></li>)}</ol>
              <p className="mt-5 border-t border-beige/60 pt-4 text-sm text-taupe">It reads English and Malay text. It can’t tell whether a photo, logo or receipt is real.</p>
            </>
          )}
        </div>
      </div>
    </ShieldPage>
  )
}
