/**
 * Tidies what the text reader found in a screenshot, so the visitor and the rules both see sentences.
 * The website and the app use the same file. Nothing here opens, saves or sends a picture.
 */
export interface PictureInfo { width?: number; height?: number; fileSize?: number; mimeType?: string | null; fileName?: string | null; type?: string | null }

const KINDS = /^(?:image\/)?(?:jpe?g|png|hei[cf]|webp)$/i
const MB = 1024 * 1024

/** A plain reason why this picture can't be read, or nothing when it's fine to try. */
export function pictureProblem(p: PictureInfo): string | undefined {
  const kind = p.mimeType || p.fileName?.match(/\.([a-z0-9]{2,5})$/i)?.[1]
  if ((p.type && p.type !== 'image') || (kind && !KINDS.test(kind))) return 'This kind of file can’t be read. Choose a screenshot or a photo (PNG, JPG or HEIC).'
  const w = p.width ?? 0, h = p.height ?? 0
  if ((p.fileSize ?? 0) > 40 * MB || w * h > 60_000_000) return 'This picture is too large to read. Crop it to the message and try again.'
  // Thumbnails come out as nonsense, which would then look like a message with nothing wrong.
  if (w && h && Math.max(w, h) < 500) return 'This picture is too small to read properly. Choose the original screenshot.'
  if (w && h && h / w > 6) return 'This screenshot is very long, so words could be missed. Crop it into shorter parts and check them one at a time.'
}

const CLOCK = /^(?:(?:today|yesterday|hari ini|semalam|mon|tue|wed|thu|fri|sat|sun)[a-z]*,? ?)?\d{1,2}[:.]\d{2}(?: ?[ap]\.?m\.?)?$/i
const STATUS = /^(?:(?:[345]G\+?|LTE)\s*)?\d{1,3} ?%$|^(?:[345]G\+?|LTE)$|^\d{1,2}[:.]\d{2}\b.{0,24}\b\d{1,3} ?%.{0,4}$/i
/** Buttons and labels that chat apps put around a message. Only whole lines are dropped, never words inside a message. */
const FURNITURE = /^(?:\W*(?:online|offline|typing\W*|today|yesterday|hari ini|semalam|text message(?: ?[•·] ?sms)?|imessage|message|mesej|type a message|reply|forward|balas|inbox|to me|last seen .{0,30}|(?:tap|click) here for (?:contact|group) info|messages and calls are end-to-end encrypted.*|read|delivered|seen|chats?|new messages?|unread messages?|block|add(?: to contacts)?|report(?: spam)?|\d+ (?:unread|new) messages?)\W*)+(?:\d{1,2}[:.]\d{2})?\W*$/i
/** The typing box at the bottom, and bits of icons read as letters. */
const SCRAPS = /^\W*(?:I )?(?:type a )?(?:message|mesej)\W*\w{0,3}\W*$|^(?!.*(?:\p{L}{2}|\p{N}{2}|\p{Script=Han})).*$/iu
/** Tidies the slips readers make most: "|" for "I", and broken starts of links. */
const mend = (s: string) => s.replace(/(^|\s)[|¦](?=\s|[’']|$)/g, '$1I').replace(/(^|\s)(?:h[il1t]{1,3}ps?|nttps?|https?) ?[:;.] ?\/ ?\/? ?(?=[a-z\d])/gi, (_, a: string) => `${a}https://`)
const LINK_END = /(?:https?:\/\/|www\.)\S*$|(?<!\S)[a-z0-9-]+(?:\.[a-z0-9-]+)+\S*$/i

/** The reader gives one line at a time, so sentences and long links that wrap are put back together. Clock and battery lines are dropped. */
export function joinLines(lines: string[]): string {
  const all = lines.flatMap(l => l.split('\n')).map(l => mend(l.replace(/\s+/g, ' ').trim())).filter(l => l && !FURNITURE.test(l) && !SCRAPS.test(l))
  const longest = Math.max(24, ...all.map(l => l.length))
  const out: string[] = []
  let before = ''
  for (const line of all) {
    if (CLOCK.test(line) || STATUS.test(line)) { before = ''; continue }
    const last = out.length - 1
    const wrapped = before.length >= longest * 0.6
    const next = line.split(' ')[0]
    const inLink = before && LINK_END.test(out[last])
    if (before && /[a-z0-9]-$/i.test(before) || (inLink && (/[/=&?_%.]$/.test(before) || (before.length >= longest * 0.5 && /[./=&?%_-]\S/.test(next) && !/^https?:/i.test(next))))) out[last] += line
    else if (before && wrapped) out[last] += ` ${line}`
    else out.push(line)
    before = line
  }
  return out.join('\n')
}

/** A blurry picture gives no words, or just a few loose letters. */
export const enoughWords = (text: string) => (text.match(/\p{L}{3,}/gu) ?? []).length >= 3
