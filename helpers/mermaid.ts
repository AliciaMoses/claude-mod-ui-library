// Draws Mermaid diagrams as SVG. Mermaid's own code can't run inside a drawing here.
import { flowSvg } from './mermaid/flowchart'
import type { Diagram } from './mermaid/parse'
import { sequenceSvg } from './mermaid/sequence'
import type { Drawing } from './mermaid/svg'

export { parseMermaid } from './mermaid/parse'

// The most Claude Code's Svg takes: characters, and pixels on a side.
const MAX_SVG = 131_072
const MAX_SIDE = 4096

/** Null when there is nothing to draw, or the drawing would be too long. */
export function diagramSvg(diagram: Diagram): Drawing | null {
  const drawing =
    diagram.kind === 'flowchart' && diagram.nodes.length > 0
      ? flowSvg(diagram)
      : diagram.kind === 'sequence' && diagram.participants.length > 0
        ? sequenceSvg(diagram)
        : null
  if (!drawing || drawing.svg.length > MAX_SVG) return null
  const { svg, width, height } = drawing
  const scale = Math.min(1, MAX_SIDE / width, MAX_SIDE / height)
  return { svg, width: Math.floor(width * scale), height: Math.floor(height * scale) }
}

export function describeDiagram(diagram: Diagram): string {
  if (diagram.kind === 'flowchart')
    return `Flowchart with ${diagram.nodes.length} nodes and ${diagram.edges.length} edges: ${diagram.nodes
      .slice(0, 12)
      .map(n => n.label.replace(/\n/g, ' '))
      .join(', ')}`
  if (diagram.kind === 'sequence')
    return `Sequence diagram between ${diagram.participants.map(p => p.label).join(', ')} with ${diagram.items.filter(i => i.type === 'message').length} messages`
  return `Mermaid ${diagram.type} diagram`
}
