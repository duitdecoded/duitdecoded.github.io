import { useEffect, useState } from 'react'
import { usePageTitle } from '../../components/ui'
import { checkLink, type LinkResult } from '../../features/shield/link'
import { showDate } from '../../features/shield/alerts'
import { AlreadyLost, Limits, Lock, ShieldPage, Signs, Sources, Steps, Verdict } from '../../features/shield/ui'
import { clearHandOver, peekHandOver, useReveal } from '../../features/shield/hooks'
import { trackOnce } from '../../lib/analytics'

const run = (t: string): { result: LinkResult | null; error: string } => {
  try { const r = checkLink(t); return 'error' in r ? { result: null, error: r.error } : { result: r, error: '' } }
  catch { return { result: null, error: 'Something went wrong and this link was not checked. Don’t open it.' } }
}
const EXAMPLES = ['maybank2u.com.my.login-verify.example', 'bit.ly/example', 'www.kwsp.gov.my']
const today = () => { const d = new Date(); return showDate(`${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`) }

function Result({ r }: { r: LinkResult }) {
  const [before, after] = [r.shown.slice(0, r.shown.indexOf(r.site, r.shown.indexOf(r.host))), r.shown.slice(r.shown.indexOf(r.site, r.shown.indexOf(r.host)) + r.site.length)]
  const risky = r.level === 'high' || r.level === 'suspicious'
  return (
    <div className="space-y-5">
      <Verdict level={r.level} />
      <section>
        <h3 className="text-lg">Where it really goes</h3>
        <p className="tile mt-2 p-4 text-taupe [overflow-wrap:anywhere]">{before}<strong className="text-lg text-ink underline decoration-gold decoration-4 underline-offset-4">{r.site}</strong>{after}</p>
        <p className="mt-2 text-sm text-taupe">{r.official ? <>The underlined part matches <strong>{r.official}</strong>. Check that you copied the whole link, and that you expected it.</> : 'The underlined part decides who owns the site. Everything else can be made up.'}</p>
      </section>
      <Signs signs={r.signs} />
      {!r.official && !r.signs.length && <p className="text-[15px]">Nothing about the way it’s written stood out, but we don’t know this site. <strong>An unknown link is not a safe link.</strong></p>}
      <Steps title="What to do next" items={[
        risky ? 'Don’t open it, even to look.' : 'Don’t log in or pay through a link someone sent you.',
        'Open the official app, or type the address you already know.',
        'Ask the sender another way whether they really sent it.',
      ]} />
      {risky && <AlreadyLost />}
      <dl className="tile-warm grid gap-3 p-4 text-[15px] sm:grid-cols-2">
        <div><dt className="text-sm font-semibold text-taupe">Checked on</dt><dd className="font-bold">{today()}</dd></div>
        <div><dt className="text-sm font-semibold text-taupe">Scam database used</dt><dd className="font-bold">None</dd></div>
        <dd className="text-sm text-taupe sm:col-span-2">We only read how the link is written. We don’t know whether it has been reported. To check that, paste it yourself into Google’s Safe Browsing page below.</dd>
      </dl>
      <Sources ids={['google', 'cyber999', 'bnmPhishing']} title="Check or report it" />
      <Limits />
    </div>
  )
}

export default function LinkCheck() {
  usePageTitle('Check a Link')
  const [text, setText] = useState(() => peekHandOver() ?? '')
  const [{ result, error }, setOut] = useState(() => (text ? run(text) : { result: null, error: '' }))
  const box = useReveal(result)
  useEffect(clearHandOver, [])
  const check = (t: string) => { setText(t); setOut(run(t)); trackOnce('shield-link', 'calculator_interaction', { tool: 'scam-shield-link' }) }
  return (
    <ShieldPage icon="shield-link" title="Check a link" intro="We read the address. We never open it.">
      <div className="grid items-start gap-5 lg:grid-cols-[1.1fr_1fr] lg:gap-6">
        <form className="card p-5 sm:p-7 lg:sticky lg:top-28" noValidate onSubmit={e => { e.preventDefault(); check(text) }}>
          <label htmlFor="url" className="field-label">The link</label>
          <input id="url" className="field text-[17px]" inputMode="url" autoCapitalize="none" autoCorrect="off" autoComplete="off" spellCheck={false} placeholder="Paste a suspicious website link here..." value={text}
            aria-invalid={Boolean(error)} aria-describedby={error ? 'url-err' : 'url-tip'} onChange={e => { setText(e.target.value); setOut({ result: null, error: '' }) }} />
          {error ? <p id="url-err" role="alert" className="mt-1.5 text-[15px] font-semibold text-clay">{error}</p> : <p id="url-tip" className="mt-1.5 text-sm text-taupe">Press and hold a link to copy it without opening it.</p>}
          <div className="mt-4 flex flex-wrap gap-3"><button className="btn-primary grow uppercase tracking-wide">Check link</button>{text && <button type="button" className="btn-secondary" onClick={() => { setText(''); setOut({ result: null, error: '' }); document.getElementById('url')?.focus() }}>Clear</button>}</div>
          <div className="mt-4"><Lock>Checked on your device. The link is never opened, saved or sent.</Lock></div>
        </form>
        <div ref={box} tabIndex={-1} aria-live="polite" className="card p-5 outline-none sm:p-7">
          {result ? <Result r={result} /> : (
            <>
              <h2 className="text-3xl">Read a link from the end</h2>
              <p className="tile mt-3 p-4 text-taupe [overflow-wrap:anywhere]">https://yourbank.com.my.<strong className="text-ink underline decoration-gold decoration-4 underline-offset-4">login-verify.example</strong>/home</p>
              <p className="mt-2 text-[15px] text-taupe">Just before the first single “/” is the real owner. This one isn’t your bank.</p>
              <p className="mt-5 font-bold">Try one</p>
              <ul className="mt-2 flex flex-wrap gap-2">{EXAMPLES.map(x => <li key={x}><button type="button" className="chip-btn h-auto py-2 text-left [overflow-wrap:anywhere]" onClick={() => check(x)}>{x}</button></li>)}</ul>
            </>
          )}
        </div>
      </div>
    </ShieldPage>
  )
}
