import { Box } from '../../builtins'
import { SearchBox } from '../../atoms/forms/search-box'
import type { Option } from '../../helpers/option'
import { search } from '../../helpers/search'
import { RadioGroup } from './radio-group'

export type ComboboxProps = {
  id: string
  options: readonly Option[]
  value: string
  query: string
  onQuery: (query: string) => void
  onChange: (value: string) => void
}

/** A SearchBox that narrows a RadioGroup. */
export function Combobox({ id, options, value, query, onQuery, onChange }: ComboboxProps) {
  return (
    <Box flexDirection="column">
      <SearchBox id={id} placeholder="Type to filter" submitLabel="filter" value={query} onChange={onQuery} />
      <RadioGroup id={id} options={search(options, query)} value={value} onChange={onChange} />
    </Box>
  )
}
