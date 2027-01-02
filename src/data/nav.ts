/** Site navigation. Also used by the homepage, search, scripts/pages-routes.mjs and tests. */
export interface NavItem { to: string; label: string; blurb: string; icon: string; isNew?: boolean; /** highlight only on this exact page */ end?: boolean; keywords: string }
export interface NavGroup { id: string; label: string; items: NavItem[] }

export const NAV_GROUPS: NavGroup[] = [
  { id: 'learn', label: 'Learn', items: [
    { to: '/decode', label: 'Decode Your Money', blurb: '37 guides with their sources listed', icon: 'epf-i-simpan', keywords: 'guides topics learn library articles' },
    { to: '/glossary', label: 'Money Slang Decoder', blurb: 'Confusing money words in plain English', icon: 'glossary', keywords: 'glossary terms words' },
  ] },
  { id: 'plan', label: 'Plan', items: [
    { to: '/dashboard', label: 'My Money Dashboard', blurb: 'Your whole month on one page', icon: 'dashboard', isNew: true, keywords: 'budget income expenses allowance savings track month balance' },
    { to: '/forecast', label: 'Money Forecast', blurb: 'Will my money last?', icon: 'forecast', isNew: true, keywords: 'predict projection last run out next allowance payday upcoming payments what if spending pattern log' },
    { to: '/goals', label: 'Goal Getter', blurb: 'How much to set aside, and by when', icon: 'goals', isNew: true, keywords: 'saving goal target laptop concert holiday emergency fund weekly monthly' },
    { to: '/reality-check', label: 'Money Reality Check', blurb: 'Before you spend, decode the decision', icon: 'reality-check', keywords: 'afford buy purchase phone instalment bnpl allowance' },
    { to: '/tools', label: 'Money Tools', blurb: 'Budget, instalment, EPF and subscription calculators', icon: 'tools', keywords: 'calculator calculators maths budget' },
  ] },
  { id: 'play', label: 'Play', items: [
    { to: '/money-mirror', label: 'Money Mirror', blurb: 'Discover your money personality', icon: 'money-mirror', isNew: true, keywords: 'personality quiz planner treat yourself last-minute saver social spender habits spending' },
    { to: '/multiverse', label: 'Money Multiverse', blurb: 'One student, one month, five endings', icon: 'multiverse', isNew: true, keywords: 'story game' },
    { to: '/challenges', label: 'Challenges', blurb: 'Weekly challenges, scam spotting and badges', icon: 'challenges', isNew: true, keywords: 'badges no spend rm50' },
    { to: '/quiz', label: 'Money IQ', blurb: '19 questions, each with the “why”', icon: 'quiz', keywords: 'quiz test questions financial literacy' },
    { to: '/scenarios', label: 'What Would You Do?', blurb: 'Six quick student dilemmas', icon: 'scenarios', keywords: 'stories choices' },
  ] },
  { id: 'protect', label: 'Protect', items: [
    { to: '/scam-shield', label: 'Scam Shield', blurb: 'Pause. Check. Protect.', icon: 'scam-shield', isNew: true, end: true, keywords: 'scam fraud penipuan phishing protect safety cyber security suspicious' },
    { to: '/scam-shield/message', label: 'Check a Message', blurb: 'Paste a suspicious SMS, chat or email', icon: 'shield-message', keywords: 'sms whatsapp telegram email otp tac suspicious scanner' },
    { to: '/scam-shield/screenshot', label: 'Check a Screenshot', blurb: 'Read on your device, never uploaded', icon: 'shield-screenshot', keywords: 'image photo ocr upload picture' },
    { to: '/scam-shield/link', label: 'Check a Link', blurb: 'See who really owns a web address', icon: 'shield-link', keywords: 'url website phishing fake short bit.ly' },
    { to: '/scam-shield/help', label: 'I’ve Been Scammed', blurb: 'Who to call and what to do first', icon: 'shield-help', keywords: 'scammed emergency help 997 nsrc bank hotline hacked transferred money otp shared' },
    { to: '/scam-shield/alerts', label: 'Malaysian Scam Alerts', blurb: 'Official warnings in plain words', icon: 'shield-alerts', keywords: 'news mycert pdrm bnm warning latest bantuan deepfake qr mule' },
    { to: '/scam-shield/checkup', label: 'Cyber Hygiene Check', blurb: 'Eight questions and your own checklist', icon: 'shield-checkup', keywords: 'password two factor 2fa privacy digital safety quiz' },
  ] },
]

/** Every static page address (topic pages are added from TOPICS). */
export const STATIC_ROUTES = [...NAV_GROUPS.flatMap(g => g.items.map(i => i.to.slice(1))), 'search', 'about', 'privacy']
