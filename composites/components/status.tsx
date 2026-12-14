import type { Color } from 'claude-code'

import { Box, Text } from '../../builtins'
import { Dot } from '../../atoms/components/dot'

export type StatusProps = { color?: Color; children: string }

/** A dot beside a label: `<Status color="success">Online</Status>` */
export function Status({ color, children }: StatusProps) {
  return (
    <Box flexDirection="row" alignItems="center" gap="sm">
      <Dot color={color} />
      <Text>{children}</Text>
    </Box>
  )
}
