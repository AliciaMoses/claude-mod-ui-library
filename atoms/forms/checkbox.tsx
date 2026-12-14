import { Button } from '../../builtins'

export type CheckboxProps = {
  id: string
  label?: string
  isOn: boolean
  onChange: (isOn: boolean) => void
}

/** An on/off choice: `<Checkbox id="wrap" label="Wrap lines" isOn={wrap} onChange={setWrap} />` */
export function Checkbox({ id, label = '', isOn, onChange }: CheckboxProps) {
  return <Button key={id} plain label={`${isOn ? '☑' : '☐'} ${label}`.trim()} onPress={() => onChange(!isOn)} />
}
