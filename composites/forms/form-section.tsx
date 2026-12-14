import type { RenderChildren } from 'claude-code'

import { Box } from '../../builtins'
import { Heading } from '../../atoms/content/heading'

export type FormSectionProps = { title: string; hint?: string; children: RenderChildren }

/** Fields that belong together, under a Heading. */
export function FormSection({ title, hint, children }: FormSectionProps) {
  return (
    <Box flexDirection="column" gap="md">
      <Heading title={title} hint={hint} />
      {children}
    </Box>
  )
}
