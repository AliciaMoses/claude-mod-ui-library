import { Box, Text } from '../../builtins'
import { Avatar } from '../../atoms/components/avatar'

export type AvatarStackProps = { names: readonly string[]; max?: number }

/** The first few people as Avatars, and how many more there are. */
export function AvatarStack({ names, max = 3 }: AvatarStackProps) {
  const extra = names.length - max
  return (
    <Box flexDirection="row" gap="sm">
      {names.slice(0, max).map(name => (
        <Avatar name={name} />
      ))}
      {extra > 0 && <Text dimColor>{`+${extra}`}</Text>}
    </Box>
  )
}
