import { useState } from 'react'
import { Link } from 'react-router-dom'
import { QUIZ } from '../data/quiz'
import { topicBySlug } from '../data/topics'
import { useLocalState } from '../lib/storage'
import { track } from '../lib/analytics'
import { Disclaimer, PageHeader, usePageTitle } from '../components/ui'
import { scrollBehavior } from '../lib/motion'
import { TopicIcon } from '../components/TopicIcon'
import { Feedback } from '../components/Feedback'

interface QuizState { started: boolean; index: number; answers: (number | null)[]; finished: boolean; version: number }
const VERSION = QUIZ.length
const fresh = (): QuizState => ({ started: false, index: 0, answers: QUIZ.map(() => null), finished: false, version: VERSION })

function verdict(p: number) {
  if (p >= .9) return { title: 'Money Decoder', msg: 'You really know your stuff. Share this with a friend who needs it!' }
  if (p >= .7) return { title: 'Smart Spender', msg: 'Solid instincts. A few topics are worth a second look.' }
  if (p >= .4) return { title: 'Learning Fast', msg: 'Good start! The explanations and topic pages will level you up quickly.' }
  return { title: 'Fresh Start', msg: 'Everyone starts somewhere. Explore the topics and try again. You’ll be surprised how fast it clicks.' }
}

export default function Quiz() {
  usePageTitle('Money IQ')
  const [stored, setS] = useLocalState<QuizState>('quiz', fresh())
  const s = stored.version === VERSION && stored.answers?.length === QUIZ.length ? stored : fresh()
  const [shareMsg, setShareMsg] = useState('')
  const q = QUIZ[s.index]
  const picked = s.answers[s.index]
  const score = s.answers.reduce<number>((a, x, k) => a + (x === QUIZ[k].answer ? 1 : 0), 0)
  const answered = s.answers.filter(x => x !== null).length

  const start = () => { setS({ ...fresh(), started: true }); track('quiz_start', { total: QUIZ.length }) }
  const choose = (k: number) => {
    if (picked !== null) return
    const answers = [...s.answers]; answers[s.index] = k
    setS({ ...s, answers })
  }
  const next = () => {
    if (s.index < QUIZ.length - 1) { setS({ ...s, index: s.index + 1 }); window.scrollTo({ top: 0, behavior: scrollBehavior() }); return }
    setS({ ...s, finished: true })
    track('quiz_complete', { score: Math.round((score / QUIZ.length) * 100), total: QUIZ.length })
  }
  async function share() {
    const text = `I scored ${score}/${QUIZ.length} on the Duit Decoded Money IQ Quiz. Think you can beat me?`
    const url = `${location.origin}${import.meta.env.BASE_URL}quiz`
    try {
      if (navigator.share) { await navigator.share({ title: 'Duit Decoded Money IQ Quiz', text, url }); setShareMsg('Thanks for sharing!') }
      else { await navigator.clipboard.writeText(`${text} ${url}`); setShareMsg('Copied! Paste it anywhere.') }
    } catch (e) {
      if ((e as Error)?.name !== 'AbortError') setShareMsg('Couldn’t share automatically. Copy the link from your address bar.')
    }
  }

  if (!s.started) {
    return (
      <>
        <PageHeader eyebrow="Money IQ" title="Think you know your money?">
          {QUIZ.length} questions across budgeting, savings, EPF, credit cards, BNPL, scams, subscriptions and instalments. One at a time, with the “why” after every answer.
        </PageHeader>
        <div className="container-dd">
          <div className="deep grid items-center gap-7 rounded-[2rem] p-6 sm:grid-cols-[auto_minmax(0,1fr)] sm:p-10 lg:grid-cols-[auto_minmax(0,1fr)_auto] lg:gap-12 lg:px-14 lg:py-16">
            <TopicIcon slug="quiz" className="h-24 w-24 rounded-[1.75rem] bg-cream p-4 sm:h-32 sm:w-32 lg:h-44 lg:w-44 lg:p-7" />
            <ul className="flex flex-wrap gap-2.5">{[...new Set(QUIZ.map(x => x.category))].map(c => <li key={c} className="chip sm:px-4 sm:py-1.5 sm:text-base">{c}</li>)}</ul>
            <div className="flex flex-wrap gap-3 sm:max-lg:col-start-2 lg:flex-col">
              {answered > 0 && <button className="btn-line" onClick={() => setS({ ...s, started: true })}>Resume ({answered}/{QUIZ.length})</button>}
              <button className="btn-light text-lg" onClick={start}>{answered > 0 ? 'Start over' : 'Start the quiz'}</button>
            </div>
          </div>
          <p className="mt-4 text-sm text-taupe">Your progress is saved on this device. Only an anonymous score is recorded when you finish.</p>
        </div>
      </>
    )
  }

  if (s.finished) {
    const v = verdict(score / QUIZ.length)
    const missed = QUIZ.filter((x, k) => s.answers[k] !== x.answer)
    const missedTopics = [...new Set(missed.map(m => m.topic).filter(Boolean))].map(t => topicBySlug(t)!).slice(0, 4)
    return (
      <div className="container-dd page-top">
        <div className="card overflow-hidden">
          <div className="deep px-6 py-12 text-center text-cream sm:px-12">
            <p className="eyebrow-light">Your Money IQ</p>
            <p className="mt-4 figure text-8xl sm:text-9xl" aria-live="polite">{score}<span className="text-cream/60">/{QUIZ.length}</span></p>
            <h1 className="mt-4 text-5xl text-cream">{v.title}</h1>
            <p className="mx-auto mt-3 max-w-lg text-lg text-cream/80">{v.msg}</p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <button className="btn-light" onClick={share}>Share my result</button>
              <button className="btn-line" onClick={start}>Restart quiz</button>
            </div>
            {shareMsg && <p className="mt-3 text-sm text-cream/80" role="status">{shareMsg}</p>}
          </div>
          <div className="border-b border-beige/60 p-6 text-left sm:p-10">
            <h2 className="text-3xl">Your score by topic</h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {[...new Set(QUIZ.map(x => x.category))].map(c => {
                const qs = QUIZ.map((x, k) => [x, k] as const).filter(([x]) => x.category === c)
                const right = qs.filter(([x, k]) => s.answers[k] === x.answer).length
                return (
                  <li key={c}>
                    <div className="flex justify-between text-[15px] font-semibold"><span>{c}</span><span className="tabular-nums">{right}/{qs.length}</span></div>
                    <div className="mt-1 h-2.5 track"><div className={`h-full ${right === qs.length ? 'fill' : right === 0 ? 'fill-clay' : 'fill-gold'}`} style={{ width: `${(right / qs.length) * 100}%` }} /></div>
                  </li>
                )
              })}
            </ul>
          </div>
          {missedTopics.length > 0 && (
            <div className="p-6 sm:p-10">
              <h2 className="text-3xl">Worth a quick read</h2>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {missedTopics.map(t => <li key={t.slug}><Link to={`/decode/${t.slug}`} className="block tile-warm p-4 font-bold text-forest card-link">{t.title} →</Link></li>)}
              </ul>
            </div>
          )}
        </div>
        <nav aria-label="Put it into practice" className="mt-6 grid gap-3 sm:grid-cols-3">
          {[['/multiverse', 'See it play out', 'Money Multiverse'], ['/challenges', 'Try it for real', 'Challenges'], ['/dashboard', 'Use your own numbers', 'My Money Dashboard']].map(([to, a, b]) => <Link key={to} to={to} className="card card-link p-5 "><span className="block text-taupe">{a}</span><span className="block font-extrabold text-forest">{b} →</span></Link>)}
        </nav>
        <section className="mt-6" aria-label="Feedback"><Feedback page="quiz" /></section>
      </div>
    )
  }

  const correct = picked !== null && picked === q.answer
  const topic = topicBySlug(q.topic)
  return (
    <div className="container-dd max-w-4xl pt-7 sm:pt-10">
      <div className="flex items-center justify-between text-sm font-bold text-taupe">
        <span>Question {s.index + 1} of {QUIZ.length}</span><span className="chip">{q.category}</span>
      </div>
      <div className="mt-3 h-2.5 track" role="progressbar" aria-valuemin={0} aria-valuemax={QUIZ.length} aria-valuenow={s.index + (picked !== null ? 1 : 0)} aria-label="Quiz progress">
        <div className="h-full fill" style={{ width: `${((s.index + (picked !== null ? 1 : 0)) / QUIZ.length) * 100}%` }} />
      </div>

      <div key={q.id} className="card mt-6 p-5 sm:p-10 slide-next">
        <h1 className="text-3xl sm:text-4xl">{q.question}</h1>
        <fieldset className="mt-6">
          <legend className="sr-only">Choose an answer</legend>
          <div className="grid gap-3">
            {q.options.map((o, k) => {
              const isAns = k === q.answer, isPick = k === picked
              const style = picked === null ? ''
                : isAns ? 'is-right' : isPick ? 'is-wrong' : 'is-dim text-taupe'
              return (
                <button key={k} type="button" disabled={picked !== null} onClick={() => choose(k)} aria-pressed={isPick}
                  className={`option sm:text-lg ${style}`}>
                  <span className={`badge ${picked !== null && isAns ? 'badge-on' : picked !== null && isPick ? 'badge-clay' : ''}`} aria-hidden="true">{picked !== null && isAns ? '✓' : picked !== null && isPick ? '✕' : String.fromCharCode(65 + k)}</span>
                  {o}
                </button>
              )
            })}
          </div>
        </fieldset>

        {picked !== null && (
          <div className={`mt-6 p-5 animate-rise ${correct ? 'tile-green' : 'tile-clay'}`} role="status">
            <p className={`text-xl font-extrabold ${correct ? 'text-forest' : 'text-clay'}`}>{correct ? 'Correct! 🎉' : 'Not quite.'}</p>
            {!correct && <p className="mt-1 font-semibold">The answer is: {q.options[q.answer]}</p>}
            <p className="mt-2 text-[17px]">{q.explanation}</p>
            {topic && <Link to={`/decode/${topic.slug}`} className="mt-3 inline-block font-bold text-forest hover:underline">Learn more: {topic.title} →</Link>}
          </div>
        )}

        <div className="mt-8 flex items-center justify-between gap-3">
          <button type="button" className="btn-ghost" onClick={() => setS({ ...s, started: false })}>Pause</button>
          <button type="button" className="btn-primary" disabled={picked === null} onClick={next}>{s.index < QUIZ.length - 1 ? 'Next question →' : 'See my score'}</button>
        </div>
      </div>
      <Disclaimer className="mt-6">Educational quiz only, not financial advice. Rules and rates can change. Check official sources.</Disclaimer>
    </div>
  )
}
