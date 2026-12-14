import type { Color, RenderChildren } from 'claude-code'

import { Box } from '../../builtins'
import { Alert } from '../../atoms/components/alert'
import { Card } from '../../atoms/components/card'
import { CloseButton } from '../../atoms/components/close-button'

export type ToastProps = {
  id: string
  icon: string
  title: string
  color?: Color
  onClose: () => void
  children?: RenderChildren
}

/** An Alert in a Card, with a CloseButton. */
export function Toast({ id, icon, title, color, onClose, children }: ToastProps) {
  return (
    <Card>
      <Box flexDirection="row" justifyContent="space-between" gap="sm">
        <Alert icon={icon} title={title} color={color}>
          {children}
        </Alert>
        <CloseButton id={`${id}-close`} onPress={onClose} />
      </Box>
    </Card>
  )
}
