import { useNavigate } from 'react-router-dom'
import type { MessageResult as Result } from './message'
import { LEVELS } from './levels'
import type { SourceId } from './sources'
import { AlreadyLost, Limits, Signs, Sources, Steps, Verdict } from './ui'
import { handOver } from './hooks'

export function MessageResult({ r }: { r: Result }) {
  const go = useNavigate()
  const has = (...ids: string[]) => r.signs.some(s => ids.includes(s.id))
  const risky = r.level === 'high' || r.level === 'suspicious'
  const steps = [
    risky ? 'Don’t reply, click, pay or share any code.' : 'Don’t share codes, passwords or card details, whoever is asking.',
    has('bank', 'threat', 'secret', 'otp') ? 'Call the bank or office on a number you find yourself, such as the one on your card.'
      : has('emotion', 'emergency') ? 'Call the person on their usual number before you do anything.'
      : has('job', 'fee', 'scholarship') ? 'Look up the organisation yourself and contact it through its official website.'
      : has('parcel') ? 'Check your tracking number in the courier’s own app or website.'
      : has('aid') ? 'Check aid only on a .gov.my website that you open yourself.'
      : 'Check it another way: the official app, website or a number you already have.',
    ...(has('pay', 'fee', 'fee-only', 'seller', 'mule') ? ['Before any payment, search the account number on Semak Mule. No record doesn’t prove it’s safe.'] : []),
    ...(risky ? ['Screenshot it, then block and report the sender.'] : []),
  ]
  const ids: SourceId[] = [...(risky ? ['nsrc' as const] : []), ...(has('invest') ? ['scList' as const] : []), ...(has('apk', 'install') ? ['bnmApps' as const] : []), ...(has('pay', 'fee', 'fee-only', 'seller', 'mule', 'job') ? ['mule' as const] : []), ...(has('bank', 'link', 'secret', 'otp', 'code-page') ? ['bnmPhishing' as const] : []), 'cyber999']
  return (
    <div className="space-y-5">
      <Verdict level={r.level} />
      {r.notes.map(n => <p key={n} className="tile-gold p-4 text-[15px] font-semibold" role="note">{n}</p>)}
      <Signs signs={r.signs} />
      {r.links.length > 0 && (
        <section>
          <h3 className="text-lg">{r.links.length === 1 ? 'The link in it' : 'The links in it'}</h3>
          <ul className="mt-2 space-y-2">{r.links.map(l => (
            <li key={l.shown} className="tile flex flex-wrap items-center justify-between gap-x-4 gap-y-2 p-3"><span className="min-w-0"><span className="block font-bold [overflow-wrap:anywhere]">{l.site}</span><span className="text-sm text-taupe">{LEVELS[l.level].label}</span></span>
              <button type="button" className="btn-ghost text-sm" onClick={() => { handOver(l.shown); go('/scam-shield/link') }}>See why</button></li>
          ))}</ul>
        </section>
      )}
      <Steps title="What to do next" items={steps} />
      {risky && <AlreadyLost />}
      <Sources ids={ids} />
      <Limits />
    </div>
  )
}
