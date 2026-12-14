import { Button } from '../../builtins'

export type SwitchProps = { id: string; isOn: boolean; onChange: (isOn: boolean) => void }

/** An on/off switch: `<Switch id="sound" isOn={sound} onChange={setSound} />` */
export function Switch({ id, isOn, onChange }: SwitchProps) {
  return (
    <Button
      key={id}
      label={isOn ? '● On' : '○ Off'}
      variant={isOn ? 'primary' : 'secondary'}
      onPress={() => onChange(!isOn)}
    />
  )
}
