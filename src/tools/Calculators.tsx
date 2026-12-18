import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { budget, epf, instalment, subscriptions, type BudgetInput } from '../lib/calc'
import { parseAmount, pct, rm } from '../lib/format'
import { useLocalState } from '../lib/storage'
import { trackOnce } from '../lib/analytics'
import { Disclaimer, MoneyField, Stat } from '../components/ui'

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
    <section id={id} aria-labelledby={`${id}-h`} className="scroll-mt-24">
      <div className="card p-6 sm:p-10">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-2xl">
            <p className="eyebrow">{kicker}</p>
            <h2 id={`${id}-h`} className="mt-2 text-3xl sm:text-4xl">{title}</h2>
            <div className="mt-3 text-taupe">{intro}</div>
          </div>
          <button type="button" className="btn-ghost ring-2 ring-beige" onClick={onReset}>Reset</button>
        </div>
        <div className="mt-8">{children}</div>
      </div>
    </section>
  )
}

const num = (s: string) => { const n = parseAmount(s); return Number.isFinite(n) ? n : 0 }
const hasError = (...v: string[]) => v.some(s => !Number.isFinite(parseAmount(s)))

/* ---------------- A. Student Budget Calculator ---------------- */
const BUDGET_FIELDS: { key: keyof BudgetInput; label: string; hint?: string; group: 'in' | 'out' | 'save' }[] = [
  { key: 'allowance', label: 'Monthly allowance', hint: 'From family, scholarship or loan', group: 'in' },
  { key: 'partTime', label: 'Part-time income', hint: 'Average per month', group: 'in' },
  { key: 'food', label: 'Food', group: 'out' },
  { key: 'transport', label: 'Transport', hint: 'Petrol, e-hailing, public transport', group: 'out' },
  { key: 'phone', label: 'Phone bills', group: 'out' },
  { key: 'subscriptions', label: 'Subscriptions', group: 'out' },
  { key: 'education', label: 'Education', hint: 'Books, printing, materials', group: 'out' },
  { key: 'other', label: 'Other spending', group: 'out' },
  { key: 'savings', label: 'Savings', hint: 'What you plan to set aside', group: 'save' },
]
const COLORS: Record<string, string> = { food: '#1C6E47', transport: '#0F3B28', phone: '#6f5c3e', subscriptions: '#A9572F', education: '#2F7A50', other: '#B8A581', savings: '#DDB066' }
const emptyBudget = Object.fromEntries(BUDGET_FIELDS.map(f => [f.key, ''])) as Record<keyof BudgetInput, string>

export function BudgetCalculator() {
  const [v, setV] = useLocalState('calc:budget', emptyBudget)
  const input = Object.fromEntries(BUDGET_FIELDS.map(f => [f.key, num(v[f.key] ?? '')])) as unknown as BudgetInput
  const r = budget(input)
  const touched = Object.values(v).some(s => s !== '')
  const err = hasError(...Object.values(v))
  useCalcTracking('budget', touched, !err && r.totalIncome > 0 && r.totalExpenses > 0)

  const field = (f: (typeof BUDGET_FIELDS)[number]) => (
    <MoneyField key={f.key} id={`b-${f.key}`} label={f.label} hint={f.hint} max={1_000_000} value={v[f.key] ?? ''} onChange={s => setV({ ...v, [f.key]: s })} />
  )
  const status = r.totalIncome === 0 ? null : r.remaining < 0
    ? { tone: 'clay' as const, msg: `You’re planning to spend and save ${rm(-r.remaining)} more than you receive. Try trimming “wants” or lowering your savings target for now.` }
    : { tone: 'forest' as const, msg: r.remaining === 0 ? 'Every ringgit has a job. Nice and tight!' : `You have ${rm(r.remaining)} unassigned. Consider adding it to savings or an emergency fund.` }

  return (
    <Shell id="budget" kicker="Tool A" title="Student Budget Calculator" onReset={() => setV(emptyBudget)}
      intro="Enter your monthly numbers. Results update as you type and are saved on this device only.">
      <div className="grid gap-10 lg:grid-cols-[1fr_1fr]">
        <form className="space-y-8" onSubmit={e => e.preventDefault()} aria-label="Budget inputs">
          <fieldset className="space-y-4"><legend className="mb-3 text-lg font-extrabold text-forest">Money in</legend>{BUDGET_FIELDS.filter(f => f.group === 'in').map(field)}</fieldset>
          <fieldset className="grid gap-4 sm:grid-cols-2"><legend className="mb-3 text-lg font-extrabold text-forest">Money out</legend>{BUDGET_FIELDS.filter(f => f.group === 'out').map(field)}</fieldset>
          <fieldset className="space-y-4"><legend className="mb-3 text-lg font-extrabold text-forest">Saving</legend>{BUDGET_FIELDS.filter(f => f.group === 'save').map(field)}</fieldset>
        </form>
        <div className="space-y-4 lg:sticky lg:top-24 lg:self-start" aria-live="polite">
          <div className="grid grid-cols-2 gap-3">
            <Stat label="Total income" value={rm(r.totalIncome)} />
            <Stat label="Total expenses" value={rm(r.totalExpenses)} />
            <Stat label="Remaining balance" value={rm(r.remaining)} tone={r.remaining < 0 ? 'clay' : 'forest'} big />
            <Stat label="Savings rate" value={pct(r.savingsPct)} tone="forest" big />
          </div>
          <div className="rounded-2xl bg-white/60 p-5 ring-1 ring-beige/60">
            <p className="font-bold">Where your money goes</p>
            {r.totalExpenses + r.savings > 0 ? (
              <>
                <div className="mt-3 flex h-5 overflow-hidden rounded-full bg-sand" role="img" aria-label={r.breakdown.filter(b => b.amount > 0).map(b => `${b.label} ${Math.round(b.share * 100)}%`).join(', ')}>
                  {r.breakdown.filter(b => b.amount > 0).map(b => <div key={b.key} style={{ width: `${b.share * 100}%`, background: COLORS[b.key] }} className="h-full transition-all duration-500" />)}
                </div>
                <ul className="mt-4 space-y-2 text-[15px]">
                  {r.breakdown.map(b => (
                    <li key={b.key} className="flex items-center justify-between gap-3">
                      <span className="flex items-center gap-2"><span className="h-3 w-3 rounded-full" style={{ background: COLORS[b.key] }} aria-hidden="true" />{b.label}</span>
                      <span className="tabular-nums font-semibold">{rm(b.amount)} <span className="text-taupe">· {Math.round(b.share * 100)}%</span></span>
                    </li>
                  ))}
                </ul>
              </>
            ) : <p className="mt-2 text-sm text-taupe">Add some expenses to see the breakdown.</p>}
          </div>
          {status && <p className={`rounded-2xl p-4 font-semibold ${status.tone === 'clay' ? 'bg-clay/10 text-clay' : 'bg-forest/10 text-forest'}`}>{status.msg}</p>}
        </div>
      </div>
    </Shell>
  )
}

/* ---------------- B. Concert Instalment Calculator ---------------- */
const emptyInst = { price: '600', months: '6', fees: '' }
export function InstalmentCalculator() {
  const [v, setV] = useLocalState('calc:instalment', emptyInst)
  const price = num(v.price), fees = num(v.fees)
  const monthsN = Number(v.months)
  const monthsErr = v.months !== '' && (!Number.isInteger(monthsN) || monthsN < 1 || monthsN > 60)
  const r = instalment(price, monthsErr ? 0 : monthsN, fees)
  const err = hasError(v.price, v.fees) || monthsErr
  const touched = v.price !== emptyInst.price || v.months !== emptyInst.months || v.fees !== emptyInst.fees
  useCalcTracking('instalment', touched, !err && price > 0 && monthsN >= 1)

  return (
    <Shell id="instalment" kicker="Tool B" title="Concert Instalment Calculator" onReset={() => setV(emptyInst)}
      intro={<>Splitting a payment changes <em>when</em> you pay, not <em>how much</em> you owe.</>}>
      <div className="grid gap-10 lg:grid-cols-2">
        <form className="space-y-4" onSubmit={e => e.preventDefault()} aria-label="Instalment inputs">
          <MoneyField id="i-price" label="Concert ticket price" value={v.price} max={100_000} onChange={s => setV({ ...v, price: s })} />
          <div>
            <label htmlFor="i-months" className="field-label">Number of instalments</label>
            <input id="i-months" type="number" min={1} max={60} step={1} inputMode="numeric" className={`field ${monthsErr ? 'border-clay' : ''}`} value={v.months}
              aria-invalid={monthsErr} aria-describedby="i-months-msg" onChange={e => setV({ ...v, months: e.target.value })} />
            <p id="i-months-msg" className={`mt-1 text-sm ${monthsErr ? 'font-semibold text-clay' : 'text-taupe'}`} role={monthsErr ? 'alert' : undefined}>{monthsErr ? 'Enter a whole number from 1 to 60' : 'For example, 6 monthly payments'}</p>
            <div className="mt-2 flex flex-wrap gap-2">{[3, 6, 12].map(n => <button key={n} type="button" onClick={() => setV({ ...v, months: String(n) })} className={`chip ring-2 ${String(n) === v.months ? 'bg-forest text-cream ring-forest' : 'ring-transparent hover:ring-forest'}`}>{n} months</button>)}</div>
          </div>
          <MoneyField id="i-fees" label="Additional fees, if any (total)" hint="Processing, admin or late fees stated in the provider’s terms. Leave empty if none." value={v.fees} max={100_000} onChange={s => setV({ ...v, fees: s })} />
        </form>
        <div className="space-y-4" aria-live="polite">
          <div className="grid grid-cols-2 gap-3">
            <Stat label="Monthly payment" value={rm(r.monthly)} big tone="forest" />
            <Stat label="Total repayment" value={rm(r.totalRepayment)} big />
            <Stat label="Additional cost (fees)" value={rm(r.extraCost)} tone={r.extraCost > 0 ? 'clay' : 'ink'} />
            <Stat label="Payments last" value={monthsErr || !monthsN ? '—' : `${monthsN} month${monthsN > 1 ? 's' : ''}`} />
          </div>
          {price > 0 && monthsN >= 1 && !monthsErr && (
            <div className="rounded-2xl bg-white/60 p-5 ring-1 ring-beige/60">
              <p className="font-bold">The concert is one night. The payments are {monthsN} month{monthsN > 1 ? 's' : ''}.</p>
              <div className="mt-3 flex flex-wrap gap-1.5" aria-hidden="true">
                {Array.from({ length: Math.min(monthsN, 24) }, (_, k) => <span key={k} className="grid h-9 min-w-9 place-items-center rounded-lg bg-forest px-1 text-xs font-bold text-cream">M{k + 1}</span>)}
                {monthsN > 24 && <span className="self-center text-sm font-semibold text-taupe">+{monthsN - 24} more</span>}
              </div>
              <p className="mt-3 text-[15px] text-taupe">{rm(r.monthly)} × {monthsN} = {rm(r.monthly * monthsN)}{Math.abs(r.monthly * monthsN - r.totalRepayment) > .009 ? ` (rounded; the total is ${rm(r.totalRepayment)})` : ''}.</p>
            </div>
          )}
          <Disclaimer>Illustrative calculation only. It splits the price and fees evenly. Actual instalment terms, fees, rounding and payment conditions vary by provider. Check the total repayment amount and terms before committing.</Disclaimer>
        </div>
      </div>
    </Shell>
  )
}

/* ---------------- C. EPF Contribution Calculator ---------------- */
const emptyEpf = { monthly: '20', years: '10', rate: '', project: false }
export function EpfCalculator() {
  const [v, setV] = useLocalState('calc:epf', emptyEpf)
  const monthly = num(v.monthly)
  const yearsN = Number(v.years)
  const yearsErr = v.years !== '' && (!Number.isInteger(yearsN) || yearsN < 1 || yearsN > 60)
  const rateN = Number(v.rate)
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
      <div className="grid gap-10 lg:grid-cols-2">
        <form className="space-y-4" onSubmit={e => e.preventDefault()} aria-label="EPF inputs">
          <MoneyField id="e-monthly" label="Monthly voluntary contribution" value={v.monthly} max={100_000} onChange={s => setV({ ...v, monthly: s })} hint="Only contribute what you can comfortably set aside." />
          <div>
            <label htmlFor="e-years" className="field-label">Number of years</label>
            <input id="e-years" type="number" min={1} max={60} step={1} inputMode="numeric" className={`field ${yearsErr ? 'border-clay' : ''}`} value={v.years} aria-invalid={yearsErr} aria-describedby="e-years-msg" onChange={e => setV({ ...v, years: e.target.value })} />
            <p id="e-years-msg" className={`mt-1 text-sm ${yearsErr ? 'font-semibold text-clay' : 'text-taupe'}`}>{yearsErr ? 'Enter a whole number from 1 to 60' : 'For example, 10 years'}</p>
          </div>
          <div className="rounded-2xl bg-sand/70 p-4">
            <label className="flex cursor-pointer items-start gap-3 font-bold">
              <input type="checkbox" className="mt-1 h-5 w-5 accent-[#1C6E47]" checked={v.project} onChange={e => setV({ ...v, project: e.target.checked })} />
              <span>Show an illustrative projection with a dividend rate I choose<span className="block text-sm font-normal text-taupe">Optional. This is an assumption for illustration, not a prediction.</span></span>
            </label>
            {v.project && (
              <div className="mt-4">
                <label htmlFor="e-rate" className="field-label">Assumed annual dividend rate (%)</label>
                <input id="e-rate" inputMode="decimal" className={`field ${rateErr ? 'border-clay' : ''}`} placeholder="Type a rate, e.g. 3" value={v.rate} aria-invalid={rateErr} onChange={e => setV({ ...v, rate: e.target.value })} />
                {rateErr && <p className="mt-1 text-sm font-semibold text-clay" role="alert">Enter a rate between 0 and 15</p>}
              </div>
            )}
          </div>
        </form>
        <div className="space-y-4" aria-live="polite">
          <div className="grid grid-cols-2 gap-3">
            <Stat label="Total contributions before dividends" value={rm(r.totalContributions)} big tone="forest" />
            <Stat label={useRate ? `Illustration at ${rateN}% a year` : 'Illustrative projection'} value={useRate && r.projected !== null ? rm(r.projected) : 'Off'} big={useRate} />
          </div>
          {monthly > 0 && yearsN >= 1 && !yearsErr && (
            <p className="text-[15px] text-taupe">{rm(monthly)} × 12 months × {yearsN} year{yearsN > 1 ? 's' : ''} = <strong className="text-ink">{rm(r.totalContributions)}</strong> contributed.</p>
          )}
          {r.yearly.length > 0 && (
            <div className="rounded-2xl bg-white/60 p-5 ring-1 ring-beige/60">
              <p className="font-bold">Year by year</p>
              <div className="mt-4 flex h-40 items-end gap-1" role="img" aria-label={`Contributions grow to ${rm(r.totalContributions)} after ${r.yearly.length} years`}>
                {r.yearly.map(y => (
                  <div key={y.year} className="relative flex h-full flex-1 items-end" title={`Year ${y.year}: ${rm(y.contributions)} contributed${y.projected !== null ? `, ${rm(y.projected)} illustrated` : ''}`}>
                    {y.projected !== null && <div className="absolute bottom-0 w-full rounded-t bg-gold/70" style={{ height: `${(y.projected / maxBar) * 100}%` }} />}
                    <div className="relative w-full rounded-t bg-forest transition-all duration-500" style={{ height: `${(y.contributions / maxBar) * 100}%` }} />
                  </div>
                ))}
              </div>
              <div className="mt-2 flex justify-between text-xs font-semibold text-taupe"><span>Year 1</span><span>Year {r.yearly.length}</span></div>
              {useRate && <p className="mt-3 flex items-center gap-4 text-sm"><span className="flex items-center gap-1.5"><span className="h-3 w-3 rounded-sm bg-forest" />Contributions</span><span className="flex items-center gap-1.5"><span className="h-3 w-3 rounded-sm bg-gold/70" />Illustration incl. assumed dividends</span></p>}
            </div>
          )}
          <Disclaimer>EPF dividends are declared yearly, vary and are not guaranteed. Any projection here uses your own assumed rate and a simplified method. It is not a forecast or a financial promise. i-Simpan is available to eligible Malaysian citizens and permanent residents who are registered EPF members and below 75 years old. Contributions are subject to EPF terms and conditions, and withdrawals follow EPF rules. See <Link className="font-bold underline" to="/decode/epf-i-simpan">EPF and i-Simpan</Link>.</Disclaimer>
        </div>
      </div>
    </Shell>
  )
}

/* ---------------- D. Subscription Cost Calculator ---------------- */
interface Row { id: number; name: string; price: string }
const starter: Row[] = [{ id: 1, name: '', price: '' }]
export function SubscriptionCalculator() {
  const [rows, setRows] = useLocalState<Row[]>('calc:subs', starter)
  const nextId = useRef(Math.max(0, ...rows.map(r => r.id)) + 1)
  const [announce, setAnnounce] = useState('')
  const items = rows.map(r => ({ name: r.name.trim(), price: num(r.price) })).filter(i => i.price > 0 || i.name)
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
      <div className="grid gap-10 lg:grid-cols-2">
        <form onSubmit={e => e.preventDefault()} aria-label="Subscriptions" className="space-y-3">
          {rows.map((x, k) => (
            <div key={x.id} className="grid grid-cols-[1fr_9rem_auto] items-end gap-2">
              <div>
                <label htmlFor={`s-name-${x.id}`} className={k ? 'sr-only' : 'field-label'}>Subscription name</label>
                <input id={`s-name-${x.id}`} className="field" maxLength={40} placeholder="e.g. Music streaming" value={x.name} onChange={e => update(x.id, { name: e.target.value })} />
              </div>
              <div>
                <label htmlFor={`s-price-${x.id}`} className={k ? 'sr-only' : 'field-label'}>Monthly price (RM)</label>
                <input id={`s-price-${x.id}`} inputMode="decimal" className={`field ${!Number.isFinite(parseAmount(x.price)) ? 'border-clay' : ''}`} placeholder="0.00" value={x.price}
                  aria-invalid={!Number.isFinite(parseAmount(x.price))} onChange={e => update(x.id, { price: e.target.value })} />
              </div>
              <button type="button" onClick={() => remove(x.id)} className="grid h-[52px] w-12 place-items-center rounded-2xl text-taupe ring-2 ring-beige hover:bg-sand hover:text-clay" aria-label={`Remove ${x.name || `row ${k + 1}`}`}>✕</button>
            </div>
          ))}
          {err && <p className="text-sm font-semibold text-clay" role="alert">Prices must be numbers, like 14.90</p>}
          <div className="flex flex-wrap gap-2 pt-2">
            <button type="button" className="btn-secondary px-5 py-2.5" onClick={() => add()} disabled={rows.length >= 30}>+ Add subscription</button>
            {['Music', 'Video streaming', 'Cloud storage', 'Gaming', 'Study app'].map(n => <button key={n} type="button" className="chip ring-2 ring-transparent hover:ring-forest" onClick={() => add(n)}>+ {n}</button>)}
          </div>
          <p className="sr-only" aria-live="polite">{announce}</p>
        </form>
        <div className="space-y-4" aria-live="polite">
          <div className="grid grid-cols-2 gap-3">
            <Stat label="Number of subscriptions" value={r.count} />
            <Stat label="Monthly total" value={rm(r.monthly)} tone="forest" />
            <Stat label="Yearly total" value={rm(r.annual)} big tone="clay" />
            <Stat label="Over 3 years" value={rm(r.threeYears)} big />
          </div>
          {r.monthly > 0 && (
            <div className="rounded-2xl bg-white/60 p-5 ring-1 ring-beige/60">
              <p className="font-bold">How it piles up</p>
              <div className="mt-4 space-y-3">
                {[[1, 'This month'], [6, 'After 6 months'], [12, 'After 1 year']].map(([m, l]) => (
                  <div key={l as string}>
                    <div className="flex justify-between text-sm font-semibold"><span>{l}</span><span className="tabular-nums">{rm(r.monthly * (m as number))}</span></div>
                    <div className="mt-1 h-3 rounded-full bg-sand"><div className="h-full rounded-full bg-clay transition-all duration-500" style={{ width: `${((m as number) / 12) * 100}%` }} /></div>
                  </div>
                ))}
              </div>
              <p className="mt-4 text-[15px] text-taupe">Tip: cancel anything you haven’t opened in the last month, and set reminders before free trials renew.</p>
            </div>
          )}
          <Disclaimer>Totals assume each price stays the same every month. Prices, taxes and renewal terms depend on each service.</Disclaimer>
        </div>
      </div>
    </Shell>
  )
}
