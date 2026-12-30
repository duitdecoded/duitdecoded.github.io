import { Fragment, type ReactNode } from 'react'
import type { Article } from '../data/articles/types'
import { SITE } from '../config'

/** Turns "text [1][2] and **bold**" into linked citation numbers and bold text. */
function Rich({ text }: { text: string }): ReactNode {
  return text.replace(/ +(?=\[\d+\])/g, '').split(/(\[\d+\]|\*\*[^*]+\*\*)/).map((x, i) => {
    const cite = /^\[(\d+)\]$/.exec(x)
    if (cite) return <a key={i} href={`#ref-${cite[1]}`} className="cite" aria-label={`Reference ${cite[1]}`}>[{cite[1]}]</a>
    if (x.startsWith('**')) return <strong key={i} className="font-bold text-ink">{x.slice(2, -2)}</strong>
    return <Fragment key={i}>{x}</Fragment>
  })
}
const Paras = ({ items }: { items: string[] }) => <div className="prose-dd mt-4 max-w-2xl text-lg">{items.map((p, i) => <p key={i}><Rich text={p} /></p>)}</div>
const Dots = ({ items }: { items: string[] }) => (
  <ul className="mt-4 max-w-2xl space-y-3 text-lg">
    {items.map((l, i) => <li key={i} className="flex gap-3"><span className="mt-2.5 h-2.5 w-2.5 shrink-0 rounded-full bg-gold" aria-hidden="true" /><span className="min-w-0"><Rich text={l} /></span></li>)}
  </ul>
)
const H2 = ({ id, children }: { id: string; children: ReactNode }) => <h2 id={id} className="text-3xl sm:text-4xl">{children}</h2>

export function ArticleView({ a }: { a: Article }) {
  return (
    <>
      <div className="prose-dd max-w-2xl text-lg">{a.intro.map((p, i) => <p key={i}><Rich text={p} /></p>)}</div>

      <section aria-labelledby="why" className="tile-green p-5 sm:p-8">
        <H2 id="why">Why this matters to you</H2>
        <Paras items={a.why} />
      </section>

      {a.sections.map((s, i) => (
        <section key={i} aria-labelledby={`part-${i + 1}`}>
          <H2 id={`part-${i + 1}`}>{s.h}</H2>
          {s.p && <Paras items={s.p} />}
          {s.list && <Dots items={s.list} />}
          {s.table && (
            <div className="card mt-5 max-w-2xl overflow-hidden">
              <div className="overflow-x-auto" tabIndex={0} role="region" aria-label={`Table: ${s.h}`}>
                <table className="w-full text-left text-[15px] sm:text-base">
                  <thead><tr className="bg-forest-dark text-cream">{s.table.head.map((h, k) => <th key={k} scope="col" className="px-4 py-3 font-bold sm:px-5">{h}</th>)}</tr></thead>
                  <tbody>{s.table.rows.map((r, k) => <tr key={k} className="border-t border-beige/60 align-top">{r.map((c, m) => m ? <td key={m} className="px-4 py-3 sm:px-5"><Rich text={c} /></td> : <th key={m} scope="row" className="px-4 py-3 font-bold sm:px-5"><Rich text={c} /></th>)}</tr>)}</tbody>
                </table>
              </div>
              {s.table.note && <p className="border-t border-beige/60 px-4 py-3 text-sm text-taupe sm:px-5"><Rich text={s.table.note} /></p>}
            </div>
          )}
          {s.after && <Paras items={s.after} />}
        </section>
      ))}

      {a.examples.map((e, i) => (
        <section key={i} aria-labelledby={`example-${i + 1}`} className="card overflow-hidden">
          <div className="deep px-5 py-4 text-cream sm:px-8"><p className="eyebrow-light">Student example</p><h2 id={`example-${i + 1}`} className="text-3xl text-cream">{e.title}</h2></div>
          <ul className="space-y-3 p-5 sm:p-8">{e.lines.map((l, k) => <li key={k} className="flex gap-3 text-lg"><span className="mt-2.5 h-2.5 w-2.5 shrink-0 rounded-full bg-gold" aria-hidden="true" /><span className="min-w-0"><Rich text={l} /></span></li>)}</ul>
          <p className="mx-5 mb-5 tile-warm px-4 py-3 text-sm font-semibold text-taupe sm:mx-8 sm:mb-6"><span className="text-clay">Illustrative example.</span> <Rich text={e.note} /></p>
        </section>
      ))}

      <section aria-labelledby="mistakes">
        <H2 id="mistakes">Common mistakes and myths</H2>
        <ul className="mt-5 grid gap-3">
          {a.mistakes.map(([myth, fact], i) => (
            <li key={i} className="card p-5 sm:p-6">
              <p className="flex gap-3 text-lg font-extrabold leading-snug"><span className="badge badge-clay h-6 w-6 shrink-0 text-sm" aria-hidden="true">!</span><span className="min-w-0"><Rich text={myth} /></span></p>
              <p className="mt-2 pl-9 text-taupe"><Rich text={fact} /></p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="tips">
        <H2 id="tips">Practical tips</H2>
        <Dots items={a.tips} />
      </section>

      <section aria-labelledby="takeaways" className="card p-5 sm:p-8">
        <h2 id="takeaways" className="text-3xl">Key takeaways</h2>
        <ul className="mt-4 space-y-3">{a.takeaways.map((r, i) => <li key={i} className="flex gap-3"><span className="mt-1 badge badge-on h-6 w-6 shrink-0 text-sm" aria-hidden="true">✓</span><span className="min-w-0"><Rich text={r} /></span></li>)}</ul>
      </section>

      <section aria-labelledby="faqs">
        <H2 id="faqs">FAQs</H2>
        <dl className="mt-5 grid gap-3">
          {a.faqs.map((f, i) => <div key={i} className="tile p-5"><dt className="text-lg font-extrabold leading-snug">{f.q}</dt><dd className="mt-2 text-taupe"><Rich text={f.a} /></dd></div>)}
        </dl>
      </section>

      {a.limits.length > 0 && (
        <section aria-labelledby="limits" className="tile-gold p-5 sm:p-8">
          <h2 id="limits" className="text-2xl">What we could not confirm</h2>
          <Dots items={a.limits} />
        </section>
      )}

      <section aria-labelledby="sources" className="card p-5 sm:p-8">
        <h2 id="sources" className="text-3xl">References</h2>
        <p className="mt-1 text-sm text-taupe">Read and checked on {SITE.articlesCheckedOn}. Rules and rates change, so always confirm the latest details at the source.</p>
        <ol className="mt-4 space-y-4">
          {a.refs.map((r, i) => (
            <li key={r.url} id={`ref-${i + 1}`} className="flex scroll-mt-28 gap-2 rounded-xl target:bg-gold/20">
              <span className="font-bold text-taupe">[{i + 1}]</span>
              <span className="min-w-0"><span className="font-semibold">{r.org}.</span> {r.title}{/[?!.]$/.test(r.title) ? '' : '.'} <a href={r.url} target="_blank" rel="noopener noreferrer" className="block py-1 text-sm font-bold text-forest underline underline-offset-4 [overflow-wrap:anywhere]">{r.url} ↗</a></span>
            </li>
          ))}
        </ol>
      </section>
    </>
  )
}
