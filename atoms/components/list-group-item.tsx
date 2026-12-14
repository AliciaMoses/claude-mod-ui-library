import type { RenderChildren } from 'claude-code'

import { Box, Button, Text } from '../../builtins'

export type ListGroupItemProps = {
  id: string
  label: string
  isSelected?: boolean
  onPress: () => void
  children?: RenderChildren
}

/** One row you can press, with anything at its right end: `<ListGroupItem id="inbox" label="Inbox" onPress={open}><Badge>4</Badge></ListGroupItem>` */
export function ListGroupItem({ id, label, isSelected = false, onPress, children }: ListGroupItemProps) {
  return (
    <Box flexDirection="row" justifyContent="space-between" gap="sm">
      <Button key={id} plain label={label} onPress={onPress}>
        <Text color={isSelected ? 'suggestion' : undefined} weight={isSelected ? 'semibold' : 'regular'}>
          {label}
        </Text>
      </Button>
      {children}
    </Box>
  )
}
