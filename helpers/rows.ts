import { contains } from './search'

export type Row = readonly (string | number)[]
export type Sort = { column: number; isDescending: boolean }

const compare = (a: string | number = '', b: string | number = '') =>
  typeof a === 'number' && typeof b === 'number' ? a - b : String(a).localeCompare(String(b))

/** Numbers by size, words by alphabet. */
export const sortRows = (rows: readonly Row[], { column, isDescending }: Sort): Row[] =>
  [...rows].sort((a, b) => compare(a[column], b[column]) * (isDescending ? -1 : 1))

/** The rows with `query` in any cell. */
export const filterRows = (rows: readonly Row[], query: string): Row[] =>
  rows.filter(row => row.some(cell => contains(String(cell), query)))
