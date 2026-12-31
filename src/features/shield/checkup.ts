/** Cyber Hygiene Check. Eight questions, answers worth 0–2. Nothing is saved or sent. */
export type Area = 'spot' | 'privacy' | 'secure'
export interface Q { id: string; area: Area; ask: string; options: [text: string, points: 0 | 1 | 2][]; good: string; improve: string; todo: string }
export const CHECKUP: Q[] = [
  { id: 'reuse', area: 'secure', ask: 'How many of your accounts share the same password?', options: [['None. Each one is different', 2], ['A few less important ones', 1], ['Most of them', 0]], good: 'You use different passwords', improve: 'Reused passwords', todo: 'Give your email and banking their own unique passwords.' },
  { id: '2fa', area: 'secure', ask: 'Is two-step verification on for your email and chat apps?', options: [['Yes, both', 2], ['One of them', 1], ['No, or I’m not sure', 0]], good: 'You use two-step verification', improve: 'Two-step verification', todo: 'Turn on two-step verification for email, WhatsApp and Telegram.' },
  { id: 'pay', area: 'spot', ask: 'Before you pay someone new, what do you do?', options: [['Check the account name and look them up', 2], ['Check if I have time', 1], ['Just transfer', 0]], good: 'You check before you pay', improve: 'Checking before you pay', todo: 'Look up new sellers on PDRM’s Semak Mule before you transfer.' },
  { id: 'perm', area: 'privacy', ask: 'A photo app asks for your contacts and SMS. What do you do?', options: [['Say no, it doesn’t need them', 2], ['Allow it while using the app', 1], ['Tap allow so it works', 0]], good: 'You question app permissions', improve: 'App permissions', todo: 'Review which apps can see your SMS, contacts and Accessibility settings.' },
  { id: 'update', area: 'secure', ask: 'Your phone has an update waiting. When do you install it?', options: [['Automatically, or within days', 2], ['When it keeps reminding me', 1], ['I avoid updates', 0]], good: 'You keep your phone updated', improve: 'Software updates', todo: 'Switch on automatic updates for your phone and apps.' },
  { id: 'public', area: 'privacy', ask: 'What can a stranger see on your social media?', options: [['Very little', 2], ['My name, university and photos', 1], ['Also my birthday, phone number or IC details', 0]], good: 'You keep personal details private', improve: 'Public personal details', todo: 'Hide your phone number, birthday and student card photos from the public.' },
  { id: 'links', area: 'spot', ask: 'An SMS says your parcel is stuck and gives a link. You…', options: [['Check in the courier’s own app', 2], ['Open it but type nothing', 1], ['Open it and follow the steps', 0]], good: 'You check links another way', improve: 'Links in messages', todo: 'Open the official app instead of links in messages.' },
  { id: 'apps', area: 'spot', ask: 'Where do you get your banking and e-wallet apps?', options: [['Only the official app store', 2], ['A link on what looks like the bank’s site', 1], ['Wherever I’m sent', 0]], good: 'You use official app stores', improve: 'Where your apps come from', todo: 'Delete any app that came from a link or an .apk file.' },
]

export type ProfileId = 'spotter' | 'privacy' | 'strategist' | 'rookie'
export const PROFILES: Record<ProfileId, { name: string; line: string }> = {
  spotter: { name: 'The Scam Spotter', line: 'You notice when something feels off. Now lock down your accounts to match.' },
  privacy: { name: 'The Privacy Protector', line: 'You’re careful about what you share and allow. Next, slow down on links and payments.' },
  strategist: { name: 'The Security Strategist', line: 'You have strong habits almost everywhere. Keep them up, and help a friend do the same.' },
  rookie: { name: 'The Digital Rookie', line: 'You’re at the start, and that’s fine. Two small changes this week will make a real difference.' },
}
export const MAX_POINTS = CHECKUP.length * 2

export function hygiene(answers: Record<string, number>) {
  const of = (q: Q) => q.options[answers[q.id]]?.[1] ?? 0
  const share = (a: Area[]) => { const qs = CHECKUP.filter(q => a.includes(q.area)); return qs.reduce((s, q) => s + of(q), 0) / (qs.length * 2) }
  const points = CHECKUP.reduce((s, q) => s + of(q), 0)
  const profile: ProfileId = points >= 14 ? 'strategist' : points < 8 ? 'rookie' : share(['spot']) >= share(['privacy', 'secure']) ? 'spotter' : 'privacy'
  return { points, profile, good: CHECKUP.filter(q => of(q) === 2), improve: CHECKUP.filter(q => of(q) < 2).sort((a, b) => of(a) - of(b)) }
}
