import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { budget, epf, instalment, saveFirst, subscriptions, type BudgetInput } from '../lib/calc'
import { parseAmount, pct, rm } from '../lib/format'
import { trackOnce } from '../lib/analytics'
import { SITE } from '../config'
import { Disclaimer, MobileSummary, MoneyField, Stat, StatGrid } from '../components/ui'

/*
 * Privacy: calculator inputs live only in this page's memory. They are never saved to the device
 * or sent anywhere, and they disappear when the visitor leaves or refreshes the page.
 */

/** Records a first interaction immediately and a "completion" once a meaningful result has been on screen briefly. */
function useCalcTracking(tool: string, touched: boolean, complete: boolean) {
  useEffect(() => { if (touched) trackOnce(`calc-int:${tool}`, 'calculator_interaction', { tool }) }, [tool, touched])
  useEffect(() => {
    if (!complete) return
    const t = setTimeout(() => trackOnce(`calc-done:${tool}`, 'calculator_complete', { tool }), 1500)
    return () => clearTimeout(t)
  }, [tool, complete])
}

function Shell({ id, kicker, title, intro, children, onReset }: { id: string; kicker: string; title: string; intro: ReactNode; children: ReactNode; onReset: () => void }) {
  return (
    <section id={id} aria-labelledby={`${id}-h`} className="scroll-mt-32">
      <div className="card p-5 sm:p-10">
        <div className="flex items-start justify-between gap-3">
          <div className="max-w-2xl">
            <p className="eyebrow">{kicker}</p>
            <h2 id={`${id}-h`} className="mt-1 text-[1.75rem] leading-tight sm:mt-2 sm:text-4xl">{title}</h2>
          </div>
          <button type="button" className="btn-ghost shrink-0 ring-2 ring-beige" onClick={onReset}>Reset</button>
        </div>
        <div className="mt-2 max-w-2xl text-taupe sm:mt-3">{intro}</div>
        <div className="mt-6 sm:mt-8">{children}</div>
      </div>
    </section>
  )
}

const num = (s: string) => { const n = parseAmount(s); return Number.isFinite(n) ? n : 0 }
const hasError = (...v: string[]) => v.some(s => !Number.isFinite(parseAmount(s)))

/* ---------------- A. Student Budget Calculator ---------------- */
type BudgetKey = keyof BudgetInput
const BUDGET_FIELDS: { key: BudgetKey; label: string; hint?: string; group: 'in' | 'ess' | 'oth' | 'save' }[] = [
  { key: 'allowance', label: 'Monthly allowance', hint: 'From family, scholarship or study loan', group: 'in' },
  { key: 'partTime', label: 'Part-time income', hint: 'Average per month', group: 'in' },
  { key: 'internship', label: 'Internship allowance', hint: 'If you’re interning this month', group: 'in' },
  { key: 'housing', label: 'Rent and housing', group: 'ess' },
  { key: 'food', label: 'Food', group: 'ess' },
  { key: 'transport', label: 'Transport', hint: 'Petrol, e-hailing, public transport', group: 'ess' },
  { key: 'phone', label: 'Phone and internet', group: 'ess' },
  { key: 'education', label: 'Education', hint: 'Books, printing, materials', group: 'ess' },
  { key: 'subscriptions', label: 'Subscriptions', group: 'oth' },
  { key: 'other', label: 'Fun and other spending', hint: 'Eating out, outings, shopping', group: 'oth' },
  { key: 'savings', label: 'Savings', hint: 'What you plan to set aside', group: 'save' },
]
const COLORS: Record<string, string> = { housing: '#6f5c3e', food: '#1C6E47', transport: '#0F3B28', phone: '#8a7a5c', education: '#2F7A50', subscriptions: '#A9572F', other: '#c98a5e', savings: '#DDB066' }
const emptyBudget = Object.fromEntries(BUDGET_FIELDS.map(f => [f.key, ''])) as Record<BudgetKey, string>

export function BudgetCalculator() {
  const [v, setV] = useState(emptyBudget)
  const input = Object.fromEntries(BUDGET_FIELDS.map(f => [f.key, num(v[f.key])])) as unknown as BudgetInput
  const r = budget(input)
  const touched = Object.values(v).some(s => s !== '')
  const err = hasError(...Object.values(v))
  useCalcTracking('budget', touched, !err && r.totalIncome > 0 && r.totalExpenses > 0)

  const field = (f: (typeof BUDGET_FIELDS)[number]) => (
    <MoneyField key={f.key} id={`b-${f.key}`} label={f.label} hint={f.hint} max={1_000_000} value={v[f.key]} onChange={s => setV(p => ({ ...p, [f.key]: s }))} />
  )
  const group = (g: 'in' | 'ess' | 'oth' | 'save', legend: string, total?: number) => (
    <fieldset className="grid min-w-0 gap-4 sm:grid-cols-2">
      <legend className="mb-3 flex w-full items-baseline justify-between text-lg font-extrabold text-forest">
        <span>{legend}</span>{total !== undefined && <span className="text-[15px] tabular-nums text-taupe">{rm(total)}</span>}
      </legend>
      {BUDGET_FIELDS.filter(f => f.group === g).map(field)}
    </fieldset>
  )
  const status = r.totalIncome === 0 ? null : r.remaining < 0
    ? { tone: 'clay' as const, msg: `You’re planning to spend and save ${rm(-r.remaining)} more than you receive. Try trimming “other spending”, or lower your savings target for now.` }
    : { tone: 'forest' as const, msg: r.remaining === 0 ? 'Every ringgit has a job. Nice and tight!' : `You have ${rm(r.remaining)} unassigned. Consider adding it to savings or an emergency fund.` }

  return (
    <Shell id="budget" kicker="Tool A" title="Student Budget Calculator" onReset={() => setV(emptyBudget)}
      intro="Enter your monthly numbers. Results update as you type. Nothing is saved or sent.">
      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-10">
        <form className="space-y-8" onSubmit={e => e.preventDefault()} aria-label="Budget inputs">
          {group('in', 'Money in', r.totalIncome)}
          {group('ess', 'Essential expenses', r.essentials)}
          {group('oth', 'Other spending', r.otherSpending)}
          {group('save', 'Saving')}
        </form>
        <div className="space-y-4 lg:sticky lg:top-24 lg:self-start" aria-live="polite">
          <StatGrid>
            <Stat label="Total income" value={rm(r.totalIncome)} />
            <Stat label="Total expenses" value={rm(r.totalExpenses)} />
            <Stat wide label="Remaining balance" value={rm(r.remaining)} tone={r.remaining < 0 ? 'clay' : 'forest'} big />
            <Stat label="Savings" value={rm(r.savings)} />
            <Stat label="Savings rate" value={pct(r.savingsPct)} tone="forest" />
          </StatGrid>
          <div className="rounded-2xl bg-white/60 p-5 ring-1 ring-beige/60">
            <p className="font-bold">Where your money goes</p>
            {r.totalExpenses + r.savings > 0 ? (
              <>
                <div className="mt-3 flex h-5 overflow-hidden rounded-full bg-sand" role="img" aria-label={r.breakdown.filter(b => b.amount > 0).map(b => `${b.label} ${Math.round(b.share * 100)}%`).join(', ')}>
                  {r.breakdown.filter(b => b.amount > 0).map(b => <div key={b.key} style={{ width: `${b.share * 100}%`, background: COLORS[b.key] }} className="h-full transition-all duration-500" />)}
                </div>
                <ul className="mt-4 space-y-2 text-[15px]">
                  {r.breakdown.filter(b => b.amount > 0).map(b => (
                    <li key={b.key} className="flex items-center justify-between gap-3">
                      <span className="flex min-w-0 items-center gap-2"><span className="h-3 w-3 shrink-0 rounded-full" style={{ background: COLORS[b.key] }} aria-hidden="true" />{b.label}</span>
                      <span className="shrink-0 tabular-nums font-semibold">{rm(b.amount)} <span className="text-taupe">· {Math.round(b.share * 100)}%</span></span>
                    </li>
                  ))}
                </ul>
              </>
            ) : <p className="mt-2 text-[15px] text-taupe">Add some expenses to see the breakdown.</p>}
          </div>
          {status && <p className={`rounded-2xl p-4 font-semibold ${status.tone === 'clay' ? 'bg-clay/10 text-clay' : 'bg-forest/10 text-forest'}`}>{status.msg}</p>}
        </div>
      </div>
      {touched && <MobileSummary items={[['Remaining', rm(r.remaining), r.remaining < 0], ['Saving', pct(r.savingsPct), false]]} />}
    </Shell>
  )
}

/* ---------------- B. Concert Instalment Calculator ---------------- */
const emptyInst = { price: '600', months: '6', fees: '' }
export function InstalmentCalculator() {
  const [v, setV] = useState(emptyInst)
  const price = num(v.price), fees = num(v.fees)
  const monthsN = Number(v.months)
  const monthsErr = v.months !== '' && (!Number.isInteger(monthsN) || monthsN < 1 || monthsN > 60)
  const r = instalment(price, monthsErr ? 0 : monthsN, fees)
  const sf = saveFirst(price, monthsErr ? 0 : monthsN, fees)
  const err = hasError(v.price, v.fees) || monthsErr
  const touched = v.price !== emptyInst.price || v.months !== emptyInst.months || v.fees !== emptyInst.fees
  const ready = price > 0 && monthsN >= 1 && !monthsErr
  useCalcTracking('instalment', touched, !err && ready)

  return (
    <Shell id="instalment" kicker="Tool B" title="Concert Instalment Calculator" onReset={() => setV(emptyInst)}
      intro={<>Splitting a payment changes <em>when</em> you pay, not <em>how much</em> you owe.</>}>
      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-10">
        <form className="space-y-4" onSubmit={e => e.preventDefault()} aria-label="Instalment inputs">
          <MoneyField id="i-price" label="Ticket price" value={v.price} max={100_000} onChange={s => setV(p => ({ ...p, price: s }))} />
          <div>
            <label htmlFor="i-months" className="field-label">Number of instalments</label>
            <input id="i-months" type="number" min={1} max={60} step={1} inputMode="numeric" className={`field ${monthsErr ? 'border-clay' : ''}`} value={v.months}
              aria-invalid={monthsErr} aria-describedby="i-months-msg" onChange={e => setV(p => ({ ...p, months: e.target.value }))} />
            <p id="i-months-msg" className={`mt-1 text-sm ${monthsErr ? 'font-semibold text-clay' : 'text-taupe'}`} role={monthsErr ? 'alert' : undefined}>{monthsErr ? 'Enter a whole number from 1 to 60' : 'For example, 6 monthly payments'}</p>
            <div className="mt-2 flex flex-wrap gap-2">{[3, 6, 12].map(n => <button key={n} type="button" aria-pressed={String(n) === v.months} onClick={() => setV(p => ({ ...p, months: String(n) }))} className="chip-btn">{n} months</button>)}</div>
          </div>
          <MoneyField id="i-fees" label="Additional fees, if any (total)" hint="Processing or admin fees in the provider’s terms. Leave empty if none." value={v.fees} max={100_000} onChange={s => setV(p => ({ ...p, fees: s }))} />
        </form>
        <div className="space-y-4" aria-live="polite">
          <StatGrid>
            <Stat wide label="Monthly payment" value={rm(r.monthly)} big tone="forest" />
            <Stat label="Total repayment" value={rm(r.totalRepayment)} />
            <Stat label="Extra cost (fees)" value={rm(r.extraCost)} tone={r.extraCost > 0 ? 'clay' : 'ink'} />
            <Stat label="Payments last for" value={!ready ? '—' : `${monthsN} month${monthsN > 1 ? 's' : ''}`} />
          </StatGrid>
          {ready && Math.abs(r.monthly * monthsN - r.totalRepayment) > 0.004 && <p className="text-sm text-taupe">{rm(r.totalRepayment)} doesn’t divide evenly by {monthsN}, so the monthly payment is rounded. One payment may differ by a few sen.</p>}
          {ready && (
            <>
              <div className="rounded-2xl bg-white/60 p-5 ring-1 ring-beige/60">
                <p className="font-bold">The concert is one night. The payments are {monthsN} month{monthsN > 1 ? 's' : ''}.</p>
                <div className="mt-3 flex flex-wrap gap-1.5" aria-hidden="true">
                  {Array.from({ length: Math.min(monthsN, 24) }, (_, k) => <span key={k} className="grid h-9 min-w-9 place-items-center rounded-lg bg-forest px-1 text-[13px] font-bold text-cream">M{k + 1}</span>)}
                  {monthsN > 24 && <span className="self-center text-sm font-semibold text-taupe">+{monthsN - 24} more</span>}
                </div>
              </div>
              <div className="rounded-2xl bg-white/60 p-5 ring-1 ring-beige/60">
                <p className="font-bold">Buy now vs save first</p>
                <div className="mt-3 grid gap-3 text-[15px] sm:grid-cols-2">
                  <div className="min-w-0 rounded-xl bg-sand/70 p-3">
                    <p className="font-extrabold text-ink">Buy now</p>
                    <p className="mt-1">Go now, pay {rm(r.monthly)} a month for {monthsN} month{monthsN > 1 ? 's' : ''}.</p>
                    <p className="mt-2 font-bold tabular-nums">Total {rm(r.totalRepayment)}</p>
                  </div>
                  <div className="min-w-0 rounded-xl bg-forest/10 p-3">
                    <p className="font-extrabold text-forest">Save first</p>
                    <p className="mt-1">Save {rm(r.monthly)} a month and pay in full after about {sf.monthsToSave} month{sf.monthsToSave === 1 ? '' : 's'}.</p>
                    <p className="mt-2 font-bold tabular-nums">Total {rm(sf.totalSaveFirst)}</p>
                  </div>
                </div>
                <p className="mt-3 text-[15px] text-taupe">{sf.feesAvoided > 0 ? `Saving first avoids ${rm(sf.feesAvoided)} in fees, but you’d need to wait, and only if tickets are still available.` : 'With no fees, the total is the same either way. The difference is having the money before, rather than owing it after.'}</p>
              </div>
            </>
          )}
          <Disclaimer>Illustrative calculation only. It splits the price and fees evenly. Actual instalment terms, fees, rounding and payment conditions vary by provider. Check the total repayment amount and terms before committing.</Disclaimer>
        </div>
      </div>
      {touched && ready && <MobileSummary items={[['Monthly', rm(r.monthly), false], ['Total', rm(r.totalRepayment), r.extraCost > 0]]} />}
    </Shell>
  )
}

/* ---------------- C. EPF Contribution Calculator ---------------- */
/** KWSP terms and conditions, checked on SITE.sourcesCheckedOn. Re-check when updating. */
const EPF_YEARLY_LIMIT = 100_000
const emptyEpf = { monthly: '20', years: '10', rate: '', project: false }
export function EpfCalculator() {
  const [v, setV] = useState(emptyEpf)
  const monthly = num(v.monthly)
  const yearsN = Number(v.years)
  const yearsErr = v.years !== '' && (!Number.isInteger(yearsN) || yearsN < 1 || yearsN > 60)
  const rateN = parseAmount(v.rate)
  const rateErr = v.project && v.rate !== '' && (!Number.isFinite(rateN) || rateN < 0 || rateN > 15)
  const useRate = v.project && v.rate !== '' && !rateErr
  const r = useMemo(() => epf(monthly, yearsErr ? 0 : yearsN || 0, useRate ? rateN : null), [monthly, yearsN, yearsErr, useRate, rateN])
  const err = hasError(v.monthly) || yearsErr || rateErr
  const touched = v.monthly !== emptyEpf.monthly || v.years !== emptyEpf.years || v.project
  useCalcTracking('epf', touched, !err && monthly > 0 && yearsN >= 1)
  const maxBar = Math.max(1, ...r.yearly.map(y => y.projected ?? y.contributions))

  return (
    <Shell id="epf" kicker="Tool C" title="EPF Contribution Calculator" onReset={() => setV(emptyEpf)}
      intro="See how voluntary contributions add up. The main result is your total contributions before dividends.">
      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-10">
        <form className="space-y-4" onSubmit={e => e.preventDefault()} aria-label="EPF inputs">
          <MoneyField id="e-monthly" label="Monthly voluntary contribution" value={v.monthly} max={100_000} onChange={s => setV(p => ({ ...p, monthly: s }))} hint="Only contribute what you can comfortably set aside." />
          <div>
            <label htmlFor="e-years" className="field-label">Number of years</label>
            <input id="e-years" type="number" min={1} max={60} step={1} inputMode="numeric" className={`field ${yearsErr ? 'border-clay' : ''}`} value={v.years} aria-invalid={yearsErr} aria-describedby="e-years-msg" onChange={e => setV(p => ({ ...p, years: e.target.value }))} />
            <p id="e-years-msg" className={`mt-1 text-sm ${yearsErr ? 'font-semibold text-clay' : 'text-taupe'}`}>{yearsErr ? 'Enter a whole number from 1 to 60' : 'For example, 10 years'}</p>
          </div>
          <div className="rounded-2xl bg-sand/70 p-4">
            <label className="flex min-h-11 cursor-pointer items-start gap-3 font-bold">
              <input type="checkbox" className="mt-1 h-6 w-6 shrink-0 accent-[#1C6E47]" checked={v.project} onChange={e => setV(p => ({ ...p, project: e.target.checked }))} />
              <span>Show an illustrative projection with a dividend rate I choose<span className="block text-sm font-normal text-taupe">Optional. Your own assumption for illustration, not a prediction.</span></span>
            </label>
            {v.project && (
              <div className="mt-4">
                <label htmlFor="e-rate" className="field-label">Assumed annual dividend rate (%)</label>
                <input id="e-rate" inputMode="decimal" className={`field ${rateErr ? 'border-clay' : ''}`} placeholder="Type a rate, e.g. 3" value={v.rate} aria-invalid={rateErr} onChange={e => setV(p => ({ ...p, rate: e.target.value }))} />
                {rateErr && <p className="mt-1 text-sm font-semibold text-clay" role="alert">Enter a rate between 0 and 15</p>}
              </div>
            )}
          </div>
        </form>
        <div className="space-y-4" aria-live="polite">
          <StatGrid>
            <Stat wide label="Total contributions before dividends" value={rm(r.totalContributions)} big tone="forest" note="Money you would put in yourself." />
            {useRate && r.projected !== null && <>
              <Stat label="Estimated growth" value={rm(r.projected - r.totalContributions)} note={`Illustration at ${rateN}% a year. Not guaranteed.`} />
              <Stat label="Contributions + estimated growth" value={rm(r.projected)} note="Illustration only." />
            </>}
          </StatGrid>
          {monthly * 12 > EPF_YEARLY_LIMIT && <p className="rounded-2xl bg-clay/10 p-4 text-[15px]"><strong className="text-clay">Above the yearly limit.</strong> KWSP’s terms cap voluntary contributions at {rm(EPF_YEARLY_LIMIT)} a year across i-Simpan, i-Topup and i-Saraan. This is {rm(monthly * 12)} a year. <a className="font-bold underline" href="https://www.kwsp.gov.my/en/others/terms-and-conditions" target="_blank" rel="noopener noreferrer">Check KWSP’s terms ↗</a></p>}
          {monthly > 0 && yearsN >= 1 && !yearsErr && (
            <p className="text-[15px] text-taupe">{rm(monthly)} × 12 months × {yearsN} year{yearsN > 1 ? 's' : ''} = <strong className="text-ink">{rm(r.totalContributions)}</strong> contributed.</p>
          )}
          {r.yearly.length > 0 && (
            <div className="rounded-2xl bg-white/60 p-5 ring-1 ring-beige/60">
              <p className="font-bold">Year by year</p>
              <div className="mt-4 flex h-36 items-end gap-0.5 sm:h-40 sm:gap-1" role="img" aria-label={`Contributions grow to ${rm(r.totalContributions)} after ${r.yearly.length} years`}>
                {r.yearly.map(y => (
                  <div key={y.year} className="relative flex h-full flex-1 items-end" title={`Year ${y.year}: ${rm(y.contributions)} contributed${y.projected !== null ? `, ${rm(y.projected)} illustrated` : ''}`}>
                    {y.projected !== null && <div className="absolute bottom-0 w-full rounded-t bg-gold/70" style={{ height: `${(y.projected / maxBar) * 100}%` }} />}
                    <div className="relative w-full rounded-t bg-forest transition-all duration-500" style={{ height: `${(y.contributions / maxBar) * 100}%` }} />
                  </div>
                ))}
              </div>
              <div className="mt-2 flex justify-between text-[13px] font-semibold text-taupe"><span>Year 1</span><span>Year {r.yearly.length}</span></div>
              {useRate && <p className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm"><span className="flex items-center gap-1.5"><span className="h-3 w-3 rounded-sm bg-forest" />Contributions</span><span className="flex items-center gap-1.5"><span className="h-3 w-3 rounded-sm bg-gold/70" />Illustration with your assumed rate</span></p>}
            </div>
          )}
          <details className="rounded-2xl bg-white/60 p-5 ring-1 ring-beige/60" open={useRate}>
            <summary className="cursor-pointer font-bold">Assumptions behind these numbers</summary>
            <ul className="mt-3 list-disc space-y-1.5 pl-5 text-[15px] text-taupe">
              <li>You contribute the same amount every month and never withdraw.</li>
              <li>The main figure is only what you put in. It has no dividends in it.</li>
              <li>The optional growth figure uses one fixed rate that <strong>you</strong> choose. Real dividends are declared once a year and change.</li>
              <li>Each month’s contribution earns a part-year share in its first year, then a full year after that. EPF’s own calculation is different.</li>
              <li>Inflation is not included, so future ringgit will buy less than today.</li>
            </ul>
          </details>
          <Disclaimer>This is not a forecast or a promise. EPF declares dividends every year and the rate changes. By law, Simpanan Konvensional has a 2.5% minimum; Simpanan Shariah has none. i-Simpan is for eligible Malaysian citizens and permanent residents who are EPF members and below 75. Check current eligibility, limits and withdrawal rules on <a className="font-bold underline" href="https://www.kwsp.gov.my/en/member/savings/self-contribution" target="_blank" rel="noopener noreferrer">KWSP’s i-Simpan page ↗</a> and <a className="font-bold underline" href="https://www.kwsp.gov.my/en/others/resource-centre/dividend" target="_blank" rel="noopener noreferrer">dividend page ↗</a>. Sources checked {SITE.sourcesCheckedOn}. Read our guide: <Link className="font-bold underline" to="/decode/epf-i-simpan">EPF and i-Simpan</Link>.</Disclaimer>
        </div>
      </div>
      {touched && monthly > 0 && yearsN >= 1 && !yearsErr && <MobileSummary items={[['You put in', rm(r.totalContributions), false]]} />}
    </Shell>
  )
}

/* ---------------- D. Subscription Cost Calculator ---------------- */
interface Row { id: number; name: string; price: string }
const starter: Row[] = [{ id: 1, name: '', price: '' }]
export function SubscriptionCalculator() {
  const [rows, setRows] = useState<Row[]>(starter)
  const nextId = useRef(2)
  const [announce, setAnnounce] = useState('')
  const items = rows.map(r => ({ name: r.name.trim(), price: num(r.price) })).filter(i => i.price > 0) // rows without a price yet don't count
  const r = subscriptions(items)
  const err = rows.some(x => !Number.isFinite(parseAmount(x.price)))
  const touched = rows.some(x => x.name || x.price)
  useCalcTracking('subscriptions', touched, !err && r.monthly > 0)

  const update = (id: number, patch: Partial<Row>) => setRows(prev => prev.map(x => (x.id === id ? { ...x, ...patch } : x)))
  const add = (name = '') => { if (rows.length >= 30) return; const id = nextId.current++; setRows(prev => [...prev, { id, name, price: '' }]); setAnnounce('Subscription row added') }
  const remove = (id: number) => { setRows(prev => (prev.length === 1 ? starter : prev.filter(x => x.id !== id))); setAnnounce('Subscription row removed') }

  return (
    <Shell id="subscriptions" kicker="Tool D" title="Subscription Cost Calculator" onReset={() => { nextId.current = 2; setRows(starter) }}
      intro="List everything that charges you every month. Small recurring payments add up faster than you think.">
      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-10">
        <form onSubmit={e => e.preventDefault()} aria-label="Subscriptions" className="space-y-3">
          {rows.map((x, k) => (
            <div key={x.id} className="grid grid-cols-[minmax(0,1fr)_minmax(0,6.5rem)_auto] items-end gap-2 sm:grid-cols-[minmax(0,1fr)_9rem_auto]">
              <div className="min-w-0">
                <label htmlFor={`s-name-${x.id}`} className={k ? 'sr-only' : 'field-label'}>Subscription name</label>
                <input id={`s-name-${x.id}`} className="field" maxLength={40} placeholder="e.g. Music" value={x.name} onChange={e => update(x.id, { name: e.target.value })} />
              </div>
              <div>
                <label htmlFor={`s-price-${x.id}`} className={k ? 'sr-only' : 'field-label'}>RM / month</label>
                <input id={`s-price-${x.id}`} inputMode="decimal" className={`field px-3 ${!Number.isFinite(parseAmount(x.price)) ? 'border-clay' : ''}`} placeholder="0.00" value={x.price}
                  aria-invalid={!Number.isFinite(parseAmount(x.price))} onChange={e => update(x.id, { price: e.target.value })} />
              </div>
              <button type="button" onClick={() => remove(x.id)} className="grid h-[52px] w-11 place-items-center rounded-2xl text-taupe ring-2 ring-beige hover:bg-sand hover:text-clay" aria-label={`Remove ${x.name || `row ${k + 1}`}`}>✕</button>
            </div>
          ))}
          {err && <p className="text-sm font-semibold text-clay" role="alert">Prices must be numbers, like 14.90</p>}
          <div className="flex flex-wrap gap-2 pt-2">
            <button type="button" className="btn-secondary px-5" onClick={() => add()} disabled={rows.length >= 30}>+ Add subscription</button>
            {['Music', 'Video streaming', 'Cloud storage', 'Gaming', 'Study app'].map(n => <button key={n} type="button" className="chip-btn" onClick={() => add(n)}>+ {n}</button>)}
          </div>
          <p className="sr-only" aria-live="polite">{announce}</p>
        </form>
        <div className="space-y-4" aria-live="polite">
          <StatGrid>
            <Stat label="Subscriptions" value={r.count} />
            <Stat label="Monthly total" value={rm(r.monthly)} tone="forest" />
            <Stat wide label="Yearly total" value={rm(r.annual)} big tone="clay" />
            <Stat wide label="Over 3 years" value={rm(r.threeYears)} />
          </StatGrid>
          {r.monthly > 0 && (
            <div className="rounded-2xl bg-white/60 p-5 ring-1 ring-beige/60">
              <p className="font-bold">How it piles up</p>
              <div className="mt-4 space-y-3">
                {([[1, 'This month'], [6, 'After 6 months'], [12, 'After 1 year']] as const).map(([m, l]) => (
                  <div key={l}>
                    <div className="flex justify-between text-sm font-semibold"><span>{l}</span><span className="tabular-nums">{rm(r.monthly * m)}</span></div>
                    <div className="mt-1 h-3 rounded-full bg-sand"><div className="h-full rounded-full bg-clay transition-all duration-500" style={{ width: `${(m / 12) * 100}%` }} /></div>
                  </div>
                ))}
              </div>
              <p className="mt-4 text-[15px] text-taupe">Tip: cancel anything you haven’t opened in the last month, and set reminders before free trials renew.</p>
            </div>
          )}
          <Disclaimer>Totals assume each price stays the same every month. Prices, taxes and renewal terms depend on each service.</Disclaimer>
        </div>
      </div>
      {touched && r.monthly > 0 && <MobileSummary items={[['Monthly', rm(r.monthly), false], ['Yearly', rm(r.annual), true]]} />}
    </Shell>
  )
}
