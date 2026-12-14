import type { RenderChildren } from 'claude-code'

import { Box, Text } from '../../builtins'
import { Card } from '../../atoms/components/card'
import { CloseButton } from '../../atoms/components/close-button'
import { Overlay } from '../../atoms/components/overlay'

export type DrawerProps = { id: string; title: string; onClose: () => void; children: RenderChildren }

/** A Card over the right side of the Box it is in, with a CloseButton. Put it last in that Box. */
export function Drawer({ id, title, onClose, children }: DrawerProps) {
  return (
    <Overlay align="flex-end">
      <Card>
        <Box flexDirection="row" justifyContent="space-between" gap="md">
          <Text weight="semibold">{title}</Text>
          <CloseButton id={`${id}-close`} onPress={onClose} />
        </Box>
        {children}
      </Card>
    </Overlay>
  )
}
