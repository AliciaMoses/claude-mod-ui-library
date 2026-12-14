import type { RenderChildren } from 'claude-code'

import { Box } from '../../builtins'
import { Heading } from '../../atoms/content/heading'

export type PageHeadingProps = { title: string; hint?: string; children?: RenderChildren }

/** A page's large Heading, with its buttons (`children`) at the right. */
export function PageHeading({ title, hint, children }: PageHeadingProps) {
  return (
    <Box flexDirection="row" justifyContent="space-between" flexWrap="wrap" columnGap="md" rowGap="xs">
      <Heading title={title} hint={hint} isLarge />
      <Box flexDirection="row" gap="sm">
        {children}
      </Box>
    </Box>
  )
}
