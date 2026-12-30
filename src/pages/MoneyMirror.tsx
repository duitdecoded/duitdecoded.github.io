import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { Emblem, Mirror, Orbs } from '../features/mirror/art'
import { CARD_H, CARD_W, cardAlt, cardFileName, drawCard, mirrorUrl } from '../features/mirror/card'
import { POINTS_PER_ANSWER, TOTAL_POINTS, noticed, resultOf } from '../features/mirror/engine'
import { ORDER, PERSONALITIES } from '../features/mirror/personalities'
import { QUESTIONS, type PersonalityId } from '../features/mirror/questions'
import { usePageTitle } from '../components/ui'
import { trackOnce } from '../lib/analytics'
import { scrollBehavior } from '../lib/motion'

const TOTAL = QUESTIONS.length
const calm = () => scrollBehavior() === 'auto' // the visitor prefers reduced motion
const list = (names: string[]) => names.length < 2 ? names.join('') : `${names.slice(0, -1).join(', ')} and ${names.at(-1)}`

function Intro({ start }: { start: () => void }) {
  return (
    <section className="glass animate-rise grid items-center gap-8 p-6 sm:p-10 lg:grid-cols-[1.35fr_1fr] lg:p-14">
      <div>
        <p className="font-bold text-forest">The Money Mirror</p>
        <h1 className="mt-3 text-[3.4rem] sm:text-7xl lg:text-[5.6rem]">What does your money say about you?</h1>
        <p className="mt-4 max-w-lg text-lg font-medium sm:text-xl">Your spending habits might reveal more than you think.</p>
        <button type="button" onClick={start} className="mm-btn mm-btn-main mt-7 w-full uppercase tracking-wide sm:w-auto">Discover my money personality</button>
        <ul className="mt-7 grid gap-x-6 gap-y-2 text-[15px] font-medium sm:grid-cols-2">
          {['Takes approximately 3 minutes.', 'No bank account connection required.', 'No financial information is shared publicly.', 'Results are educational and for entertainment.'].map(t => (
            <li key={t} className="flex gap-2.5"><svg viewBox="0 0 20 20" className="mt-0.5 h-5 w-5 shrink-0" fill="none" aria-hidden="true"><circle cx="10" cy="10" r="9" fill="#1c6e47" /><path d="M6 10.4l2.7 2.7L14 7.6" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>{t}</li>
          ))}
        </ul>
      </div>
      <Mirror className="mx-auto w-44 sm:w-64 lg:w-full lg:max-w-[20rem]">
        <div className="mm-reflection grid-cols-2 content-center gap-[6%] px-[13%] pt-[14%] blur-[3px]">{ORDER.map(id => <Emblem key={id} id={id} className="w-full" />)}</div>
      </Mirror>
    </section>
  )
}

function Quiz({ step, back, answers, choose, goBack, goNext, quit }: {
  step: number; back: boolean; answers: number[]; choose: (i: number) => void; goBack: () => void; goNext: () => void; quit: () => void
}) {
  const q = QUESTIONS[step], done = answers[step] !== undefined ? step + 1 : step
  return (
    <section className="glass mx-auto max-w-3xl overflow-hidden p-5 sm:p-9" aria-labelledby="mm-q">
      <div className="flex items-center gap-4">
        <Mirror className="w-11 shrink-0 sm:w-14"><div className="mm-reflection text-xl font-extrabold text-forest sm:text-2xl" style={{ filter: `blur(${((1 - done / TOTAL) * 7).toFixed(1)}px)` }}>?</div></Mirror>
        <div className="min-w-0 flex-1">
          <p className="flex flex-wrap justify-between gap-x-3 text-[15px] font-bold"><span className="text-forest">Question {step + 1} of {TOTAL}</span><span className="hidden text-taupe sm:inline">{q.tag}</span></p>
          <div className="mm-track mt-2" role="progressbar" aria-label="Questions answered" aria-valuemin={0} aria-valuemax={TOTAL} aria-valuenow={done}><div className="mm-fill" style={{ width: `${(done / TOTAL) * 100}%` }} /></div>
        </div>
      </div>
      <div key={q.id} className={back ? 'mm-prev' : 'mm-next'}>
        <h1 id="mm-q" tabIndex={-1} className="mt-7 text-[2.1rem] focus:outline-none sm:text-5xl">{q.text}</h1>
        <ul className="mt-6 grid gap-3">
          {q.options.map((o, i) => (
            <li key={o.label}><button type="button" className="mm-option" aria-pressed={answers[step] === i} onClick={() => choose(i)}>
              <span className="mm-letter" aria-hidden="true">{answers[step] === i ? '✓' : 'ABCD'[i]}</span>{o.label}
            </button></li>
          ))}
        </ul>
      </div>
      <div className="mt-6 flex flex-wrap items-center justify-between gap-2">
        <button type="button" className="mm-btn mm-btn-glass" onClick={step ? goBack : quit}>← Back</button>
        <button type="button" className="mm-btn mm-btn-main" disabled={answers[step] === undefined} onClick={goNext}>{step + 1 === TOTAL ? 'See my reflection' : 'Next →'}</button>
      </div>
      <p className="mt-4 text-balance text-center text-sm font-medium text-taupe">No right answers. Pick what you’d really do.</p>
    </section>
  )
}

function ShareCard({ id, retake }: { id: PersonalityId; retake: () => void }) {
  const [card, setCard] = useState<{ url: string; file: File } | null>(null)
  const [failed, setFailed] = useState(false)
  const [note, setNote] = useState('')
  const name = PERSONALITIES[id].name
  useEffect(() => {
    let url = '', gone = false
    drawCard(id).then(blob => {
      if (gone) return
      url = URL.createObjectURL(blob)
      setCard({ url, file: new File([blob], cardFileName(id), { type: 'image/png' }) })
    }).catch(() => { if (!gone) setFailed(true) })
    return () => { gone = true; if (url) URL.revokeObjectURL(url) }
  }, [id])

  const data = { title: 'Money Mirror | Duit Decoded', text: `My money personality is ${name}. What’s yours?` }
  const canImage = Boolean(card && navigator.canShare?.({ files: [card.file] }))
  const canShare = typeof navigator.share === 'function'
  const share = async () => {
    setNote('')
    try {
      if (canImage && card) await navigator.share({ files: [card.file], text: `${data.text} ${mirrorUrl}` })
      else await navigator.share({ ...data, url: mirrorUrl })
    } catch (e) {
      if ((e as Error).name !== 'AbortError') setNote('Sharing didn’t open. You can download the image instead.')
    }
  }
  const copy = async () => {
    try { await navigator.clipboard.writeText(`${data.text} ${mirrorUrl}`); setNote('Copied. Paste it anywhere.') } catch { setNote(`Couldn’t copy. The link is ${mirrorUrl}`) }
  }
  return (
    <section className="glass grid items-center gap-7 p-5 sm:p-9 md:grid-cols-[minmax(0,20rem)_1fr] md:gap-10" aria-labelledby="mm-share">
      <div className="mx-auto w-full max-w-xs">
        {card ? <img src={card.url} width={CARD_W} height={CARD_H} alt={cardAlt(id)} className="mm-clear h-auto w-full rounded-3xl shadow-[0_24px_50px_-24px_rgb(15_59_40/.55)]" />
          : <div className="glass-inner grid place-items-center p-6 text-center font-semibold" style={{ aspectRatio: `${CARD_W} / ${CARD_H}` }} role="status">{failed ? 'Your browser couldn’t draw the card. A screenshot of your result works too.' : 'Making your card…'}</div>}
      </div>
      <div>
        <h2 id="mm-share" className="text-5xl sm:text-6xl">Show your reflection</h2>
        <p className="mt-3 max-w-md font-medium">The card shows your personality and nothing else. Your answers and points stay on this page.</p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          {card && <a href={card.url} download={card.file.name} className="mm-btn mm-btn-main" onClick={() => setNote('Your image is downloading.')}>Download image</a>}
          {canShare ? <button type="button" className="mm-btn mm-btn-glass" onClick={share}>{canImage ? 'Share image' : 'Share link'}</button>
            : <button type="button" className="mm-btn mm-btn-glass" onClick={copy}>Copy text and link</button>}
          <button type="button" className="mm-btn mm-btn-glass" onClick={retake}>Retake</button>
        </div>
        <p className="mt-3 min-h-6 text-[15px] font-semibold text-forest" role="status">{note}</p>
        <p className="text-sm text-taupe">On a phone, you can also press and hold the picture to save it.</p>
      </div>
    </section>
  )
}

function Bullets({ title, items, mark }: { title: string; items: string[]; mark: 'tick' | 'dot' }) {
  return (
    <section className="glass p-6 sm:p-8">
      <h2 className="text-4xl">{title}</h2>
      <ul className="mt-5 space-y-4 font-medium">
        {items.map(t => <li key={t} className="flex gap-3"><span className={`mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full text-sm font-extrabold ${mark === 'tick' ? 'bg-forest text-white' : 'bg-gold text-forest-dark'}`} aria-hidden="true">{mark === 'tick' ? '✓' : '↗'}</span>{t}</li>)}
      </ul>
    </section>
  )
}

function Results({ answers, retake }: { answers: number[]; retake: () => void }) {
  const r = resultOf(answers), p = PERSONALITIES[r.primary]
  const others = list(r.close.map(id => PERSONALITIES[id].name))
  const ranked = [...ORDER].sort((a, b) => r.scores[b] - r.scores[a] || (a === r.primary ? -1 : b === r.primary ? 1 : 0))
  return (
    <div className="space-y-5 sm:space-y-6">
      <section className="glass grid items-center gap-7 p-6 sm:p-10 lg:grid-cols-[17rem_1fr] lg:gap-12 lg:p-12" aria-labelledby="mm-result">
        <Mirror className="mx-auto w-44 sm:w-56 lg:w-full"><div className="mm-reflection mm-clear pt-[8%]"><Emblem id={r.primary} className="w-[66%]" /></div></Mirror>
        <div className="animate-rise" style={{ animationDelay: '.1s' }}>
          <p className="font-bold text-forest">Your money personality</p>
          <h1 id="mm-result" tabIndex={-1} className="mt-2 text-[3.6rem] focus:outline-none sm:text-7xl lg:text-8xl">{p.name}</h1>
          <p className="mt-3 text-lg font-semibold text-forest-dark sm:text-xl">{p.short}</p>
          <p className="mt-3 max-w-2xl font-medium">{p.intro}</p>
          {r.close.length > 0 && (
            <p className="glass-inner mt-5 max-w-2xl p-4 font-medium"><strong className="text-forest-dark">You’re a bit of a mix.</strong> {r.tie ? `Your answers scored the same for more than one personality. ` : 'Your scores were very close. '}You also have habits from {others}. It’s normal to have a combination of money habits.</p>
          )}
        </div>
      </section>

      <div className="grid gap-5 sm:gap-6 lg:grid-cols-2">
        <section className="glass p-6 sm:p-8" aria-labelledby="mm-noticed">
          <h2 id="mm-noticed" className="text-4xl">What the mirror noticed</h2>
          <ul className="mt-5 space-y-3">{noticed(answers, r.primary).map(n => <li key={n} className="glass-inner p-4 font-medium">{n}</li>)}</ul>
        </section>
        <section className="glass p-6 sm:p-8" aria-labelledby="mm-mix">
          <h2 id="mm-mix" className="text-4xl">Your mix</h2>
          <dl className="mt-5 space-y-4">
            {ranked.map(id => (
              <div key={id}>
                <div className="flex justify-between gap-3 font-bold"><dt>{PERSONALITIES[id].name}</dt><dd className="tabular-nums">{r.scores[id]} of {TOTAL_POINTS}</dd></div>
                <dd className="mm-track mt-1.5" aria-hidden="true"><div className="mm-fill mm-grow" style={{ width: `${(r.scores[id] / TOTAL_POINTS) * 100}%`, opacity: id === r.primary ? 1 : 0.55 }} /></dd>
              </div>
            ))}
          </dl>
          <details className="mt-5">
            <summary className="flex min-h-11 cursor-pointer items-center font-bold text-forest underline underline-offset-4">How this was worked out</summary>
            <p className="mt-2 text-[15px]">Each answer gives {POINTS_PER_ANSWER} points to the personalities it sounds most like. The highest total is your result. Nothing is random: the same answers always give the same result.</p>
            <ol className="mt-3 space-y-3 text-[15px]">
              {QUESTIONS.map((q, i) => { const o = q.options[answers[i]]; return (
                <li key={q.id} className="border-t border-beige/70 pt-3"><span className="block text-taupe">{i + 1}. {q.text}</span><span className="block font-semibold">{o.label}</span><span className="block text-forest">{ORDER.filter(id => o.points[id]).map(id => `${PERSONALITIES[id].name} +${o.points[id]}`).join(', ')}</span></li>) })}
            </ol>
          </details>
        </section>
        <Bullets title="Three strengths" items={p.strengths} mark="tick" />
        <Bullets title="Three habits worth improving" items={p.habits} mark="dot" />
      </div>

      <section className="glass p-6 sm:p-10" aria-labelledby="mm-try">
        <h2 id="mm-try" className="text-4xl sm:text-5xl">Try this next month</h2>
        <ul className="mt-5 grid gap-3 md:grid-cols-3">{p.suggestions.map(t => <li key={t} className="glass-inner p-5 font-medium">{t}</li>)}</ul>
      </section>

      <section className="glass-dark grid gap-8 p-6 sm:p-10 lg:grid-cols-[1.5fr_1fr] lg:items-center" aria-labelledby="mm-goal">
        <div>
          <p className="font-bold text-gold">One goal for 2027</p>
          <h2 id="mm-goal" className="mt-2 text-4xl sm:text-6xl">{p.goal.title}</h2>
          <p className="mt-3 max-w-xl font-medium">{p.goal.text}</p>
        </div>
        <div className="rounded-3xl bg-white/10 p-6 ring-1 ring-white/25">
          <h3>Your next step</h3>
          <p className="mt-1 font-medium">{p.next.text}</p>
          <Link to={p.next.to} className="mm-btn mt-5 w-full bg-cream text-forest-dark hover:bg-gold">{p.next.label}</Link>
        </div>
      </section>

      <ShareCard id={r.primary} retake={retake} />
    </div>
  )
}

/** Answers live only in this component's memory: they are gone after a refresh, and are never saved or sent. */
export default function MoneyMirror() {
  usePageTitle('Money Mirror')
  const [stage, setStage] = useState<'intro' | 'quiz' | 'reveal' | 'result'>('intro')
  const [step, setStep] = useState(0)
  const [back, setBack] = useState(false)
  const [answers, setAnswers] = useState<number[]>([])
  const top = useRef<HTMLDivElement>(null)
  const timer = useRef(0)
  useEffect(() => () => clearTimeout(timer.current), [])

  // Move to the top of the card and announce the new heading (not on first load)
  const started = useRef(false)
  useEffect(() => {
    if (!started.current) return
    top.current?.scrollIntoView({ behavior: scrollBehavior(), block: 'start' })
    top.current?.querySelector<HTMLElement>('h1[tabindex]')?.focus({ preventScroll: true })
  }, [stage, step])

  const advance = () => {
    clearTimeout(timer.current)
    setBack(false)
    if (step + 1 < TOTAL) { setStep(step + 1); return }
    // Recorded once per visit as "tool used". No answers, points or personality are included.
    trackOnce('calc-done:money-mirror', 'calculator_complete', { tool: 'money-mirror' })
    if (calm()) { setStage('result'); return }
    setStage('reveal')
    timer.current = window.setTimeout(() => setStage('result'), 1100)
  }
  const choose = (i: number) => {
    clearTimeout(timer.current)
    setAnswers(a => { const n = [...a]; n[step] = i; return n })
    trackOnce('calc-int:money-mirror', 'calculator_interaction', { tool: 'money-mirror' })
    timer.current = window.setTimeout(advance, 420) // long enough to see the choice, or change it
  }
  const goBack = () => { clearTimeout(timer.current); setBack(true); setStep(s => Math.max(0, s - 1)) }
  const restart = (to: 'intro' | 'quiz') => { clearTimeout(timer.current); started.current = true; setAnswers([]); setStep(0); setBack(false); setStage(to) }

  return (
    <div className="mm -mb-20 pb-24 pt-6 sm:-mb-24 sm:pb-28 sm:pt-12">
      <Orbs />
      <div ref={top} className="container-dd scroll-mt-20">
        {stage === 'intro' && <Intro start={() => restart('quiz')} />}
        {stage === 'quiz' && <Quiz step={step} back={back} answers={answers} choose={choose} goBack={goBack} goNext={advance} quit={() => restart('intro')} />}
        {stage === 'reveal' && (
          <section className="glass mx-auto grid max-w-3xl place-items-center gap-6 px-6 py-14 text-center" role="status">
            <Mirror className="w-40"><div className="mm-reflection mm-clear text-7xl font-extrabold text-forest">?</div></Mirror>
            <p className="mm-display text-5xl">Wiping the mirror…</p>
          </section>
        )}
        {stage === 'result' && <Results answers={answers} retake={() => restart('quiz')} />}
        <p className="mx-auto mt-6 max-w-3xl text-center text-sm leading-relaxed text-taupe">
          For learning and a bit of fun. This isn’t a financial assessment, diagnosis or prediction, and it isn’t financial advice. Your answers stay on this device and disappear when you leave. <Link to="/privacy" className="font-bold underline">Privacy</Link> · <Link to="/about#help" className="font-bold underline">Where to get help</Link>
        </p>
      </div>
    </div>
  )
}
