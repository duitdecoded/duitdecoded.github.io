import { SITE, instagramProfileUrl } from '../config'
import { track } from '../lib/analytics'

export function IgIcon({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
    </svg>
  )
}

/** Links to the Instagram profile once a username is set in src/config.ts. */
export function InstagramLink({ placement, light = false }: { placement: string; light?: boolean }) {
  const url = instagramProfileUrl()
  if (!url) {
    return <span className={`inline-flex items-center gap-2 text-sm ${light ? 'text-cream/60' : 'text-taupe'}`}><IgIcon /> Instagram link coming soon</span>
  }
  return (
    <a href={url} target="_blank" rel="noopener noreferrer"
      onClick={() => track('instagram_click', { choice: placement })}
      className={`inline-flex items-center gap-2 font-bold hover:underline ${light ? 'text-cream' : 'text-forest'}`}>
      <IgIcon /> @{SITE.instagramUsername}
    </a>
  )
}
