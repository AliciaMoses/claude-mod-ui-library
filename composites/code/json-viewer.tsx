import type { JsonValue, RenderElement } from 'claude-code'

import { Box, Button, Code, Text } from '../../builtins'
import { TreeRow } from '../../atoms/code/tree-row'
import { CollapseButton } from '../../atoms/components/collapse-button'
import { plainText } from '../../helpers/plain-text'

/** The path of `name` inside `path`: `$.users`, or `$["a.b"]` where a dot would be unclear. */
const inside = (path: string, name: string) =>
  /^[\w-]+$/.test(name) ? `${path}.${name}` : `${path}[${JSON.stringify(name)}]`

export type JsonViewerProps = {
  id: string
  value: JsonValue
  isRaw?: boolean
  maxRows?: number
  closed: readonly string[]
  onToggle: (path: string) => void
  onSelect: (path: string) => void
}

/** A JSON value as a tree, or as plain text with `isRaw`. `closed` lists the paths that are folded, such as `$.users`. Only the first `maxRows` show. */
export function JsonViewer({ id, value, isRaw = false, maxRows = 1000, closed, onToggle, onSelect }: JsonViewerProps) {
  if (isRaw) return <Code source={plainText(JSON.stringify(value, null, 2))} language="json" />

  const draw = (name: string, node: JsonValue, path: string, depth: number): RenderElement[] => {
    const key = `${id}-${path}`
    if (node === null || typeof node !== 'object')
      return [
        <TreeRow depth={depth + 1}>
          <Button key={key} plain label={plainText(name)} onPress={() => onSelect(path)} />
          <Text color="suggestion">{plainText(JSON.stringify(node))}</Text>
        </TreeRow>,
      ]
    const isOpen = !closed.includes(path)
    const children = Object.entries(node)
    const row = (
      <TreeRow depth={depth}>
        <CollapseButton id={key} label={plainText(name)} isOpen={isOpen} onToggle={() => onToggle(path)} />
        <Text dimColor>{children.length}</Text>
      </TreeRow>
    )
    return isOpen
      ? [row, ...children.flatMap(([child, inner]) => draw(child, inner, inside(path, child), depth + 1))]
      : [row]
  }

  const rows = draw('$', value, '$', 0)
  return (
    <Box flexDirection="column">
      {rows.slice(0, maxRows)}
      {rows.length > maxRows && <Text dimColor>{`${rows.length - maxRows} more rows`}</Text>}
    </Box>
  )
}
