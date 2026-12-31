// The screenshot checker reads text inside the visitor's browser with Tesseract (free, Apache-2.0).
// This copies its files into public/ocr so they are served from our own site and no other company is contacted.
// Runs automatically before `npm run dev` and `npm run build`. public/ocr is not kept in git.
import { copyFileSync, mkdirSync } from 'node:fs'

const out = 'public/ocr', nm = 'node_modules'
mkdirSync(out, { recursive: true })
copyFileSync(`${nm}/tesseract.js/dist/worker.min.js`, `${out}/worker.min.js`)
for (const kind of ['', '-simd', '-relaxedsimd']) copyFileSync(`${nm}/tesseract.js-core/tesseract-core${kind}-lstm.wasm.js`, `${out}/tesseract-core${kind}-lstm.wasm.js`)
for (const lang of ['eng', 'msa']) copyFileSync(`${nm}/@tesseract.js-data/${lang}/4.0.0_best_int/${lang}.traineddata.gz`, `${out}/${lang}.traineddata.gz`)
