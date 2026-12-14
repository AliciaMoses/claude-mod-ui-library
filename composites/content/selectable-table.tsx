import type { RenderChildren } from 'claude-code'

import { Box, Text } from '../../builtins'
import { Checkbox } from '../../atoms/forms/checkbox'
import { toggle } from '../../helpers/toggle'
import { Table } from './table'
import type { Column } from './table'

export type SelectableRow = { id: string; cells: readonly RenderChildren[] }
export type SelectableTableProps = {
  id: string
  columns: readonly Column[]
  rows: readonly SelectableRow[]
  value: readonly string[]
  onChange: (value: string[]) => void
  children?: RenderChildren
}

/** A Table with a Checkbox on each row and one for all. `value` lists the ids picked. Buttons that act on the selection go in `children`. */
export function SelectableTable({ id, columns, rows, value, onChange, children }: SelectableTableProps) {
  const isAll = rows.length > 0 && rows.every(row => value.includes(row.id))
  return (
    <Box flexDirection="column">
      {value.length > 0 && (
        <Box flexDirection="row" gap="sm" alignItems="center">
          <Text>{`${value.length} selected`}</Text>
          {children}
        </Box>
      )}
      <Table
        columns={[{ label: '', width: 4 }, ...columns]}
        header={[
          <Checkbox id={id} isOn={isAll} onChange={isOn => onChange(isOn ? rows.map(row => row.id) : [])} />,
          ...columns.map(column => <Text weight="semibold">{column.label}</Text>),
        ]}
        rows={rows.map(row => [
          <Checkbox
            id={`${id}-${row.id}`}
            isOn={value.includes(row.id)}
            onChange={() => onChange(toggle(value, row.id))}
          />,
          ...row.cells,
        ])}
      />
    </Box>
  )
}
