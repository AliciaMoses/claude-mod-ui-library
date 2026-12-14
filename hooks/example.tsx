import type { RenderChildren } from 'claude-code'

import { Box, Text } from '../builtins'

type ExampleProps = { name: string; children: RenderChildren }

/** A component's name over the component itself. */
export function Example({ name, children }: ExampleProps) {
  return (
    <Box flexDirection="column">
      <Text bold>{name}</Text>
      {children}
    </Box>
  )
}
