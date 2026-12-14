import type { Color, RenderChildren } from 'claude-code'

import { Box, Text } from '../../builtins'
import { CloseButton } from '../../atoms/components/close-button'

export type BannerProps = {
  id: string
  text: string
  color?: Color
  onClose: () => void
  children?: RenderChildren
}

/** One line across the top of something, with room for a button (`children`) and a CloseButton. */
export function Banner({ id, text, color = 'suggestion', onClose, children }: BannerProps) {
  return (
    <Box flexDirection="row" justifyContent="space-between" alignItems="center" gap="sm">
      <Text color={color} weight="semibold">
        {text}
      </Text>
      <Box flexDirection="row" alignItems="center" gap="sm">
        {children}
        <CloseButton id={`${id}-close`} onPress={onClose} />
      </Box>
    </Box>
  )
}
