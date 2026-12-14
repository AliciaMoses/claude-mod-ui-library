import type { RenderChildren } from 'claude-code'

import { Box } from '../../builtins'

export type TreeRowProps = { depth: number; children: RenderChildren }

/** One row of a tree, indented by `depth`. FileTree and JsonViewer use it. */
export function TreeRow({ depth, children }: TreeRowProps) {
  return (
    <Box flexDirection="row" gap="sm" paddingLeft={depth * 2}>
      {children}
    </Box>
  )
}
