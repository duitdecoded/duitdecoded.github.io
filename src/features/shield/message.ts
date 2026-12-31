import { checkLink, findLinks, type LinkResult } from './link'
import { levelFor, type Level, type Sign } from './levels'

/**
 * Checks a pasted message against written rules in English and Malay.
 * This is NOT artificial intelligence. It runs in the browser; the message is never saved or sent.
 * To add a rule: add it to RULES, then add a real-looking example to tests/shield.test.ts.
 */

interface Rule { id: string; weight: number; title: string; why: string; test: RegExp; /** also needs this to be somewhere in the message */ and?: RegExp }

const CODE = '(?:otp|tac|one[- ]?time (?:pass(?:word|code)|pin)|verification code|security code|login code|kod (?:tac|otp|pengesahan|keselamatan|log masuk)|(?:4|5|6)[- ]?(?:digit|angka)(?:s)?(?: code| kod| number| pin)?)'
const SECRET = '(?:password|kata ?laluan|\\bpin\\b|\\bcvv\\b|card (?:number|details)|nombor kad|maklumat (?:kad|bank|perbankan)|bank(?:ing)? (?:details|login|info(?:rmation)?)|user ?name|user ?id|ic number|nombor (?:ic|kad pengenalan|mykad))'
const GIVE = '(?:send|give|share|forward|tell|reply|enter|key in|provide|submit|confirm|verify|update|need|hantar|bagi|beri|kongsi|masukkan|isi|sahkan|kemas ?kini|perlukan|nak)'
// "your bank details" is about the reader's own details, so it doesn't count as naming a bank
const NAMES = '(?:maybank|cimb|public bank|rhb|hong leong|ambank|bank islam|bsn|bank rakyat|affin|alliance bank|hsbc|ocbc|uob|gxbank|bank negara|\\bbnm\\b|pdrm|polis|police|lhdn|hasil|kwsp|\\bepf\\b|ptptn|perkeso|socso|jpj|mahkamah|court|customs|kastam|touch ?[‘’\']?n ?go|\\btng\\b|duitnow|\\byour bank\\b(?![‘’\']?s? (?:account|acc\\b|details?|info|card|number|no\\b|statement|balance|pin\\b|password|login|app\\b|slip|transfer|receipt))|(?:^|\\b(?:dari|daripada|ini|oleh) )bank anda|pihak bank)'
const MONEY = '(?:rm ?\\d[\\d,.]*|\\d[\\d,.]* ?ringgit)'
const FEE = '(?:(?:registration|processing|admin(?:istration)?|security|placement|training|activation|release|booking|refundable|yuran|bayaran|caj|deposit)[ -]?(?:fees?|deposit|payment|charges?|pendaftaran|pemprosesan|pentadbiran|keselamatan|proses|pengaktifan)|wang (?:pendahuluan|cagaran|proses)|deposit (?:keselamatan|dulu|dahulu))'
const OFFER = '(?:job|intern(?:ship)?|vacanc|salary|allowance|part[- ]?time|kerja|jawatan|gaji|elaun|scholarship|bursary|biasiswa|grant|geran|bantuan|loan|pinjaman|prize|hadiah|won|menang|winner|cash|wang tunai|reward|selected|terpilih)'

const re = (s: string) => new RegExp(s, 'i')
const RULES: Rule[] = [
  { id: 'otp', weight: 5, title: 'Asks for an OTP, TAC or login code', why: 'That code opens your account. No bank, app or officer needs you to pass it on.', test: re(`\\b${GIVE}\\b[^.!?\\n]{0,45}${CODE}|${CODE}[^.!?\\n]{0,40}\\b(?:to me|kat saya|pada saya|kepada (?:saya|kami)|sent to your phone|to (?:us|this number)|ke nombor ini)`) },
  { id: 'secret', weight: 5, title: 'Asks for a password, PIN, card or IC details', why: 'Real banks and government offices don’t ask for these by message.', test: re(`\\b${GIVE}\\b[^.!?\\n]{0,45}${SECRET}`) },
  { id: 'apk', weight: 5, title: 'Wants you to install an app file', why: 'Apps sent outside official stores can read your screen, steal codes and move money.', test: /\.apk\b|\bapk (?:file|fail)\b|unknown sources|sumber (?:yang )?tidak diketahui/i },
  { id: 'mule', weight: 5, title: 'Wants to use your bank account', why: 'This is how money mules are recruited. The account holder can be investigated and charged, even if they didn’t know.', test: /(?:rent|sewa|borrow|pinjam|use|guna(?:kan)?|jual|sell|let us use)\b[^.!?\n]{0,25}(?:your |anda |awak )?(?:bank )?(?:account|akaun|acc\b)|(?:receive|terima)[^.!?\n]{0,30}(?:payments?|bayaran|money|duit)[^.!?\n]{0,40}(?:transfer|pindah)/i },
  { id: 'fee', weight: 5, title: 'Asks you to pay before you get something', why: 'Paying first to unlock a job, prize, loan or aid is a classic advance-fee scam.', test: re(FEE), and: re(OFFER) },
  { id: 'fee-only', weight: 2, title: 'Mentions an upfront fee or deposit', why: 'Some deposits are normal, such as renting a room. Never pay one before you have verified who is asking.', test: re(FEE) },
  { id: 'threat', weight: 3, title: 'Threatens your account or legal trouble', why: 'Fear makes people act before they think. Real institutions let you call back and check.', test: /(?:account|akaun|card|kad|sim|number|nombor|service|wallet|access)[^.!?\n]{0,45}(?:suspend|block|frozen|freeze|deactivat|terminat|lock|restrict|digantung|disekat|dibekukan|ditutup|dinyahaktif|dihentikan)|(?:suspend|block|freeze|deactivate|terminate)\w*[^.!?\n]{0,20}(?:account|card|sim)|arrest|warrant|waran|tangkap|blacklist|senarai hitam|legal action|tindakan undang|money laundering|(?:pengubahan|penggubalan) wang/i },
  { id: 'urgent', weight: 2, title: 'Rushes you', why: 'A deadline stops you from checking. A real offer survives a phone call.', test: /\burgent(?:ly)?\b|\bsegera\b|immediately|\basap\b|act (?:now|fast)|(?:within|in|dalam(?: masa| tempoh)?) (?:the next )?\d+ ?(?:hours?|hrs?|minutes?|mins?|jam|minit)|last (?:chance|warning)|final (?:notice|warning|reminder)|notis (?:akhir|terakhir)|expir(?:es?|ing) (?:today|soon|tonight|in)|today only|hari ini (?:juga|sahaja|je)|before midnight|sebelum (?:tamat|terlambat|malam ini)|tamat tempoh|limited slots?|slot terhad|(?:pay|bayar|transfer|confirm|reply)[^.!?\n]{0,25}\b(?:now|today|sekarang|hari ini)\b/i },
  { id: 'aid', weight: 3, title: 'Offers government aid', why: 'Fake aid pages are common in Malaysia. Check aid only on a .gov.my website that you open yourself.', test: /(?:bantuan|subsid[iy]|\bsara\b|\bstr\b|sumbangan|madani|government (?:aid|grant|assistance)|duit raya kerajaan)[^!?\n]{0,120}(?:rm ?\d|percuma|free|claim|tuntut|mohon|apply|daftar|register|semak|layak|eligible|credited|dikreditkan|link|pautan)/i },
  { id: 'scholarship', weight: 2, title: 'Offers a scholarship', why: 'Real scholarships have an application, a deadline and an official page. You don’t win one you never applied for.', test: /(?:scholarship|biasiswa|bursary)[^!?\n]{0,100}(?:selected|terpilih|congrat|tahniah|claim|tuntut|guaranteed|dijamin|approved|diluluskan|fee|yuran|link)|(?:selected|terpilih|congrat|tahniah|approved)[^!?\n]{0,80}(?:scholarship|biasiswa|bursary)/i },
  { id: 'job', weight: 3, title: 'Job offer that sounds too easy', why: 'High pay with no interview or experience is a common hook. Check the company through its own website.', test: /no (?:interview|experience)|tanpa (?:temu ?duga|pengalaman)|easy (?:money|cash|job|rm)|kerja (?:mudah|senang)|duit mudah|(?:rm ?\d[\d,]*)[^.!?\n]{0,12}(?:per |a |\/ ?|se)(?:day|hour|hari|jam)|(?:like|follow|subscribe)[^.!?\n]{0,25}(?:youtube|tiktok|video|post|page)[^.!?\n]{0,40}(?:rm|earn|paid|commission|komisen)|(?:earn|jana)[^.!?\n]{0,20}rm ?\d|you(?: a|’|')re (?:hired|selected)[^.!?\n]{0,30}(?:job|intern|position)|selected for[^.!?\n]{0,30}(?:job|intern|position)/i },
  { id: 'parcel', weight: 3, title: 'Parcel problem', why: 'A small “release fee” is used to get your card details. Check the tracking number in the courier’s own app.', test: /(?:parcel|package|bungkusan|kurier|courier|pos ?laju|delivery|penghantaran|shipment)[^!?\n]{0,90}(?:on hold|held|ditahan|tertahan|fail|gagal|customs|kastam|release|fee|caj|bayar|\bpay\b|update|confirm|address|alamat|reschedule|link|pautan)/i },
  { id: 'bank', weight: 2, title: 'Uses the name of a bank or authority', why: 'Anyone can type a name, and sender IDs can be faked. Contact them using a number you find yourself.', test: re(NAMES), and: /https?:|www\.|\b[a-z\d-]+\.(?:com|my|net|xyz|top|info|online|site|example)\b|click|klik|call|hubungi|verify|sahkan|update|kemas ?kini|pay|bayar|transfer|link|pautan|account|akaun/i },
  { id: 'unusual-pay', weight: 4, title: 'Unusual way to pay', why: 'Gift cards, crypto and game credits are almost impossible to get back.', test: /gift ?cards?|(?:steam|google play|itunes|razer(?: gold)?) (?:card|pin|code|wallet|credit|kad)|bitcoin|\bbtc\b|\busdt\b|\bcrypto(?:currency)?\b/i },
  { id: 'pay', weight: 2, title: 'Asks you to send money', why: 'Check the name and account number on PDRM’s Semak Mule portal before paying someone you don’t know.', test: re(`(?:pay|bayar|transfer|bank ?in|pindahkan|deposit|send|hantar|pinjam|lend)[^.!?\\n]{0,45}(?:${MONEY}|duit|money|payment|full amount)|scan[^.!?\\n]{0,25}\\bqr\\b|imbas[^.!?\\n]{0,20}\\bqr\\b`) },
  { id: 'emotion', weight: 3, title: 'Plays on trust or panic', why: 'Someone you know may have been hacked or copied. Call their usual number before you help.', test: /don[’']?t tell (?:any|your|mum|mom|dad)|jangan (?:beri ?tahu|bagi ?tahu) (?:sesiapa|orang|mak|siapa)|keep (?:this|it) (?:a )?secret|rahsiakan|(?:this is )?my new number|(?:ni|ini) (?:nombor|no\.?|number) baru|(?:lost|hilang|broke|rosak)[^.!?\n]{0,15}(?:phone|telefon|fon)|please help me|(?:wallet|dompet|phone|telefon|fon)[^.!?\n]{0,12}(?:hilang|rosak|stolen|kena curi)|tolong (?:saya|aku)[^.!?\n]{0,25}(?:urgent|segera|duit|pinjam)/i },
  { id: 'emergency', weight: 3, title: 'An emergency that needs your money', why: 'Call the person, or someone near them, on a number you already have before sending anything.', test: /\bhospital\b|kemalangan|\baccident\b|\bbail\b|ikat jamin/i, and: re(`(?:transfer|bank ?in|send|hantar|pinjam|deposit|pay|bayar|need|perlu)[^.!?\\n]{0,40}(?:${MONEY}|duit|money|cash)`) },
  { id: 'free-money', weight: 3, title: 'Offers money for a scan or click', why: 'Real transfers arrive by themselves. You never need to scan or log in to receive money.', test: /(?:scan|imbas|click|klik|tap|tekan)[^.!?\n]{0,40}(?:receive|terima|get|dapat|claim|tuntut)[^.!?\n]{0,40}(?:rm ?\d|duit|money|cash|voucher)/i },
  { id: 'prize', weight: 3, title: 'Says you won something', why: 'You can’t win a draw you didn’t enter.', test: /you(?:[’']ve| have)? won|\bwinner\b|(?:anda|awak) (?:telah )?(?:menang|memenangi)|lucky draw|cabutan bertuah|claim your (?:prize|reward|gift|cash)|tuntut (?:hadiah|ganjaran)|free (?:gift|iphone|laptop)|(?:laptop|iphone) percuma/i },
  { id: 'invest', weight: 5, title: 'Promises investment returns', why: 'No real investment guarantees high, fast profit. Check the SC’s Investment Checker first.', test: /guaranteed (?:returns?|profit|income)|(?:returns?|profit|pulangan|untung|keuntungan)[^.!?\n]{0,25}(?:guaranteed|dijamin|\d+ ?%|lumayan)|(?:\d+ ?%)[^.!?\n]{0,20}(?:daily|per day|a day|sehari|weekly|a week|seminggu|profit|return)|double your (?:money|investment)|gandakan (?:duit|wang)|risk[- ]free invest|modal rm ?\d[^!?\n]{0,30}(?:untung|dapat|jadi)/i },
  { id: 'seller', weight: 3, title: 'Seller wants payment outside the platform', why: 'Buyer protection usually stops when you pay by direct transfer.', test: /(?:ticket|tiket|item|barang|seller|cod|preloved|shopee|lazada|carousell|marketplace)[^!?\n]{0,120}(?:transfer (?:first|dulu|direct)|bank ?in (?:first|dulu)|pay (?:me )?(?:first|direct|outside)|bayar (?:dulu|direct|terus)|full payment|outside (?:the )?(?:app|platform)|luar (?:app|platform|aplikasi)|many (?:people|others)|ramai (?:lagi )?(?:orang )?(?:nak|tunggu))|(?:ticket|tiket|item|barang|selling|jual)[^!?\n]{0,120}(?:bank transfer only|no cod\b|(?:dm|pm) (?:me )?to buy)|(?:transfer (?:first|dulu)|full payment first)[^!?\n]{0,100}(?:ticket|tiket|item|barang)/i },
  { id: 'install', weight: 3, title: 'Tells you to install something', why: 'Only install apps you searched for yourself in the official app store.', test: /(?:install|download|muat ?turun|pasang)[^.!?\n]{0,40}(?:app\b|apps\b|application|aplikasi|file|fail|software|anydesk|teamviewer)/i },
  { id: 'code-page', weight: 3, title: 'Mentions a “verification” step through a link', why: 'Pages reached from a message can copy a real login screen.', test: /(?:click|klik|tap|tekan|open|buka|visit|layari|follow)[^.!?\n]{0,45}(?:link|pautan|below|here|bawah|sini|http|www)[^.!?\n]{0,45}(?:verify|confirm|update|unlock|claim|sahkan|kemas ?kini|tuntut|log ?in|log masuk)|(?:verify|confirm|update|unlock|claim|sahkan|kemas ?kini|tuntut)[^.!?\n]{0,60}(?:click|klik|link|pautan|here|di sini|https?:|www)/i },
  { id: 'greeting', weight: 1, title: 'Doesn’t use your name', why: 'A small clue only. Mass messages often start this way.', test: /dear (?:valued )?(?:customer|user|sir|student|member|account holder)|pelanggan (?:yang )?(?:dihormati|setia)|salam pelanggan/i },
  { id: 'move', weight: 1, title: 'Moves you to another chat app', why: 'Leaving the original platform makes a scam harder to report.', test: /(?:whatsapp|telegram|wechat|wasap)[^.!?\n]{0,20}(?:me|us|saya|kami|now|sekarang|\+?\d{6})|\bwa\.me\b|\bt\.me\b/i },
]

/** "Never share your OTP" is a warning, not a request, so that sentence is skipped for the two "asks for…" rules. */
const WARNING = /(?:\bnever\b|\bnot\b|don[’']?t|\bjangan\b|tidak akan|takkan|won[’']?t|elakkan)(?:\s+(?:sesekali|ever|sekali-kali|please|to))?\s+(?:be asked to\s+)?(?:share|give|send|reveal|ask|disclose|forward|tell|berkongsi|kongsi(?:kan)?|beri(?:kan)?|dedah(?:kan)?|minta|meminta|bagi)/i

/** Hides long numbers, so codes and account numbers aren't repeated on screen. */
export const mask = (s: string) => s.replace(/\d(?:[\d -]{2,}\d)/g, m => (/^(?:19|20)\d\d$/.test(m) ? m : m.replace(/\d/g, '•')))

export interface MessageResult {
  level: Level
  signs: Sign[]
  links: LinkResult[]
  /** Things the visitor should know about how well this could be checked. */
  notes: string[]
}

export const MAX_MESSAGE = 5000

export function messageProblem(text: string): string {
  const t = text.trim()
  if (!t) return 'Paste a message first.'
  if (t.replace(/\s/g, '').length < 12) return 'That’s too short to check. Paste the whole message.'
  if (text.length > MAX_MESSAGE) return `That’s ${text.length.toLocaleString('en-MY')} characters. Please paste ${MAX_MESSAGE.toLocaleString('en-MY')} or fewer.`
  return ''
}

export function checkMessage(raw: string): MessageResult {
  const text = raw.normalize('NFKC').replace(/[\u200B-\u200F\u2060\uFEFF\u00AD]/g, '').replace(/[ \t]+/g, ' ')
  // Text read from a screenshot breaks lines mid-sentence, so rules also see it with single line breaks joined
  const flat = text.replace(/[ \t]*\r?\n[ \t]*(?=\S)/g, (br, at: number) => (text[at - 1] === '\n' || /\n.*\n/s.test(br) ? br : ' '))
  const asked = (t: string) => t.split(/(?<=[.!?\n])\s*/).filter(s => !WARNING.test(s)).join('\n')
  // A genuine "do not / share your OTP" split over two lines must stay a warning, not become a request
  const split = WARNING.test(flat) && !text.split('\n').some(l => WARNING.test(l))
  const signs: Sign[] = []
  for (const r of RULES) {
    const own = r.id === 'otp' || r.id === 'secret'
    const m = (own ? asked(split ? flat : text) : text).match(r.test) ?? (own ? asked(flat) : flat).match(r.test)
    if (m && (!r.and || r.and.test(flat))) signs.push({ id: r.id, weight: r.weight, title: r.title, why: r.why, found: clip(mask(m[0])) })
  }
  const has = (id: string) => signs.some(s => s.id === id)
  const drop = (id: string) => { const i = signs.findIndex(s => s.id === id); if (i >= 0) signs.splice(i, 1) }
  if (has('fee')) drop('fee-only')
  if (has('apk')) drop('install')

  const links = findLinks(text).map(l => checkLink(l)).filter((l): l is LinkResult => !('error' in l))
  const worst = [...links].sort((a, b) => rank(b.level) - rank(a.level))[0]
  if (worst) {
    const w = worst.level === 'high' ? 5 : worst.level === 'suspicious' ? 3 : worst.level === 'verify' ? 1 : 0
    if (w) signs.push({ id: 'link', weight: w, title: w === 5 ? 'Contains a high-risk link' : w === 3 ? 'Contains a suspicious link' : 'Contains a link we don’t recognise', why: worst.signs[0] ? `${worst.signs[0].title}.` : 'Don’t open it from the message. Find the official website or app yourself.', found: worst.site })
  }

  const notes: string[] = []
  const letters = text.match(/\p{L}/gu) ?? []
  const other = letters.filter(c => !/\p{Script=Latin}/u.test(c)).length
  if (letters.length && other / letters.length > 0.3) notes.push('Our rules only understand English and Malay. Much of this message is in another script, so we may have missed warning signs.')
  if (new RegExp(`${CODE}[^.!?\\n]{0,25}\\d{4,8}|\\b\\d{4,8}\\b[^.!?\\n]{0,30}${CODE}`, 'i').test(flat)) notes.push('This message seems to contain a one-time code. Never pass it to anyone, even someone who says they’re from your bank. If you didn’t ask for it, contact your bank.')

  let level = levelFor(signs)
  if (level === 'none' && notes.length) level = 'verify'
  return { level, signs: signs.sort((a, b) => b.weight - a.weight), links, notes }
}
const rank = (l: Level) => ({ none: 0, verify: 1, suspicious: 2, high: 3 })[l]
const clip = (s: string) => { const t = s.replace(/\s+/g, ' ').trim(); return t.length > 90 ? `${t.slice(0, 88)}…` : t }
