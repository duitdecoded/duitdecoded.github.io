import { createContext, Fragment, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import type { Ref } from '../data/articles/types'
import { cutWords, WORDS, type Word } from '../data/terms'
import { shortParagraphs } from '../lib/reading'

type Shown = { word: Word } | { ref: Ref; n: number }
const SheetContext = createContext<(x: Shown) => void>(() => {})
const CiteContext = createContext<(n: number) => void>(() => {})
type Draw = (text: string, whole: string, used: Set<string>) => ReactNode
const WordContext = createContext<Draw>(text => text)

/** Turns "text [1] and **bold**" into source numbers, bold text and words that can be tapped. */
export function Rich({ text, mark }: { text: string; mark?: boolean }) {
  const cite = useContext(CiteContext), words = useContext(WordContext)
  const used = new Set<string>()
  return text.replace(/ +(?=\[\d+\])/g, '').split(/(\[\d+\]|\*\*[^*]+\*\*)/).map((x, i) => {
    const ref = /^\[(\d+)\]$/.exec(x)
    if (ref) return <button key={i} type="button" className="cite relative cursor-pointer after:absolute after:-inset-2.5" aria-label={`Source ${ref[1]}`} onClick={() => cite(Number(ref[1]))}>[{ref[1]}]</button>
    if (x.startsWith('**')) return <strong key={i} className={`font-bold text-forest-dark ${mark ? 'bg-gold/25 box-decoration-clone px-0.5' : ''}`}>{words(x.slice(2, -2), text, used)}</strong>
    return <Fragment key={i}>{words(x, text, used)}</Fragment>
  })
}

/** Paragraphs. Long ones are broken into two or three sentences each, with every word kept. */
export const Paras = ({ items, className = 'mt-4', mark }: { items: string[]; className?: string; mark?: boolean }) => (
  <div className={`max-w-2xl space-y-4 text-[17px] sm:text-lg ${className}`}>{items.flatMap(shortParagraphs).map((p, i) => <p key={i}><Rich text={p} mark={mark} /></p>)}</div>
)

/** Opens a small panel for a word or a source, so nobody loses their place. */
export function TapToUnderstand({ refs, children }: { refs?: Ref[]; children: ReactNode }) {
  const [shown, setShown] = useState<Shown | null>(null)
  const box = useRef<HTMLDialogElement>(null)
  useEffect(() => { if (shown && !box.current?.open) box.current?.showModal() }, [shown])
  const cite = useMemo(() => (n: number) => { const ref = refs?.[n - 1]; if (ref) setShown({ ref, n }) }, [refs])
  const close = () => box.current?.close()
  return (
    <SheetContext value={setShown}>
      <CiteContext value={cite}>
        {children}
        {shown && (
          <dialog ref={box} className="sheet" aria-labelledby="sheet-h" onClose={() => setShown(null)} onClick={e => { if (e.target === e.currentTarget) close() }}>
            <div className="menu p-6">
              {'word' in shown ? (
                <>
                  <p className="text-sm font-semibold text-taupe">In plain words</p>
                  <h2 id="sheet-h" className="mt-1 text-3xl">{shown.word.term}</h2>
                  <p className="mt-2 text-lg">{shown.word.meaning}</p>
                  {shown.word.example && <p className="mt-3 text-[15px] text-taupe"><strong className="font-bold text-clay">For example:</strong> {shown.word.example}</p>}
                </>
              ) : (
                <>
                  <p className="text-sm font-semibold text-taupe">Source {shown.n}</p>
                  <h2 id="sheet-h" className="mt-1 font-sans text-lg font-bold leading-snug">{shown.ref.org}</h2>
                  <p className="mt-1">{shown.ref.title}</p>
                  <a href={shown.ref.url} target="_blank" rel="noopener noreferrer" className="link-arrow">Open the source ↗</a>
                </>
              )}
              <button type="button" className="btn-secondary mt-4 w-full" onClick={close}>Got it</button>
            </div>
          </dialog>
        )}
      </CiteContext>
    </SheetContext>
  )
}

/** Underlines each word of this lesson the first time it comes up in `texts`, which are the part's paragraphs in order. */
export function Words({ ids, texts, children }: { ids: string[]; texts: string[]; children: ReactNode }) {
  const open = useContext(SheetContext)
  const draw = useMemo<Draw>(() => {
    const words = ids.map(id => WORDS.get(id)).filter(x => x !== undefined)
      .map(word => ({ word, first: texts.find(x => cutWords(x, [word], new Set()).some(y => typeof y !== 'string')) }))
    return (text, whole, used) => cutWords(text, words.filter(x => x.first?.includes(whole)).map(x => x.word), used).map((x, i) => typeof x === 'string' ? x
      : <button key={i} type="button" className="word" aria-haspopup="dialog" onClick={() => open({ word: x[1] })}>{x[0]}</button>)
  }, [ids, texts, open])
  return <WordContext value={draw}>{children}</WordContext>
}

/** Important words, to look back at. */
export function WordList({ ids }: { ids: string[] }) {
  const open = useContext(SheetContext)
  return (
    <ul className="mt-4 flex flex-wrap gap-2">
      {ids.map(id => WORDS.get(id)).filter(x => x !== undefined).map(word => <li key={word.id}><button type="button" className="chip-btn" aria-haspopup="dialog" onClick={() => open({ word })}>{word.term}</button></li>)}
    </ul>
  )
}
