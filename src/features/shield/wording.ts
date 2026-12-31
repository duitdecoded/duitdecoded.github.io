import { BIAS, WEIGHTS } from './wording-model'

/**
 * A second opinion on the wording. It compares the words with what it learned from our own scam and everyday examples.
 * It's a small word list with a number for each word (logistic regression), not a chatbot. It runs on the device and sends nothing.
 * `wording-model.ts` is made by `npm run train:shield`.
 */
export function wordsOf(text: string): string[] {
  const t = text.normalize('NFKC').toLowerCase().replace(/[‘’`]/g, "'")
    .replace(/https?:\/\/\S+|(?:[a-z0-9-]+\.)+[a-z]{2,}\S*/g, ' zlink ').replace(/(?:\+?6?0\d{1,2})[ -]?\d{3,4}[ -]?\d{3,4}/g, ' zphone ')
    .replace(/(?:rm|usd|\$) ?\d[\d,.]*k?/g, ' zmoney ').replace(/\d+ ?%/g, ' zpercent ').replace(/\d+/g, ' znum ')
  const w = t.match(/[\p{L}']+/gu) ?? []
  return [...new Set(w.flatMap((x, i) => (w[i + 1] ? [x, `${x} ${w[i + 1]}`] : [x])))]
}

/** Words that count in the sum but mean nothing when quoted by themselves. */
const DULL = new Set('this that with your from have been will them they their then than when what there here into also just only some more most like need make made were want can’t dont it\'s i\'ll i\'m yang untuk dengan saya anda awak akan boleh dari pada atau juga sini kami kita tuan puan encik malaysia minutes company show after before about'.split(' '))
const dull = (w: string) => w.split(' ').every(x => x.length < 4 || DULL.has(x))

/** `clues`: how many different words pointed to a scam. `chance` from 0 (like everyday messages) to 1 (like scams), and the words that counted most towards a scam. */
export function wording(text: string): { chance: number; words: string[]; clues: number } {
  const known = wordsOf(text).filter(w => Object.hasOwn(WEIGHTS, w)), scale = 1 / Math.sqrt(known.length || 1)
  const z = known.reduce((s, w) => s + WEIGHTS[w] * scale, BIAS)
  const top = known.filter(w => WEIGHTS[w] > 0.25 && !/\bz(?:link|phone|money|percent|num)\b/.test(w) && w.length > 3).sort((a, b) => WEIGHTS[b] - WEIGHTS[a])
  const say = top.filter(w => !dull(w))
  return { chance: 1 / (1 + Math.exp(-z)), clues: top.filter((w, i) => !top.slice(0, i).some(v => v.includes(w) || w.includes(v))).length, words: say.filter((w, i) => !say.slice(0, i).some(v => v.includes(w) || w.includes(v))).slice(0, 5) }
}
