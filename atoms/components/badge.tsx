import type { Color } from 'claude-code'

import { Box, Text } from '../../builtins'

export type BadgeProps = { color?: Color; fill?: Color; children: string | number }

/** A label with a background: `<Badge color="inverseText" fill="success">passed</Badge>` */
export function Badge({ color, fill, children }: BadgeProps) {
  return (
    <Box paddingX="xs" alignSelf="center" backgroundColor={fill}>
      <Text color={color}>{children}</Text>
    </Box>
  )
}
