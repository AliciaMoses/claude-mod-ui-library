import type { Color, RenderChildren } from 'claude-code'

import { Box, Text } from '../../builtins'

export type CardProps = { title?: string; color?: Color; children?: RenderChildren }

/** A bordered container: `<Card title="Tests">…</Card>` */
export function Card({ title, color = 'subtle', children }: CardProps) {
  return (
    <Box flexDirection="column" gap="md" padding="sm" borderStyle="round" borderColor={color}>
      {title && <Text weight="semibold">{title}</Text>}
      {children}
    </Box>
  )
}
