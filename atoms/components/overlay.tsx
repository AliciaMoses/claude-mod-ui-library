import type { RenderChildren } from 'claude-code'

import { Box } from '../../builtins'

export type OverlayProps = { align?: 'center' | 'flex-end'; children: RenderChildren }

/** Covers the Box it is in, with its content in the middle or at the right edge. Put it last in that Box. */
export function Overlay({ align = 'center', children }: OverlayProps) {
  return (
    <Box
      position="absolute"
      top={0}
      right={0}
      bottom={0}
      left={0}
      flexDirection="row"
      alignItems="center"
      justifyContent={align}
    >
      <Box flexDirection="column" backgroundColor="inverseText">
        {children}
      </Box>
    </Box>
  )
}
