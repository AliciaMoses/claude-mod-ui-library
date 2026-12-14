import { layoutFlow } from './layout'
import type { PlacedNode } from './layout'
import type { Flowchart } from './parse'
import { LINE, svgDoc, textBlock } from './svg'
import type { Drawing } from './svg'
import { esc } from '../svg'

function shapeSvg(box: PlacedNode): string {
  const { x, y, w, h } = box
  const cx = x + w / 2
  const cy = y + h / 2
  switch (box.node.shape) {
    case 'round':
      return `<rect class="n" x="${x}" y="${y}" width="${w}" height="${h}" rx="12"/>`
    case 'stadium':
      return `<rect class="n" x="${x}" y="${y}" width="${w}" height="${h}" rx="${h / 2}"/>`
    case 'circle':
      return `<circle class="n" cx="${cx}" cy="${cy}" r="${w / 2}"/>`
    case 'diamond':
      return `<polygon class="n" points="${cx},${y} ${x + w},${cy} ${cx},${y + h} ${x},${cy}"/>`
    case 'hex':
      return `<polygon class="n" points="${x + 12},${y} ${x + w - 12},${y} ${x + w},${cy} ${x + w - 12},${y + h} ${x + 12},${y + h} ${x},${cy}"/>`
    case 'db':
      return (
        `<path class="n" d="M${x},${y + 6} a${w / 2},6 0 0,0 ${w},0 v${h - 12} a${w / 2},6 0 0,1 ${-w},0 z"/>` +
        `<ellipse class="n" cx="${cx}" cy="${y + 6}" rx="${w / 2}" ry="6"/>`
      )
    case 'sub':
      return `<rect class="n" x="${x}" y="${y}" width="${w}" height="${h}" rx="3"/><path class="e" d="M${x + 7},${y}v${h}M${x + w - 7},${y}v${h}"/>`
    default:
      return `<rect class="n" x="${x}" y="${y}" width="${w}" height="${h}" rx="4"/>`
  }
}

/** Where the segment from the box's centre toward (tx, ty) leaves the box. */
function exitPoint(box: PlacedNode, tx: number, ty: number): [number, number] {
  const cx = box.x + box.w / 2
  const cy = box.y + box.h / 2
  const dx = tx - cx
  const dy = ty - cy
  if (dx === 0 && dy === 0) return [cx, cy]
  const scale =
    box.node.shape === 'diamond'
      ? 1 / (Math.abs(dx) / (box.w / 2) + Math.abs(dy) / (box.h / 2))
      : Math.min(box.w / 2 / Math.abs(dx || 1e-9), box.h / 2 / Math.abs(dy || 1e-9))
  return [cx + dx * scale, cy + dy * scale]
}

export function flowSvg(chart: Flowchart): Drawing {
  const { boxes, width, height } = layoutFlow(chart)
  const vertical = chart.direction === 'TB' || chart.direction === 'BT'
  let groups = ''
  for (const group of chart.groups) {
    const members = group.nodes.map(id => boxes.get(id)).filter((b): b is PlacedNode => !!b)
    if (members.length === 0) continue
    const x0 = Math.min(...members.map(b => b.x)) - 10
    const y0 = Math.min(...members.map(b => b.y)) - 22
    const x1 = Math.max(...members.map(b => b.x + b.w)) + 10
    const y1 = Math.max(...members.map(b => b.y + b.h)) + 10
    groups += `<rect class="g" x="${x0}" y="${y0}" width="${x1 - x0}" height="${y1 - y0}" rx="6"/>`
    groups += `<text class="gt" x="${x0 + 8}" y="${y0 + 14}">${esc(group.label)}</text>`
  }
  let edges = ''
  let labels = ''
  for (const edge of chart.edges) {
    const a = boxes.get(edge.from)
    const b = boxes.get(edge.to)
    if (!a || !b) continue
    const cls = `e${edge.style === 'dotted' ? ' d' : edge.style === 'thick' ? ' k' : ''}`
    const marker = edge.arrow ? ' marker-end="url(#ah)"' : ''
    let d: string
    let mx: number
    let my: number
    if (a === b) {
      const x = a.x + a.w
      const y = a.y + a.h / 2
      d = `M${x},${y - 8} c34,-22 34,38 0,16`
      mx = x + 30
      my = y
    } else {
      const forwardRank = b.rank > a.rank
      if (forwardRank) {
        // Facing sides, with a gentle S curve.
        const flip = chart.direction === 'BT' || chart.direction === 'RL' ? -1 : 1
        const [x1, y1] = vertical
          ? [a.x + a.w / 2, flip > 0 ? a.y + a.h : a.y]
          : [flip > 0 ? a.x + a.w : a.x, a.y + a.h / 2]
        const [x2, y2] = vertical
          ? [b.x + b.w / 2, flip > 0 ? b.y : b.y + b.h]
          : [flip > 0 ? b.x : b.x + b.w, b.y + b.h / 2]
        const bend = vertical ? (y2 - y1) / 2 : (x2 - x1) / 2
        d = vertical
          ? `M${x1},${y1} C${x1},${y1 + bend} ${x2},${y2 - bend} ${x2},${y2}`
          : `M${x1},${y1} C${x1 + bend},${y1} ${x2 - bend},${y2} ${x2},${y2}`
        mx = (x1 + x2) / 2
        my = (y1 + y2) / 2
      } else {
        const [x1, y1] = exitPoint(a, b.x + b.w / 2, b.y + b.h / 2)
        const [x2, y2] = exitPoint(b, a.x + a.w / 2, a.y + a.h / 2)
        // Bow sideways so a back edge does not sit on the forward one.
        const nx = -(y2 - y1) * 0.25
        const ny = (x2 - x1) * 0.25
        mx = (x1 + x2) / 2 + nx
        my = (y1 + y2) / 2 + ny
        d = `M${x1},${y1} Q${mx + nx},${my + ny} ${x2},${y2}`
      }
    }
    edges += `<path class="${cls}" d="${d}"${marker}/>`
    if (edge.label) {
      const lines = edge.label.split('\n')
      const w = Math.max(...lines.map(l => l.length)) * 6.8 + 10
      const h = lines.length * LINE + 2
      labels += `<rect class="lb" x="${mx - w / 2}" y="${my - h / 2}" width="${w}" height="${h}" rx="3"/>`
      labels += textBlock(lines, mx, my, 'l')
    }
  }
  let nodes = ''
  for (const box of boxes.values()) nodes += shapeSvg(box) + textBlock(box.lines, box.x + box.w / 2, box.y + box.h / 2)
  return { svg: svgDoc(width, height, groups + edges + nodes + labels), width, height }
}
