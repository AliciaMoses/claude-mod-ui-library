import type { Color, RenderChildren } from 'claude-code'

import { Box, Text } from '../../builtins'

export type AlertProps = { icon: string; title: string; color?: Color; children?: RenderChildren }

/** A message that stands out: `<Alert icon="✕" color="error" title="Build failed">…</Alert>` */
export function Alert({ icon, title, color, children }: AlertProps) {
  return (
    <Box flexDirection="row" gap="sm">
      <Text color={color}>{icon}</Text>
      <Box flexDirection="column" flexShrink={1}>
        <Text color={color} weight="semibold">
          {title}
        </Text>
        {children}
      </Box>
    </Box>
  )
}
