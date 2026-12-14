import type { RenderChildren } from 'claude-code'

import { Box } from '../../builtins'

export type CellProps = { width: number; children: RenderChildren }

/** A space of fixed width, so rows line up in columns: `<Cell width={12}><Text>Name</Text></Cell>` */
export function Cell({ width, children }: CellProps) {
  return (
    <Box width={width} flexShrink={0} overflow="hidden">
      {children}
    </Box>
  )
}
