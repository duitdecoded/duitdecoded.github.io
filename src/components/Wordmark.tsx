/** Text wordmark, matching the DUIT DECODED end cards of the Reels. */
export function Wordmark({ light = false }: { light?: boolean }) {
  return (
    <span className={`figure text-[1.9rem] ${light ? 'text-cream' : 'text-forest'}`}>
      DUIT DECODED
    </span>
  )
}
