// Reads Mermaid text: flowcharts and sequence diagrams. Any other kind comes back as `unsupported`.

type Shape = 'rect' | 'round' | 'stadium' | 'diamond' | 'circle' | 'hex' | 'db' | 'sub'
export type FlowNode = { id: string; label: string; shape: Shape }
export type FlowEdge = { from: string; to: string; label?: string; style: 'solid' | 'dotted' | 'thick'; arrow: boolean }
type Direction = 'TB' | 'BT' | 'LR' | 'RL'
export type Flowchart = {
  kind: 'flowchart'
  direction: Direction
  nodes: FlowNode[]
  edges: FlowEdge[]
  groups: { id: string; label: string; nodes: string[] }[]
}
type SeqItem =
  | {
      type: 'message'
      from: string
      to: string
      text: string
      dashed: boolean
      head: 'filled' | 'open' | 'cross' | 'none'
    }
  | { type: 'note'; over: string[]; text: string }
  | { type: 'divider'; text: string }
export type Sequence = { kind: 'sequence'; participants: { id: string; label: string }[]; items: SeqItem[] }
export type Diagram = Flowchart | Sequence | { kind: 'unsupported'; type: string }

const MAX_NODES = 250

function cleanLabel(text: string): string {
  let label = text.trim()
  if (label.length >= 2 && label.startsWith('"') && label.endsWith('"')) label = label.slice(1, -1)
  if (label.startsWith('`') && label.endsWith('`')) label = label.slice(1, -1)
  return label
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/#quot;/g, '"')
    .replace(/#amp;/g, '&')
    .replace(/#lt;/g, '<')
    .replace(/#gt;/g, '>')
    .replace(/\*\*(.+?)\*\*/g, '$1')
    .replace(/<\/?[a-z][^>]*>/gi, '')
}

const SHAPES: [open: string, close: string, shape: Shape][] = [
  ['(((', ')))', 'circle'],
  ['((', '))', 'circle'],
  ['([', '])', 'stadium'],
  ['[(', ')]', 'db'],
  ['[[', ']]', 'sub'],
  ['{{', '}}', 'hex'],
  ['[/', '/]', 'rect'],
  ['[\\', '\\]', 'rect'],
  ['[/', '\\]', 'rect'],
  ['[\\', '/]', 'rect'],
  ['[', ']', 'rect'],
  ['(', ')', 'round'],
  ['{', '}', 'diamond'],
  ['>', ']', 'rect'],
]

const ID = /^[\p{L}\p{N}_$]+(?:-(?![-.>])[\p{L}\p{N}_$]+)*/u

type Cursor = { text: string; at: number }

function skip(c: Cursor): void {
  while (c.at < c.text.length && /\s/.test(c.text[c.at]!)) c.at++
}

function readNode(c: Cursor, nodes: Map<string, FlowNode>): string | null {
  skip(c)
  const id = ID.exec(c.text.slice(c.at))
  if (!id) return null
  c.at += id[0].length
  let node = nodes.get(id[0])
  if (!node) {
    node = { id: id[0], label: id[0], shape: 'rect' }
    nodes.set(id[0], node)
  }
  for (const [open, close, shape] of SHAPES) {
    if (!c.text.startsWith(open, c.at)) continue
    const start = c.at + open.length
    // A quoted label may hold the closing characters.
    let end: number
    if (c.text[start] === '"') {
      const quote = c.text.indexOf('"', start + 1)
      end = quote < 0 ? -1 : c.text.indexOf(close, quote + 1)
    } else {
      end = c.text.indexOf(close, start)
    }
    if (end < 0) continue
    node.label = cleanLabel(c.text.slice(start, end))
    node.shape = shape
    c.at = end + close.length
    break
  }
  // `:::className` decorations
  const cls = /^:::[\w-]+/.exec(c.text.slice(c.at))
  if (cls) c.at += cls[0].length
  return node.id
}

function readNodes(c: Cursor, nodes: Map<string, FlowNode>): string[] {
  const ids: string[] = []
  for (;;) {
    const id = readNode(c, nodes)
    if (!id) break
    ids.push(id)
    skip(c)
    if (c.text[c.at] !== '&') break
    c.at++
  }
  return ids
}

const PLAIN_EDGE = /^<?(-{2,}>|-{3,}|={2,}>|={3,}|-\.+->|-\.+-|~~~|--[ox](?=\s)|==[ox](?=\s))/
const TEXT_EDGE = /^<?(--|==|-\.)\s+(.+?)\s+(-{2,}>|-{3,}|={2,}>|={3,}|\.+->|\.+-)/

function readEdge(c: Cursor): Omit<FlowEdge, 'from' | 'to'> | null {
  skip(c)
  const rest = c.text.slice(c.at)
  let token: string
  let label: string | undefined
  const plain = PLAIN_EDGE.exec(rest)
  const text = plain ? null : TEXT_EDGE.exec(rest)
  if (plain) {
    token = plain[0]
    c.at += token.length
  } else if (text) {
    token = text[1]! + text[3]!
    label = cleanLabel(text[2]!)
    c.at += text[0].length
  } else {
    return null
  }
  skip(c)
  const piped = /^\|([^|]*)\|/.exec(c.text.slice(c.at))
  if (piped) {
    label = cleanLabel(piped[1]!)
    c.at += piped[0].length
  }
  const style = token.includes('=') ? 'thick' : token.includes('.') ? 'dotted' : 'solid'
  const arrow = /[>xo]$/.test(token)
  return { style, arrow, label: label || undefined }
}

function statements(source: string): string[] {
  const out: string[] = []
  for (const raw of source.split('\n')) {
    const line = raw.replace(/%%.*$/, '').trim()
    if (!line) continue
    // `;` ends a statement outside of quotes and brackets.
    let depth = 0
    let quoted = false
    let start = 0
    for (let i = 0; i < line.length; i++) {
      const ch = line[i]!
      if (ch === '"') quoted = !quoted
      else if (!quoted && '[({'.includes(ch)) depth++
      else if (!quoted && '])}'.includes(ch)) depth = Math.max(0, depth - 1)
      else if (!quoted && depth === 0 && ch === ';') {
        if (line.slice(start, i).trim()) out.push(line.slice(start, i).trim())
        start = i + 1
      }
    }
    if (line.slice(start).trim()) out.push(line.slice(start).trim())
  }
  return out
}

function parseFlowchart(lines: string[], direction: Direction): Flowchart {
  const nodes = new Map<string, FlowNode>()
  const edges: FlowEdge[] = []
  const groups: Flowchart['groups'] = []
  const open: Flowchart['groups'] = []
  for (const line of lines) {
    if (/^(classDef|class|style|linkStyle|click|direction)\b/.test(line)) continue
    const sub = /^subgraph\s+(.*)$/.exec(line)
    if (sub) {
      const head = sub[1]!.trim()
      const named = /^([\w-]+)\s*\[(.*)\]$/.exec(head)
      const group = named
        ? { id: named[1]!, label: cleanLabel(named[2]!), nodes: [] }
        : { id: head, label: cleanLabel(head), nodes: [] }
      groups.push(group)
      open.push(group)
      continue
    }
    if (line === 'end') {
      open.pop()
      continue
    }
    const c: Cursor = { text: line, at: 0 }
    let left = readNodes(c, nodes)
    const touched = [...left]
    while (left.length > 0) {
      const edge = readEdge(c)
      if (!edge) break
      const right = readNodes(c, nodes)
      if (right.length === 0) break
      for (const from of left) for (const to of right) edges.push({ from, to, ...edge })
      touched.push(...right)
      left = right
    }
    const group = open[open.length - 1]
    if (group) for (const id of touched) if (!group.nodes.includes(id)) group.nodes.push(id)
    if (nodes.size > MAX_NODES) break
  }
  // A subgraph id used as an edge end is drawn as a node of its own.
  for (const group of groups) {
    if (!nodes.has(group.id)) continue
    if (edges.some(e => e.from === group.id || e.to === group.id))
      nodes.set(group.id, { id: group.id, label: group.label, shape: 'sub' })
    else nodes.delete(group.id)
  }
  return {
    kind: 'flowchart',
    direction,
    nodes: [...nodes.values()],
    edges: edges.filter(e => nodes.has(e.from) && nodes.has(e.to)),
    groups,
  }
}

function parseSequence(lines: string[]): Sequence {
  const participants: Sequence['participants'] = []
  const items: SeqItem[] = []
  const know = (id: string): string => {
    const key = id.trim()
    if (!participants.some(p => p.id === key)) participants.push({ id: key, label: key })
    return key
  }
  for (const line of lines) {
    const decl = /^(?:participant|actor)\s+(.+?)(?:\s+as\s+(.+))?$/.exec(line)
    if (decl) {
      const id = know(decl[1]!)
      if (decl[2]) participants.find(p => p.id === id)!.label = cleanLabel(decl[2])
      continue
    }
    const note = /^note\s+(?:left of|right of|over)\s+([^:]+):(.*)$/i.exec(line)
    if (note) {
      items.push({ type: 'note', over: note[1]!.split(',').map(know), text: cleanLabel(note[2]!) })
      continue
    }
    const block = /^(loop|alt|else|opt|par|and|critical|break|option|rect)\b\s*(.*)$/.exec(line)
    if (block) {
      if (block[1] !== 'rect')
        items.push({ type: 'divider', text: `${block[1]}${block[2] ? `: ${cleanLabel(block[2])}` : ''}` })
      continue
    }
    if (/^(end|autonumber|activate|deactivate|box|title|create|destroy|links?)\b/.test(line)) continue
    const msg = /^(.+?)\s*(-->>|->>|-->|->|--x|-x|--\)|-\))\s*[+-]?\s*(.+?)\s*:(.*)$/.exec(line)
    if (msg) {
      const arrow = msg[2]!
      items.push({
        type: 'message',
        from: know(msg[1]!),
        to: know(msg[3]!),
        text: cleanLabel(msg[4]!),
        dashed: arrow.startsWith('--'),
        head: arrow.endsWith('>>') ? 'filled' : arrow.endsWith('x') ? 'cross' : arrow.endsWith(')') ? 'open' : 'none',
      })
    }
  }
  return { kind: 'sequence', participants, items }
}

export function parseMermaid(source: string): Diagram {
  const lines = statements(source.replace(/\r\n/g, '\n').replace(/^\s*---\n[\s\S]*?\n---\n/, ''))
  const head = lines.shift() ?? ''
  const flow = /^(?:flowchart|graph)(?:\s+(TB|TD|BT|LR|RL))?\b/i.exec(head)
  if (flow) {
    const dir = (flow[1] ?? 'TB').toUpperCase()
    return parseFlowchart(lines, dir === 'TD' ? 'TB' : (dir as Direction))
  }
  if (/^sequenceDiagram\b/.test(head)) return parseSequence(lines)
  return { kind: 'unsupported', type: head.split(/\s+/)[0] || 'empty' }
}
