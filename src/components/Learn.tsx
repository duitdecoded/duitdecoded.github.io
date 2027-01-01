import { useMemo, useState, type ReactNode } from 'react'
import type { CardIcon as IconName } from '../data/reading'
import type { Decide, Outcome, Question, Spot, Tone, Try, Values } from '../data/lessons/types'
import { leadIn } from '../lib/reading'
import { CardIcon } from './CardIcon'
import { Rich } from './Rich'
import { Fit } from './ui'

/**
 * The learning pieces every guide is made of. Most sit straight on the page, without a box:
 * only things you can use (the calculator, a message, a question) get a panel.
 */
const TONE: Record<Tone, string> = { forest: '#1c6e47', gold: '#ddb066', clay: '#a04e27', beige: '#cdbb96' }
const BODY = 'text-[17px] sm:text-lg'

/* ── Openings and facts ── */
/** The first sentence large, the rest under it. */
export function Hook({ small, text }: { small: string; text: string }) {
  const at = text.search(/(?<=[.!?][”’]?) (?=[A-Z“‘])/)
  const first = at < 0 ? text : text.slice(0, at), rest = at < 0 ? '' : text.slice(at + 1)
  return (
    <div className="max-w-2xl border-l-4 border-gold pl-4 sm:pl-5">
      <p className="eyebrow">{small}</p>
      <p className="figure mt-1.5 text-3xl text-forest-dark sm:text-4xl">{first}</p>
      {rest && <p className={`mt-2 ${BODY}`}>{rest}</p>}
    </div>
  )
}

/** Key facts as an open list: an icon, a short heading and a sentence or three. */
export const Facts = ({ items }: { items: [IconName, string, string][] }) => (
  <ul className="mt-3 max-w-2xl divide-y divide-beige/70">
    {items.map(([icon, title, text]) => (
      <li key={title} className="flex gap-4 py-4">
        <CardIcon name={icon} />
        <div className="min-w-0"><h3 className="text-lg">{title}</h3><p className="mt-0.5 text-[17px]"><Rich text={text} /></p></div>
      </li>
    ))}
  </ul>
)

/** Extra detail that opens with a click, straight on the page. */
export const Fold = ({ title, children }: { title: string; children: ReactNode }) => (
  <details className="fold border-b border-beige">
    <summary className="flex min-h-14 items-center justify-between gap-3 py-2 text-lg font-bold leading-snug text-forest-dark">
      {title}<svg width="18" height="18" viewBox="0 0 12 12" className="shrink-0 transition" fill="none" stroke="#1c6e47" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M2 4l4 4 4-4" /></svg>
    </summary>
    <div className="pb-5">{children}</div>
  </details>
)
export const Folds = ({ rows }: { rows: { title: string; body: ReactNode }[] }) => <div className="mt-4 max-w-2xl border-t border-beige">{rows.map(r => <Fold key={r.title} title={r.title}>{r.body}</Fold>)}</div>

/** A table on larger screens. On a phone each row has its name on top, so nothing scrolls sideways. */
export function Compare({ head, rows, note }: { head: string[]; rows: string[][]; note?: string }) {
  return (
    <div className="mt-5 max-w-2xl">
      <table className="w-full text-left max-sm:hidden">
        <thead><tr className="border-b-2 border-forest">{head.map(h => <th key={h} scope="col" className="py-2 pr-5 align-bottom text-[15px] font-bold text-forest-dark">{h}</th>)}</tr></thead>
        <tbody>{rows.map(r => <tr key={r[0]} className="border-b border-beige/70 align-top">{r.map((c, i) => i ? <td key={i} className="py-3 pr-5"><Rich text={c} /></td> : <th key={i} scope="row" className="py-3 pr-5 font-bold text-forest-dark"><Rich text={c} /></th>)}</tr>)}</tbody>
      </table>
      <ul className="border-t-2 border-forest sm:hidden">
        {rows.map(r => (
          <li key={r[0]} className="border-b border-beige/70 py-3">
            <p className="font-bold text-forest-dark"><Rich text={r[0]} /></p>
            <dl className="mt-1 grid gap-3" style={{ gridTemplateColumns: `repeat(${Math.min(2, r.length - 1)}, minmax(0, 1fr))` }}>{r.slice(1).map((c, i) => <div key={i}><dt className="text-sm font-semibold text-taupe">{head[i + 1]}</dt><dd className="text-[15px]"><Rich text={c} /></dd></div>)}</dl>
          </li>
        ))}
      </ul>
      {note && <p className="mt-3 text-sm text-taupe"><Rich text={note} /></p>}
    </div>
  )
}

/** Numbered steps joined by a line. A bold start ("**Net pay:** …") becomes the step's heading. */
export function Steps({ items }: { items: (string | [string, string])[] }) {
  return (
    <ol className="mt-5 max-w-2xl">
      {items.map((x, i) => {
        const [lead, text] = typeof x === 'string' ? leadIn(x) ?? [null, x] : x, last = i === items.length - 1
        return (
          <li key={i} className="flex gap-4">
            <span className="flex flex-col items-center" aria-hidden="true"><span className="badge badge-on">{i + 1}</span>{!last && <span className="my-1.5 min-h-3 w-0.5 flex-1 bg-beige" />}</span>
            <div className={`min-w-0 pt-1 ${last ? '' : 'pb-5'}`}>{lead && <h3 className="text-lg"><Rich text={lead} /></h3>}<p className={lead ? 'mt-0.5 text-[17px]' : BODY}><Rich text={text} /></p></div>
          </li>
        )
      })}
    </ol>
  )
}

const DOT = { plain: 'mt-2.5 h-2 w-2 rounded-full bg-taupe', dot: 'mt-2.5 h-2.5 w-2.5 rounded-full bg-gold' }
export const Bullets = ({ items, mark = 'dot', className = 'mt-4' }: { items: string[]; mark?: 'dot' | 'plain' | 'warn'; className?: string }) => (
  <ul className={`max-w-2xl space-y-3 text-[17px] ${className}`}>
    {items.map((x, i) => <li key={i} className="flex gap-3">{mark === 'warn' ? <span className="mt-0.5 badge badge-clay h-6 w-6 text-sm" aria-hidden="true">!</span> : <span className={`shrink-0 ${DOT[mark]}`} aria-hidden="true" />}<span className="min-w-0"><Rich text={x} /></span></li>)}
  </ul>
)

/* ── Examples ── */
/** The main numbers of an example, side by side. */
export const Figures = ({ items }: { items: [string, string][] }) => (
  <ul className="mt-4 flex max-w-2xl gap-2 sm:gap-3">{items.map(([amount, what]) => <li key={what} className="tile-green min-w-0 flex-1 px-3 py-3 sm:px-4"><Fit max={1.6} className="text-forest-dark">{amount}</Fit><p className="mt-1 text-[13px] font-semibold leading-snug text-taupe sm:text-[15px]">{what}</p></li>)}</ul>
)

/** A worked example. "Ticket price: RM600" becomes a line of a sum, and anything longer a numbered step. */
export function Ledger({ lines }: { lines: string[] }) {
  const sums = lines.map(x => /^([^:*]{2,48}): ((?=[^:]*\d)[^:]{1,20})$/.exec(x))
  return (
    <ul className="mt-3 max-w-2xl divide-y divide-beige/60">
      {lines.map((x, i) => {
        const sum = sums[i], lead = sum ? null : leadIn(x)
        if (sum) return <li key={x} className="flex items-baseline justify-between gap-4 py-2.5 text-[17px]"><span>{sum[1]}</span><span className="max-w-[58%] text-right font-bold tabular-nums text-forest-dark"><Rich text={sum[2]} /></span></li>
        return (
          <li key={x} className="flex gap-3 py-3 text-[17px]">
            <span className="badge h-7 w-7 text-sm" aria-hidden="true">{sums.slice(0, i + 1).filter(y => !y).length}</span>
            <div className="min-w-0">{lead && <p className="font-bold text-forest-dark"><Rich text={lead[0]} /></p>}<p><Rich text={lead ? lead[1] : x} /></p></div>
          </li>
        )
      })}
    </ul>
  )
}

/* ── See it: a picture that answers to the numbers ── */
function Picture({ o }: { o: Outcome }) {
  const most = Math.max(...o.parts.map(p => p.value), .01), all = o.parts.reduce((a, p) => a + p.value, 0) || 1
  if (o.shape === 'columns') return (
    <div className="mt-5" aria-hidden="true">
      <div className="flex h-36 items-end gap-2 border-b border-beige sm:gap-3">
        {/* With many columns there is only room to name the first and the last. */}
        {o.parts.map((p, i) => <div key={p.label} className="flex h-full min-w-0 flex-1 flex-col items-center justify-end">{p.text && (o.parts.length <= 4 || i === 0 || i === o.parts.length - 1) && <span className="-mx-6 whitespace-nowrap text-[13px] font-bold text-forest-dark">{p.text}</span>}<span className="mt-1 w-full max-w-14 rounded-t transition-all duration-300" style={{ height: `${Math.max(2, (p.value / most) * 78)}%`, background: TONE[p.tone] }} /></div>)}
      </div>
      <div className="mt-1.5 flex gap-2 sm:gap-3">{o.parts.map(p => <span key={p.label} className="min-w-0 flex-1 text-center text-[13px] text-taupe">{p.label}</span>)}</div>
    </div>
  )
  if (o.shape === 'split') return (
    <div className="mt-5" aria-hidden="true">
      <div className="flex h-8 gap-0.5 overflow-hidden rounded-lg">{o.parts.filter(p => p.value > 0).map(p => <span key={p.label} className="transition-all duration-300" style={{ flexGrow: p.value / all, flexBasis: 0, background: TONE[p.tone] }} />)}</div>
      <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5">{o.parts.map(p => <li key={p.label} className="flex items-center gap-2 text-[15px]"><span className="h-2.5 w-2.5 rounded-sm" style={{ background: TONE[p.tone] }} />{p.label} <strong className="font-bold">{p.text}</strong></li>)}</ul>
    </div>
  )
  return (
    <ul className="mt-5 space-y-3" aria-hidden="true">
      {o.parts.map(p => <li key={p.label}><p className="flex items-baseline justify-between gap-3 text-[15px]"><span>{p.label}</span><strong className="font-bold text-forest-dark">{p.text}</strong></p><span className="mt-1 block h-3.5 rounded-sm transition-all duration-300" style={{ width: `${Math.max(1, (p.value / most) * 100)}%`, background: TONE[p.tone] }} /></li>)}
    </ul>
  )
}

const amount = (v: number, unit = '') => unit === 'RM' || unit === 'S$' ? `${unit}${v.toLocaleString('en-MY')}` : unit === '%' ? `${v}%` : `${v.toLocaleString('en-MY')}${unit ? ` ${v === 1 ? unit.replace(/s$/, '') : unit}` : ''}`

/** Change an example value and watch the answer, the picture and the working change with it. Nothing is saved. */
export function TryIt({ t, id }: { t: Try; id: string }) {
  const first = useMemo(() => Object.fromEntries(t.inputs.map(i => [i.key, i.start])) as Values, [t])
  const [v, setV] = useState(first)
  const o = t.run(v)
  const set = (key: string, n: number) => setV(s => ({ ...s, [key]: n }))
  const chips = t.inputs.filter(i => i.chip), sliders = t.inputs.filter(i => !i.chip)
  return (
    <section className="card max-w-2xl p-5 sm:p-7" aria-labelledby={`${id}-try`}>
      <h2 id={`${id}-try`} className="text-3xl">{t.title}</h2>
      <p className="mt-1 text-taupe">{t.lead}</p>
      <div className="mt-4 flex items-end gap-3">
        <div className="min-w-0 max-w-[62%]" style={{ width: `${o.big[0].length * 1.55}rem` }}><Fit max={2.6} className="text-forest">{o.big[0]}</Fit></div>
        <p className="flex-1 pb-1 text-[15px] font-semibold leading-snug text-taupe">{o.big[1]}</p>
      </div>
      <Picture o={o} />
      {chips.length > 0 && <div className="mt-5 flex flex-wrap gap-2">{chips.map(i => <button key={i.key} type="button" className="chip-btn" aria-pressed={v[i.key] === 1} onClick={() => set(i.key, v[i.key] ? 0 : 1)}>{i.label}</button>)}</div>}
      <div className="mt-5 space-y-1">
        {sliders.map(i => (
          <div key={i.key}>
            <label htmlFor={`${id}-${i.key}`} className="flex items-baseline justify-between gap-3 font-semibold">{i.label}<span className="font-bold text-forest">{amount(v[i.key], i.unit)}</span></label>
            <input id={`${id}-${i.key}`} type="range" className="h-11 w-full" min={i.min ?? 0} max={i.max} step={i.step ?? 1} value={v[i.key]} aria-valuetext={amount(v[i.key], i.unit)} onChange={e => set(i.key, Number(e.target.value))} />
          </div>
        ))}
      </div>
      <div className="mt-3 border-t border-beige/70 pt-4">
        <h3 className="text-base">How it adds up</h3>
        {o.sum.map(x => <p key={x} className="mt-1 text-[15px] tabular-nums">{x}</p>)}
        <p className="mt-3 font-semibold text-forest-dark" aria-live="polite">{o.say}</p>
        <p className="mt-2 text-sm text-taupe">{t.note}</p>
        {t.inputs.some(i => v[i.key] !== i.start) && <button type="button" className="btn-ghost mt-3" onClick={() => setV(first)}>Start over</button>}
      </div>
    </section>
  )
}

/** A made-up message with warning signs to find. */
export function SpotIt({ s }: { s: Spot }) {
  const [seen, setSeen] = useState<number[]>([])
  const signs = s.lines.filter(l => l[1]).length, found = seen.filter(i => s.lines[i][1]).length
  return (
    <section className="card max-w-2xl p-5 sm:p-7" aria-labelledby="spot-h">
      <h2 id="spot-h" className="text-3xl">{s.title}</h2>
      <p className="mt-1 text-taupe">A made-up message. Tap each part that worries you.</p>
      <p className="mt-4 text-sm font-bold text-taupe">{s.from}</p>
      <ul className="mt-2 space-y-2">
        {s.lines.map(([text, why], i) => {
          const open = seen.includes(i)
          return (
            <li key={text}>
              <button type="button" aria-expanded={open} onClick={() => { if (!open) setSeen([...seen, i]) }} className={`block min-h-11 w-full px-4 py-3 text-left ${open ? (why ? 'tile-clay' : 'tile') : 'tile-warm cursor-pointer transition hover:brightness-95'}`}>
                {text}
                {open && <span className={`mt-1.5 block text-[15px] font-semibold ${why ? 'text-clay' : 'text-taupe'}`}>{why ? `⚑ ${why}` : 'Not a warning sign on its own.'}</span>}
              </button>
            </li>
          )
        })}
      </ul>
      <p className="mt-4 font-bold text-forest-dark" aria-live="polite">{found} of {signs} warning signs found</p>
      {found === signs ? <p className="mt-1">{s.after}</p> : <button type="button" className="btn-ghost mt-3" onClick={() => setSeen(s.lines.map((_, i) => i))}>Show me all of them</button>}
    </section>
  )
}

/* ── Use it ── */
/** A real-life decision. Every choice shows what could happen, and the others can still be opened. */
export function WhatWouldYouDo({ d }: { d: Decide }) {
  const [seen, setSeen] = useState<number[]>([])
  return (
    <div className="max-w-2xl">
      <p className={`mt-3 ${BODY}`}>{d.setup}</p>
      <ul className="mt-4 space-y-3">
        {d.options.map(([label, outcome, best], i) => {
          const open = seen.includes(i)
          return (
            <li key={label}>
              <button type="button" aria-expanded={open} className={`option ${open ? (best ? 'is-right' : 'is-wrong') : ''}`} onClick={() => { if (!open) setSeen([...seen, i]) }}>
                <span className={`badge ${open ? (best ? 'badge-on' : 'badge-clay') : ''}`} aria-hidden="true">{open ? (best ? '✓' : '!') : String.fromCharCode(65 + i)}</span>{label}
              </button>
              <div aria-live="polite">{open && <p className="animate-rise px-4 pb-1 pt-2.5 text-[17px]">{outcome}</p>}</div>
            </li>
          )
        })}
      </ul>
      {seen.length > 0 && <p className="mt-4 font-semibold text-forest-dark" aria-live="polite">{seen.length < d.options.length ? 'Curious? Tap the other choices too.' : d.take}</p>}
    </div>
  )
}

/* ── Check ── */
/** One question at a time. A wrong answer says why it's wrong, then why the right one is right. */
export function KnowledgeCheck({ questions, onDone }: { questions: Question[]; onDone: (right: number, of: number) => void }) {
  const [at, setAt] = useState(0)
  const [picks, setPicks] = useState<number[]>([])
  const q = questions[at]
  const right = picks.filter((p, i) => p === questions[i].answer).length
  if (!q) return (
    <div className="tile-green max-w-2xl p-5 sm:p-7" role="status">
      <h2 className="text-3xl">{right} of {questions.length} right first time</h2>
      <p className="mt-1">{right === questions.length ? 'You’ve got this. The recap below is there whenever you need it.' : 'The ones you missed are the ones you’ll remember. Read the recap, then try again if you like.'}</p>
      <button type="button" className="btn-ghost mt-3" onClick={() => { setAt(0); setPicks([]) }}>Try again</button>
    </div>
  )
  const pick = picks[at], done = pick !== undefined, good = pick === q.answer
  const choose = (i: number) => {
    const next = [...picks, i]
    setPicks(next)
    if (next.length === questions.length) onDone(next.filter((p, k) => p === questions[k].answer).length, questions.length)
  }
  return (
    <section className="card max-w-2xl p-5 sm:p-7" aria-labelledby="check-q">
      <p className="text-sm font-bold text-forest">Question {at + 1} of {questions.length}</p>
      <h2 id="check-q" className="mt-2 font-sans text-xl font-bold leading-snug tracking-normal">{q.q}</h2>
      <ul className="mt-4 space-y-3">
        {q.options.map((o, i) => {
          const isAnswer = i === q.answer, isPick = i === pick
          return (
            <li key={`${at}${o}`}>
              <button type="button" disabled={done} aria-pressed={isPick} className={`option ${!done ? '' : isAnswer ? 'is-right' : isPick ? 'is-wrong' : 'is-dim'}`} onClick={() => choose(i)}>
                <span className={`badge ${done && isAnswer ? 'badge-on' : done && isPick ? 'badge-clay' : ''}`} aria-hidden="true">{done && isAnswer ? '✓' : done && isPick ? '✕' : String.fromCharCode(65 + i)}</span>{o}
              </button>
            </li>
          )
        })}
      </ul>
      <div aria-live="polite">
        {done && (
          <div className="animate-rise mt-4">
            <p className="font-bold text-forest-dark">{good ? 'Correct!' : 'Not quite.'}</p>
            {!good && q.notes[pick] && <p className="mt-1">{q.notes[pick]}</p>}
            <p className="mt-1">{!good && <strong className="font-bold">{q.options[q.answer]}. </strong>}{q.why}</p>
          </div>
        )}
      </div>
      {done && <button type="button" className="btn-primary mt-4 w-full sm:w-auto" onClick={() => setAt(at + 1)}>{at + 1 < questions.length ? 'Next question' : 'See how you did'}</button>}
    </section>
  )
}
