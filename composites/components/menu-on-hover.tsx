import { Box, Text } from '../../builtins'
import type { Option } from '../../helpers/option'
import { Menu } from './menu'

export type MenuOnHoverProps = {
  id: string
  label: string
  options: readonly Option[]
  value?: string
  onSelect: (value: string) => void
}

/** A Menu that shows below its label while the pointer is on it. It pushes down what follows. */
export function MenuOnHover({ id, label, options, value, onSelect }: MenuOnHoverProps) {
  return (
    <Box key={id} flexDirection="column" alignSelf="flex-start">
      <Text>{`${label} ▾`}</Text>
      <Box flexDirection="column" display="none" hover={{ display: 'flex' }}>
        <Menu id={id} options={options} value={value} onSelect={onSelect} />
      </Box>
    </Box>
  )
}
