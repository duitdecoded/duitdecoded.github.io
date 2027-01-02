import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { reducedMotion, useCountTo } from '../lib/glass'

const EACH = 100
const MONTHS = 6
const TOTAL = EACH * MONTHS

/** Homepage visual: six small payments arrive one by one and add up to one big total. Tap a month to stop there. */
export function InstalmentBreakdown() {
  const [paid, setPaid] = useState(() => (reducedMotion() || !('IntersectionObserver' in window) ? MONTHS : 0))
  const [playing, setPlaying] = useState(false)
  const box = useRef<HTMLDivElement>(null)
  const total = useCountTo(`RM${paid * EACH}`, 380)

  // Start when it is on screen
  useEffect(() => {
    if (reducedMotion() || !box.current || !('IntersectionObserver' in window)) return
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { io.disconnect(); setPlaying(true) } }, { threshold: 0.35 })
    io.observe(box.current)
    return () => io.disconnect()
  }, [])
  useEffect(() => {
    if (!playing) return
    const t = setTimeout(() => {
      if (paid + 1 >= MONTHS) setPlaying(false)
      setPaid(Math.min(MONTHS, paid + 1))
    }, paid ? 620 : 450)
    return () => clearTimeout(t)
  }, [playing, paid])

  const full = paid === MONTHS
  const replay = () => { if (reducedMotion()) { setPaid(MONTHS); return } setPaid(0); setPlaying(true) }
  return (
    <div ref={box} className="glass p-5 sm:p-7 xl:p-8" role="group" aria-labelledby="ib-h">
      <h2 id="ib-h" className="text-[2.1rem] sm:text-[2.7rem] xl:text-5xl">RM{EACH} doesn’t sound like much...</h2>
      <ol className="mt-4 grid grid-cols-3 gap-2.5 sm:gap-3">
        {Array.from({ length: MONTHS }, (_, i) => {
          const on = i < paid
          return (
            <li key={i}>
              <button type="button" aria-pressed={i + 1 === paid} aria-label={`Month ${i + 1}: pay RM${EACH}. RM${(i + 1) * EACH} paid so far.`}
                onClick={() => { setPlaying(false); setPaid(i + 1) }}
                className={`ib-tile w-full rounded-2xl px-2 py-3 text-center sm:py-3.5 ${on ? 'ib-on' : ''}`}>
                <span className="block text-[13px] font-semibold">Month {i + 1}</span>
                <span className="figure mt-1 block text-[1.9rem] sm:text-4xl">RM{EACH}</span>
              </button>
            </li>
          )
        })}
      </ol>
      <div className="track mt-4 h-3.5" aria-hidden="true"><div className="ib-fill h-full" style={{ width: `${(paid / MONTHS) * 100}%` }} /></div>
      <div className="mt-3 flex flex-wrap items-end justify-between gap-x-4 gap-y-1">
        <p className="font-semibold text-taupe">{full ? `${MONTHS} payments of RM${EACH}` : paid ? `After ${paid} payment${paid > 1 ? 's' : ''}` : 'Paid so far'}</p>
        <p className={`figure text-clay transition-transform duration-500 ${full ? 'scale-100' : 'scale-[.82]'} origin-bottom-right text-[3.6rem] sm:text-[4.2rem] xl:text-7xl`}>
          <span className="sr-only">RM{paid * EACH}{full ? ' total' : ' so far'}</span>
          <span aria-hidden="true">{total}<span className={`ml-2 transition-opacity duration-500 ${full ? 'opacity-100' : 'opacity-0'}`}>TOTAL</span></span>
        </p>
      </div>
      <p className="mt-2 text-lg font-semibold text-forest-dark">Small monthly payments. One big commitment.</p>
      <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2">
        <button type="button" className="btn-ghost" onClick={replay} disabled={playing}>↻ Play again</button>
        <Link to="/tools#instalment" className="link-arrow">Try your own numbers →</Link>
      </div>
      <p className="mt-1 text-[13px] text-taupe">RM{EACH} × {MONTHS} months = RM{TOTAL}, before any fees. Tap a month to see the running total.</p>
    </div>
  )
}
