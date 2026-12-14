import { Button } from '../../builtins'

export type ChipProps = { id: string; label: string; onRemove: () => void }

/** A tag that goes away when pressed. ChipInput uses several. */
export function Chip({ id, label, onRemove }: ChipProps) {
  return <Button key={id} label={`${label} ✕`} onPress={onRemove} />
}
