import { Box, Input } from '../../builtins'
import { Chip } from '../../atoms/components/chip'

export type ChipInputProps = { id: string; value: readonly string[]; onChange: (value: string[]) => void }

/** Chips over a text box that adds one on Enter. */
export function ChipInput({ id, value, onChange }: ChipInputProps) {
  const add = (text: string) => {
    const tag = text.trim()
    if (tag && !value.includes(tag)) onChange([...value, tag])
  }
  return (
    <Box flexDirection="column">
      <Box flexDirection="row" columnGap="sm" rowGap="xs" flexWrap="wrap">
        {value.map(tag => (
          <Chip id={`${id}-${tag}`} label={tag} onRemove={() => onChange(value.filter(other => other !== tag))} />
        ))}
      </Box>
      <Input key={id} placeholder="Add a tag" submitLabel="add" value="" onSubmit={add} />
    </Box>
  )
}
