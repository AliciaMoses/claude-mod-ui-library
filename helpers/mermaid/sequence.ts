import type { Sequence } from './parse'
import { CHAR, LINE, svgDoc, textBlock } from './svg'
import type { Drawing } from './svg'
import { esc } from '../svg'

function seqColumns(
  seq: Sequence,
  charWidth: number,
  minGap: number,
  pad: number,
): { centers: Map<string, number>; width: number } {
  const ids = seq.participants.map(p => p.id)
  const index = new Map(ids.map((id, i) => [id, i]))
  const need = ids.slice(1).map((_, i) => {
    const a = seq.participants[i]!.label.length * charWidth
    const b = seq.participants[i + 1]!.label.length * charWidth
    return Math.max(minGap, (a + b) / 2 + pad)
  })
  for (const item of seq.items) {
    if (item.type !== 'message') continue
    const i = index.get(item.from)!
    const j = index.get(item.to)!
    const lo = Math.min(i, j)
    const hi = Math.max(i, j)
    const wanted = item.text.length * charWidth + pad * 2
    if (lo === hi) {
      if (lo < need.length) need[lo] = Math.max(need[lo]!, wanted + pad)
      continue
    }
    for (let k = lo; k < hi; k++) need[k] = Math.max(need[k]!, wanted / (hi - lo))
  }
  const first = (seq.participants[0]?.label.length ?? 4) * charWidth
  const centers = new Map<string, number>()
  let x = Math.max(first / 2 + pad, pad * 2)
  ids.forEach((id, i) => {
    centers.set(id, x)
    x += need[i] ?? 0
  })
  const last = seq.participants[seq.participants.length - 1]!
  const selfLast = seq.items.some(it => it.type === 'message' && it.from === last.id && it.to === last.id)
  const tail = Math.max(
    (last.label.length * charWidth) / 2 + pad,
    selfLast
      ? pad * 3 +
          seq.items.reduce(
            (m, it) =>
              it.type === 'message' && it.from === last.id && it.to === last.id
                ? Math.max(m, it.text.length * charWidth)
                : m,
            0,
          )
      : 0,
  )
  return { centers, width: Math.ceil(x - (need[ids.length - 1] ?? 0) + tail) }
}

export function sequenceSvg(seq: Sequence): Drawing {
  const { centers, width } = seqColumns(seq, CHAR, 110, 20)
  const top = 14
  const headH = 34
  let y = top + headH + 22
  let body = ''
  // A note can be wider than the columns, so it may stick out on either side.
  let left = 0
  let right = width
  for (const item of seq.items) {
    if (item.type === 'message') {
      const x1 = centers.get(item.from)!
      const x2 = centers.get(item.to)!
      const cls = `e${item.dashed ? ' d' : ''}`
      const marker =
        item.head === 'filled'
          ? ' marker-end="url(#ah)"'
          : item.head === 'cross'
            ? ' marker-end="url(#ax)"'
            : item.head === 'open'
              ? ' marker-end="url(#ao)"'
              : ''
      if (x1 === x2) {
        body += `<text class="l" x="${x1 + 8}" y="${y - 6}">${esc(item.text)}</text>`
        body += `<path class="${cls}" d="M${x1},${y} h34 v18 h-32"${marker}/>`
        y += 46
      } else {
        body += `<text class="l" x="${(x1 + x2) / 2}" y="${y - 6}" text-anchor="middle">${esc(item.text)}</text>`
        body += `<path class="${cls}" d="M${x1},${y} L${x2 + (x2 > x1 ? -1 : 1)},${y}"${marker}/>`
        y += 38
      }
    } else if (item.type === 'note') {
      const xs = item.over.map(id => centers.get(id)!)
      const lines = item.text.split('\n')
      const w = Math.max(Math.max(...lines.map(l => l.length)) * CHAR + 20, Math.max(...xs) - Math.min(...xs) + 40)
      const cx = (Math.max(...xs) + Math.min(...xs)) / 2
      const h = lines.length * LINE + 10
      left = Math.min(left, Math.floor(cx - w / 2) - 8)
      right = Math.max(right, Math.ceil(cx + w / 2) + 8)
      body += `<rect class="nt" x="${cx - w / 2}" y="${y - 12}" width="${w}" height="${h}" rx="3"/>`
      body += textBlock(lines, cx, y - 12 + h / 2)
      y += h + 18
    } else {
      body += `<path class="dv" d="M8,${y - 4} H${width - 8}"/>`
      body += `<text class="gt" x="12" y="${y - 9}">${esc(item.text)}</text>`
      y += 28
    }
  }
  const bottom = y
  let heads = ''
  for (const p of seq.participants) {
    const cx = centers.get(p.id)!
    const w = Math.max(70, p.label.length * CHAR + 24)
    heads += `<path class="life" d="M${cx},${top + headH} V${bottom}"/>`
    heads += `<rect class="n" x="${cx - w / 2}" y="${top}" width="${w}" height="${headH}" rx="4"/>`
    heads += textBlock([p.label], cx, top + headH / 2)
  }
  const height = Math.ceil(bottom + 10)
  const drawing = `<g transform="translate(${-left})">${heads}${body}</g>`
  return { svg: svgDoc(right - left, height, drawing), width: right - left, height }
}
