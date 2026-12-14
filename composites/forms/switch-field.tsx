import { Box } from '../../builtins'
import { Heading } from '../../atoms/content/heading'
import { Switch } from '../../atoms/forms/switch'

export type SwitchFieldProps = {
  id: string
  label: string
  hint?: string
  isOn: boolean
  onChange: (isOn: boolean) => void
}

/** A setting: a Heading for what it does, with a Switch at the right. */
export function SwitchField({ id, label, hint, isOn, onChange }: SwitchFieldProps) {
  return (
    <Box flexDirection="row" justifyContent="space-between" alignItems="center" gap="sm">
      <Heading title={label} hint={hint} />
      <Switch id={id} isOn={isOn} onChange={onChange} />
    </Box>
  )
}
