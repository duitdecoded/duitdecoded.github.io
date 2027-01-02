/**
 * Campaign settings you can edit.
 * Instagram: @duitdecoded. Reel URLs go in src/data/reels.ts (left empty until real links are added).
 * While a value is empty, the site hides the related "Watch on Instagram" link instead of guessing.
 */
export const SITE = {
  name: 'Duit Decoded',
  tagline: 'Making Money Make Sense.',
  /** Instagram username without the @, e.g. 'duitdecoded'. */
  instagramUsername: 'duitdecoded',
  /** Date the topic sources were last checked. Update when you re-check them. */
  sourcesCheckedOn: '21 December 2026',
  /** Date the long articles in src/data/articles/ and their references were last checked. */
  articlesCheckedOn: '30 December 2026',
  /** Date the guides added in January 2027 and their references were checked. */
  newArticlesCheckedOn: '2 January 2027',
  /** Date the Scam Shield alerts, hotlines and official links were last checked. See src/features/shield/alerts.ts. */
  shieldCheckedOn: '31 December 2026',
}

export const instagramProfileUrl = () =>
  SITE.instagramUsername ? `https://www.instagram.com/${SITE.instagramUsername}/` : ''

export const ENV = {
  gaId: (import.meta.env?.VITE_GA_MEASUREMENT_ID as string | undefined)?.trim() || '',
  supabaseUrl: (import.meta.env?.VITE_SUPABASE_URL as string | undefined)?.trim().replace(/\/$/, '') || '',
  supabaseAnonKey: (import.meta.env?.VITE_SUPABASE_ANON_KEY as string | undefined)?.trim() || '',
}

export const supabaseConfigured = () => Boolean(ENV.supabaseUrl && ENV.supabaseAnonKey)
