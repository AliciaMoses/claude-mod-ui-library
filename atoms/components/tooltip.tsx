import type { RenderChildren } from 'claude-code'

import { Box, Text } from '../../builtins'

export type TooltipProps = { id: string; text: string; children: RenderChildren }

/** Text shown above something while the pointer is on it: `<Tooltip id="save-tip" text="Saves the file">…</Tooltip>` */
export function Tooltip({ id, text, children }: TooltipProps) {
  // It goes above because a floating Box is drawn under whatever comes after it.
  // The Box's key is what makes the hover inside it work. The width is set
  // because a floating Box is otherwise only as wide as what it floats under.
  return (
    <Box key={id} flexDirection="column" alignSelf="flex-start">
      {children}
      <Box
        position="absolute"
        top={-1}
        width={text.length + 2}
        paddingX={1}
        backgroundColor="text"
        display="none"
        hover={{ display: 'flex' }}
      >
        <Text color="inverseText">{text}</Text>
      </Box>
    </Box>
  )
}
