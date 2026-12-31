import { enoughWords, joinLines } from './screenshot'

/**
 * Reads the text in a screenshot, inside the visitor's browser.
 * The picture never leaves the device: only the reading software is downloaded (from this site, see scripts/copy-ocr.mjs).
 */
export const ACCEPT = 'image/png,image/jpeg,image/webp,image/bmp,image/gif'
export const MAX_MB = 15

export function fileProblem(f: { type: string; size: number; name: string }): string {
  if (/heic|heif/i.test(f.type) || /\.(heic|heif)$/i.test(f.name)) return 'iPhone HEIC photos can’t be read here. Take a screenshot of it, or save it as a JPG or PNG.'
  if (!ACCEPT.split(',').includes(f.type)) return 'That file type isn’t supported. Please choose a PNG, JPG, WebP, BMP or GIF picture.'
  if (f.size === 0) return 'That file is empty. Please choose another one.'
  if (f.size > MAX_MB * 1024 * 1024) return `That picture is too big. Please choose one under ${MAX_MB} MB.`
  return ''
}

export type Stage = 'opening' | 'loading' | 'reading'
export class OcrError extends Error { kind: 'image' | 'download' | 'empty' | 'timeout' | 'cancelled'; constructor(kind: OcrError['kind']) { super(kind); this.kind = kind } }

/** Shrinks huge pictures, enlarges small ones until chat text is big enough to read, and turns dark-mode screenshots into dark-on-light text. */
async function prepare(file: File): Promise<HTMLCanvasElement> {
  let bmp: ImageBitmap
  try { bmp = await createImageBitmap(file) } catch { throw new OcrError('image') }
  const scale = Math.min(bmp.width < 900 ? Math.min(3, Math.max(2, 1100 / bmp.width)) : 1, Math.sqrt(6_000_000 / (bmp.width * bmp.height)))
  const c = document.createElement('canvas')
  c.width = Math.max(1, Math.round(bmp.width * scale)); c.height = Math.max(1, Math.round(bmp.height * scale))
  const x = c.getContext('2d', { willReadFrequently: true })!
  x.imageSmoothingQuality = 'high'
  x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height)
  x.drawImage(bmp, 0, 0, c.width, c.height); bmp.close()
  const d = x.getImageData(0, 0, c.width, c.height), p = d.data
  let sum = 0
  for (let i = 0; i < p.length; i += 4) { const g = p[i] * 0.3 + p[i + 1] * 0.59 + p[i + 2] * 0.11; p[i] = p[i + 1] = p[i + 2] = g; sum += g }
  if (sum / (p.length / 4) < 110) for (let i = 0; i < p.length; i += 4) p[i] = p[i + 1] = p[i + 2] = 255 - p[i]
  x.putImageData(d, 0, 0)
  return c
}

/** Downloads one file into the browser's cache and reports each piece as it arrives, so slow connections show real progress and failures show at once. */
async function warm(url: string, onBytes: (n: number) => void, signal: AbortSignal): Promise<void> {
  const res = await fetch(url, { signal })
  if (!res.ok || !res.body) throw new OcrError('download')
  const reader = res.body.getReader()
  for (;;) {
    const { done, value } = await reader.read()
    if (done) return
    onBytes(value.length)
  }
}
/** Unzipped size of the three downloads, for the progress bar only. */
const EXPECTED = 3_900_000 + 2_950_000 + 1_180_000

interface Word { text: string; confidence: number; bbox: { y0: number; y1: number } }
interface Page { blocks: { paragraphs: { lines: { words: Word[] }[] }[] }[] | null }
/** What was read. `unsure` means a good part of it was hard to read, so the result must not be called clear. */
export interface Read { text: string; unsure: boolean }

/** Keeps the words the reader was reasonably sure of, drops the small clock in each bubble, and puts sentences back together. */
export function toText(page: Page): Read & { quality: number } {
  const paragraphs = (page.blocks ?? []).flatMap(b => b.paragraphs).map(p => p.lines.map(l => {
    const w = l.words.filter(x => x.confidence >= 30 && !(x.confidence < 60 && !/[\p{L}\d]{2}/u.test(x.text)))
    const tall = Math.max(0, ...w.map(x => x.bbox.y1 - x.bbox.y0)), last = w.at(-1)
    if (last && w.length > 1 && /^\d{1,2}[:.]?\d{2}$/.test(last.text) && last.bbox.y1 - last.bbox.y0 < tall * 0.75) w.pop()
    return w
  }).filter(w => w.length))
  const words = paragraphs.flat(2).filter(w => /\p{L}{2}|\d{2}/u.test(w.text))
  const weak = words.filter(w => w.confidence < 65).length / (words.length || 1)
  const text = joinLines(paragraphs.flat().map(l => l.map(w => w.text).join(' ')))
  return { text, unsure: weak > 0.2, quality: words.reduce((n, w) => n + Math.max(0, w.confidence - 40), 0) }
}

export async function readImage(file: File, onStage: (s: Stage, percent: number) => void, signal: AbortSignal): Promise<Read> {
  onStage('opening', 0)
  const picture = await prepare(file)
  onStage('loading', 0)
  const base = new URL(`${import.meta.env.BASE_URL}ocr`, location.origin).href
  let stop: () => void = () => {}, last = Date.now()
  const halted = new Promise<never>((_, no) => {
    signal.addEventListener('abort', () => no(new OcrError('cancelled')), { once: true })
    // Give up if nothing at all has happened for 45 seconds
    const t = setInterval(() => { if (Date.now() - last > 45_000) no(new OcrError('timeout')) }, 1000)
    stop = () => clearInterval(t)
  })
  const start = (async () => {
    try {
      const [{ createWorker, OEM }, { simd, relaxedSimd }] = await Promise.all([import('tesseract.js'), import('wasm-feature-detect')])
      const kind = (await relaxedSimd()) ? '-relaxedsimd' : (await simd()) ? '-simd' : ''
      const core = `${base}/tesseract-core${kind}-lstm.wasm.js`
      let got = 0
      const bytes = (n: number) => { got += n; last = Date.now(); onStage('loading', Math.min(99, Math.round((got / EXPECTED) * 100))) }
      await Promise.all([warm(`${base}/eng.traineddata.gz`, bytes, signal), warm(`${base}/msa.traineddata.gz`, bytes, signal), warm(core, bytes, signal), warm(`${base}/worker.min.js`, () => {}, signal)])
      return await createWorker(['eng', 'msa'], OEM.LSTM_ONLY, {
        workerPath: `${base}/worker.min.js`, corePath: core, langPath: base, workerBlobURL: false, gzip: true, cacheMethod: 'none',
        logger: m => { last = Date.now(); if (m.status === 'recognizing text') onStage('reading', Math.round(m.progress * 100)) },
        errorHandler: () => {},
      })
    } catch { throw new OcrError('download') }
  })()
  const bin = () => { void start.then(w => w.terminate(), () => {}) }
  try {
    const worker = await Promise.race([start, halted])
    last = Date.now(); onStage('reading', 0)
    const { PSM } = await import('tesseract.js')
    // One column of text in different sizes is how chats, emails and posters are laid out
    const read = async (mode: typeof PSM.SINGLE_COLUMN | typeof PSM.SPARSE_TEXT) => {
      await worker.setParameters({ tessedit_pageseg_mode: mode })
      return toText((await worker.recognize(picture, {}, { text: false, blocks: true })).data as Page)
    }
    let best = await Promise.race([read(PSM.SINGLE_COLUMN), halted])
    // Hard to read, or hardly anything there: look again for text scattered around the picture and keep the better one
    if (best.unsure || !enoughWords(best.text)) { const again = await Promise.race([read(PSM.SPARSE_TEXT), halted]); if (again.quality > best.quality) best = again }
    if (!enoughWords(best.text)) throw new OcrError('empty')
    return { text: best.text, unsure: best.unsure }
  } finally { stop(); bin(); picture.width = picture.height = 0 }
}
