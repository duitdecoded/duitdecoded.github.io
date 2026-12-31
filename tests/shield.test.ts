import { test } from 'node:test'
import assert from 'node:assert/strict'
import { checkMessage, mask, messageProblem, MAX_MESSAGE } from '../src/features/shield/message.ts'
import { checkLink, findLinks, oneApart, siteOf } from '../src/features/shield/link.ts'
import { ALERTS, ALERT_TOPICS, isOld, newestFirst, showDate } from '../src/features/shield/alerts.ts'
import { BANKS, OFFICIAL, SITUATIONS, telHref } from '../src/features/shield/sources.ts'
import { EXAMPLES } from '../src/features/shield/examples.ts'
import { CHECKUP, MAX_POINTS, hygiene } from '../src/features/shield/checkup.ts'
import { fileProblem } from '../src/features/shield/ocr.ts'
import { SITE } from '../src/config.ts'
import { SCAM_CASES } from '../src/data/challenges.ts'

const link = (s: string) => { const r = checkLink(s); if ('error' in r) throw new Error(`${s}: ${r.error}`); return r }
const ids = (s: string) => checkMessage(s).signs.map(x => x.id)

test('message: scams in English and Malay are flagged', () => {
  const HIGH = [
    'Your parcel is on hold. Pay RM1.50 within 2 hours to release: parcel-release-my.example',
    'Congrats!! You are selected for remote internship RM2,500/month. No interview needed. Pay RM150 processing fee today to lock your slot.',
    'Eh sorry bro I accidentally sent my code to your phone. Can forward me the 6 digits? Urgent!!',
    'Easy RM200! Just let us use your bank account to receive some payments, then transfer out. 100% legal.',
    'MAYBANK: Akaun anda telah digantung. Sila sahkan segera di http://maybank2u-verify.top/login',
    'Tahniah! Anda terpilih menerima biasiswa RM5,000. Bayar yuran pemprosesan RM80 hari ini.',
    'PROGRAM BANTUAN LAPTOP PERCUMA 2026. Semak kelayakan: semakan-madani.my.id',
    'Hi, sila bagi nombor TAC yang bank hantar tadi',
    'Install this app to track your order: http://track.example/delivery.apk',
    'Polis Bukit Aman: akaun anda terlibat pengubahan wang haram. Pindahkan duit RM3000 ke akaun selamat segera.',
    'Invest RM500 today and get guaranteed returns of 20% per week!',
    'Mum this is my new number, I lost my phone. Please transfer RM800 urgent, don’t tell dad',
    'Selling 2 concert tickets below price, many people asking. Transfer first RM400 then I send ticket. Urgent only today only.',
    'Your RM300 SARA subsidy has been credited to your MyKad account https://sara.mykadc.com/my',
    'TNG eWallet: your account will be suspended within 24 hours. Verify here bit.ly/tng-verify',
  ]
  for (const m of HIGH) assert.equal(checkMessage(m).level, 'high', `${m}\n${ids(m)}`)
})

// Written after the rules, to see how they cope with messages they weren't built around
test('message: a second set of scams is at least suspicious', () => {
  for (const m of [
    'RM0 PDRM: Anda mempunyai saman tertunggak RM150. Bayar sebelum 31/12 untuk diskaun 70% https://mybayar-pdrm.info',
    'Hello, I am Jenny from HR. We need part timer, only like videos, earn RM50-RM300 daily. Interested? Add my WhatsApp 0112345678',
    'Salam puan, saya pegawai LHDN. Puan ada tunggakan cukai RM8,000. Jika tidak bayar waran tangkap akan dikeluarkan.',
    'Dear student, university finance office here. Your fee payment failed. Kindly transfer RM1200 to this new account 5123 4456 7788 before 5pm or be barred from exam.',
    'Bro tolong bank in rm200 dulu, wallet aku hilang, esok aku bayar balik',
    'Assalamualaikum, telegram anda akan dipadam. Sahkan di telegram-my.cc',
    'KL concert ticket CAT 1 RM600 only, DM to buy, bank transfer only no COD',
    'Scan QR ini untuk terima duit raya RM100 dari TNG eWallet',
    'Your son had an accident and is at the hospital. Please send RM2000 for the deposit.',
  ]) assert.ok(['high', 'suspicious'].includes(checkMessage(m).level), `${m}\n${ids(m)}`)
})

test('message: ordinary messages are not called high risk or suspicious', () => {
  const OK = [
    'Reminder: 2 library books are due on Friday. Renew them in the student portal or at the counter.',
    'Weh jom makan mamak malam ni, pukul 9 ok tak?',
    'Hi all, the RM20 T-shirt payment is at the booth on Wednesday, 12–2pm. Get a receipt from me when you pay.',
    'Class cancelled tomorrow, Dr Lim will upload the slides tonight. See you next week!',
    'Assignment 2 submission extended to Sunday 11.59pm on the LMS.',
    'Your order has been shipped and will arrive on Thursday. Thank you for shopping with us.',
    'Mak kat hospital teman nenek checkup, balik lambat sikit. Lauk dalam peti ais',
    'Maybank: RM50.00 was transferred to ALI BIN ABU on 30/12/26. If this was not you, call the number on the back of your card.',
    'Hi, regarding your room viewing on Saturday, the rent is RM450 and the deposit is one month. Can you come at 3pm?',
    'Your interview for the marketing intern position is on Monday at 10am at our office. Please bring your CV.',
    'Jom tengok konsert! Tiket dah beli kat website rasmi, nanti aku forward resit',
    'Happy birthday! Have a great day ahead and see you at dinner.',
  ]
  for (const m of OK) assert.ok(['none', 'verify'].includes(checkMessage(m).level), `${m}\n${ids(m)}`)
  assert.equal(checkMessage(OK[1]).level, 'none')
})

test('message: agrees with every case in the Spot the Scam game', () => {
  for (const c of SCAM_CASES) assert.equal(['high', 'suspicious'].includes(checkMessage(c.text).level), c.redFlag, `${c.id} ${ids(c.text)}`)
})

test('message: "never share your OTP" is a warning, not a request, but the code still gets a caution', () => {
  const r = checkMessage('RM0.00 Your TAC is 482913 for login. Never share your TAC with anyone.')
  assert.ok(!r.signs.some(s => s.id === 'otp' || s.id === 'secret'), ids('x').join())
  assert.notEqual(r.level, 'none'); assert.ok(r.notes.some(n => n.includes('one-time code')))
  assert.ok(ids('Do not ignore this. Send your OTP to us now.').includes('otp'))
  assert.ok(ids('Don’t worry just send the OTP to me').includes('otp'))
  assert.ok(!ids('Jangan sesekali berkongsi kata laluan anda dengan sesiapa.').includes('secret'))
})

test('message: hidden characters do not beat the rules, and other scripts are not called clear', () => {
  assert.ok(ids('Please send me your O\u200BTP code now').includes('otp'))
  const zh = checkMessage('您的包裹已被海关扣留,请立即支付费用以便放行。')
  assert.equal(zh.level, 'verify'); assert.ok(zh.notes[0].includes('English and Malay'))
})

test('message: empty, short and very long input', () => {
  assert.ok(messageProblem('   ')); assert.ok(messageProblem('hi')); assert.ok(messageProblem('a'.repeat(MAX_MESSAGE + 1)))
  assert.equal(messageProblem('Your parcel is on hold.'), '')
  const long = 'Please transfer the money urgent klik pautan RM '.repeat(104).slice(0, MAX_MESSAGE)
  const t = performance.now(); checkMessage(long); checkMessage('a'.repeat(MAX_MESSAGE)); checkMessage('rm1 '.repeat(1250)); checkMessage('a-'.repeat(2500)); checkMessage('a.'.repeat(2500))
  assert.ok(performance.now() - t < 1500, `took ${performance.now() - t}ms`)
})

test('message: long numbers are hidden in results', () => {
  assert.equal(mask('acc 1234 5678 9012'), 'acc •••• •••• ••••'); assert.equal(mask('in 2026'), 'in 2026'); assert.equal(mask('RM50'), 'RM50')
  for (const s of checkMessage('Bank in RM500 to 164012345678 now, send OTP 554433 to me').signs) assert.doesNotMatch(s.found ?? '', /\d{4,}/)
})

test('link: fake and lookalike addresses are high risk', () => {
  for (const u of ['maybank2u.com.my.login-verify.top', 'https://rnaybank.com', 'https://maybamk2u.com', 'http://shoppee.com', 'https://pdrm.mayu2u.com/a1', 'https://bnmgov.my.id', 'https://sara.mykadc.com/my',
    'https://bantuantngonline.blogspot.com', 'https://maybank2u.com.my@evil.example/login', 'https://files.example/app.apk', 'http://lhdn-refund.com', 'https://gov.my.claim.xyz', 'https://cimb-secure.net']) assert.equal(link(u).level, 'high', `${u} ${JSON.stringify(link(u).signs.map(s => s.id))}`)
})

test('link: real sites match, but nothing unknown is ever called clear', () => {
  for (const u of ['https://www.maybank2u.com.my/home', 'kwsp.gov.my', 'https://www.shopee.com.my/x', 'semakmule.rmp.gov.my', 'https://t.me/abc']) {
    const r = link(u); assert.equal(r.level, 'none', `${u} ${JSON.stringify(r.signs)}`); assert.ok(r.official)
  }
  for (const u of ['https://apu.edu.my', 'example.com', 'https://en.wikipedia.org/wiki/Bank']) assert.equal(link(u).level, 'verify', u)
  assert.notEqual(link('https://shopee.sg').level, 'high')
})

test('link: shorteners, numbers and odd parts', () => {
  assert.equal(link('bit.ly/3xYz').level, 'suspicious')
  assert.ok(link('http://192.168.4.20/login').signs.some(s => s.id === 'ip'))
  assert.ok(link('https://xn--mybnk-0nf.com').signs.some(s => s.id === 'punycode'))
  assert.equal(link('hxxps://evil[.]example/x').host, 'evil.example')
  assert.equal(siteOf('a.b.example.com.my'), 'example.com.my')
  assert.ok(oneApart('maybank', 'maybnak') && oneApart('lazada', 'lazadda') && !oneApart('grab', 'grab'))
})

test('link: things that are not web links get a clear message', () => {
  for (const u of ['', 'hello', 'not a link', 'javascript:alert(1)', 'data:text/html,x', 'tel:997', 'me@example.com', 'http://', 'https://nodots', 'file:///etc/x']) assert.ok('error' in checkLink(u), u)
})

test('link: found inside messages, without catching emails or prices', () => {
  assert.deepEqual(findLinks('Pay at www.abc.com, or https://x.top/a?b=1. Email me@abc.com RM1.50 ok.Sila'), ['www.abc.com', 'https://x.top/a?b=1'])
  assert.deepEqual(findLinks('go to evil[.]com now'), ['evil.com'])
})

test('alerts: each has a real date, an official https link and advice', () => {
  const checked = Date.parse(`${SITE.shieldCheckedOn} UTC`)
  assert.equal(new Set(ALERTS.map(a => a.id)).size, ALERTS.length)
  for (const a of ALERTS) {
    assert.match(a.date, /^\d{4}-\d\d-\d\d$/); assert.ok(Date.parse(a.date) <= checked, `${a.id} is dated after it was checked`)
    assert.match(a.url, /^https:\/\/www\.(mycert\.org\.my|rmp\.gov\.my|bnm\.gov\.my|sc\.com\.my)\//, a.id)
    assert.ok(a.do.length >= 1 && a.text.length > 30 && a.topics.length >= 1 && a.source)
  }
  for (const t of ALERT_TOPICS) assert.ok(ALERTS.some(a => a.topics.includes(t)), `no alert for ${t}`)
  assert.ok(newestFirst.every((a, i) => !i || newestFirst[i - 1].date >= a.date))
  assert.equal(showDate('2026-11-06'), '6 November 2026')
  assert.ok(isOld('2026-04-22', new Date('2026-12-31')) && !isOld('2026-11-22', new Date('2026-12-31')))
})

test('emergency guide: seven situations; money and codes start with the bank; official links only', () => {
  assert.equal(SITUATIONS.length, 7)
  for (const s of SITUATIONS) { assert.ok(s.now.length >= 3 && s.next.length >= 3 && s.sources.length >= 2, s.id); if (s.bank) assert.match(s.first, /bank/) }
  assert.match(SITUATIONS.find(s => s.id === 'money')!.now.join(' '), /997/)
  for (const o of Object.values(OFFICIAL)) assert.match(o.url, /^https:\/\//)
  assert.equal(new Set(BANKS.map(b => b[1])).size, BANKS.length)
  assert.equal(telHref('03-5891 4744'), 'tel:+60358914744'); assert.equal(telHref('1-300-88-2476'), 'tel:1300882476')
})

test('examples: every practice message is flagged, and none uses a real web address', () => {
  assert.equal(EXAMPLES.length, 9)
  for (const x of EXAMPLES) {
    assert.ok(['high', 'suspicious'].includes(checkMessage(x.text).level), `${x.id} ${ids(x.text)}`)
    for (const l of findLinks(x.text)) assert.match(l, /\.example(\/|$)/)
    assert.ok(x.source || ALERTS.some(a => a.id === x.alert), x.id)
  }
})

test('checkup: profiles cover every score', () => {
  const all = (n: number) => Object.fromEntries(CHECKUP.map(q => [q.id, n]))
  assert.deepEqual([hygiene(all(0)).profile, hygiene(all(0)).points], ['strategist', MAX_POINTS]); assert.equal(hygiene(all(2)).profile, 'rookie')
  const by = (good: string[]) => hygiene(Object.fromEntries(CHECKUP.map(q => [q.id, good.includes(q.area) ? 0 : 1]))).profile
  assert.equal(by(['spot']), 'spotter'); assert.equal(by(['privacy']), 'privacy')
  const r = hygiene(all(1)); assert.equal(r.good.length + r.improve.length, CHECKUP.length)
})

test('screenshot: only sensible picture files are accepted', () => {
  assert.equal(fileProblem({ type: 'image/png', size: 5000, name: 'a.png' }), '')
  for (const f of [{ type: 'application/pdf', size: 9, name: 'a.pdf' }, { type: 'image/heic', size: 9, name: 'a.heic' }, { type: '', size: 9, name: 'a.HEIC' }, { type: 'image/svg+xml', size: 9, name: 'a.svg' }, { type: 'image/png', size: 0, name: 'a.png' }, { type: 'image/png', size: 16 * 1024 * 1024, name: 'a.png' }]) assert.ok(fileProblem(f), f.name)
})

test('message: "your bank details" is not a sender naming a bank, but posing as your bank is', () => {
  for (const s of ['CONGRATULATIONS! You have won RM500! Claim your reward NOW. Click here and verify your bank details.', 'Please update your bank account number here', 'Sila sahkan butiran akaun bank anda di pautan ini', 'Click to confirm your bank card'])
    assert.ok(!ids(s).includes('bank'), `${s}: ${ids(s)}`)
  for (const s of ['This is your bank. Reply with the TAC to cancel the transfer.', 'Message from your bank: click to verify', 'Kami dari bank anda. Sila sahkan akaun', 'Maybank: verify your bank details here'])
    assert.ok(ids(s).includes('bank'), `${s}: ${ids(s)}`)
  assert.equal(checkMessage('CONGRATULATIONS! You have won RM500! Claim your reward NOW. Click here and verify your bank details.').level, 'high')
})

test('message: warning signs survive line breaks from a screenshot', () => {
  const wrap = (t: string, n: number) => { let w = 0; return t.split(' ').map(x => { w += x.length + 1; if (w > n) { w = x.length + 1; return `\n${x}` } return x }).join(' ').replace(/ \n/g, '\n') }
  const rank = { none: 0, verify: 1, suspicious: 2, high: 3 }
  for (const x of EXAMPLES) for (const n of [18, 24, 32, 45]) {
    const one = checkMessage(x.text), many = checkMessage(wrap(x.text, n))
    assert.ok(rank[many.level] >= rank[one.level], `${x.id} at ${n}: ${one.level} became ${many.level}`)
  }
  assert.equal(checkMessage('You\nhave won RM500! verify your\nbank details').level, 'high')
  assert.ok(ids('Reply with the\nTAC now').includes('otp'))
  for (const t of ['Weh jom makan mamak malam ni,\npukul 9 ok tak?', 'Your OTP is 482913.\nDo not share this code\nwith anyone.', 'Ma dah sampai rumah.\nNanti call ya'])
    assert.ok(rank[checkMessage(t).level] <= rank[checkMessage(t.replace(/\n/g, ' ')).level], t)
})

test('message: a real code SMS wrapped over two lines is not called a scam', () => {
  for (const t of ['Your OTP is 482913. Do not\nshare your OTP with anyone.', 'Your OTP is 482913. Never\ngive your TAC to anyone', 'Jangan\nberikan kod TAC anda kepada sesiapa'])
    assert.ok(!['high', 'suspicious'].includes(checkMessage(t).level), `${t}: ${ids(t)}`)
  assert.equal(checkMessage('Do not tell others\nSend me your OTP now').level, 'high')
})
