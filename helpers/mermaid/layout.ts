// Works out where each node of a flowchart goes.
import type { FlowEdge, FlowNode, Flowchart } from './parse'
import { CHAR, LINE } from './svg'

export type PlacedNode = { node: FlowNode; x: number; y: number; w: number; h: number; lines: string[]; rank: number }

function measure(node: FlowNode): { w: number; h: number; lines: string[] } {
  const lines = node.label.split('\n')
  const text = Math.max(...lines.map(l => l.length)) * CHAR
  let w = Math.max(56, text + 28)
  let h = 20 + lines.length * LINE
  if (node.shape === 'diamond') {
    w = text * 1.35 + 44
    h = Math.max(54, h * 1.5)
  } else if (node.shape === 'circle') {
    w = h = Math.max(w, h)
  } else if (node.shape === 'hex') {
    w += 24
  } else if (node.shape === 'db') {
    h += 12
  }
  return { w: Math.round(w), h: Math.round(h), lines }
}

/** Layers by longest path, back edges ignored, ordered by barycenters. */
export function rankNodes(chart: Flowchart): { layers: string[][]; rank: Map<string, number>; back: Set<FlowEdge> } {
  const ids = chart.nodes.map(n => n.id)
  const outs = new Map<string, FlowEdge[]>(ids.map(id => [id, []]))
  for (const edge of chart.edges) outs.get(edge.from)?.push(edge)
  const state = new Map<string, number>()
  const back = new Set<FlowEdge>()
  const visit = (start: string): void => {
    // Iterative DFS so deep chains cannot overflow the stack.
    const stack: [string, number][] = [[start, 0]]
    state.set(start, 1)
    while (stack.length > 0) {
      const top = stack[stack.length - 1]!
      const list = outs.get(top[0])!
      if (top[1] >= list.length) {
        state.set(top[0], 2)
        stack.pop()
        continue
      }
      const edge = list[top[1]++]!
      const seen = state.get(edge.to) ?? 0
      if (seen === 1) back.add(edge)
      else if (seen === 0) {
        state.set(edge.to, 1)
        stack.push([edge.to, 0])
      }
    }
  }
  const incoming = new Set(chart.edges.map(e => e.to))
  for (const id of ids) if (!incoming.has(id) && !state.has(id)) visit(id)
  for (const id of ids) if (!state.has(id)) visit(id)

  const forward = chart.edges.filter(e => !back.has(e) && e.from !== e.to)
  const indeg = new Map(ids.map(id => [id, 0]))
  for (const e of forward) indeg.set(e.to, indeg.get(e.to)! + 1)
  const rank = new Map(ids.map(id => [id, 0]))
  const queue = ids.filter(id => indeg.get(id) === 0)
  while (queue.length > 0) {
    const id = queue.shift()!
    for (const e of forward) {
      if (e.from !== id) continue
      rank.set(e.to, Math.max(rank.get(e.to)!, rank.get(id)! + 1))
      indeg.set(e.to, indeg.get(e.to)! - 1)
      if (indeg.get(e.to) === 0) queue.push(e.to)
    }
  }
  const layers: string[][] = []
  for (const id of ids) (layers[rank.get(id)!] ??= []).push(id)
  for (let i = 0; i < layers.length; i++) layers[i] ??= []

  const position = new Map<string, number>()
  const place = (): void => layers.forEach(layer => layer.forEach((id, i) => position.set(id, i)))
  place()
  const sweep = (layer: string[], neighbours: (id: string) => string[]): void => {
    const score = new Map<string, number>()
    for (const id of layer) {
      const ns = neighbours(id)
      score.set(id, ns.length ? ns.reduce((s, n) => s + position.get(n)!, 0) / ns.length : position.get(id)!)
    }
    layer.sort((a, b) => score.get(a)! - score.get(b)!)
    layer.forEach((id, i) => position.set(id, i))
  }
  for (let round = 0; round < 4; round++) {
    for (let i = 1; i < layers.length; i++) {
      const prev = new Set(layers[i - 1])
      sweep(layers[i]!, id => forward.filter(e => e.to === id && prev.has(e.from)).map(e => e.from))
    }
    for (let i = layers.length - 2; i >= 0; i--) {
      const nextLayer = new Set(layers[i + 1])
      sweep(layers[i]!, id => forward.filter(e => e.from === id && nextLayer.has(e.to)).map(e => e.to))
    }
  }
  return { layers, rank, back }
}

export function layoutFlow(chart: Flowchart): { boxes: Map<string, PlacedNode>; width: number; height: number } {
  const { layers, rank } = rankNodes(chart)
  const byId = new Map(chart.nodes.map(n => [n.id, n]))
  const boxes = new Map<string, PlacedNode>()
  const vertical = chart.direction === 'TB' || chart.direction === 'BT'
  const pad = 20
  const gapIn = vertical ? 28 : 22
  const gapAcross = vertical ? 58 : 76
  // Main axis: layers; cross axis: nodes in a layer.
  let main = pad
  const spans: number[] = []
  for (const layer of layers) {
    const measured = layer.map(id => ({ id, ...measure(byId.get(id)!) }))
    const depth = Math.max(0, ...measured.map(m => (vertical ? m.h : m.w)))
    let cross = 0
    for (const m of measured) {
      const box: PlacedNode = {
        node: byId.get(m.id)!,
        w: m.w,
        h: m.h,
        lines: m.lines,
        rank: rank.get(m.id)!,
        x: 0,
        y: 0,
      }
      if (vertical) {
        box.x = cross
        box.y = main + (depth - m.h) / 2
        cross += m.w + gapIn
      } else {
        box.x = main + (depth - m.w) / 2
        box.y = cross
        cross += m.h + gapIn
      }
      boxes.set(m.id, box)
    }
    spans.push(Math.max(0, cross - gapIn))
    main += depth + gapAcross
  }
  const widest = Math.max(0, ...spans)
  layers.forEach((layer, i) => {
    const shift = pad + (widest - spans[i]!) / 2
    for (const id of layer) {
      const box = boxes.get(id)!
      if (vertical) box.x += shift
      else box.y += shift
    }
  })
  let width = vertical ? widest + pad * 2 : main - gapAcross + pad
  let height = vertical ? main - gapAcross + pad : widest + pad * 2
  // Room for subgraph frames.
  if (chart.groups.length > 0) {
    for (const box of boxes.values()) {
      box.x += 12
      box.y += 22
    }
    width += 24
    height += 34
  }
  if (chart.direction === 'BT') for (const box of boxes.values()) box.y = height - box.y - box.h
  if (chart.direction === 'RL') for (const box of boxes.values()) box.x = width - box.x - box.w
  return { boxes, width: Math.ceil(width), height: Math.ceil(height) }
}
