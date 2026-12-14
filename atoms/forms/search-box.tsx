import { Input } from '../../builtins'

export type SearchBoxProps = {
  id: string
  value: string
  placeholder?: string
  submitLabel?: string
  onChange: (value: string) => void
  onSubmit?: (value: string) => void
}

/** A text box that searches as you type: `<SearchBox id="find" value={query} onChange={setQuery} />` */
export function SearchBox({
  id,
  value,
  placeholder = 'Search',
  submitLabel = 'search',
  onChange,
  onSubmit = onChange,
}: SearchBoxProps) {
  return (
    <Input
      key={id}
      placeholder={placeholder}
      submitLabel={submitLabel}
      value={value}
      onInput={onChange}
      onSubmit={onSubmit}
    />
  )
}
