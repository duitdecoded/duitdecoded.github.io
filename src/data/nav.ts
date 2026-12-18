/** Main navigation. Also used by scripts/pages-routes.mjs and tests to check every page exists. */
export const NAV: { to: string; label: string; end?: boolean; hint?: string }[] = [
  { to: '/', label: 'Home', end: true },
  { to: '/decode', label: 'Decode Your Money', hint: 'Topics' },
  { to: '/tools', label: 'Money Tools', hint: 'Calculators' },
  { to: '/quiz', label: 'Money IQ', hint: 'Quiz' },
  { to: '/scenarios', label: 'What Would You Do?', hint: 'Stories' },
  { to: '/reality-check', label: 'Money Reality Check', hint: 'New' },
  { to: '/about', label: 'About' },
]

/** Every static page address (topic pages are added from TOPICS). */
export const STATIC_ROUTES = ['decode', 'tools', 'quiz', 'scenarios', 'reality-check', 'glossary', 'about', 'privacy']
