import { NOINDEX, canonicalUrl, cleanPath, seoFor } from '../data/seo'

function setMeta(attr: 'name' | 'property', key: string, content: string | null) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`)
  if (content === null) { el?.remove(); return }
  if (!el) { el = document.createElement('meta'); el.setAttribute(attr, key); document.head.append(el) }
  el.content = content
}

/** Keeps the title, description, canonical link and sharing tags in step while visitors move between pages. */
export function applySeo(pathname: string, fallbackTitle: string) {
  const seo = seoFor(pathname)
  document.title = seo?.title ?? fallbackTitle
  let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')
  setMeta('name', 'robots', seo && !NOINDEX.includes(cleanPath(pathname)) ? null : 'noindex')
  if (!seo) { link?.remove(); return }
  const url = canonicalUrl(cleanPath(pathname))
  if (!link) { link = document.createElement('link'); link.rel = 'canonical'; document.head.append(link) }
  link.href = url
  setMeta('name', 'description', seo.description)
  setMeta('property', 'og:title', seo.title)
  setMeta('property', 'og:description', seo.description)
  setMeta('property', 'og:url', url)
  setMeta('name', 'twitter:title', seo.title)
  setMeta('name', 'twitter:description', seo.description)
}
