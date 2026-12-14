import { Input } from '../../builtins'
import { Field } from '../../atoms/forms/field'

export type TextFieldProps = {
  id: string
  label: string
  value: string
  placeholder: string
  hint?: string
  error?: string
  rows?: number
  onChange: (value: string) => void
  onSubmit?: (value: string) => void
}

/** A Field with a text box in it; give it `rows` for a tall one. `onChange` runs on every key, `onSubmit` on Enter. */
export function TextField({
  id,
  label,
  value,
  placeholder,
  hint,
  error,
  rows,
  onChange,
  onSubmit = onChange,
}: TextFieldProps) {
  return (
    <Field label={label} hint={hint} error={error}>
      <Input
        key={id}
        placeholder={placeholder}
        submitLabel="done"
        rows={rows}
        value={value}
        onInput={onChange}
        onSubmit={onSubmit}
      />
    </Field>
  )
}
