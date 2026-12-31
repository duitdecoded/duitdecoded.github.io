/**
 * Official Malaysian scam alerts, summarised in our own words.
 *
 * HOW TO ADD ONE
 * 1. Open the alert on the official website and read all of it. Never add one from a forwarded message.
 * 2. Add it here with the date printed on that page, and its link.
 * 3. Change SITE.shieldCheckedOn in src/config.ts to today.
 * `npm test` checks the dates, the links and that every alert has advice. Older alerts are labelled automatically.
 */
export const ALERT_TOPICS = ['Government aid', 'Phishing', 'Banking', 'Malicious apps', 'Account takeover', 'Jobs', 'Shopping', 'Investment', 'QR codes', 'Deepfakes', 'Money mules'] as const
export type AlertTopic = typeof ALERT_TOPICS[number]
export interface Alert { id: string; title: string; text: string; topics: AlertTopic[]; /** yyyy-mm-dd, as printed on the source */ date: string; source: string; url: string; do: string[] }

const CERT = 'MyCERT, CyberSecurity Malaysia', PDRM = 'Royal Malaysia Police (PDRM)'
const ma = (id: string) => `https://www.mycert.org.my/portal/advisory?id=MA-${id}`
const rmp = (slug: string) => `https://www.rmp.gov.my/content/${slug}`

export const ALERTS: Alert[] = [
  { id: 'str', title: 'Fake STR 2027 portal steals Telegram accounts', topics: ['Government aid', 'Account takeover', 'Phishing'], date: '2026-11-22', source: CERT, url: ma('1513.112026'),
    text: 'A page copying the STR aid website promises RM1,500, then asks for your Telegram login code and password.', do: ['Check STR only at bantuantunai.hasil.gov.my.', 'No aid programme needs your Telegram code.'] },
  { id: 'laptop', title: '“Bantuan Laptop Percuma 2026” poster is fake', topics: ['Government aid', 'Account takeover', 'Phishing'], date: '2026-11-20', source: CERT, url: ma('1511.112026'),
    text: 'A free-laptop poster spreads in WhatsApp groups. Its link collects your details and takes over your Telegram account. MyCERT says there is no such official programme.', do: ['Don’t open the link or forward the poster.', 'Already entered a code? End all other sessions in Telegram.'] },
  { id: 'sara', title: 'RM300 SARA messages lead to a fake MyKad page', topics: ['Government aid', 'Phishing', 'Banking'], date: '2026-11-11', source: CERT, url: ma('1501.112026'),
    text: 'SMS and WhatsApp messages say RM300 was credited to your MyKad. The page collects IC, card and OTP details.', do: ['Check SARA only at sara.gov.my.', 'Entered card details? Call your bank to block the card.'] },
  { id: 'saman', title: 'Fake PDRM summons SMS steals card details', topics: ['Phishing', 'Banking'], date: '2026-11-06', source: CERT, url: ma('1499.112026'),
    text: 'An SMS showing “PDRM” as the sender links to a copy of the MyBayar page. It takes your card number and OTP.', do: ['PDRM doesn’t send payment links by SMS.', 'Pay summonses only in the official MyBayar PDRM app.'] },
  { id: 'bnm-app', title: 'Fake “BNM Mobile Security” app copies bank cards', topics: ['Malicious apps', 'Banking'], date: '2026-11-04', source: CERT, url: ma('1495.112026'),
    text: 'Callers posing as Bank Negara or police make victims install an Android app and tap their bank cards on the phone.', do: ['Bank Negara has no such app.', 'Never tap your card on a phone because a caller told you to.'] },
  { id: 'zip', title: '“Invoice” ZIP files on WhatsApp hide a remote-control program', topics: ['Malicious apps', 'Banking'], date: '2026-10-29', source: CERT, url: ma('1493.102026'),
    text: 'Files that look like statements or invoices arrive from hacked contacts and ask you to open them on a Windows computer.', do: ['Call the sender before opening an unexpected file.', 'A real document never needs an .exe file.'] },
  { id: 'tng', title: '“Bantuan TnG” page takes over Telegram accounts', topics: ['Account takeover', 'Phishing', 'Government aid'], date: '2026-10-22', source: CERT, url: ma('1483.102026'),
    text: 'A page pretending to be Touch ’n Go offers aid money, then asks for your Telegram login code and password.', do: ['No e-wallet needs your Telegram password.', 'Check offers inside the official TNG eWallet app.'] },
  { id: 'sc-job', title: 'Fake job adverts use the Securities Commission’s name', topics: ['Jobs', 'QR codes', 'Phishing'], date: '2026-10-22', source: 'Securities Commission Malaysia', url: 'https://www.sc.com.my/resources/media/investor-alert-updates/beware-of-job-scams-impersonating-the-sc',
    text: 'Social media job adverts carry QR codes or links to websites that collect personal and login details.', do: ['Don’t scan QR codes in job adverts.', 'Look for the vacancy on the organisation’s own website.'] },
  { id: 'longkong', title: 'Job, delivery and PDF apps hide banking malware', topics: ['Malicious apps', 'Banking', 'Jobs'], date: '2026-10-18', source: CERT, url: ma('1482.102026'),
    text: 'Facebook adverts and WhatsApp links push Android apps from outside the Play Store. They copy your bank’s login screen and can move money from your own phone.', do: ['Install apps only from the official store.', 'Never turn on Accessibility for a job or shopping app.'] },
  { id: 'deepfake', title: 'Deepfake videos of Bank Negara officers promote investments', topics: ['Deepfakes', 'Investment'], date: '2026-10-13', source: 'Bank Negara Malaysia', url: 'https://www.bnm.gov.my/news/scam-alert-beware-of-deepfake-videos-impersonating-bnm-senior-officers/',
    text: 'Bank Negara and the Securities Commission say they never promote private investment schemes, whatever a video shows.', do: ['Check bnm.gov.my/verify for known fakes.', 'Look up the company on the SC’s Investor Alert List.'] },
  { id: 'mule', title: 'Don’t let anyone use your bank account', topics: ['Money mules'], date: '2026-08-03', source: PDRM, url: rmp('besmartstayalert-letsfightscammertogether-posting-pilihan-scam-alert-jangan-jadi-keldai-akaun-20260803'),
    text: 'Account owners can be investigated and charged when a syndicate uses their account.', do: ['Never lend, rent or sell your account.', 'Never share your card or banking login.'] },
  { id: 'rm350', title: '“Pay RM350 to receive RM30,000” is a scam', topics: ['Banking'], date: '2026-07-28', source: PDRM, url: rmp('pdrm-pesan-bayar-rm350-untuk-terima-rm30-000-itu-penipuan'),
    text: 'People posing as Bank Negara officers ask for a “security deposit” before releasing a large sum.', do: ['Bank Negara never asks for a deposit.', 'Check the number on Semak Mule.'] },
  { id: 'qr', title: 'Fake QR codes sent by people posing as teachers', topics: ['QR codes'], date: '2026-07-04', source: PDRM, url: rmp('jomberingat-besmartstayalert-letsfightscammertogether-awas-penipuan-menyamar-sebagai-guru'),
    text: 'Scammers copy a real teacher’s identity on WhatsApp and send a payment QR code. The same trick can work with lecturers or club treasurers.', do: ['Call the person’s usual number before you pay.', 'Check the name that appears after you scan.'] },
  { id: 'student-mule', title: 'Syndicates offer university students cash for accounts', topics: ['Money mules', 'Jobs'], date: '2026-06-18', source: `${PDRM}, sharing a news report`, url: rmp('besmartstayalert-letsfightscammertogether-keratan-akhbar-pilihan-students-turn-mule-for-cash'),
    text: 'The Home Minister said syndicates reportedly offer students RM1,000 to RM2,000 for each bank account.', do: ['Say no, even if a friend asks.', 'Already did it? Tell your bank and the police now.'] },
  { id: 'invest', title: 'Investments that don’t exist', topics: ['Investment'], date: '2026-06-09', source: PDRM, url: rmp('besmartstayalert-letsfightscammertogether-posting-pilihan-scam-alert-waspada-pelaburan-tidak-wujud'),
    text: 'Police warn about offers of high profit in a short time.', do: ['Check the company before you pay anything.', 'If it sounds too good to be true, it probably is.'] },
  { id: 'cheap', title: 'Prices too low to be real', topics: ['Shopping'], date: '2026-06-08', source: PDRM, url: rmp('besmartstayalert-letsfightscammertogether-artikel-pilihan-harga-murah-tidak-masuk-akal-jadi-modus-operandi-penipuan-dalam-talian-pengarah-jsjk'),
    text: 'Police noticed a rise in online buying scams that use social media adverts with unrealistically cheap prices.', do: ['Compare the price with other sellers.', 'Pay inside the platform, not by direct transfer.'] },
  { id: 'job', title: 'Part-time job scams', topics: ['Jobs'], date: '2026-04-26', source: PDRM, url: rmp('besmartstayalert-letsfightscammertogether-posting-pilihan-scam-alert-statistik-penipuan-tawaran-pekerjaan-sambilan'),
    text: 'PDRM recorded 1,537 cases and RM31.8 million in losses from January to March 2026.', do: ['Check that the job is real before sharing details.', 'Never pay to get paid.'] },
  { id: 'friend', title: 'Scammers posing as friends to borrow money', topics: ['Account takeover'], date: '2026-04-22', source: PDRM, url: rmp('besmartstayalert-letsfightscammertogether-posting-pilihan-awas-scammer-menyamar-sebagai-kenalan'),
    text: 'They copy a friend, relative or colleague and ask for money in a hurry.', do: ['Call their usual number first.', 'Check that the account name matches.'] },
]

export const newestFirst = [...ALERTS].sort((a, b) => b.date.localeCompare(a.date))
export const showDate = (iso: string) => new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-MY', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })
/** Alerts older than this many days are shown as older, so nobody mistakes them for news. */
export const OLD_AFTER = 180
export const isOld = (iso: string, today = new Date()) => (today.getTime() - Date.parse(iso)) / 86_400_000 > OLD_AFTER
