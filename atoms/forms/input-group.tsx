import type { RenderChildren } from 'claude-code'

import { Box } from '../../builtins'

export type InputGroupProps = { before?: RenderChildren; after?: RenderChildren; children: RenderChildren }

/** Text or a button on either side of an Input or Select: `<InputGroup before={<Text dimColor>https://</Text>}><Input … /></InputGroup>` */
export function InputGroup({ before, after, children }: InputGroupProps) {
  return (
    <Box flexDirection="row" alignItems="center" gap="sm">
      {before}
      {children}
      {after}
    </Box>
  )
}
