import { Button } from '../../builtins'

export type RadioProps = { id: string; label: string; isSelected: boolean; onPress: () => void }

/** One choice of several. RadioGroup puts them together. */
export function Radio({ id, label, isSelected, onPress }: RadioProps) {
  return <Button key={id} plain label={`${isSelected ? '◉' : '○'} ${label}`} onPress={onPress} />
}
