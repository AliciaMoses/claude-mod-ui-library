import { Box } from '../../builtins'
import { Checkbox } from '../../atoms/forms/checkbox'
import type { Option } from '../../helpers/option'
import { toggle } from '../../helpers/toggle'

export type CheckboxGroupProps = {
  id: string
  options: readonly Option[]
  value: readonly string[]
  onChange: (value: string[]) => void
}

/** A list of Checkbox where any number can be picked; `value` lists them. */
export function CheckboxGroup({ id, options, value, onChange }: CheckboxGroupProps) {
  return (
    <Box flexDirection="column">
      {options.map(option => (
        <Checkbox
          id={`${id}-${option.value}`}
          label={option.label}
          isOn={value.includes(option.value)}
          onChange={() => onChange(toggle(value, option.value))}
        />
      ))}
    </Box>
  )
}
