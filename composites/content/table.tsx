import type { RenderChildren } from 'claude-code'

import { Box, Text } from '../../builtins'
import { Divider } from '../../atoms/content/divider'
import { TableRow } from './table-row'

export type Column = { label: string; width: number }
export type TableProps = {
  columns: readonly Column[]
  rows: readonly (readonly RenderChildren[])[]
  header?: readonly RenderChildren[]
}

/**
 * Rows under a header. A cell can be text or any component, such as an Avatar or a Status.
 * `header` replaces the column names, as SortableTable does with buttons.
 */
export function Table({ columns, rows, header }: TableProps) {
  const widths = columns.map(column => column.width)
  const draw = (cell: RenderChildren) =>
    typeof cell === 'string' || typeof cell === 'number' ? <Text wrap="truncate-end">{cell}</Text> : cell
  return (
    <Box flexDirection="column">
      <TableRow
        widths={widths}
        cells={header ?? columns.map(column => <Text weight="semibold">{column.label}</Text>)}
      />
      <Divider />
      {rows.length ? (
        rows.map(row => <TableRow widths={widths} cells={row.map(draw)} />)
      ) : (
        <Text dimColor>No rows.</Text>
      )}
    </Box>
  )
}
