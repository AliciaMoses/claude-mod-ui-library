import { Box } from '../../builtins'
import { Badge } from '../../atoms/components/badge'
import { ListGroupItem } from '../../atoms/components/list-group-item'
import type { Option } from '../../helpers/option'

export type NavOption = Option & { count?: number }
export type NavProps = {
  id: string
  options: readonly NavOption[]
  value: string
  isRow?: boolean
  onChange: (value: string) => void
}

/** A stack of ListGroupItem with the current one selected, and an optional count on each in a Badge. `isRow` lays it across. */
export function Nav({ id, options, value, isRow = false, onChange }: NavProps) {
  return (
    <Box flexDirection={isRow ? 'row' : 'column'} columnGap="md" flexWrap={isRow ? 'wrap' : 'nowrap'}>
      {options.map(option => (
        <ListGroupItem
          id={`${id}-${option.value}`}
          label={option.label}
          isSelected={option.value === value}
          onPress={() => onChange(option.value)}
        >
          {option.count !== undefined && <Badge>{option.count}</Badge>}
        </ListGroupItem>
      ))}
    </Box>
  )
}
