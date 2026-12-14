import type { RenderChildren } from 'claude-code'

import { Box, Button } from '../../builtins'
import { Card } from '../../atoms/components/card'

export type PopoverProps = {
  id: string
  label: string
  isOpen: boolean
  onToggle: () => void
  children: RenderChildren
}

/** A button with a Card of anything below it while `isOpen`. Opening it pushes down what follows. */
export function Popover({ id, label, isOpen, onToggle, children }: PopoverProps) {
  return (
    <Box flexDirection="column" alignSelf="flex-start">
      <Button key={id} label={label} onPress={onToggle} />
      {isOpen && <Card>{children}</Card>}
    </Box>
  )
}
