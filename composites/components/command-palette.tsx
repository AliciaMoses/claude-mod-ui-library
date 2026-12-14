import { Card } from '../../atoms/components/card'
import { SearchBox } from '../../atoms/forms/search-box'
import type { Option } from '../../helpers/option'
import { search } from '../../helpers/search'
import { ListGroup } from './list-group'

export type CommandPaletteProps = {
  id: string
  options: readonly Option[]
  query: string
  onQuery: (query: string) => void
  onSelect: (value: string) => void
}

/** A SearchBox over the ListGroup of commands that match it. Enter runs the first one. */
export function CommandPalette({ id, options, query, onQuery, onSelect }: CommandPaletteProps) {
  const runFirst = (text: string) => {
    const [first] = search(options, text)
    if (first) onSelect(first.value)
  }
  return (
    <Card>
      <SearchBox
        id={id}
        placeholder="Type a command"
        submitLabel="run"
        value={query}
        onChange={onQuery}
        onSubmit={runFirst}
      />
      <ListGroup id={id} options={search(options, query)} onSelect={onSelect} />
    </Card>
  )
}
