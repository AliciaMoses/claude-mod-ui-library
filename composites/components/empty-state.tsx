import type { RenderChildren } from 'claude-code'

import { Box, Text } from '../../builtins'
import { Card } from '../../atoms/components/card'

export type EmptyStateProps = { title: string; hint: string; children?: RenderChildren }

/** What to show where there is nothing yet, with a button to start (`children`). */
export function EmptyState({ title, hint, children }: EmptyStateProps) {
  return (
    <Card>
      <Box flexDirection="column" alignItems="center">
        <Text weight="semibold">{title}</Text>
        <Text dimColor>{hint}</Text>
        {children && (
          <Box flexDirection="row" gap="sm">
            {children}
          </Box>
        )}
      </Box>
    </Card>
  )
}
