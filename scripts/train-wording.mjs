// Teaches the wording model from the examples in tests/shield. Run after adding examples: npm run train:shield
// `--check` leaves out one set at a time and marks the model on it, which shows how it copes with messages it hasn't seen.
import { writeFileSync } from 'node:fs'
import * as sets from '../tests/shield/cases.ts'
import { EVERYDAY } from '../tests/shield/everyday.ts'

const words = t => {
  const s = t.normalize('NFKC').toLowerCase().replace(/[‘’`]/g, "'").replace(/https?:\/\/\S+|(?:[a-z0-9-]+\.)+[a-z]{2,}\S*/g, ' zlink ').replace(/(?:\+?6?0\d{1,2})[ -]?\d{3,4}[ -]?\d{3,4}/g, ' zphone ')
    .replace(/(?:rm|usd|\$) ?\d[\d,.]*k?/g, ' zmoney ').replace(/\d+ ?%/g, ' zpercent ').replace(/\d+/g, ' znum ')
  const w = s.match(/[\p{L}']+/gu) ?? []
  return [...new Set(w.flatMap((x, i) => (w[i + 1] ? [x, `${x} ${w[i + 1]}`] : [x])))]
}
export function train(rows, rounds = 300, rate = 2, shrink = 0.0005) {
  const seen = new Map(); const X = rows.map(r => words(r.text)); X.forEach(f => f.forEach(k => seen.set(k, (seen.get(k) ?? 0) + 1)))
  const F = X.map(f => f.filter(k => seen.get(k) >= 2)), n1 = rows.filter(r => r.scam).length, W = new Map(); let bias = 0
  for (let e = 0; e < rounds; e++) {
    const g = new Map(); let gb = 0
    F.forEach((f, i) => {
      const s = 1 / Math.sqrt(f.length || 1), z = f.reduce((a, k) => a + (W.get(k) ?? 0) * s, bias)
      const d = (1 / (1 + Math.exp(-z)) - (rows[i].scam ? 1 : 0)) * (rows.length / 2 / (rows[i].scam ? n1 : rows.length - n1)); gb += d
      for (const k of f) g.set(k, (g.get(k) ?? 0) + d * s)
    })
    bias -= rate * gb / rows.length; for (const [k, v] of g) W.set(k, (W.get(k) ?? 0) * (1 - shrink) - rate * v / rows.length)
  }
  return { bias, W }
}
export const chance = ({ bias, W }, text) => { const f = words(text).filter(k => W.has(k)), s = 1 / Math.sqrt(f.length || 1); return 1 / (1 + Math.exp(-f.reduce((a, k) => a + W.get(k) * s, bias))) }
export const row = c => ({ text: c.text, scam: c.kind === 'scam' })
const plain = EVERYDAY.map(text => ({ text, scam: false }))
// `check` is kept out of training for ever: it's the exam (see tests/shield/cases.ts)
const learn = Object.entries(sets).filter(([k, v]) => Array.isArray(v) && k !== 'CHECK')

if (process.argv.includes('--check')) {
  let caught = 0, scams = 0, wrong = 0, legit = 0
  for (const [name, set] of learn) {
    const m = train([...learn.filter(([k]) => k !== name).flatMap(([, v]) => v.map(row)), ...plain])
    for (const c of set) { const p = chance(m, c.text) > 0.6; if (c.kind === 'scam') { scams++; caught += p } else if (c.kind === 'legit') { legit++; wrong += p } }
  }
  console.log(`Wording model alone, on sets it hasn't seen: ${caught}/${scams} scams recognised, ${wrong}/${legit} ordinary messages wrongly flagged.`)
} else if (process.argv[1].endsWith('train-wording.mjs')) {
  const m = train([...learn.flatMap(([, v]) => v.map(row)), ...plain])
  const kept = [...m.W].filter(([, v]) => Math.abs(v) >= 0.05).sort(([a], [b]) => (a < b ? -1 : 1))
  writeFileSync('src/features/shield/wording-model.ts', `// Made by npm run train:shield. Don't edit by hand.\nexport const BIAS = ${m.bias.toFixed(3)}\nexport const WEIGHTS: Record<string, number> = {\n${kept.map(([k, v]) => `${JSON.stringify(k)}:${v.toFixed(2)}`).join(',').replace(/(.{1,220}),/g, '$1,\n')}\n}\n`)
  console.log(`${kept.length} words and pairs saved.`)
}
