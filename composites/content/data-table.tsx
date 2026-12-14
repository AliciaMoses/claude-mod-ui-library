import { Box } from '../../builtins'
import { Pagination } from '../../atoms/components/pagination'
import { SearchBox } from '../../atoms/forms/search-box'
import { filterRows, sortRows } from '../../helpers/rows'
import type { Row, Sort } from '../../helpers/rows'
import { SortableTable } from './sortable-table'
import type { Column } from './table'

export type DataTableState = { query: string; sort: Sort; page: number }
export type DataTableProps = {
  id: string
  columns: readonly Column[]
  rows: readonly Row[]
  perPage?: number
  state: DataTableState
  onChange: (state: DataTableState) => void
}

/** A SortableTable with a search box above and pages below. Start `state` at { query: '', sort: { column: 0, isDescending: false }, page: 1 }. */
export function DataTable({ id, columns, rows, perPage = 10, state, onChange }: DataTableProps) {
  const found = sortRows(filterRows(rows, state.query), state.sort)
  const pageCount = Math.max(1, Math.ceil(found.length / perPage))
  const page = Math.min(Math.max(1, state.page), pageCount)
  return (
    <Box flexDirection="column" gap="md">
      <SearchBox id={`${id}-search`} value={state.query} onChange={query => onChange({ ...state, query, page: 1 })} />
      <SortableTable
        id={id}
        columns={columns}
        rows={found.slice((page - 1) * perPage, page * perPage)}
        sort={state.sort}
        onSort={sort => onChange({ ...state, sort })}
      />
      <Pagination
        id={`${id}-page`}
        page={page}
        pageCount={pageCount}
        onChange={next => onChange({ ...state, page: next })}
      />
    </Box>
  )
}
