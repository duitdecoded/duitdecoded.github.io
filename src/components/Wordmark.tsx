/** Text wordmark, matching the DUIT DECODED end cards of the Reels. */
export function Wordmark({ light = false }: { light?: boolean }) {
  return (
    <span className={`text-[22px] font-extrabold tracking-tight ${light ? 'text-cream' : 'text-forest'}`}>
      DUIT DECODED
    </span>
  )
}
