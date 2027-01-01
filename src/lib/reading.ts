/** Helpers that make long text easier to read without changing a word of it. */

/** Splits a long paragraph into short ones of two or three sentences. Joined with spaces, they give back the original. */
export function shortParagraphs(text: string): string[] {
  const sentences = text.split(/(?<=[.!?][”’]?) (?=[A-Z“‘*])/)
  if (sentences.length <= 3) return [text]
  const out: string[] = []
  for (let i = 0; i < sentences.length; i += 2) out.push(sentences.slice(i, i + 2).join(' '))
  if (sentences.length % 2) out.splice(-2, 2, `${out.at(-2)} ${out.at(-1)}`)
  return out
}

/** "**Net pay:** what reaches your bank" → ["Net pay", "What reaches your bank"]. Null when there is no bold start. */
export function leadIn(text: string): [string, string] | null {
  const m = /^\*\*(?:\d+\. )?([^*]+?):?\*\*:?,?\s+(.+)$/s.exec(text)
  return m && /^\*\*[^*]+:\*\*/.test(text) ? [m[1], m[2][0].toUpperCase() + m[2].slice(1)] : null
}

/** "Freelancing in Malaysia: Income Records" → ["Freelancing in Malaysia", "Income Records"] */
export function splitTitle(title: string): [string, string?] {
  const at = title.indexOf(': ')
  return at < 0 ? [title] : [title.slice(0, at), title.slice(at + 2)]
}
