import { Box, Button } from '../../builtins'
import type { Option } from '../../helpers/option'

export type ButtonGroupProps = {
  id: string
  options: readonly Option[]
  value: string
  onChange: (value: string) => void
}

/** A row of buttons with one picked: `<ButtonGroup id="view" options={[{ value: 'list', label: 'List' }]} value={view} onChange={setView} />` */
export function ButtonGroup({ id, options, value, onChange }: ButtonGroupProps) {
  return (
    <Box flexDirection="row" columnGap="sm" rowGap="xs" flexWrap="wrap">
      {options.map(option => (
        <Button
          key={`${id}-${option.value}`}
          label={option.label}
          variant={option.value === value ? 'primary' : 'secondary'}
          onPress={() => onChange(option.value)}
        />
      ))}
    </Box>
  )
}
