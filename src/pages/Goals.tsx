import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { addMonths, cleanGoals, finishDate, isDate, planGoal, toISO, type Goal } from '../lib/goals'
import { DEVICE_KEYS, useDeviceState } from '../lib/storage'
import { parseAmount, rm } from '../lib/format'
import { trackOnce } from '../lib/analytics'
import { ConfirmButton, DeviceNote, Disclaimer, Fit, MoneyField, PageHeader, usePageTitle } from '../components/ui'
import { TopicIcon } from '../components/TopicIcon'

const EXAMPLES = [
  { icon: 'laptop', name: 'New laptop', target: 2500, months: 10 },
  { icon: 'concert', name: 'Concert ticket', target: 480, months: 4 },
  { icon: 'holiday', name: 'Semester break trip', target: 900, months: 6 },
  { icon: 'emergency', name: 'Emergency fund', target: 500, months: 5 },
]
interface Draft { id: string | null; icon: string; name: string; target: string; saved: string; date: string }
const isEmpty = (g: Goal[]) => g.length === 0
const nice = (iso: string) => new Date(`${iso}T00:00`).toLocaleDateString('en-MY', { day: 'numeric', month: 'long', year: 'numeric' })
const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? '' : 's'}`

function GoalCard({ g, today, update, edit, remove }: { g: Goal; today: string; update: (patch: Partial<Goal>) => void; edit: () => void; remove: () => void }) {
  const p = planGoal(g, today)
  const [add, setAdd] = useState('')
  const [pace, setPace] = useState('')
  const n = parseAmount(add)
  const bank = (x: number) => { if (x > 0) { update({ saved: Math.round((g.saved + x) * 100) / 100 }); setAdd('') } }
  const what = finishDate(p.remaining, parseAmount(pace) || 0, today)
  return (
    <li className="card min-w-0 overflow-hidden">
      <div className="p-5 sm:p-7">
        <div className="flex items-start gap-4">
          <TopicIcon slug={g.icon} className="h-14 w-14 shrink-0" />
          <div className="min-w-0 flex-1">
            <h3 className="text-2xl [overflow-wrap:anywhere]">{g.name}</h3>
            <p className="text-[15px] text-taupe">{rm(g.target)} by {nice(g.date)}</p>
          </div>
        </div>
        <div className="mt-5 h-5 overflow-hidden rounded-full bg-sand" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(p.pct)} aria-label={`${g.name} progress`}>
          <div className="h-full rounded-full bg-forest transition-all duration-700" style={{ width: `${p.pct}%` }} />
        </div>
        <p className="mt-2 flex flex-wrap justify-between gap-x-3 text-[15px]" aria-live="polite"><span><strong>{rm(g.saved)}</strong> saved ({Math.floor(p.pct)}%)</span><span className="text-taupe">{p.remaining > 0 ? `${rm(p.remaining)} to go` : 'All of it!'}</span></p>

        {p.status === 'done' && <p className="mt-4 rounded-2xl bg-gold/30 p-4 font-bold">You got there. Before you spend it: do you still want it as much as when you started?</p>}
        {p.status === 'late' && <p className="mt-4 rounded-2xl bg-sand p-4 text-[15px]">The date has arrived with {rm(p.remaining)} still to go. That happens. <button type="button" className="min-h-11 font-bold text-forest underline" onClick={edit}>Pick a new date</button></p>}
        {p.status === 'active' && (
          <>
            <div className="mt-4 grid grid-cols-2 gap-3 max-[359px]:grid-cols-1">
              {[['a month', p.monthly, plural(p.months, 'month')], ['a week', p.weekly, plural(p.weeks, 'week')]].map(([l, v, t]) => (
                <div key={l as string} className="min-w-0 rounded-2xl bg-forest/10 p-4"><Fit max={1.75} className="font-extrabold text-forest">{rm(v as number)}</Fit><p className="text-[15px] font-semibold">{l}</p><p className="text-sm text-taupe">for {t}</p></div>
              ))}
            </div>
            <div className="mt-5">
              <label htmlFor={`add-${g.id}`} className="field-label">Add money you’ve set aside</label>
              <div className="flex flex-wrap gap-2">
                {[10, 50].map(x => <button key={x} type="button" className="chip-btn" onClick={() => bank(x)}>+RM{x}</button>)}
                <form className="flex min-w-0 grow basis-52 gap-2" onSubmit={e => { e.preventDefault(); bank(n) }}>
                  <input id={`add-${g.id}`} inputMode="decimal" maxLength={14} placeholder="Other amount" className="field min-w-24 flex-1 py-2" value={add} onChange={e => setAdd(e.target.value)} aria-invalid={!Number.isFinite(n)} />
                  <button className="btn-primary min-h-11 px-4 py-2" disabled={!(n > 0)}>Add</button>
                </form>
              </div>
            </div>
            <details className="mt-4">
              <summary className="min-h-11 cursor-pointer py-2 font-bold text-forest">What if I can only save a different amount?</summary>
              <MoneyField id={`pace-${g.id}`} label="I can set aside each month" value={pace} max={1_000_000} onChange={setPace} />
              {what && <p className="mt-2 text-[15px]" aria-live="polite">You’d reach it in about <strong>{plural(what.months, 'month')}</strong>, around {nice(what.date)}{what.date <= g.date ? ', in time for your date.' : `, later than your date. You could move the date, lower the target or close the gap another way.`}</p>}
            </details>
          </>
        )}
      </div>
      <div className="flex flex-wrap gap-2 border-t border-beige/50 px-5 py-3 sm:px-7">
        <button type="button" className="btn-ghost" onClick={edit}>Edit</button>
        <ConfirmButton confirm="Tap again to delete" onConfirm={remove}>Delete</ConfirmButton>
      </div>
    </li>
  )
}

export default function Goals() {
  usePageTitle('Goal Getter')
  const [today] = useState(() => toISO(new Date()))
  const [goals, setGoals, saved] = useDeviceState(DEVICE_KEYS.goals, cleanGoals, isEmpty)
  const from = useLocation().state as { goal?: { name?: string; target?: number } } | null
  const blank = (): Draft => ({ id: null, icon: 'goal', name: '', target: '', saved: '', date: addMonths(today, 6) })
  // Arriving from Money Reality Check fills in the name and price (passed in memory, not in the address).
  const [d, setD] = useState<Draft>(() => ({ ...blank(), name: from?.goal?.name ?? '', target: from?.goal?.target ? String(from.goal.target) : '' }))
  const [tried, setTried] = useState(false)
  const target = parseAmount(d.target), have = parseAmount(d.saved)
  const errs = {
    target: !(target > 0) ? 'Enter a target above RM0' : target > 10_000_000 ? 'Enter a smaller target' : '',
    saved: !Number.isFinite(have) ? 'Enter a number, or leave it empty' : '',
    date: !isDate(d.date) || d.date <= today ? 'Pick a date after today' : d.date > addMonths(today, 600) ? 'Pick a closer date' : '',
  }
  const ok = !errs.target && !errs.saved && !errs.date
  const preview = ok ? planGoal({ target, saved: have, date: d.date }, today) : null
  const focusForm = () => requestAnimationFrame(() => { document.getElementById('goal-form')?.scrollIntoView({ block: 'start' }); document.getElementById('g-name')?.focus({ preventScroll: true }) })

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!ok) { setTried(true); return }
    const g: Goal = { id: d.id ?? `g${Date.now().toString(36)}`, icon: d.icon, name: d.name.trim() || 'My goal', target, saved: have, date: d.date }
    setGoals(gs => (d.id ? gs.map(x => (x.id === d.id ? g : x)) : [g, ...gs]))
    trackOnce('calc-int:goals', 'calculator_interaction', { tool: 'goals' })
    setD(blank()); setTried(false)
    requestAnimationFrame(() => document.getElementById('my-goals')?.scrollIntoView({ block: 'start' }))
  }
  const err = (k: keyof typeof errs) => tried && errs[k] ? <p className="mt-1 text-sm font-semibold text-clay" role="alert">{errs[k]}</p> : null

  return (
    <>
      <PageHeader eyebrow="Plan" title="Goal Getter">Pick something you want. Get the amount to set aside each month and week, then watch the bar fill up.</PageHeader>
      <div className="container-dd grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
        <form id="goal-form" className="card min-w-0 scroll-mt-24 space-y-4 p-5 sm:p-7 lg:self-start" onSubmit={submit} noValidate aria-label="Goal details">
          <h2 className="text-2xl">{d.id ? 'Edit goal' : 'New goal'}</h2>
          {!d.id && (
            <div>
              <p className="field-label">Start from an example</p>
              <div className="grid grid-cols-2 gap-2">
                {EXAMPLES.map(x => (
                  <button key={x.icon} type="button" aria-pressed={d.icon === x.icon} onClick={() => setD({ id: null, icon: x.icon, name: x.name, target: String(x.target), saved: '', date: addMonths(today, x.months) })}
                    className="flex min-h-14 items-center gap-2 rounded-2xl bg-white/60 p-2 text-left text-[15px] font-bold leading-tight ring-2 ring-beige transition hover:ring-forest aria-pressed:bg-forest/10 aria-pressed:ring-forest">
                    <TopicIcon slug={x.icon} className="h-9 w-9 shrink-0" />{x.name}
                  </button>
                ))}
              </div>
              <p className="mt-2 text-sm text-taupe">Example prices are made up. Change them to match yours.</p>
            </div>
          )}
          <div>
            <label htmlFor="g-name" className="field-label">What are you saving for?</label>
            <input id="g-name" className="field" maxLength={40} placeholder="e.g. New laptop" autoComplete="off" value={d.name} onChange={e => setD({ ...d, name: e.target.value })} />
          </div>
          <div><MoneyField id="g-target" label="Target amount" value={d.target} onChange={v => setD({ ...d, target: v })} />{err('target')}</div>
          <div><MoneyField id="g-saved" label="Already saved" value={d.saved} onChange={v => setD({ ...d, saved: v })} />{err('saved')}</div>
          <div>
            <label htmlFor="g-date" className="field-label">Target date</label>
            <input id="g-date" type="date" className="field min-w-0 appearance-none" min={addMonths(today, 0)} value={d.date} onChange={e => setD({ ...d, date: e.target.value })} aria-invalid={tried && Boolean(errs.date)} />
            {err('date')}
          </div>
          {preview?.status === 'active' && <p className="rounded-2xl bg-forest/10 p-4" aria-live="polite">Set aside <strong className="text-forest">{rm(preview.monthly)} a month</strong>, or {rm(preview.weekly)} a week.</p>}
          <div className="flex flex-wrap gap-2">
            <button className="btn-primary flex-1">{d.id ? 'Save changes' : 'Add this goal'}</button>
            {d.id && <button type="button" className="btn-ghost" onClick={() => setD(blank())}>Cancel</button>}
          </div>
          {goals.length >= 20 && !d.id && <p className="text-sm text-taupe">Only the first 20 goals are kept.</p>}
        </form>

        <section id="my-goals" aria-labelledby="my-goals-h" className="min-w-0 scroll-mt-24 space-y-4">
          <h2 id="my-goals-h" className="text-3xl">My goals</h2>
          {goals.length === 0 ? (
            <div className="card p-8 text-center"><TopicIcon slug="goals" className="mx-auto h-20 w-20" /><p className="mt-3 text-xl font-extrabold">Nothing here yet</p><p className="mt-1 text-taupe">Try an example, change the numbers, and it’ll show up here.</p></div>
          ) : (
            <ul className="space-y-4">{goals.map(g => <GoalCard key={g.id} g={g} today={today}
              update={patch => setGoals(gs => gs.map(x => (x.id === g.id ? { ...x, ...patch } : x)))}
              edit={() => { setD({ id: g.id, icon: g.icon, name: g.name, target: String(g.target), saved: String(g.saved), date: g.date }); focusForm() }}
              remove={() => { setGoals(gs => gs.filter(x => x.id !== g.id)); if (d.id === g.id) setD(blank()) }} />)}</ul>
          )}
          <DeviceNote what="Your goal list" saved={saved}>{goals.length > 0 && <ConfirmButton className="btn-ghost bg-paper" confirm="Tap again to delete all goals" onConfirm={() => setGoals([])}>Delete all my goals</ConfirmButton>}</DeviceNote>
          <Disclaimer>This is a planner, not an account: it doesn’t hold or move any money. Amounts are rounded up to the next sen and don’t include interest or price changes. New to saving? Read <Link className="font-bold underline" to="/decode/emergency-funds">Emergency funds</Link> first.</Disclaimer>
        </section>
      </div>
    </>
  )
}
