import type { RenderChildren } from 'claude-code'

import { Box } from '../../builtins'
import { CollapseButton } from '../../atoms/components/collapse-button'

export type CollapseProps = {
  id: string
  title: string
  isOpen: boolean
  onToggle: () => void
  children: RenderChildren
}

/** A CollapseButton with what it shows and hides. Accordion stacks several. */
export function Collapse({ id, title, isOpen, onToggle, children }: CollapseProps) {
  return (
    <Box flexDirection="column">
      <CollapseButton id={id} label={title} isOpen={isOpen} onToggle={onToggle} />
      {isOpen && (
        <Box flexDirection="column" paddingLeft={2}>
          {children}
        </Box>
      )}
    </Box>
  )
}
