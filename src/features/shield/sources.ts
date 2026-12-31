/** Official contacts and links. All opened and read on the date in SITE.shieldCheckedOn (src/config.ts). */
export const OFFICIAL = {
  nsrc: { name: 'NSRC 997 hotline', by: 'MyGOV, Government of Malaysia', url: 'https://www.malaysia.gov.my/en/topics/hotline-nsrc-997' },
  nsrcFaq: { name: 'What to do if you’re scammed (NSRC questions and answers)', by: 'National Anti-Financial Crime Centre', url: 'https://nfcc.jpm.gov.my/index.php/en/about-nsrc' },
  bnm: { name: 'Bank scam hotlines and advice', by: 'Bank Negara Malaysia', url: 'https://www.bnm.gov.my/financial-fraud-alerts' },
  bnmPhishing: { name: 'Phishing: what to look out for', by: 'Bank Negara Malaysia', url: 'https://www.bnm.gov.my/financial-consumers/scams-and-fraud/phishing/' },
  bnmApps: { name: 'Mobile application scams', by: 'Bank Negara Malaysia', url: 'https://www.bnm.gov.my/financial-consumers/scams-and-fraud/mobile-application-scam/' },
  bnmFake: { name: 'Fake Bank Negara content, including deepfakes', by: 'Bank Negara Malaysia', url: 'https://www.bnm.gov.my/financial-consumers/scams-and-fraud/beware-of-fake-bnm-content/' },
  mule: { name: 'Semak Mule: check an account or phone number', by: 'Royal Malaysia Police (PDRM)', url: 'https://semakmule.rmp.gov.my/' },
  cyber999: { name: 'Report to Cyber999', by: 'MyCERT, CyberSecurity Malaysia', url: 'https://www.mycert.org.my/portal/full?id=9eb77829-7dd4-4180-814f-de3a539b7a01' },
  scList: { name: 'Investor Alert List', by: 'Securities Commission Malaysia', url: 'https://www.sc.com.my/investor-alert-list' },
  google: { name: 'Safe Browsing site status', by: 'Google (you paste the link there yourself)', url: 'https://transparencyreport.google.com/safe-browsing/search' },
} as const
export type SourceId = keyof typeof OFFICIAL

/** Scam hotlines exactly as listed by Bank Negara Malaysia on the page above. */
export const BANKS: [name: string, phone: string][] = [
  ['AEON Bank', '03-4816 8888'], ['Affin Bank', '03-8230 2222'], ['Agrobank', '1-300-88-2476'], ['Alliance Bank', '03-5516 9800'], ['Al-Rajhi', '03-2332 6000'],
  ['AmBank', '03-2178 8888'], ['Bank Islam', '03-2690 0900'], ['Bank Muamalat', '03-2615 8000'], ['Bank Rakyat', '1-300-80-2273'], ['BNP Paribas', '03-2179 8361'],
  ['Boost Bank', '03-8658 3033'], ['BSN', '03-2613 1900'], ['CIMB Bank', '03-6204 7788'], ['Citibank', '03-2383 0000'], ['GXBank', '03-7498 3188'],
  ['Hong Leong Bank', '03-7626 8899'], ['HSBC Bank', '03-8800 7420'], ['KAF Digital Bank', '03-8744 3331'], ['Kuwait Finance House', '1-300-888-534'], ['Maybank', '03-5891 4744'],
  ['MBSB', '03-2083 7900'], ['OCBC Bank', '03-8317 5000'], ['Public Bank', '03-2177 3555'], ['RHB Bank', '03-9206 8118'], ['Ryt Bank', '03-5115 5115'],
  ['SME Bank', '03-2603 7700'], ['Standard Chartered', '03-7849 6888'], ['TNG eWallet', '03-5022 3888'], ['UOB Bank', '03-2612 8100'],
]
/** 03-… numbers become +603…; 1-300 numbers only work inside Malaysia, so they stay as they are. */
export const telHref = (phone: string) => { const d = phone.replace(/\D/g, ''); return `tel:${d.startsWith('0') ? `+6${d}` : d}` }

export interface Situation { id: string; say: string; first: string; bank: boolean; now: string[]; next: string[]; avoid: string; sources: SourceId[] }
const EVIDENCE = 'Keep evidence: screenshots, phone numbers, links, account numbers, times and receipts.'
export const SITUATIONS: Situation[] = [
  { id: 'money', say: 'I transferred money', first: 'Call your bank’s scam hotline now, then 997.', bank: true,
    now: ['Call your bank’s 24-hour scam hotline. Ask them to try to stop the transfer and secure your account.', 'Call the National Scam Response Centre (NSRC) on 997.', 'Have ready: the time, amount, receiving account, receipt, and the scammer’s number or link.'],
    next: ['Make a police report at the nearest station. NSRC says this must be within 24 hours.', EVIDENCE, 'Follow up with the investigating officer named in your police report. 997 doesn’t handle follow-ups.'],
    avoid: 'Don’t pay anyone who promises to recover your money for a fee. More than 24 hours ago? Still report it to your bank and the police.', sources: ['nsrc', 'nsrcFaq', 'bnm'] },
  { id: 'banking', say: 'I shared my password or bank details', first: 'Call your bank’s scam hotline now.', bank: true,
    now: ['Call your bank. Ask them to block online access or your card.', 'Open the official app or type the website address yourself, then change your password. Never use a link you were sent.', 'Check recent transactions. If any money has moved, call 997 too.'],
    next: ['Change the password anywhere else you used it.', 'Watch your account and alerts closely for the next few weeks.', EVIDENCE],
    avoid: 'Don’t “verify” anything with someone who calls you back. Hang up and call the official number yourself.', sources: ['bnm', 'bnmPhishing', 'nsrcFaq'] },
  { id: 'otp', say: 'I shared an OTP or TAC', first: 'Call your bank’s scam hotline now. Minutes matter.', bank: true,
    now: ['Call your bank and say you shared a one-time code. Ask them to block access.', 'Check for transactions or new devices you didn’t approve, and reject any approval request.', 'If any money has moved, call 997.'],
    next: ['If it was a login code for Telegram, WhatsApp or social media, follow “Someone got into my account” too.', 'Change that account’s password through the official app.', EVIDENCE],
    avoid: 'Don’t share a second code to “cancel” the first one. That is part of the scam.', sources: ['bnm', 'nsrc', 'cyber999'] },
  { id: 'app', say: 'I installed a suspicious app', first: 'Stop using that phone for banking. Call your bank from another phone.', bank: true,
    now: ['Stop using the app. Turn off Wi-Fi and mobile data on that phone.', 'From a different, trusted device, call your bank and change your online banking login.', 'Check recent transactions, cards and saved payees. If money has moved, call 997.'],
    next: ['Take away the app’s Accessibility and device admin access, then uninstall it.', 'Get trusted technical help before you bank on that phone again. Uninstalling may not remove everything.', 'Report it to Cyber999: 1-300-88-2999 (office hours) or 019-266 5850 (24 hours).'],
    avoid: 'Don’t open your banking app on that phone to “check”. Some malware copies the login screen.', sources: ['bnmApps', 'bnm', 'cyber999'] },
  { id: 'link', say: 'I clicked a suspicious link', first: 'Close the page. If you typed nothing, you may be fine.', bank: false,
    now: ['Close the page and don’t type anything else into it.', 'Did you type a password, card number or code? Choose that option above and act on it now.', 'Did a file or app download? Don’t open it. Delete it.'],
    next: ['If you logged in to anything, change that password using the official app.', 'Report the link to Cyber999, and to the app where you received it.', 'Keep an eye on your bank and e-wallet alerts.'],
    avoid: 'Don’t go back to the page to check whether it was real.', sources: ['bnmPhishing', 'cyber999'] },
  { id: 'account', say: 'Someone got into my account', first: 'Change the password and sign out every other device.', bank: false,
    now: ['Is it a bank or e-wallet account? Call the scam hotline first.', 'In the official app, set a new password you’ve never used before.', 'Sign out all other devices. In Telegram: Settings, Devices, then end the other sessions.'],
    next: ['Turn on two-step verification with a new password.', 'Warn your contacts in another way. Scammers may ask them for money in your name.', 'Locked out? Use the app’s official recovery page, and report it to Cyber999.'],
    avoid: 'Don’t pay “recovery experts” in comments or chats.', sources: ['cyber999', 'bnm'] },
  { id: 'personal', say: 'I shared personal information', first: 'Stop replying, and expect follow-up scams.', bank: false,
    now: ['Stop the conversation, block and report the sender.', 'Did it include a card number, password or code? Choose that option above and call your bank.', 'Write down exactly what you shared, such as your IC number, address or a photo of your IC.'],
    next: ['Be extra careful with calls that use your real details to sound official.', 'If you sent a photo of your IC, ask at a police station about making a report.', 'Check your bank and e-wallet activity, and report the scam to Cyber999.'],
    avoid: 'Don’t send more documents to “cancel” or “delete” your data.', sources: ['cyber999', 'nsrcFaq'] },
]
