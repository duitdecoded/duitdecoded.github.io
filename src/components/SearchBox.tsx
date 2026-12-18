/** Accessible search input with a clear button. */
export function SearchBox({ id, label, placeholder, value, onChange }: { id: string; label: string; placeholder: string; value: string; onChange: (v: string) => void }) {
  return (
    <div className="relative">
      <label htmlFor={id} className="sr-only">{label}</label>
      <svg className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-taupe" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="M20 20l-3.5-3.5" /></svg>
      <input id={id} type="search" enterKeyHint="search" autoComplete="off" className="field pl-12 pr-12 text-lg" placeholder={placeholder}
        value={value} onChange={e => onChange(e.target.value)} />
      {value && (
        <button type="button" onClick={() => onChange('')} className="absolute right-1.5 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full text-taupe hover:bg-sand hover:text-ink" aria-label="Clear search">✕</button>
      )}
    </div>
  )
}
