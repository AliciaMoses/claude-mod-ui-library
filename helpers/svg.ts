// Draws charts as SVG text.
import type { Hex, Part, Point } from './part'

const FONT = 'font-family="system-ui,-apple-system,sans-serif"'
const GRID = '#8884'
const AXIS = '#888'
const TICKS = 4

export const esc = (s: string): string =>
  s.replace(/[&<>"]/g, c => (c === '&' ? '&amp;' : c === '<' ? '&lt;' : c === '>' ? '&gt;' : '&quot;'))

const frame = (w: number, h: number, body: string): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}"><g ${FONT}>${body}</g></svg>`

/** A number without the stray digits sums leave, as in 0.1 + 0.2. */
const tidy = (v: number): number => Number(v.toPrecision(12))

/** The numbers beside a chart: round steps that cover every value and zero, lowest first. */
function ticksFor(values: readonly number[]): number[] {
  const low = Math.min(0, ...values)
  const high = Math.max(0, ...values)
  const rough = (high - low || 1) / TICKS
  const power = 10 ** Math.floor(Math.log10(rough))
  const step = [1, 2, 5, 10].find(n => n * power >= rough * 0.999)! * power
  const first = Math.floor(low / step)
  const last = Math.max(first + 1, Math.ceil(high / step))
  return Array.from({ length: last - first + 1 }, (_, i) => tidy((first + i) * step))
}

/** A line through the points, over a grid. */
export function lineChart(points: readonly Point[], color: Hex, w: number, h = 170): string {
  const ticks = ticksFor(points.map(point => point.value))
  const bottom = ticks[0]!
  const top = ticks[ticks.length - 1]!
  const pad = { l: 12 + 6 * Math.max(...ticks.map(tick => String(tick).length)), r: 12, t: 12, b: 20 }
  const step = (w - pad.l - pad.r) / Math.max(1, points.length)
  const x = (i: number) => (pad.l + step * (i + 0.5)).toFixed(1)
  const y = (v: number) => pad.t + ((top - v) / (top - bottom)) * (h - pad.t - pad.b)

  const grid = ticks.map(
    tick =>
      `<line x1="${pad.l}" y1="${y(tick).toFixed(1)}" x2="${w - pad.r}" y2="${y(tick).toFixed(1)}" stroke="${GRID}"${tick === 0 ? '' : ' stroke-dasharray="3 3"'}/>` +
      `<text x="${pad.l - 6}" y="${(y(tick) + 3.5).toFixed(1)}" text-anchor="end" font-size="10" fill="${AXIS}">${tick}</text>`,
  )
  const labels = points.map(
    ({ label }, i) =>
      `<text x="${x(i)}" y="${h - 4}" text-anchor="middle" font-size="10" fill="${AXIS}">${esc(label)}</text>`,
  )
  const path = points.map(({ value }, i) => `${i === 0 ? 'M' : 'L'}${x(i)} ${y(value).toFixed(1)}`).join(' ')
  const line = `<path d="${path}" fill="none" stroke="${color}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>`
  const dots = points.map(({ value }, i) => `<circle cx="${x(i)}" cy="${y(value).toFixed(1)}" r="3" fill="${color}"/>`)
  return frame(w, h, [...grid, ...labels, line, ...dots].join(''))
}

/** A ring split by share, with the total in the middle. */
export function donut(parts: readonly Part[], size = 140): string {
  const total = parts.reduce((sum, part) => sum + part.value, 0)
  const middle = size / 2
  const r = middle - 12
  const around = 2 * Math.PI * r
  const ring = (color: string, rest = '') =>
    `<circle cx="${middle}" cy="${middle}" r="${r}" fill="none" stroke="${color}" stroke-width="16"${rest}/>`
  let offset = 0
  const arcs = parts.map(({ value, color }) => {
    const length = (value / (total || 1)) * around
    const dash = ` stroke-dasharray="${length.toFixed(2)} ${(around - length).toFixed(2)}" stroke-dashoffset="${(-offset).toFixed(2)}"`
    offset += length
    return ring(color, `${dash} transform="rotate(-90 ${middle} ${middle})"`)
  })
  const label = `<text x="${middle}" y="${middle + 6}" text-anchor="middle" font-size="18" font-weight="600" fill="${AXIS}">${tidy(total)}</text>`
  return frame(size, size, ring(GRID) + arcs.join('') + label)
}
