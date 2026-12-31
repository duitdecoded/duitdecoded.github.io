import { levelFor, type Level, type Sign } from './levels'

/**
 * Looks at how a web address is written. It never opens the address and never sends it anywhere.
 * It is a set of written rules, not a threat database: it cannot know whether a site has been reported.
 */

/** `names`: how the brand appears inside addresses. `sites`: its real websites (checked 31 December 2026). */
const BRANDS: { brand: string; names: string[]; sites: string[] }[] = [
  { brand: 'Maybank', names: ['maybank', 'maybank2u', 'mayu2u'], sites: ['maybank2u.com.my', 'maybank.com'] },
  { brand: 'CIMB', names: ['cimb', 'cimbclicks'], sites: ['cimb.com.my', 'cimb.com', 'cimbclicks.com.my'] },
  { brand: 'Public Bank', names: ['publicbank', 'pbebank'], sites: ['publicbankgroup.com', 'pbebank.com'] },
  { brand: 'RHB', names: ['rhb', 'rhbgroup'], sites: ['rhbgroup.com'] },
  { brand: 'Hong Leong Bank', names: ['hongleong', 'hlb', 'hongleongconnect'], sites: ['hlb.com.my', 'hongleongconnect.my'] },
  { brand: 'AmBank', names: ['ambank'], sites: ['ambank.com.my', 'ambankgroup.com'] },
  { brand: 'Bank Islam', names: ['bankislam'], sites: ['bankislam.com'] },
  { brand: 'BSN', names: ['bsn', 'mybsn'], sites: ['bsn.com.my', 'mybsn.com.my'] },
  { brand: 'Bank Rakyat', names: ['bankrakyat'], sites: ['bankrakyat.com.my'] },
  { brand: 'Alliance Bank', names: ['alliancebank'], sites: ['alliancebank.com.my'] },
  { brand: 'Affin Bank', names: ['affinbank', 'affinalways'], sites: ['affinalways.com'] },
  { brand: 'HSBC', names: ['hsbc'], sites: ['hsbc.com.my'] },
  { brand: 'OCBC', names: ['ocbc'], sites: ['ocbc.com.my'] },
  { brand: 'UOB', names: ['uob'], sites: ['uob.com.my'] },
  { brand: 'GXBank', names: ['gxbank'], sites: ['gxbank.my'] },
  { brand: 'Touch ’n Go', names: ['touchngo', 'touchandgo', 'tngdigital', 'tng', 'tngo', 'tngewallet'], sites: ['tngdigital.com.my', 'touchngo.com.my'] },
  { brand: 'BigPay', names: ['bigpay', 'bigpayme'], sites: ['bigpayme.com'] },
  { brand: 'DuitNow', names: ['duitnow', 'paynet'], sites: ['paynet.my', 'duitnow.my'] },
  { brand: 'Grab', names: ['grab', 'grabpay'], sites: ['grab.com'] },
  { brand: 'Shopee', names: ['shopee'], sites: ['shopee.com.my'] },
  { brand: 'Lazada', names: ['lazada'], sites: ['lazada.com.my'] },
  { brand: 'Carousell', names: ['carousell'], sites: ['carousell.com.my'] },
  { brand: 'Pos Malaysia', names: ['posmalaysia', 'poslaju'], sites: ['pos.com.my'] },
  { brand: 'J&T Express', names: ['jtexpress', 'jntexpress', 'jnt'], sites: ['jtexpress.my'] },
  { brand: 'DHL', names: ['dhl'], sites: ['dhl.com'] },
  { brand: 'Ninja Van', names: ['ninjavan'], sites: ['ninjavan.co'] },
  { brand: 'Maxis', names: ['maxis'], sites: ['maxis.com.my', 'hotlink.com.my'] },
  { brand: 'CelcomDigi', names: ['celcomdigi', 'celcom'], sites: ['celcomdigi.com'] },
  { brand: 'Unifi', names: ['unifi'], sites: ['unifi.com.my'] },
  { brand: 'Netflix', names: ['netflix'], sites: ['netflix.com'] },
  { brand: 'Telegram', names: ['telegram'], sites: ['telegram.org', 't.me'] },
  { brand: 'WhatsApp', names: ['whatsapp'], sites: ['whatsapp.com', 'wa.me'] },
  { brand: 'Instagram', names: ['instagram'], sites: ['instagram.com'] },
  { brand: 'Facebook', names: ['facebook'], sites: ['facebook.com'] },
  { brand: 'PayPal', names: ['paypal'], sites: ['paypal.com'] },
  // Government bodies: the real sites all end in .gov.my
  { brand: 'Bank Negara Malaysia', names: ['bnm', 'banknegara', 'bnmgov'], sites: ['gov.my'] },
  { brand: 'the police (PDRM)', names: ['pdrm', 'mybayar'], sites: ['gov.my'] },
  { brand: 'LHDN', names: ['lhdn', 'hasil', 'hasilgov'], sites: ['gov.my'] },
  { brand: 'KWSP (EPF)', names: ['kwsp', 'epf'], sites: ['gov.my'] },
  { brand: 'PTPTN', names: ['ptptn'], sites: ['gov.my'] },
  { brand: 'PERKESO', names: ['perkeso', 'socso'], sites: ['gov.my'] },
  { brand: 'MyKad services', names: ['mykad', 'mykadc'], sites: ['gov.my'] },
  { brand: 'a government aid programme', names: ['bantuan', 'bantuanmadani', 'bantuantunai', 'subsidi', 'str2027', 'sararm300'], sites: ['gov.my'] },
]
/** Names this distinctive count even when they are glued to other words. Shorter ones must stand alone. */
const DISTINCT = new Set(['cimb', 'ptptn', 'kwsp', 'pdrm', 'lhdn', 'ocbc', 'hsbc'])

const SHORT = new Set(['bit.ly', 'tinyurl.com', 't.co', 'goo.gl', 'ow.ly', 'is.gd', 'v.gd', 'buff.ly', 'rebrand.ly', 'cutt.ly', 'shorturl.at', 'rb.gy', 's.id', 'tiny.cc', 't.ly', 'bl.ink', 'soo.gd', 'lnkd.in', 'shorturl.asia', 'n9.cl', 'qrco.de', 'tr.ee', 'linktr.ee', 'shope.ee', 'wasap.my'])
const HOSTED = ['blogspot.com', 'wordpress.com', 'weebly.com', 'wixsite.com', 'github.io', 'netlify.app', 'vercel.app', 'pages.dev', 'workers.dev', 'web.app', 'firebaseapp.com', 'glitch.me', 'carrd.co', 'godaddysites.com', 'mystrikingly.com', 'ngrok-free.app', 'my.canva.site']
const FORMS = ['forms.gle', 'docs.google.com', 'sites.google.com', 'jotform.com', 'typeform.com', 'form.jotform.com']
const MULTI = ['com.my', 'net.my', 'org.my', 'gov.my', 'edu.my', 'mil.my', 'name.my', 'biz.my', 'my.id', 'co.id', 'web.id', 'or.id', 'com.sg', 'gov.sg', 'edu.sg', 'co.uk', 'org.uk', 'ac.uk', 'com.au', 'co.jp', 'co.kr', 'co.th', 'com.cn', 'com.hk', 'com.tw', 'co.in', 'com.ph', 'com.vn', 'com.br', ...HOSTED]
const CHEAP = new Set(['xyz', 'top', 'click', 'icu', 'live', 'vip', 'buzz', 'cc', 'tk', 'ml', 'ga', 'cf', 'gq', 'sbs', 'cyou', 'cfd', 'rest', 'quest', 'lol', 'monster', 'my.id', 'pw', 'bond', 'win', 'loan'])

export interface LinkResult {
  /** What the visitor typed, tidied up. Always shown as text, never as something to tap. */
  shown: string
  host: string
  /** The part that decides who owns the site, e.g. "example.com.my". */
  site: string
  signs: Sign[]
  level: Level
  /** Set when the site is on our short list of real addresses. */
  official?: string
}

export function siteOf(host: string): string {
  const parts = host.split('.')
  const suffix = MULTI.filter(s => host.endsWith(`.${s}`)).sort((a, b) => b.length - a.length)[0]
  return parts.slice(-(suffix ? suffix.split('.').length + 1 : 2)).join('.')
}
const under = (host: string, site: string) => host === site || host.endsWith(`.${site}`)

/** 0→o, 1→l, rn→m … so "rnaybank" and "maybank" compare as equal. */
const plain = (s: string) => s.replace(/0/g, 'o').replace(/[1|]/g, 'l').replace(/3/g, 'e').replace(/5/g, 's').replace(/4/g, 'a').replace(/rn/g, 'm').replace(/vv/g, 'w')

/** True when one letter is added, missing, changed or swapped. */
export function oneApart(a: string, b: string): boolean {
  if (a === b || Math.abs(a.length - b.length) > 1) return false
  let i = 0
  while (i < a.length && a[i] === b[i]) i++
  const x = a.slice(i), y = b.slice(i)
  return x.slice(1) === y.slice(1) || x.slice(1) === y || x === y.slice(1) || (x[0] === y[1] && x[1] === y[0] && x.slice(2) === y.slice(2))
}

/** Turns pasted text into a web address, or returns a friendly problem. */
export function readLink(input: string): { url: URL } | { error: string } {
  // People often share dangerous links written as hxxp:// or example[.]com
  const t = input.trim().replace(/^[<("'“]+|[>)"'”,]+$/g, '').replace(/^hxxp/i, 'http').replace(/\[\.\]|\(\.\)/g, '.')
  if (!t) return { error: 'Paste a link first.' }
  if (/\s/.test(t)) return { error: 'That looks like more than one link or a whole message. Paste just the link, or use the message checker.' }
  if (t.length > 2000) return { error: 'That link is too long to check here.' }
  if (/^[^/?#]+@[^/?#]+$/.test(t) && !/^https?:/i.test(t)) return { error: 'That looks like an email address, not a website link.' }
  if (/^[a-z][a-z\d+.-]*:/i.test(t) && !/^https?:\/\//i.test(t) && !/^[^/]+:\d+(\/|$)/.test(t)) return { error: 'We can only check website links that start with http:// or https://.' }
  try {
    const url = new URL(/^https?:\/\//i.test(t) ? t : `https://${t}`)
    const ip = /^\d+(\.\d+){3}$/.test(url.hostname) || url.hostname.startsWith('[')
    if (!ip && !/^([a-z\d_-]+\.)+([a-z]{2,}|xn--[a-z\d-]+)$/i.test(url.hostname)) return { error: 'That doesn’t look like a full website link. It should look like example.com.' }
    return { url }
  } catch { return { error: 'That doesn’t look like a website link. It should look like example.com.' } }
}

export function checkLink(input: string): LinkResult | { error: string } {
  const r = readLink(input)
  if ('error' in r) return r
  const { url } = r, host = url.hostname.toLowerCase().replace(/\.$/, ''), site = siteOf(host)
  const signs: Sign[] = []
  const add = (id: string, weight: number, title: string, why: string, found?: string) => signs.push({ id, weight, title, why, found })
  const ip = /^\d+(\.\d+){3}$/.test(host) || host.startsWith('[')
  const rest = decodeSafe(url.pathname + url.search).toLowerCase()
  const known = BRANDS.find(b => b.sites.some(s => under(host, s)))
  const official = known ? (under(host, 'gov.my') ? 'a Malaysian government website (.gov.my)' : known.brand) : undefined

  if (url.username || url.password) add('at-sign', 5, 'Hides the real website', 'Everything before the @ is ignored. The link really goes to the part after it.', host)
  if (ip) add('ip', 4, 'Uses numbers instead of a name', 'Real companies use a website name. A row of numbers hides who runs the site.', host)
  if (/\.(apk|xapk|apks)$/.test(url.pathname.toLowerCase())) add('apk', 5, 'Downloads an Android app file', 'Apps sent as .apk files are a common way to put banking malware on phones. Only install from official app stores.', url.pathname.split('/').pop())

  if (!known && !ip) {
    const labels = host.split('.'), words = host.split(/[.\-_]/).filter(Boolean), sld = site.split('.')[0]
    const inHost = (n: string) => words.includes(n) || ((n.length >= 6 || DISTINCT.has(n)) && host.replace(/[-_]/g, '').includes(n))
    const hit = BRANDS.find(b => b.names.some(inHost))
    if (hit) {
      const exact = hit.names.includes(sld) && BRANDS.filter(b => b.names.some(inHost)).length === 1 && !hit.sites.includes('gov.my') && !HOSTED.some(h => under(host, h)) && !CHEAP.has(site.slice(sld.length + 1))
      const name = hit.names.filter(inHost).sort((a, b) => b.length - a.length)[0]
      if (exact) add('brand-unlisted', 3, `Uses the name ${hit.brand}, but we don’t recognise the address`, `It could be a branch in another country or a copy. The address we know is ${hit.sites[0]}.`, site)
      else add('brand', 5, `Uses the name of ${hit.brand} on a different website`, hit.sites.includes('gov.my') ? 'Malaysian government websites end in .gov.my. This one doesn’t.' : `Anyone can put a brand name in a link. The real address we know is ${hit.sites[0]}.`, name)
    } else {
      const near = BRANDS.flatMap(b => b.names.filter(n => n.length >= 6).map(n => ({ b, n }))).find(({ n }) => [...labels, ...words].some(l => l !== n && l.length >= 5 && (plain(l) === plain(n) || oneApart(l, n) || oneApart(plain(l), n))))
      if (near) add('lookalike', 5, `Looks like a misspelling of ${near.b.brand}`, 'Scammers swap or add one letter so a fake address looks right at a glance.', sld)
    }
    if (/gov/.test(host) && !/(^|\.)gov(\.[a-z]{2})?$/.test(host) && !hit?.sites.includes('gov.my')) add('gov', 5, 'Pretends to be a government website', 'Malaysian government websites end in .gov.my. This one only has “gov” somewhere in the name.', host)
  }
  if (/(^|\.)xn--/.test(host)) add('punycode', 4, 'Contains disguised letters', 'Some letters from other alphabets look the same as English ones. This is used to copy real addresses.', host)
  if (SHORT.has(host) || SHORT.has(site)) add('short', 3, 'Shortened link', 'You can’t see where it goes until you open it. Ask the sender for the full address, or find the page yourself.', host)
  if (HOSTED.some(h => under(host, h) && host !== h)) add('hosted', 2, 'Built on a free website service', 'Anyone can make one of these in minutes. Banks, couriers and government offices don’t use them for payments or logins.', site)
  if (FORMS.some(f => under(host, f))) add('form', 2, 'An online form anyone can make', 'Clubs use these too, but never type passwords, card details, OTPs or your full IC number into one.', host)
  if (!ip && [...CHEAP].some(t => host.endsWith(`.${t}`))) add('ending', 2, 'Unusual website ending', 'This ending is cheap and quick to register, so scam sites often use it. Real sites can use it too.', `.${site.split('.').slice(1).join('.')}`)
  const extra = host.slice(0, -site.length).split('.').filter(x => x && x !== 'www')
  if (!known && !ip && extra.length >= 2) add('subdomains', 2, 'Many parts before the real address', 'Only the end of a website name shows who owns it. Extra parts at the front can say anything.', host)
  if (!known && (site.match(/-/g) ?? []).length >= 2) add('hyphens', 2, 'Several words joined with dashes', 'Long names like “claim-your-prize-now” are often made for a single scam.', site)
  const bait = /(login|log-in|signin|verify|verif|secure|update|claim|tuntut|semak|sahkan|otp|tac|unlock|suspend|reward|hadiah|refund|saman|parcel|release|free-?gift)/
  if (!known) {
    const b = host.match(bait)?.[0]
    if (b) add('bait', 2, 'Uses an “act now” word in its name', 'Words like claim, verify or login are there to make you type your details.', b)
    else { const p = rest.match(bait)?.[0]; if (p) add('bait-path', 1, 'Asks you to log in, verify or claim', 'Find the page yourself through the official app or website instead.', p) }
  }
  if (/[?&][^=]*=https?:\/\//.test(rest)) add('redirect', 1, 'May send you on to another website', 'The link contains a second address inside it.')
  if (url.protocol === 'http:') add('http', 1, 'No secure connection', 'It starts with http, not https. Note that https alone doesn’t prove a site is honest: scam sites use it too.', 'http://')
  if (url.port) add('port', 2, 'Unusual connection number', 'Normal websites don’t need a number after the name.', `:${url.port}`)

  // An address we simply don't know is never called "no warning signs"
  const level = signs.length ? levelFor(signs) : official ? 'none' : 'verify'
  return { shown: url.href.replace(/\/$/, ''), host, site: ip ? host : site, signs: signs.sort((a, b) => b.weight - a.weight), level, official }
}

function decodeSafe(s: string) { try { return decodeURIComponent(s) } catch { return s } }

/** Finds links inside a message, including ones written without https://. */
export function findLinks(text: string): string[] {
  const t = text.replace(/\[\.\]/g, '.').replace(/hxxp/gi, 'http')
  const re = /(?<![@\w.])(?:https?:\/\/[^\s<>"“”]+|(?:[a-z\d](?:[a-z\d-]*[a-z\d])?\.)+(?:com|my|net|org|info|biz|xyz|top|click|icu|live|vip|shop|store|online|site|app|dev|link|me|ly|gl|gd|co|cc|io|id|sg|cn|tk|ml|ga|cf|gq|sbs|cyou|cfd|asia|page|web|example|at|ee|gle)(?![a-z\d@-])(?::\d+)?(?:\/[^\s<>"“”]*)?)/gi
  return [...new Set((t.match(re) ?? []).map(l => l.replace(/[.,!?;:)\]'’]+$/, '')))].slice(0, 5)
}
