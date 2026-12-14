import type { RenderChildren } from 'claude-code'

import { Box } from '../../builtins'
import { Card } from '../../atoms/components/card'
import { Divider } from '../../atoms/content/divider'

export type DialogCardProps = { title: string; children: RenderChildren; actions: RenderChildren }

/** A Card that asks something, with its buttons below a Divider: `<DialogCard title="Delete?" actions={<Button … />}>…</DialogCard>` */
export function DialogCard({ title, children, actions }: DialogCardProps) {
  return (
    <Card title={title}>
      {children}
      <Divider />
      <Box flexDirection="row" gap="sm" justifyContent="flex-end">
        {actions}
      </Box>
    </Card>
  )
}
