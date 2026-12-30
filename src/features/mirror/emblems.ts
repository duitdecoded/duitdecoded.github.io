import type { PersonalityId } from './questions'

/** The four personality drawings, as SVG paths in a 120 × 120 box. Used on the page and on the share card. */
export interface Shape { d: string; fill?: string; stroke?: string; w?: number }
const G = '#1c6e47', D = '#0f3b28', C = '#fbf8f0', GOLD = '#ddb066', CLAY = '#a9572f', B = '#d4c4a3'

const rr = (x: number, y: number, w: number, h: number, r: number) => `M${x + r} ${y}h${w - 2 * r}a${r} ${r} 0 0 1 ${r} ${r}v${h - 2 * r}a${r} ${r} 0 0 1 ${-r} ${r}h${-(w - 2 * r)}a${r} ${r} 0 0 1 ${-r} ${-r}v${-(h - 2 * r)}a${r} ${r} 0 0 1 ${r} ${-r}z`
const ring = (x: number, y: number, r: number) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0z`
const star = (x: number, y: number, r: number) => { const k = r * 0.22; return `M${x} ${y - r}Q${x + k} ${y - k} ${x + r} ${y}Q${x + k} ${y + k} ${x} ${y + r}Q${x - k} ${y + k} ${x - r} ${y}Q${x - k} ${y - k} ${x} ${y - r}z` }

/** A leaning bubble-tea cup */
const cup = (x: number, colour: string, tilt: number): Shape[] => [
  { d: `M${x + 23} 40L${x + 23 + tilt} 14`, stroke: D, w: 6 },
  { d: `M${x} 42h42l-5 56a8 8 0 0 1-8 7h-16a8 8 0 0 1-8-7z`, fill: colour },
  { d: `M${x + 2.2} 66h37.6l-2.8 32a8 8 0 0 1-8 7h-16a8 8 0 0 1-8-7z`, fill: C },
  { d: rr(x - 4, 36, 50, 10, 5), fill: D },
  ...[[13, 97], [22, 98], [30, 96], [17, 89], [26, 89]].map(([a, b]) => ({ d: ring(x + a, b, 3.6), fill: D })),
]

export const EMBLEMS: Record<PersonalityId, Shape[]> = {
  planner: [
    { d: rr(20, 18, 72, 88, 12), fill: D }, { d: rr(26, 24, 60, 76, 8), fill: C }, { d: `M34 24h44a8 8 0 0 1 8 8v10H26V32a8 8 0 0 1 8-8z`, fill: G },
    { d: 'M40 12v14M56 12v14M72 12v14', stroke: GOLD, w: 6 },
    { d: 'M34 54l4 4 7-8M34 71l4 4 7-8M34 88l4 4 7-8', stroke: G, w: 4.5 }, { d: 'M54 55h24M54 72h24M54 89h12', stroke: B, w: 5 },
    { d: ring(90, 90, 18), fill: GOLD }, { d: ring(90, 90, 12.5), stroke: D, w: 2.5 }, { d: 'M84 90l4.5 4.5 8-9', stroke: D, w: 4 },
  ],
  treat: [
    { d: 'M42 48V34a18 18 0 0 1 36 0v14', stroke: D, w: 6 },
    { d: 'M26 44h68l6 56a8 8 0 0 1-8 8H28a8 8 0 0 1-8-8z', fill: G }, { d: 'M26 44h68l1.3 12H24.7z', fill: D },
    { d: star(60, 81, 20), fill: GOLD }, { d: star(100, 26, 13), fill: GOLD }, { d: star(18, 28, 9), fill: CLAY },
  ],
  saver: [
    { d: 'M36 96l-9 11M84 96l9 11', stroke: D, w: 7 }, { d: 'M17 40a17 17 0 0 1 26-19zM103 40a17 17 0 0 0-26-19z', fill: GOLD },
    { d: ring(60, 64, 40), fill: D }, { d: ring(60, 64, 32), fill: C }, { d: 'M60 64V32a32 32 0 0 0-27.7 16z', fill: B },
    { d: 'M60 64V41M60 64L46 55', stroke: G, w: 6 }, { d: ring(60, 64, 4.5), fill: CLAY },
    { d: 'M60 88v2M84 64h2M34 64h2', stroke: D, w: 4 }, { d: 'M60 14v9', stroke: D, w: 7 },
  ],
  social: [
    ...cup(14, G, -7), ...cup(65, GOLD, 7), { d: star(60, 20, 10), fill: CLAY },
  ],
}
