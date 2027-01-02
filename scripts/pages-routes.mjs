// GitHub Pages only serves real files, so a refresh on /scenarios would show GitHub's 404 page.
// This writes a copy of the built index.html for every app address (e.g. dist/scenarios/index.html),
// so direct links and refreshes load the app with a normal 200 status.
// Each copy gets its own title, description, canonical link and sharing tags from src/data/seo.ts,
// because Google and link previews (WhatsApp, LinkedIn, ...) read them from the HTML file.
// 404.html also loads the app, so unknown addresses show Duit Decoded's own "page not found".
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { NOINDEX, PUBLIC_PATHS, SEO, SITE_URL, canonicalUrl } from '../src/data/seo.ts'

const dist = 'dist'
const html = readFileSync(join(dist, 'index.html'), 'utf8')
const esc = s => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

/** Replace exactly one match, and stop the build if index.html no longer has the tag. */
function swap(text, pattern, value) {
  if ((text.match(new RegExp(pattern, 'g')) ?? []).length !== 1) throw new Error(`index.html: expected one match for ${pattern}`)
  return text.replace(pattern, () => value)
}

/** Homepage only: tells Google the site's name, so results say "Duit Decoded" (Google makes the final choice). */
const siteName = `<script type="application/ld+json">${JSON.stringify({
  '@context': 'https://schema.org', '@type': 'WebSite', name: 'Duit Decoded', alternateName: new URL(SITE_URL).host, url: `${SITE_URL}/`,
})}</script>`

function pageHtml(path) {
  const { title, description } = SEO[path], url = canonicalUrl(path)
  let o = swap(html, /<title>[^<]*<\/title>/, `<title>${esc(title)}</title>\n    <link rel="canonical" href="${url}" />`)
  o = swap(o, /<meta name="description" content="[^"]*"/, `<meta name="description" content="${esc(description)}"`)
  for (const [attr, key, value] of [
    ['property', 'og:title', title], ['property', 'og:description', description], ['property', 'og:url', url],
    ['name', 'twitter:title', title], ['name', 'twitter:description', description],
  ]) o = swap(o, new RegExp(`<meta ${attr}="${key}" content="[^"]*"`), `<meta ${attr}="${key}" content="${esc(value)}"`)
  if (path === '/') o = swap(o, /<\/title>/, `</title>\n    ${siteName}`)
  return NOINDEX.includes(path) ? o.replace('</title>', '</title>\n    <meta name="robots" content="noindex" />') : o
}

for (const path of PUBLIC_PATHS) {
  mkdirSync(join(dist, path), { recursive: true })
  writeFileSync(join(dist, path, 'index.html'), pageHtml(path))
}
writeFileSync(join(dist, '404.html'), swap(html, /<title>[^<]*<\/title>/, '<title>Page not found | Duit Decoded</title>\n    <meta name="robots" content="noindex" />'))
writeFileSync(join(dist, '.nojekyll'), '') // serve files exactly as built
console.log(`GitHub Pages: wrote ${PUBLIC_PATHS.length} pages + 404.html`)
