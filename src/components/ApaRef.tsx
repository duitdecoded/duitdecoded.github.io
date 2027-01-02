import type { Ref } from '../data/articles/types'

const dot = (s: string) => (/[.?!]$/.test(s) ? s : `${s}.`)

/** One reference in APA 7 style. `link` adds the address at the end. */
export function ApaRef({ r, link }: { r: Ref; link?: boolean }) {
  const a = r.apa!, date = a.day ? `${a.year}, ${a.day}` : a.year
  return (
    <>
      {a.kind === 'law' ? `${dot(r.title)} ` : <>{dot(a.by)} ({date}). {a.kind === 'page' ? <i>{dot(r.title)}</i> : dot(r.title)}{' '}</>}
      {a.site && (a.kind === 'article' ? <><i>{a.site}</i>{a.pages}. </> : `${dot(a.site)} `)}
      {link && <a href={r.url} target="_blank" rel="noopener noreferrer" className="wrap-break-word font-semibold text-forest underline underline-offset-4">{r.url}</a>}
    </>
  )
}
