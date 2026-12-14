import type { RenderChildren } from 'claude-code'

import { Box } from '../../builtins'
import { Cell } from '../../atoms/content/cell'

export type TableRowProps = { widths: readonly number[]; cells: readonly RenderChildren[] }

/** One row of Cells, each as wide as its column. Table stacks them. */
export function TableRow({ widths, cells }: TableRowProps) {
  return (
    <Box flexDirection="row">
      {cells.map((cell, i) => (
        <Cell width={widths[i] ?? 10}>{cell}</Cell>
      ))}
    </Box>
  )
}
