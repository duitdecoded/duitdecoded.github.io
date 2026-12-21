import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { realityCheck, type PayMethod, type Tone } from '../lib/reality'
import { parseAmount, rm } from '../lib/format'
import { trackOnce } from '../lib/analytics'
import { Disclaimer, Fit, MobileSummary, MoneyField, usePageTitle } from '../components/ui'
import { TopicIcon } from '../components/TopicIcon'

/*
 * Everything on this page is calculated in the visitor's browser. Inputs are kept only in memory:
 * they are not saved to the device, not sent to analytics and not sent to any server.
 * Only an anonymous "used the tool" event is recorded, with no amounts.
 */

const METHODS: { id: PayMethod; label: string; desc: string }[] = [
  { id: 'income', label: 'Pay in full this month', desc: 'From this month’s allowance or pay' },
  { id: 'savings', label: 'Pay in full from savings', desc: 'Use money you’ve already saved' },
  { id: 'instalments', label: 'Instalments or BNPL', desc: 'Split into monthly payments' },
]

const EMPTY = { income: '', savings: '', essentials: '', commitments: '', item: '', price: '', fees: '', months: '6', method: 'instalments' as PayMethod }
type Form = typeof EMPTY
/** Made-up students and prices. Each one starts a different kind of decision. */
const EXAMPLES: { label: string; icon: string; form: Form }[] = [
  { label: 'Concert ticket', icon: 'concert', form: { income: '700', savings: '200', essentials: '480', commitments: '0', item: 'Concert ticket', price: '480', fees: '0', months: '6', method: 'instalments' } },
  { label: 'New phone', icon: 'phone', form: { income: '800', savings: '500', essentials: '450', commitments: '60', item: 'New phone', price: '1200', fees: '60', months: '6', method: 'instalments' } },
  { label: 'Trip with friends', icon: 'holiday', form: { income: '1000', savings: '900', essentials: '600', commitments: '0', item: 'Semester break trip', price: '650', fees: '0', months: '6', method: 'savings' } },
  { label: 'Sale shopping', icon: 'no-spend-weekend', form: { income: '600', savings: '100', essentials: '430', commitments: '30', item: 'Clothes on sale', price: '120', fees: '8', months: '6', method: 'income' } },
]

const toneStyle: Record<Tone, string> = {
  warn: 'bg-clay/10 text-ink ring-clay/30',
  info: 'bg-sand/80 text-ink ring-beige',
  good: 'bg-forest/10 text-ink ring-forest/30',
}
const toneIcon: Record<Tone, string> = { warn: '!', info: 'i', good: '✓' }
const toneDot: Record<Tone, string> = { warn: 'bg-clay text-cream', info: 'bg-taupe text-cream', good: 'bg-forest text-cream' }

export default function RealityCheck() {
  usePageTitle('Money Reality Check')
  const [v, setV] = useState(EMPTY)
  const set = (k: keyof typeof EMPTY) => (s: string) => setV(p => ({ ...p, [k]: s }))
  const n = (s: string) => { const x = parseAmount(s); return Number.isFinite(x) ? x : 0 }
  const monthsN = Number(v.months)
  const monthsErr = v.method === 'instalments' && v.months !== '' && (!Number.isInteger(monthsN) || monthsN < 1 || monthsN > 60)
  const r = realityCheck({
    income: n(v.income), savings: n(v.savings), essentials: n(v.essentials), commitments: n(v.commitments),
    price: n(v.price), fees: n(v.fees), method: v.method, months: monthsErr ? 1 : monthsN || 1,
  })
  const ready = n(v.income) > 0 && n(v.price) > 0 && !monthsErr
  const touched = Object.entries(v).some(([k, val]) => k !== 'method' && k !== 'months' && val !== '')

  useEffect(() => { if (touched) trackOnce('rc-int', 'calculator_interaction', { tool: 'reality-check' }) }, [touched])
  useEffect(() => {
    if (!ready) return
    const t = setTimeout(() => trackOnce('rc-done', 'calculator_complete', { tool: 'reality-check' }), 1500)
    return () => clearTimeout(t)
  }, [ready])

  // Bar showing how monthly income is used (this month)
  const inc = Math.max(n(v.income), 0)
  const parts = [
    { label: 'Essentials', amount: n(v.essentials), color: '#0F3B28' },
    { label: 'Existing commitments', amount: n(v.commitments), color: '#6f5c3e' },
    { label: `${v.item.trim() || 'Purchase'} (this month)`, amount: r.monthlyPayment, color: '#DDB066' },
    { label: 'Left over', amount: Math.max(r.leftThisMonth, 0), color: '#1C6E47' },
  ]
  const barTotal = Math.max(inc, parts.slice(0, 3).reduce((a, p) => a + p.amount, 0), 1)
  const maxLeft = Math.max(1, ...r.timeline.map(m => Math.abs(m.left)), r.available)

  return (
    <>
      <section className="container-dd pt-10 pb-6 sm:pt-16 sm:pb-8">
        <div className="flex items-center gap-3 animate-rise">
          <TopicIcon slug="reality-check" className="h-12 w-12 sm:h-14 sm:w-14" />
          <span className="rounded-full bg-gold px-3 py-1 text-sm font-extrabold text-forest-dark">Signature tool</span>
        </div>
        <h1 className="mt-4 text-[2.4rem] leading-[1.05] sm:text-6xl animate-rise" style={{ animationDelay: '60ms' }}>Money Reality Check</h1>
        <p className="mt-2 font-serif text-[1.6rem] italic leading-snug text-forest sm:text-4xl animate-rise" style={{ animationDelay: '100ms' }}>Before you spend, decode the decision.</p>
        <p className="mt-4 max-w-2xl text-lg text-taupe animate-rise" style={{ animationDelay: '140ms' }}>Enter your month and the thing you’re thinking of buying. See what’s left, what instalments really cost, and whether saving first gives you more room.</p>
        <p className="mt-4 inline-flex items-center gap-2 rounded-full bg-forest/10 px-4 py-2 text-[15px] font-semibold text-forest">
          <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true"><rect x="5" y="11" width="14" height="9" rx="2" /><path d="M8 11V8a4 4 0 0 1 8 0v3" /></svg>
          Calculated on your device. Nothing is saved or sent.
        </p>
      </section>

      <div className="container-dd grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-10">
        {/* Inputs */}
        <form className="space-y-5" onSubmit={e => e.preventDefault()} aria-label="Your month and the purchase">
          <fieldset className="card min-w-0 space-y-4 p-5 sm:p-7">
            <legend className="sr-only">Step 1: Your month</legend>
            <div className="flex items-center justify-between gap-3">
              <p className="text-xl font-extrabold"><span className="mr-2 inline-grid h-8 w-8 place-items-center rounded-full bg-forest text-base text-cream">1</span>Your month</p>
            </div>
            <div>
              <p className="field-label">Try an example, then make it yours</p>
              <div className="grid grid-cols-2 gap-2">
                {EXAMPLES.map(x => <button key={x.label} type="button" onClick={() => setV(x.form)} aria-pressed={v.item === x.form.item} className="flex min-h-13 items-center gap-2 rounded-2xl bg-white/60 p-2 text-left text-[15px] font-bold leading-tight ring-2 ring-beige transition hover:ring-forest aria-pressed:bg-forest/10 aria-pressed:ring-forest"><TopicIcon slug={x.icon} className="h-8 w-8 shrink-0" />{x.label}</button>)}
              </div>
            </div>
            <MoneyField id="rc-income" label="Monthly allowance or income" hint="Allowance, part-time pay, internship allowance" value={v.income} max={1_000_000} onChange={set('income')} />
            <MoneyField id="rc-essentials" label="Essential monthly expenses" hint="Food, rent, transport, phone, study costs" value={v.essentials} max={1_000_000} onChange={set('essentials')} />
            <MoneyField id="rc-commitments" label="Existing instalments and commitments" hint="BNPL, phone plans, money you’re paying back each month" value={v.commitments} max={1_000_000} onChange={set('commitments')} />
            <MoneyField id="rc-savings" label="Savings available now" value={v.savings} max={10_000_000} onChange={set('savings')} />
          </fieldset>

          <fieldset className="card min-w-0 space-y-4 p-5 sm:p-7">
            <legend className="sr-only">Step 2: The purchase</legend>
            <p className="text-xl font-extrabold"><span className="mr-2 inline-grid h-8 w-8 place-items-center rounded-full bg-forest text-base text-cream">2</span>The purchase</p>
            <div>
              <label htmlFor="rc-item" className="field-label">What are you thinking of buying?</label>
              <input id="rc-item" className="field" maxLength={40} placeholder="e.g. Concert ticket, new phone" value={v.item} onChange={e => set('item')(e.target.value)} autoComplete="off" />
            </div>
            <MoneyField id="rc-price" label="Price" value={v.price} max={1_000_000} onChange={set('price')} />
            <div role="radiogroup" aria-labelledby="rc-method-label">
              <p id="rc-method-label" className="field-label">How would you pay?</p>
              <div className="grid gap-2">
                {METHODS.map(m => (
                  <label key={m.id} className={`flex min-h-14 cursor-pointer items-center gap-3 rounded-2xl px-4 py-3 ring-2 transition ${v.method === m.id ? 'bg-forest/10 ring-forest' : 'bg-white/60 ring-beige hover:ring-forest/60'}`}>
                    <input type="radio" name="rc-method" className="h-5 w-5 shrink-0 accent-[#1C6E47]" checked={v.method === m.id} onChange={() => setV(p => ({ ...p, method: m.id }))} />
                    <span><span className="block font-bold">{m.label}</span><span className="block text-sm text-taupe">{m.desc}</span></span>
                  </label>
                ))}
              </div>
            </div>
            {v.method === 'instalments' && (
              <div>
                <label htmlFor="rc-months" className="field-label">Instalment duration (months)</label>
                <input id="rc-months" type="number" inputMode="numeric" min={1} max={60} className={`field ${monthsErr ? 'border-clay' : ''}`} value={v.months} aria-invalid={monthsErr} onChange={e => set('months')(e.target.value)} />
                {monthsErr && <p className="mt-1 text-sm font-semibold text-clay" role="alert">Enter a whole number from 1 to 60</p>}
                <div className="mt-2 flex flex-wrap gap-2">{[3, 6, 12].map(m => <button key={m} type="button" className="chip-btn" aria-pressed={v.months === String(m)} onClick={() => set('months')(String(m))}>{m} months</button>)}</div>
              </div>
            )}
            <MoneyField id="rc-fees" label="Additional fees, if any" hint="Processing, admin or late fees in the terms. Leave empty if none." value={v.fees} max={1_000_000} onChange={set('fees')} />
          </fieldset>
          <button type="button" className="btn-ghost w-full ring-2 ring-beige sm:w-auto" onClick={() => setV(EMPTY)}>Clear everything</button>
        </form>

        {/* Results */}
        <section className="min-w-0 space-y-4 lg:sticky lg:top-24 lg:self-start" aria-labelledby="rc-results" aria-live="polite">
          <h2 id="rc-results" className="sr-only">Your reality check</h2>
          {!ready ? (
            <div className="card p-6 text-center sm:p-8">
              <TopicIcon slug="reality-check" className="mx-auto h-16 w-16" />
              <p className="mt-3 text-xl font-extrabold">Your reality check appears here</p>
              <p className="mt-1 text-taupe">Add your monthly income and a price to start. Or tap one of the examples.</p>
            </div>
          ) : (
            <>
              <div className="card overflow-hidden">
                <div className="bg-forest px-5 py-4 text-cream sm:px-6">
                  <p className="text-sm font-bold uppercase tracking-[.14em] text-gold">Reality check</p>
                  <p className="mt-1 text-xl font-extrabold leading-tight [overflow-wrap:anywhere] sm:text-2xl">{v.item.trim() || 'Your purchase'}: {rm(r.totalCost)}{v.method === 'instalments' ? ` · ${monthsN} × ${rm(r.monthlyPayment)}` : ''}</p>
                </div>
                <dl className="grid grid-cols-2 gap-px bg-beige/50">
                  {[
                    ['Available after essentials and commitments', rm(r.available), r.available <= 0],
                    ['Total purchase cost', rm(r.totalCost), false],
                    ['Monthly payment', v.method === 'savings' ? 'None' : rm(r.monthlyPayment), false],
                    [v.method === 'savings' ? 'Savings after purchase' : 'Left this month after purchase', rm(v.method === 'savings' ? r.savingsAfter : r.leftThisMonth), v.method === 'savings' ? r.savingsAfter < 0 : r.leftThisMonth < 0],
                  ].map(([l, val, bad]) => (
                    <div key={l as string} className="flex min-w-0 flex-col justify-between bg-paper p-4">
                      <dt className="text-[13px] font-semibold leading-snug text-taupe sm:text-sm">{l}</dt>
                      <dd className="mt-1"><Fit max={1.5} className={`font-extrabold ${bad ? 'text-clay' : 'text-ink'}`}>{val as string}</Fit></dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="card p-5 sm:p-6">
                <p className="font-bold">Where this month’s money goes</p>
                <div className="mt-3 flex h-6 overflow-hidden rounded-full bg-sand" role="img" aria-label={parts.filter(p => p.amount > 0).map(p => `${p.label} ${rm(p.amount)}`).join(', ')}>
                  {parts.filter(p => p.amount > 0).map(p => <div key={p.label} className="h-full transition-all duration-500" style={{ width: `${(p.amount / barTotal) * 100}%`, background: p.color }} />)}
                </div>
                <ul className="mt-3 grid grid-cols-1 gap-x-8 gap-y-1.5 text-[15px] sm:grid-cols-2">
                  {parts.map(p => (
                    <li key={p.label} className="flex min-w-0 items-center justify-between gap-2">
                      <span className="flex min-w-0 items-center gap-2"><span className="h-3 w-3 shrink-0 rounded-full" style={{ background: p.color }} /><span className="truncate">{p.label}</span></span>
                      <span className="shrink-0 font-semibold tabular-nums">{rm(p.amount)}</span>
                    </li>
                  ))}
                </ul>
                {r.leftThisMonth < 0 && v.method !== 'savings' && <p className="mt-3 text-[15px] font-semibold text-clay">Short by {rm(-r.leftThisMonth)} this month.</p>}
                {r.shareOfIncome > 0 && <p className="mt-2 text-[15px] text-taupe">{Math.round(r.shareOfIncome)}% of your monthly income would go to instalments and commitments{v.method === 'income' ? ' this month' : ''}.</p>}
              </div>

              {v.method === 'instalments' && (
                <div className="card p-5 sm:p-6">
                  <p className="font-bold">Cash flow, month by month</p>
                  <p className="text-sm text-taupe">Money left after essentials, commitments and this purchase</p>
                  <ol className="no-scrollbar mt-4 flex items-end gap-1.5 overflow-x-auto pb-1" aria-label="Monthly cash flow">
                    {r.timeline.map(m => {
                      const after = m.payment === 0
                      return (
                        <li key={m.month} className="flex min-w-10 flex-1 flex-col items-center gap-1">
                          <span className={`text-[13px] font-bold tabular-nums ${m.left < 0 ? 'text-clay' : 'text-ink'}`}>{m.left < 0 ? '−' : ''}{Math.abs(Math.round(m.left))}</span>
                          <div className="flex h-28 w-full items-end rounded-lg bg-sand/70">
                            <div className={`w-full rounded-lg transition-all duration-500 ${m.left < 0 ? 'bg-clay' : after ? 'bg-forest' : 'bg-gold'}`} style={{ height: `${Math.max(4, (Math.abs(m.left) / maxLeft) * 100)}%` }} />
                          </div>
                          <span className="text-[13px] font-semibold text-taupe">{after ? 'After' : `M${m.month}`}</span>
                        </li>
                      )
                    })}
                  </ol>
                  <p className="mt-3 text-[15px] text-taupe">For {r.paymentMonths} month{r.paymentMonths > 1 ? 's' : ''}, {r.timeline[0].left < 0 ? <>you’d be <strong className="text-clay">{rm(-r.timeline[0].left)} short</strong> each month</> : <>you’d have {rm(r.timeline[0].left)} left each month</>}. Once it’s paid off: {rm(r.available)}.</p>
                </div>
              )}

              <div className="card p-5 sm:p-6">
                <p className="font-bold">Buy now vs save first</p>
                <div className="mt-3 grid gap-3 sm:grid-cols-2">
                  <div className="rounded-2xl bg-sand/70 p-4">
                    <p className="font-extrabold">Buy now</p>
                    <p className="mt-1 text-[15px]">{v.method === 'instalments' ? `Have it now. Pay ${rm(r.monthlyPayment)} a month for ${monthsN} month${monthsN > 1 ? 's' : ''}.` : v.method === 'income' ? `Have it now. ${rm(r.totalCost)} comes out of this month.` : `Have it now. Savings drop to ${rm(r.savingsAfter)}.`}</p>
                    <p className="mt-2 font-bold tabular-nums">Total {rm(r.totalCost)}</p>
                  </div>
                  <div className="rounded-2xl bg-forest/10 p-4">
                    <p className="font-extrabold text-forest">Save first</p>
                    <p className="mt-1 text-[15px]">{r.saveFirst.months ? `Set aside ${rm(r.saveFirst.monthly)} a month. Pay in full in about ${r.saveFirst.months} month${r.saveFirst.months > 1 ? 's' : ''}.` : 'There’s no money left over each month to save right now. Reducing other spending would come first.'}</p>
                    <p className="mt-2 font-bold tabular-nums">Total {rm(r.saveFirst.total)}{r.saveFirst.feesAvoided > 0 ? ` (saves ${rm(r.saveFirst.feesAvoided)})` : ''}</p>
                  </div>
                </div>
              </div>

              {n(v.price) >= 1 && <Link to="/goals" state={{ goal: { name: v.item.trim(), target: n(v.price) } }} className="card flex items-center gap-4 p-5 transition hover:ring-forest"><TopicIcon slug="goals" className="h-12 w-12 shrink-0" /><span><span className="block font-extrabold text-forest">Rather save first? Make it a goal →</span><span className="block text-[15px] text-taupe">Takes the name and price to Goal Getter, where you pick a date.</span></span></Link>}

              <div className="card p-5 sm:p-6">
                <p className="font-bold">Decoded: things to think about</p>
                <ul className="mt-3 space-y-2">
                  {r.notes.map(note => (
                    <li key={note.text} className={`flex gap-3 rounded-2xl p-3 ring-1 ${toneStyle[note.tone]}`}>
                      <span className={`grid h-6 w-6 shrink-0 place-items-center rounded-full text-sm font-extrabold ${toneDot[note.tone]}`} aria-hidden="true">{toneIcon[note.tone]}</span>
                      <span className="text-[15px]">{note.text}</span>
                    </li>
                  ))}
                </ul>
                {r.tradeOffs.length > 0 && (
                  <>
                    <p className="mt-5 font-bold">Trade-offs</p>
                    <ul className="mt-2 list-disc space-y-1.5 pl-5 text-[15px] text-taupe">{r.tradeOffs.map(t => <li key={t}>{t}</li>)}</ul>
                  </>
                )}
                <div className="mt-5 rounded-2xl bg-sand/60 p-4 text-[15px]">
                  <p className="font-bold">Before you decide, ask yourself:</p>
                  <ul className="mt-1 list-disc space-y-1 pl-5 text-taupe">
                    <li>Do I need it now, or do I just want it now?</li>
                    <li>Would I still buy it if I had to pay the full amount today?</li>
                    <li>What happens if my allowance or pay is late, or something urgent comes up?</li>
                  </ul>
                </div>
              </div>
            </>
          )}
          <Disclaimer>Educational tool only. This is not financial advice, a credit assessment or a loan eligibility decision. Results are illustrative and depend entirely on the numbers you enter. Actual instalment and BNPL terms, fees and conditions vary by provider, so check the total repayment and terms before committing. Learn more in <Link className="font-bold underline" to="/decode/buy-now-pay-later">Buy Now, Pay Later</Link> and <Link className="font-bold underline" to="/decode/social-spending">Financial pressure and social spending</Link>.</Disclaimer>
        </section>
        {ready && (
          <MobileSummary items={[[v.method === 'savings' ? 'Savings after' : 'Left this month', rm(v.method === 'savings' ? r.savingsAfter : r.leftThisMonth), v.method === 'savings' ? r.savingsAfter < 0 : r.leftThisMonth < 0], ['Total cost', rm(r.totalCost), false]]} />
        )}
      </div>
    </>
  )
}
