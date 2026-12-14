import type { Color } from 'claude-code'

import { Text } from '../../builtins'

/** Wider than any pane. */
const LONGEST = 400

export type BarProps = { length: number; color?: Color }

/** A solid bar, `length` characters long: `<Bar length={12} color="success" />`. The bar charts use it. */
export function Bar({ length, color = 'suggestion' }: BarProps) {
  return (
    <Text mono color={color}>
      {'█'.repeat(Math.max(0, Math.min(LONGEST, Math.round(length))))}
    </Text>
  )
}
