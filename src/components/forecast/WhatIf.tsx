import { useId, useMemo, useState } from 'react'
import { forecast, type Forecast, type Input, type WhatIf } from '../../lib/forecast'
import { money, plural, shortDate } from '../../lib/forecast-words'
import { parseAmount } from '../../lib/format'
import { daysBetween, isDate } from '../../lib/goals'
import { Fit, MoneyField } from '../ui'
import { DateField } from './parts'

type Kind = 'spend' | 'save' | 'cut' | 'delay' | 'bill'
const KINDS: [Kind, string][] = [['spend', 'Buy something'], ['save', 'Save more'], ['cut', 'Spend less'], ['delay', 'Income is late'], ['bill', 'New payment']]
const QUICK: Record<'spend' | 'save' | 'cut', { label: string; amounts: number[] }> = {
  spend: { label: 'Price', amounts: [50, 100] }, save: { label: 'Amount to save', amounts: [20, 50] }, cut: { label: 'Less each week', amounts: [20, 50] },
}
const EMPTY = { spend: '', save: '', cut: '', delay: '', bill: '', billDate: '' }
const MOST = 1_000_000
const num = (s: string) => { const n = parseAmount(s); return Number.isFinite(n) && n <= MOST ? n : 0 }

/** Tries changes on a copy of the forecast. It lives in this page's memory only, so leaving the page forgets it. */
export function WhatIfCard({ input, base }: { input: Omit<Input, 'what'>; base: Forecast }) {
  const id = useId()
  const [kind, setKind] = useState<Kind>('spend')
  const [v, setV] = useState(EMPTY)
  const set = (patch: Partial<typeof EMPTY>) => setV(x => ({ ...x, ...patch }))
  const dateOk = isDate(v.billDate) && v.billDate >= base.today
  const what = useMemo<WhatIf>(() => ({ spend: num(v.spend), save: num(v.save), cutWeekly: num(v.cut), delay: Number(v.delay) || 0, ...(num(v.bill) > 0 && dateOk ? { bill: { amount: num(v.bill), date: v.billDate } } : {}) }), [v, dateOk])
  const active: Record<Kind, boolean> = { spend: what.spend! > 0, save: what.save! > 0, cut: what.cutWeekly! > 0 && base.rate.perDay !== null, delay: what.delay! > 0 && Boolean(base.nextIncome), bill: Boolean(what.bill) }
  const any = Object.values(active).some(Boolean)
  const r = useMemo(() => (any ? forecast({ ...input, what }) : null), [any, input, what])

  return (
    <section className="card p-5 sm:p-7" aria-labelledby={`${id}h`}>
      <h2 id={`${id}h`} className="text-3xl">What if?</h2>
      <p className="mt-1 text-[15px] text-taupe">Try a change before you make it. Nothing here is saved.</p>
      <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Change to try">
        {KINDS.map(([k, l]) => <button key={k} type="button" className="chip-btn" aria-pressed={k === kind} onClick={() => setKind(k)}>{l}{active[k] && <span className="ml-1" role="img" aria-label="in use">✓</span>}</button>)}
      </div>
      <div className="mt-4">
        {kind === 'spend' || kind === 'save' || kind === 'cut' ? (
          kind === 'cut' && base.rate.perDay === null ? <p className="text-[15px]">Log some purchases or add a weekly estimate first. There’s no day-to-day spending to reduce yet.</p> : (
            <>
              <MoneyField id={`${id}${kind}`} label={QUICK[kind].label} value={v[kind]} onChange={x => set({ [kind]: x })} max={MOST} />
              <div className="mt-2 flex gap-2">{QUICK[kind].amounts.map(a => <button key={a} type="button" className="chip-btn" aria-pressed={num(v[kind]) === a} onClick={() => set({ [kind]: num(v[kind]) === a ? '' : String(a) })}>RM{a}</button>)}</div>
            </>
          )
        ) : kind === 'delay' ? (
          base.nextIncome ? (
            <><p className="field-label">Later than {shortDate(base.nextIncome)} by</p>
              <div className="flex flex-wrap gap-2">{[3, 5, 7, 14].map(d => <button key={d} type="button" className="chip-btn" aria-pressed={v.delay === String(d)} onClick={() => set({ delay: v.delay === String(d) ? '' : String(d) })}>{d} days</button>)}</div></>
          ) : <p className="text-[15px]">Add your next income date first, under Coming up.</p>
        ) : (
          <div className="space-y-3">
            <MoneyField id={`${id}bill`} label="Payment" value={v.bill} onChange={x => set({ bill: x })} max={MOST} />
            <DateField label="Paid on" value={v.billDate} min={base.today} onChange={x => set({ billDate: x })} error={num(v.bill) > 0 && v.billDate !== '' && !dateOk ? 'Pick a date from today' : ''} />
            {what.bill && what.bill.date > (r?.ready ? r.end : base.end) && <p className="text-sm text-taupe">That’s after this period ends, so it doesn’t change this forecast. Try a longer period above.</p>}
          </div>
        )}
      </div>
      <div aria-live="polite">{r?.ready && <Outcome base={base} r={r} clear={() => setV(EMPTY)} />}</div>
    </section>
  )
}

function Outcome({ base, r, clear }: { base: Forecast; r: Forecast; clear: () => void }) {
  const diff = Math.round((r.balance - base.balance) * 100) / 100, short = r.balance < 0
  const moreDays = daysBetween(base.end, r.end)
  const newRisk = r.atRisk.filter(e => !e.id.startsWith('try:') && !base.atRisk.some(b => b.id === e.id)).map(e => e.label)
  const safe = base.atRisk.filter(e => !r.atRisk.some(x => x.id === e.id)).map(e => e.label)
  const lines = [
    r.runsOut && !base.runsOut ? `Your money may now run out around ${shortDate(r.runsOut)}.`
      : !r.runsOut && base.runsOut ? 'Your money is no longer expected to run out.'
        : r.runsOut && base.runsOut ? (r.runsOut === base.runsOut ? `It may still run out around ${shortDate(r.runsOut)}.` : `It may run out around ${shortDate(r.runsOut)} instead of ${shortDate(base.runsOut)}.`)
          : 'It still covers this period.',
    ...(moreDays > 0 ? [`That’s ${plural(moreDays, 'more day')} to cover, until ${shortDate(r.end)}.`] : []),
    ...(r.events.length && newRisk.length ? [`May not be fully covered: ${[...new Set(newRisk)].join(', ')}.`] : []),
    ...(safe.length ? [`Covered again: ${[...new Set(safe)].join(', ')}.`] : []),
    ...(r.income < base.income ? [`${money(base.income - r.income)} of income now arrives after this period.`] : []),
    ...(r.perDay !== null ? [r.perDay > 0 ? `Leaves up to ${money(r.perDay)} a day.` : 'That leaves nothing for day-to-day spending.'] : []),
  ]
  return (
    <div className={`mt-5 p-4 sm:p-5 ${short ? 'tile-clay' : 'tile-green'}`}>
      <p className="text-sm font-semibold text-taupe">{r.end === base.end ? `Estimated balance, ${shortDate(r.end)}` : `Estimated balance, ${shortDate(r.end)} instead of ${shortDate(base.end)}`}</p>
      <Fit max={2} className={short ? 'text-clay' : 'text-forest'}>{money(r.balance)}</Fit>
      <p className="font-bold">{diff === 0 ? `No change from ${money(base.balance)}` : `${money(Math.abs(diff))} ${diff < 0 ? 'less' : 'more'} than ${money(base.balance)}`}</p>
      <div className="mt-2 space-y-1 text-[15px]">{lines.map(l => <p key={l}>{l}</p>)}</div>
      <button type="button" className="min-h-11 cursor-pointer font-bold text-forest hover:underline" onClick={clear}>Clear</button>
    </div>
  )
}
