import type { Color } from 'claude-code'

import { Box, Text } from '../../builtins'

export type DividerProps = { color?: Color }

/** A line across whatever holds it: `<Divider />` */
export function Divider({ color = 'subtle' }: DividerProps) {
  // Longer than any pane; the Box shows one row and hides the rest.
  return (
    <Box height={1} overflow="hidden">
      <Text color={color}>{'─'.repeat(400)}</Text>
    </Box>
  )
}
