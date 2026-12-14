// What both kinds of diagram are drawn with.
import { esc } from '../svg'

export type Drawing = { svg: string; width: number; height: number }

export const FONT = 13
export const CHAR = 7.4
export const LINE = 17

// Text and label backgrounds follow light and dark.
const STYLE = `
.n{fill:#d977571f;stroke:#d97757;stroke-width:1.4}.t{fill:#1f2329;font-weight:500}.e{fill:none;stroke:#8a8f98;stroke-width:1.5}
.d{stroke-dasharray:4 4}.k{stroke-width:3}.h{fill:#8a8f98}.lb{fill:#ffffff;stroke:#8a8f9855}.l{fill:#4a5361;font-size:12px}
.g{fill:#7b88f512;stroke:#7b88f5aa;stroke-dasharray:4 3}.gt{fill:#7b88f5;font-size:12px;font-weight:600}
.nt{fill:#c98a1222;stroke:#c98a12}.life{stroke:#8a8f9899;stroke-dasharray:3 4}.dv{stroke:#8a8f9899;stroke-dasharray:6 4}
@media (prefers-color-scheme: dark){.t{fill:#eceef1}.lb{fill:#26272b}.l{fill:#c4cad3}}
`

export function svgDoc(width: number, height: number, body: string): string {
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" ` +
    `font-family="ui-sans-serif,system-ui,-apple-system,Segoe UI,sans-serif" font-size="${FONT}">` +
    `<style>${STYLE}</style>` +
    `<defs><marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">` +
    `<path d="M0,0L10,5L0,10z" class="h"/></marker>` +
    `<marker id="ao" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">` +
    `<path d="M0,0L10,5L0,10" class="e"/></marker>` +
    `<marker id="ax" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="8" markerHeight="8" orient="auto">` +
    `<path d="M1,1L9,9M9,1L1,9" class="e"/></marker></defs>` +
    `${body}</svg>`
  )
}

export function textBlock(lines: string[], cx: number, cy: number, cls = 't'): string {
  const top = cy - ((lines.length - 1) * LINE) / 2
  return lines
    .map(
      (line, i) =>
        `<text class="${cls}" x="${cx}" y="${top + i * LINE}" text-anchor="middle" dominant-baseline="central">${esc(line)}</text>`,
    )
    .join('')
}
