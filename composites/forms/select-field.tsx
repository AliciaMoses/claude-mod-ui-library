import { Select, Text } from '../../builtins'
import { Field } from '../../atoms/forms/field'
import type { Option } from '../../helpers/option'

export type SelectFieldProps = {
  id: string
  label: string
  options: readonly Option[]
  value: string
  hint?: string
  error?: string
  onChange: (value: string) => void
}

/** A Field with a dropdown list in it. */
export function SelectField({ id, label, options, value, hint, error, onChange }: SelectFieldProps) {
  return (
    <Field label={label} hint={hint} error={error}>
      {options.length > 0 ? (
        <Select key={id} options={options} value={value} onSelect={onChange} />
      ) : (
        <Text dimColor>Nothing to choose.</Text>
      )}
    </Field>
  )
}
