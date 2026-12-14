import type { RenderSurface } from 'claude-code'

import { Box, Code, Input } from '../../builtins'
import { Picture } from '../../atoms/content/picture'
import { describeDiagram, diagramSvg, parseMermaid } from '../../helpers/mermaid'

export type MermaidEditorProps = {
  id: string
  surface: RenderSurface
  value: string
  onChange: (value: string) => void
}

/** Mermaid text to edit, over its drawing. The terminal, and kinds it can't draw, show the text in colour instead. */
export function MermaidEditor({ id, surface, value, onChange }: MermaidEditorProps) {
  const diagram = parseMermaid(value)
  const drawing = diagramSvg(diagram)
  const code = <Code source={value || ' '} language="mermaid" />
  return (
    <Box flexDirection="column" gap="md">
      <Input
        key={id}
        rows={Math.min(12, value.split('\n').length + 1)}
        placeholder="flowchart LR"
        submitLabel="draw"
        value={value}
        onInput={onChange}
        onSubmit={onChange}
      />
      {drawing ? (
        <Picture
          surface={surface}
          svg={drawing.svg}
          alt={describeDiagram(diagram)}
          width={drawing.width}
          height={drawing.height}
          inTerminal={code}
        />
      ) : (
        code
      )}
    </Box>
  )
}
