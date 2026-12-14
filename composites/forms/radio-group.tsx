import { Box } from '../../builtins'
import { Radio } from '../../atoms/forms/radio'
import type { Option } from '../../helpers/option'

export type RadioGroupProps = {
  id: string
  options: readonly Option[]
  value: string
  onChange: (value: string) => void
}

/** A list of Radio with one picked: `<RadioGroup id="size" options={[{ value: 's', label: 'Small' }]} value={size} onChange={setSize} />` */
export function RadioGroup({ id, options, value, onChange }: RadioGroupProps) {
  return (
    <Box flexDirection="column">
      {options.map(option => (
        <Radio
          id={`${id}-${option.value}`}
          label={option.label}
          isSelected={option.value === value}
          onPress={() => onChange(option.value)}
        />
      ))}
    </Box>
  )
}
