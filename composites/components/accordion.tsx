import type { RenderChildren } from 'claude-code'

import { Box } from '../../builtins'
import { Collapse } from './collapse'

export type AccordionSection = { id: string; title: string; content: RenderChildren }
export type AccordionProps = {
  id: string
  sections: readonly AccordionSection[]
  open: readonly string[]
  onToggle: (section: string) => void
}

/** A stack of Collapse. `open` lists the ids that are open; keep only the last one to show one at a time. */
export function Accordion({ id, sections, open, onToggle }: AccordionProps) {
  return (
    <Box flexDirection="column">
      {sections.map(section => (
        <Collapse
          id={`${id}-${section.id}`}
          title={section.title}
          isOpen={open.includes(section.id)}
          onToggle={() => onToggle(section.id)}
        >
          {section.content}
        </Collapse>
      ))}
    </Box>
  )
}
