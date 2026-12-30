/** Site navigation. Also used by the homepage, search, scripts/pages-routes.mjs and tests. */
export interface NavItem { to: string; label: string; blurb: string; icon: string; isNew?: boolean; keywords: string }
export interface NavGroup { id: string; label: string; items: NavItem[] }

export const NAV_GROUPS: NavGroup[] = [
  { id: 'learn', label: 'Learn', items: [
    { to: '/decode', label: 'Decode Your Money', blurb: '20 guides with official sources', icon: 'epf-i-simpan', keywords: 'guides topics learn library articles' },
    { to: '/glossary', label: 'Money Slang Decoder', blurb: 'Confusing money words in plain English', icon: 'glossary', keywords: 'glossary terms words' },
  ] },
  { id: 'plan', label: 'Plan', items: [
    { to: '/dashboard', label: 'My Money Dashboard', blurb: 'Your whole month on one page', icon: 'dashboard', isNew: true, keywords: 'budget income expenses allowance savings track month balance' },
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
]

/** Every static page address (topic pages are added from TOPICS). */
export const STATIC_ROUTES = [...NAV_GROUPS.flatMap(g => g.items.map(i => i.to.slice(1))), 'search', 'about', 'privacy']
