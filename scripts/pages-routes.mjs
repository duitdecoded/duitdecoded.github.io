// GitHub Pages only serves real files, so a refresh on /scenarios would show GitHub's 404 page.
// This copies the built index.html to every app address (e.g. dist/scenarios/index.html),
// so direct links and refreshes load the app with a normal 200 status.
// 404.html also loads the app, so unknown addresses show Duit Decoded's own "page not found".
import { copyFileSync, mkdirSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { TOPICS } from '../src/data/topics.ts'

const dist = 'dist'
const routes = ['decode', 'tools', 'quiz', 'scenarios', 'about', 'privacy', 'dashboard', ...TOPICS.map(t => `decode/${t.slug}`)]
for (const r of routes) {
  mkdirSync(join(dist, r), { recursive: true })
  copyFileSync(join(dist, 'index.html'), join(dist, r, 'index.html'))
}
copyFileSync(join(dist, 'index.html'), join(dist, '404.html'))
writeFileSync(join(dist, '.nojekyll'), '') // serve files exactly as built
console.log(`GitHub Pages: added ${routes.length} route pages + 404.html`)
