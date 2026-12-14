import type { RenderChildren } from 'claude-code'

import { Box } from '../../builtins'
import { Card } from '../../atoms/components/card'

export type GridItem = { title: string; content: RenderChildren }
export type GridProps = { items: readonly GridItem[]; width?: number }

/** Cards side by side, each `width` wide, that wrap to fit. */
export function Grid({ items, width = 24 }: GridProps) {
  return (
    <Box flexDirection="row" flexWrap="wrap" gap="md">
      {items.map(({ title, content }) => (
        <Box flexDirection="column" width={width}>
          <Card title={title}>{content}</Card>
        </Box>
      ))}
    </Box>
  )
}
