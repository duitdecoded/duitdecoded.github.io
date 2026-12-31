import { useState } from 'react'
import { SITE } from '../../config'
import { usePageTitle } from '../../components/ui'
import { BANKS, OFFICIAL, SITUATIONS, telHref } from '../../features/shield/sources'
import { ShieldPage, Sources, Steps } from '../../features/shield/ui'
import { useReveal } from '../../features/shield/hooks'

function Calls() {
  const [bank, setBank] = useState('')
  const phone = BANKS.find(b => b[0] === bank)?.[1]
  return (
    <section className="deep rounded-[1.75rem] p-5 sm:p-7" aria-labelledby="calls-h">
      <h2 id="calls-h" className="text-3xl sm:text-4xl">Lost money or shared a code? Call now.</h2>
      <div className="mt-4 grid gap-3 md:grid-cols-[1.6fr_1fr]">
        <div className="rounded-2xl bg-white/10 p-4 ring-1 ring-white/20">
          <label htmlFor="bank" className="font-bold">1. Your bank’s scam hotline</label>
          <div className="mt-2 grid gap-2 sm:grid-cols-2">
            <select id="bank" className="field" value={bank} onChange={e => setBank(e.target.value)}><option value="">Choose your bank</option>{BANKS.map(([n]) => <option key={n}>{n}</option>)}</select>
            {phone ? <a href={telHref(phone)} className="btn-light">Call {phone}</a> : <span className="grid place-items-center rounded-full px-4 py-2 text-center text-sm text-cream/80 ring-1 ring-white/20">The number appears here</span>}
          </div>
          <p className="mt-2 text-sm text-cream/75">Not listed? Use the number on the back of your card.</p>
        </div>
        <div className="flex flex-col rounded-2xl bg-white/10 p-4 ring-1 ring-white/20">
          <p className="font-bold">2. National Scam Response Centre</p>
          <a href="tel:997" className="btn-light mt-2 text-lg">Call 997</a>
          <p className="mt-2 text-sm text-cream/75">Listed as 24 hours on MyGOV. Another official page says 8am to 8pm. If nobody answers, your bank’s line is open all day.</p>
        </div>
      </div>
    </section>
  )
}

export default function Help() {
  usePageTitle('I Think I’ve Been Scammed')
  const [id, setId] = useState('')
  const s = SITUATIONS.find(x => x.id === id) ?? null
  const box = useReveal(s)
  return (
    <ShieldPage icon="shield-help" title="I think I’ve been scammed. What now?" intro="It happens to careful people too. Act fast, then breathe.">
      <Calls />
      <section className="mt-7" aria-labelledby="what-h">
        <h2 id="what-h" className="text-3xl sm:text-4xl">What happened?</h2>
        <div className="mt-3 grid items-start gap-5 lg:grid-cols-[1fr_1.35fr] lg:gap-6">
          <ul className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-1">
            {SITUATIONS.map(x => <li key={x.id}><button type="button" aria-pressed={x.id === id} className="option pick h-full" onClick={() => setId(x.id)}>{x.say}</button></li>)}
          </ul>
          <div ref={box} tabIndex={-1} aria-live="polite" className="card p-5 outline-none sm:p-7">
            {s ? (
              <div key={s.id} className="space-y-5">
                <div className="tile-clay p-4"><p className="text-sm font-semibold text-taupe">First</p><p className="mt-0.5 text-xl font-extrabold leading-snug">{s.first}</p></div>
                <Steps title="Do this now" items={s.now} />
                <Steps title="Then" items={s.next} />
                <p className="tile-gold p-4 text-[15px] font-semibold">{s.avoid}</p>
                <Sources ids={s.sources} />
              </div>
            ) : <><h3 className="text-xl">Pick the closest match</h3><p className="mt-1 text-taupe">More than one? Start with money, then codes and passwords.</p></>}
          </div>
        </div>
      </section>
      <p className="tile-warm mt-6 p-4 text-sm text-taupe">General guidance based on <a className="font-bold underline" href={OFFICIAL.nsrcFaq.url} target="_blank" rel="noopener noreferrer">NSRC</a>, <a className="font-bold underline" href={OFFICIAL.bnm.url} target="_blank" rel="noopener noreferrer">Bank Negara Malaysia</a> and <a className="font-bold underline" href={OFFICIAL.cyber999.url} target="_blank" rel="noopener noreferrer">MyCERT</a>. Numbers checked on {SITE.shieldCheckedOn}. Follow what your bank and the authorities tell you. Acting fast can help, but nobody can promise your money back. {SITE.name} is a student campaign and can’t handle reports.</p>
    </ShieldPage>
  )
}
