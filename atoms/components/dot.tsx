import type { Color } from 'claude-code'

import { Text } from '../../builtins'

export type DotProps = { color?: Color }

/** A coloured dot: `<Dot color="success" />` */
export function Dot({ color }: DotProps) {
  return <Text color={color}>●</Text>
}
