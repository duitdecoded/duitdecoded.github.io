import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { NOINDEX, PUBLIC_PATHS, SEO, SITE_URL, canonicalUrl, seoFor } from '../src/data/seo.ts'

test('seo: every public page has its own title and description, and no others are listed', () => {
  assert.deepEqual(Object.keys(SEO).sort(), [...PUBLIC_PATHS].sort())
  const all = Object.values(SEO)
  assert.equal(new Set(all.map(s => s.title)).size, all.length, 'unique titles')
  assert.equal(new Set(all.map(s => s.description)).size, all.length, 'unique descriptions')
  for (const [path, s] of Object.entries(SEO)) {
    assert.ok(s.title.length <= 65 && s.title.includes('Duit Decoded'), `${path} title`)
    assert.ok(s.description.length >= 70 && s.description.length <= 165, `${path} description`)
  }
})

test('seo: sitemap lists exactly the public pages, using their canonical addresses', () => {
  const urls = [...readFileSync('public/sitemap.xml', 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1])
  assert.deepEqual(urls.sort(), PUBLIC_PATHS.filter(p => !NOINDEX.includes(p)).map(canonicalUrl).sort())
})

test('seo: robots.txt allows crawling and points to the sitemap', () => {
  const robots = readFileSync('public/robots.txt', 'utf8')
  assert.match(robots, /^User-agent: \*\nAllow: \/$/m)
  assert.doesNotMatch(robots, /^Disallow: \S/m)
  assert.ok(robots.includes(`Sitemap: ${SITE_URL}/sitemap.xml`))
})

test('seo: addresses work with or without the ending slash; unknown pages are not listed', () => {
  assert.equal(seoFor('/tools/'), SEO['/tools'])
  assert.equal(seoFor('/'), SEO['/'])
  assert.equal(seoFor('/no-such-page'), undefined)
})

test('seo: every file that names the live address uses the same one', () => {
  assert.equal(readFileSync('public/CNAME', 'utf8').trim(), new URL(SITE_URL).host)
  const html = readFileSync('index.html', 'utf8')
  assert.ok(html.includes(`property="og:url" content="${SITE_URL}/"`))
  for (const tag of ['property="og:image"', 'name="twitter:image"']) assert.ok(html.includes(`${tag} content="${SITE_URL}/og-image.png"`), tag)
  for (const file of ['index.html', 'public/robots.txt', 'public/sitemap.xml', 'src/data/seo.ts']) {
    assert.ok(!readFileSync(file, 'utf8').includes('duitdecoded.github.io'), `${file} still has the old address`)
  }
})
