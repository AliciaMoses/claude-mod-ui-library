import { Button } from '../../builtins'
import { sortRows } from '../../helpers/rows'
import type { Row, Sort } from '../../helpers/rows'
import { Table } from './table'
import type { Column } from './table'

export type SortableTableProps = {
  id: string
  columns: readonly Column[]
  rows: readonly Row[]
  sort: Sort
  onSort: (sort: Sort) => void
}

/** A Table whose headers are buttons: press one to sort by it, and again to reverse. */
export function SortableTable({ id, columns, rows, sort, onSort }: SortableTableProps) {
  const header = columns.map(({ label }, column) => {
    const isSorted = column === sort.column
    const arrow = !isSorted ? '' : sort.isDescending ? ' ▼' : ' ▲'
    return (
      <Button
        key={`${id}-${column}`}
        plain
        label={label + arrow}
        onPress={() => onSort({ column, isDescending: isSorted && !sort.isDescending })}
      />
    )
  })
  return <Table columns={columns} header={header} rows={sortRows(rows, sort)} />
}
