import type { Option } from './option'

/** Whether `text` has `query` in it, capitals aside. */
export const contains = (text: string, query: string): boolean => text.toLowerCase().includes(query.toLowerCase())

/** The options whose label has `query` in it. */
export const search = <T extends Option>(options: readonly T[], query: string): T[] =>
  options.filter(option => contains(option.label, query))
