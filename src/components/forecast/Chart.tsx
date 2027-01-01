import { useEffect, useRef, useState } from 'react'
import type { Forecast, Point } from '../../lib/forecast'
import { money, shortDate } from '../../lib/forecast-words'
import { rm, rm0 } from '../../lib/format'
import { daysBetween } from '../../lib/goals'

const H = 190, TOP = 14, BOTTOM = 12, SIDE = 8
const DARK = '#0f3b28', GREEN = '#1c6e47', GOLD = '#ddb066', CLAY = '#a04e27', TAUPE = '#665434'

/** Recorded balance as a solid line, the estimate as a dashed one. Point, tap or use the arrow keys to read a day. */
export function ForecastChart({ f }: { f: Forecast }) {
  const box = useRef<HTMLDivElement>(null)
  const [width, setWidth] = useState(0)
  const [on, setOn] = useState<string | null>(null)
  useEffect(() => {
    const el = box.current
    if (!el) return
    const o = new ResizeObserver(() => setWidth(el.clientWidth))
    o.observe(el)
    return () => o.disconnect()
  }, [])
  const first = f.past[0]?.date ?? f.today, span = Math.max(1, daysBetween(first, f.end))
  const values = [...f.past, ...f.points].map(p => p.balance)
  const top = Math.max(1, ...values), bottom = Math.min(0, ...values), range = top - bottom
  const x = (d: string) => SIDE + (daysBetween(first, d) / span) * Math.max(0, width - SIDE * 2)
  const y = (b: number) => TOP + ((top - b) / range) * (H - TOP - BOTTOM)
  const path = (ps: Point[]) => ps.map((p, i) => `${i ? 'L' : 'M'}${x(p.date).toFixed(1)} ${y(p.balance).toFixed(1)}`).join('')
  const now: Point = { date: f.today, balance: f.now }, last = f.points[f.points.length - 1]
  const days = [...f.past, ...f.points.filter((p, i) => f.points[i + 1]?.date !== p.date)]
  const picked = days.find(p => p.date === on) ?? null, shown = picked ?? days.find(p => p.date === f.today) ?? now
  const incomes = f.events.filter(e => e.kind === 'income')
  const at = (d: string) => days.find(p => p.date === d)?.balance ?? f.now
  const pick = (e: React.PointerEvent) => {
    const day = Math.round(((e.clientX - box.current!.getBoundingClientRect().left - SIDE) / Math.max(1, width - SIDE * 2)) * span)
    setOn(days.reduce((a, b) => (Math.abs(daysBetween(first, b.date) - day) < Math.abs(daysBetween(first, a.date) - day) ? b : a)).date)
  }
  const index = Math.max(0, days.findIndex(p => p.date === shown.date))
  const keys: Record<string, number> = { ArrowLeft: index - 1, ArrowDown: index - 1, ArrowRight: index + 1, ArrowUp: index + 1, Home: 0, End: days.length - 1 }
  const todayX = x(f.today), gapRight = width - todayX
  const about = shown.date > f.today ? 'about ' : ''

  return (
    <div>
      <p className="mt-1 min-h-6 text-[15px]">
        {picked ? <><strong>{shortDate(picked.date)}</strong> {about}<strong>{rm(picked.balance)}</strong> <span className="text-taupe">{picked.date < f.today ? 'recorded' : picked.date === f.today ? 'today' : 'estimated'}</span></>
          : <span className="text-taupe">{f.days ? 'Point at or tap the chart to see a day.' : 'The period ends today.'}</span>}
      </p>
      <div ref={box} className="mt-1 w-full touch-pan-y rounded-lg" style={{ height: H }} role="slider" tabIndex={0}
        aria-label={`Balance chart. ${money(f.now)} today. ${f.days ? `About ${money(f.balance)} on ${shortDate(f.end)}.` : ''} Lowest about ${money(f.lowest.balance)} on ${shortDate(f.lowest.date)}.`}
        aria-valuemin={0} aria-valuemax={Math.max(0, days.length - 1)} aria-valuenow={index} aria-valuetext={`${shortDate(shown.date)}: ${about}${rm(shown.balance)}`}
        onPointerDown={pick} onPointerMove={e => { if (e.pointerType === 'mouse') pick(e) }} onPointerLeave={e => { if (e.pointerType === 'mouse') setOn(null) }}
        onKeyDown={e => { if (e.key in keys) { e.preventDefault(); setOn(days[Math.min(days.length - 1, Math.max(0, keys[e.key]))].date) } }}>
        {width > 0 && (
          <svg width={width} height={H} className="block" aria-hidden="true">
            <line x1={0} x2={width} y1={y(top)} y2={y(top)} stroke="rgb(150 130 95 / .22)" />
            <line x1={0} x2={width} y1={y(0)} y2={y(0)} stroke={bottom < 0 ? CLAY : 'rgb(150 130 95 / .55)'} strokeWidth={bottom < 0 ? 1.5 : 1} />
            {f.points.length > 1 && <path d={`${path(f.points)}L${x(last.date)} ${y(0)}L${todayX} ${y(0)}Z`} fill="rgb(28 110 71 / .09)" />}
            {f.past.length > 0 && <path d={path([...f.past, now])} fill="none" stroke={DARK} strokeWidth={2.5} strokeLinejoin="round" strokeLinecap="round" />}
            {f.points.length > 1 && <path d={path(f.points)} fill="none" stroke={GREEN} strokeWidth={2.5} strokeDasharray="6 5" strokeLinejoin="round" />}
            {incomes.map(e => <circle key={e.id} cx={x(e.date)} cy={y(at(e.date))} r={4.5} fill={GOLD} stroke="#fff" strokeWidth={2} />)}
            {picked && <line x1={x(picked.date)} x2={x(picked.date)} y1={TOP} y2={H - BOTTOM} stroke={TAUPE} />}
            <circle cx={todayX} cy={y(f.now)} r={6} fill={DARK} stroke="#fff" strokeWidth={2} />
            {picked && <circle cx={x(picked.date)} cy={y(picked.balance)} r={5} fill={GREEN} stroke="#fff" strokeWidth={2} />}
          </svg>
        )}
      </div>
      <div className="relative h-6 text-[13px] text-taupe" aria-hidden="true">
        {width > 0 && <>
          {todayX > 64 && <span className="absolute left-0">{shortDate(first)}</span>}
          <span className="absolute font-bold text-forest-dark" style={todayX < 30 ? { left: 0 } : gapRight < 30 ? { right: 0 } : { left: todayX - 19 }}>Today</span>
          {gapRight > 74 && <span className="absolute right-0">{shortDate(f.end)}</span>}
        </>}
      </div>
      <ul className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-[13px] text-taupe">
        {f.past.length > 0 && <Key kind="line">Recorded</Key>}
        {f.days > 0 && <Key kind="dash">Estimate</Key>}
        {incomes.length > 0 && <Key kind="dot">Income</Key>}
        <li>Top line {rm0(top)}</li>
      </ul>
    </div>
  )
}

const Key = ({ kind, children }: { kind: 'line' | 'dash' | 'dot'; children: string }) => (
  <li className="flex items-center gap-1.5"><svg width={20} height={10} aria-hidden="true">{kind === 'dot' ? <circle cx={10} cy={5} r={4.5} fill={GOLD} /> : <line x1={1} x2={19} y1={5} y2={5} stroke={kind === 'line' ? DARK : GREEN} strokeWidth={2.5} strokeDasharray={kind === 'dash' ? '5 4' : undefined} />}</svg>{children}</li>
)
