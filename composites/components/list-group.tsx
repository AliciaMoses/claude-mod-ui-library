import { Box } from '../../builtins'
import { ListGroupItem } from '../../atoms/components/list-group-item'
import type { Option } from '../../helpers/option'

export type ListGroupProps = {
  id: string
  options: readonly Option[]
  value?: string
  onSelect: (value: string) => void
}

/** A stack of ListGroupItem; `value` is the selected one, if any. Menu and CommandPalette put it in a Card. */
export function ListGroup({ id, options, value, onSelect }: ListGroupProps) {
  return (
    <Box flexDirection="column">
      {options.map(option => (
        <ListGroupItem
          id={`${id}-${option.value}`}
          label={option.label}
          isSelected={option.value === value}
          onPress={() => onSelect(option.value)}
        />
      ))}
    </Box>
  )
}
