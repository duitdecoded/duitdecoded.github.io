import { useMemo, type ReactNode } from 'react'
import type { Article, Section } from '../data/articles/types'
import type { Decide, Lesson } from '../data/lessons/types'
import type { Reading } from '../data/reading'
import { SCENARIOS } from '../data/scenarios'
import type { Topic } from '../data/topics'
import { partTexts, placeSections } from '../lib/lesson'
import { CardIcon } from './CardIcon'
import { Bullets, Compare, Facts, Figures, Folds, Hook, KnowledgeCheck, Ledger, SpotIt, Steps, TryIt, WhatWouldYouDo } from './Learn'
import { Paras, Rich, WordList, Words } from './Rich'
import { Disclaimer } from './ui'

/**
 * The four parts of a guide: Learn, See it, Use it, Check. Short guides and long articles share them.
 * Every word of both is still here: what isn't shown at once opens with a tap, and `npm test` checks that no section is left out.
 */
export interface Guide { t: Topic; r: Reading; l: Lesson; a?: Article }

const Block = ({ title, children }: { title: string; children: ReactNode }) => <section><h2 className="text-3xl sm:text-4xl">{title}</h2>{children}</section>

const SectionBody = ({ s, steps }: { s: Section; steps?: boolean }) => (
  <>
    {s.p && <Paras items={s.p} className="mt-3" />}
    {s.list && (steps ? <Steps items={s.list.map(x => x.replace(/^\*\*\d+\. /, '**'))} /> : <Bullets items={s.list} />)}
    {s.table && <Compare {...s.table} />}
    {s.after && <Paras items={s.after} />}
  </>
)
const Open = ({ sections, r }: { sections: Section[]; r: Reading }) => sections.map(s => <Block key={s.h} title={s.h}><SectionBody s={s} steps={s.h === r.stepsFrom} /></Block>)
const More = ({ title = 'Want more detail?', rows }: { title?: string; rows: { title: string; body: ReactNode }[] }) => rows.length > 0 && <Block title={title}><Folds rows={rows} /></Block>
const fold = (sections: Section[]) => sections.map(s => ({ title: s.h, body: <SectionBody s={s} /> }))

function LearnPart({ t, r, l, a }: Guide) {
  const here = a && placeSections(a, r, l)[0]
  return (
    <>
      <div className="space-y-5">
        {a ? a.intro.map(x => <Hook key={x} small={l.hook} text={x} />) : <Hook small={l.hook} text={t.intro} />}
        {a && <p className="lead max-w-2xl text-lg text-taupe">{t.intro}</p>}
      </div>
      <Block title="The simple explanation"><Paras mark items={r.simple} /><p className="mt-3 text-sm text-taupe">Tap any underlined word to see what it means.</p></Block>
      <Block title="Key things to know"><Facts items={r.cards} /></Block>
      {r.steps && <Block title={r.steps.title}><Steps items={r.steps.items} /></Block>}
      {here && <><Open sections={here.open} r={r} /><More rows={fold(here.fold)} /></>}
    </>
  )
}

function Example({ title, lines, note, figures, inside }: { title: string; lines: string[]; note: string; figures?: [string, string][]; inside?: boolean }) {
  return (
    <section>
      {!inside && <><p className="eyebrow">Real-life example</p><h2 className="mt-1 text-3xl sm:text-4xl">{title}</h2></>}
      {figures && <Figures items={figures} />}
      <Ledger lines={lines} />
      <p className="mt-2 max-w-2xl text-[15px] text-taupe"><strong className="font-bold text-clay">Illustrative example, not a guaranteed result.</strong> <Rich text={note.replace(/^Illustrative example\. /, '')} /></p>
    </section>
  )
}

function SeePart({ t, r, l, a }: Guide) {
  const here = a && placeSections(a, r, l)[1]
  const [first, ...more] = a ? a.examples : t.load ? [] : [t.example]
  return (
    <>
      {l.try && <TryIt t={l.try} id={t.slug} />}
      {l.spot && <SpotIt s={l.spot} />}
      <Example {...first} figures={r.figures} />
      {here && <><Open sections={here.open} r={r} /><More rows={[...fold(here.fold), ...more.map(e => ({ title: e.title, body: <Example {...e} inside /> }))]} /></>}
    </>
  )
}

/** A new decision, or one of the stories from What Would You Do? */
function decision(d: Decide | string): Decide {
  if (typeof d !== 'string') return d
  const s = SCENARIOS.find(x => x.id === d)!
  return { setup: s.setup, take: s.takeaway, options: s.options.map(o => (o.best ? [o.label, o.outcome, true] : [o.label, o.outcome])) }
}

function UsePart({ t, r, l, a }: Guide) {
  const here = a && placeSections(a, r, l)[2]
  const short = t.load ? null : t
  return (
    <>
      <Block title="What this means for you">
        {a && <Paras items={a.why} className="mt-3" />}
        <Facts items={[['date', 'When you’ll meet this', l.you.when], ['warning', 'What to watch for', l.you.watch], ['yes', 'What to do next', l.you.next]]} />
      </Block>
      <Block title="What would you do?"><WhatWouldYouDo d={decision(l.decide)} /></Block>
      <div className="max-w-2xl space-y-3">
        <section className="tile-gold p-5 sm:p-7">
          <h2 className="flex items-center gap-3 text-2xl sm:text-3xl"><CardIcon name="warning" className="h-9 w-9" />Important things to remember</h2>
          <Bullets mark="plain" items={short ? short.remember : r.important ?? []} />
        </section>
        {t.extraDisclaimer && <Disclaimer>{t.extraDisclaimer}</Disclaimer>}
      </div>
      {here && <Open sections={here.open} r={r} />}
      {short && <Block title="Common mistakes"><Bullets mark="warn" items={short.mistakes} /></Block>}
      {a && here && (
        <>
          <Block title="Myth or truth?"><Folds rows={a.mistakes.map(([myth, fact]) => ({ title: myth, body: <p className="text-[17px]"><Rich text={fact} /></p> }))} /></Block>
          <More rows={[...fold(here.fold), { title: 'Practical tips', body: <Bullets items={a.tips} className="" /> }]} />
          <More title="Questions people ask" rows={a.faqs.map(f => ({ title: f.q, body: <p className="text-[17px]"><Rich text={f.a} /></p> }))} />
          {a.limits.length > 0 && <section className="max-w-2xl border-t border-beige pt-4"><h3 className="text-lg">What we could not confirm</h3><Bullets mark="plain" items={a.limits} className="mt-2" /></section>}
        </>
      )}
    </>
  )
}

function CheckPart({ r, l, a, onDone }: Guide & { onDone: (right: number, of: number) => void }) {
  return (
    <>
      <KnowledgeCheck questions={[{ ...r.check, notes: l.notes }, ...l.checks]} onDone={onDone} />
      <section className="deep max-w-2xl rounded-3xl p-5 sm:p-7">
        <h2 className="text-3xl">Quick recap</h2>
        <ul className="recap mt-4 space-y-3 text-[17px]">{(a ? a.takeaways : r.recap ?? []).map(x => <li key={x} className="flex gap-3"><span className="mt-0.5 badge badge-gold h-6 w-6 text-sm" aria-hidden="true">✓</span><span className="min-w-0"><Rich text={x} /></span></li>)}</ul>
      </section>
      <Block title="Words to remember"><WordList ids={l.terms} /></Block>
      <section className="max-w-2xl border-l-4 border-gold pl-4 sm:pl-5"><h2 className="font-sans text-base font-bold tracking-normal text-forest">One thing to do today</h2><p className="mt-1 text-lg font-semibold text-forest-dark sm:text-xl">{l.action}</p></section>
    </>
  )
}

export function LessonPart({ part, onDone, ...g }: Guide & { part: number; onDone: (right: number, of: number) => void }) {
  const { t, r, l, a } = g
  const texts = useMemo(() => partTexts(t, r, l, a)[part] ?? [], [t, r, l, a, part])
  if (part === 3) return <CheckPart {...g} onDone={onDone} />
  return <Words ids={l.terms} texts={texts}>{part === 0 ? <LearnPart {...g} /> : part === 1 ? <SeePart {...g} /> : <UsePart {...g} />}</Words>
}
