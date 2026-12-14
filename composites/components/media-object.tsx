import type { Color, RenderChildren } from 'claude-code'

import { Box, Text } from '../../builtins'
import { Avatar } from '../../atoms/components/avatar'

export type MediaObjectProps = { name: string; color?: Color; children: RenderChildren }

/** An Avatar beside a name and some words: `<MediaObject name="Ada Lovelace"><Text>Wrote the first program.</Text></MediaObject>` */
export function MediaObject({ name, color, children }: MediaObjectProps) {
  return (
    <Box flexDirection="row" gap="sm">
      <Box flexShrink={0}>
        <Avatar name={name} color={color} />
      </Box>
      <Box flexDirection="column" flexShrink={1}>
        <Text weight="semibold">{name}</Text>
        {children}
      </Box>
    </Box>
  )
}
