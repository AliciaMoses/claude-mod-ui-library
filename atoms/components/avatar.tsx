import type { Color } from 'claude-code'

import { Text } from '../../builtins'

export type AvatarProps = { name: string; color?: Color }

/** A person's initials on a colour: `<Avatar name="Ada Lovelace" />` draws AL. */
export function Avatar({ name, color = 'suggestion' }: AvatarProps) {
  const initials = name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map(word => [...word][0])
    .join('')
    .toUpperCase()
  return <Text color="inverseText" backgroundColor={color}>{` ${initials} `}</Text>
}
