/** The four possible answers. There is deliberately no "safe" answer. */
export type Level = 'high' | 'suspicious' | 'verify' | 'none'

export const LEVELS: Record<Level, { label: string; say: string; tile: string; badge: string; mark: string }> = {
  high: { label: 'High risk indicators', say: 'This has strong signs of a scam. Don’t click, pay or reply.', tile: 'tile-clay', badge: 'badge-clay', mark: '!' },
  suspicious: { label: 'Suspicious', say: 'Several things look off. Stop and check another way first.', tile: 'tile-gold', badge: 'badge-gold', mark: '!' },
  verify: { label: 'Needs verification', say: 'We can’t tell from this alone. Check it through an official channel.', tile: 'tile-warm', badge: 'badge-gold', mark: '?' },
  none: { label: 'No obvious warning signs detected', say: 'That does not mean it’s safe. It only means our rules didn’t match anything.', tile: 'tile-green', badge: 'badge-on', mark: '–' },
}

export interface Sign {
  id: string
  title: string
  why: string
  /** The words or part of the link that matched, with long numbers hidden. */
  found?: string
  /** 1 = small clue, 5 = strong enough on its own. */
  weight: number
}

export function levelFor(signs: Sign[]): Level {
  const total = signs.reduce((s, x) => s + x.weight, 0)
  if (signs.some(s => s.weight >= 5) || total >= 7) return 'high'
  if (total >= 3) return 'suspicious'
  return total >= 1 ? 'verify' : 'none'
}
