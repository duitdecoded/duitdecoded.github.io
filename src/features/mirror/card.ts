/**
 * Draws the share card on this device with the browser's canvas. Nothing is uploaded.
 * It only receives the personality, never the answers or points.
 */
import { SITE } from '../../config'
import { canonicalUrl } from '../../data/seo'
import { EMBLEMS } from './emblems'
import { PERSONALITIES } from './personalities'
import type { PersonalityId } from './questions'

export const CARD_W = 1080
export const CARD_H = 1350
export const cardFileName = (id: PersonalityId) => `duit-decoded-money-mirror-${id}.png`
export const mirrorUrl = canonicalUrl('/money-mirror')
export const cardAlt = (id: PersonalityId) => `Duit Decoded. Your money personality: ${PERSONALITIES[id].name}. ${PERSONALITIES[id].short} ${SITE.tagline}`

function glow(c: CanvasRenderingContext2D, x: number, y: number, r: number, rgb: string, a: number) {
  const g = c.createRadialGradient(x, y, 0, x, y, r)
  g.addColorStop(0, `rgba(${rgb},${a})`); g.addColorStop(1, `rgba(${rgb},0)`)
  c.fillStyle = g; c.fillRect(0, 0, CARD_W, CARD_H)
}
/** Arch shape: round top, softly rounded base */
function arch(x: number, y: number, w: number, h: number, r: number) {
  const p = new Path2D(), t = w / 2
  p.moveTo(x, y + t); p.arc(x + t, y + t, t, Math.PI, 0); p.lineTo(x + w, y + h - r)
  p.arcTo(x + w, y + h, x + w - r, y + h, r); p.lineTo(x + r, y + h); p.arcTo(x, y + h, x, y + h - r, r); p.closePath()
  return p
}
function box(x: number, y: number, w: number, h: number, r: number) {
  const p = new Path2D()
  p.moveTo(x + r, y); p.arcTo(x + w, y, x + w, y + h, r); p.arcTo(x + w, y + h, x, y + h, r); p.arcTo(x, y + h, x, y, r); p.arcTo(x, y, x + w, y, r); p.closePath()
  return p
}
export function wrap(text: string, max: number, width: (s: string) => number): string[] {
  const lines: string[] = []
  let line = ''
  for (const word of text.split(' ')) {
    const next = line ? `${line} ${word}` : word
    if (line && width(next) > max) { lines.push(line); line = word } else line = next
  }
  if (line) lines.push(line)
  return lines
}

export async function drawCard(id: PersonalityId): Promise<Blob> {
  // Wait for the brand fonts, but never hang if they can't load: the card still works with a fallback font.
  await Promise.race([
    Promise.all(['400 100px "Bebas Neue"', '500 30px Montserrat', '700 30px Montserrat'].map(f => document.fonts.load(f))).catch(() => undefined),
    new Promise(r => setTimeout(r, 2500)),
  ])
  const p = PERSONALITIES[id]
  const canvas = document.createElement('canvas')
  canvas.width = CARD_W; canvas.height = CARD_H
  const c = canvas.getContext('2d')
  if (!c) throw new Error('This browser cannot draw images')
  const mid = CARD_W / 2, HEAD = '"Bebas Neue", "Arial Narrow", sans-serif', BODY = 'Montserrat, Arial, sans-serif'

  c.fillStyle = '#f6f0e2'; c.fillRect(0, 0, CARD_W, CARD_H)
  glow(c, 120, 260, 620, '28,110,71', 0.5); glow(c, 1000, 180, 640, '221,176,102', 0.7); glow(c, 860, 1220, 620, '28,110,71', 0.34); glow(c, 160, 1240, 520, '212,196,163', 0.9)

  // Glass panel
  const panel = box(70, 70, CARD_W - 140, CARD_H - 140, 64)
  c.save(); c.shadowColor = 'rgba(15,59,40,.28)'; c.shadowBlur = 70; c.shadowOffsetY = 30
  c.fillStyle = 'rgba(255,255,255,.9)'; c.fill(panel); c.restore()
  c.save(); c.clip(panel)
  const sheen = c.createLinearGradient(70, 70, 900, 1200)
  sheen.addColorStop(0, 'rgba(255,255,255,.7)'); sheen.addColorStop(0.45, 'rgba(255,255,255,0)'); sheen.addColorStop(1, 'rgba(246,240,226,.75)')
  c.fillStyle = sheen; c.fillRect(0, 0, CARD_W, CARD_H); c.restore()
  c.lineWidth = 3; c.strokeStyle = '#fff'; c.stroke(panel)

  c.textAlign = 'center'; c.textBaseline = 'alphabetic'
  c.fillStyle = '#1c6e47'; c.font = `400 64px ${HEAD}`; c.fillText(SITE.name.toUpperCase(), mid, 180)

  // Mirror
  const mw = 400, mh = 490, mx = mid - mw / 2, my = 226
  const gold = c.createLinearGradient(mx, my, mx + mw, my + mh)
  gold.addColorStop(0, '#f0d29c'); gold.addColorStop(0.35, '#ddb066'); gold.addColorStop(0.7, '#b98a44'); gold.addColorStop(1, '#ecca90')
  c.save(); c.shadowColor = 'rgba(15,59,40,.35)'; c.shadowBlur = 44; c.shadowOffsetY = 22; c.fillStyle = gold; c.fill(arch(mx, my, mw, mh, 40)); c.restore()
  const inside = arch(mx + 20, my + 20, mw - 40, mh - 40, 26)
  const glass = c.createLinearGradient(mx, my, mx + mw, my + mh)
  glass.addColorStop(0, '#fff'); glass.addColorStop(0.5, '#eaf1e8'); glass.addColorStop(1, '#d6e4d8')
  c.fillStyle = glass; c.fill(inside)
  c.save(); c.translate(mid - 130, my + 125); c.scale(260 / 120, 260 / 120); c.lineCap = 'round'; c.lineJoin = 'round'
  for (const s of EMBLEMS[id]) {
    const path = new Path2D(s.d)
    if (s.fill) { c.fillStyle = s.fill; c.fill(path) }
    if (s.stroke) { c.strokeStyle = s.stroke; c.lineWidth = s.w ?? 1; c.stroke(path) }
  }
  c.restore()
  c.save(); c.clip(inside); c.fillStyle = 'rgba(255,255,255,.34)'
  c.beginPath(); c.moveTo(mx + 60, my + mh); c.lineTo(mx + 250, my); c.lineTo(mx + 300, my); c.lineTo(mx + 110, my + mh); c.fill()
  c.beginPath(); c.moveTo(mx + 135, my + mh); c.lineTo(mx + 325, my); c.lineTo(mx + 341, my); c.lineTo(mx + 151, my + mh); c.fill(); c.restore()

  // Words
  c.fillStyle = '#6f5c3e'; c.font = `700 32px ${BODY}`; c.fillText('YOUR MONEY PERSONALITY:', mid, 806)
  const name = p.name.toUpperCase(), max = CARD_W - 260
  let size = 158
  do { c.font = `400 ${size}px ${HEAD}`; size -= 2 } while (c.measureText(name).width > max && size > 60)
  c.fillStyle = '#0f3b28'; c.fillText(name, mid, 948)
  c.fillStyle = '#2a2a28'; c.font = `500 36px ${BODY}`
  wrap(p.short, CARD_W - 300, s => c.measureText(s).width).forEach((l, i) => c.fillText(l, mid, 1016 + i * 50))
  c.fillStyle = '#ddb066'; c.fill(box(mid - 45, 1142, 90, 6, 3))
  c.fillStyle = '#1c6e47'; c.font = `700 36px ${BODY}`; c.fillText(SITE.tagline, mid, 1204)

  return new Promise((ok, no) => canvas.toBlob(b => (b ? ok(b) : no(new Error('Could not make the image'))), 'image/png'))
}
