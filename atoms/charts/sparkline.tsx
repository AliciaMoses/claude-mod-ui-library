import type { Color } from 'claude-code'

import { Text } from '../../builtins'

export type SparklineProps = { values: readonly number[]; color?: Color }

const HEIGHTS = '▁▂▃▄▅▆▇█'

/** A tiny trend, one character a value: `<Sparkline values={[3, 5, 4, 8]} />` */
export function Sparkline({ values, color = 'suggestion' }: SparklineProps) {
  const low = Math.min(...values)
  const range = Math.max(...values) - low || 1
  const height = (value: number) => HEIGHTS[Math.round(((value - low) / range) * (HEIGHTS.length - 1))]
  return (
    <Text mono color={color}>
      {values.map(height).join('')}
    </Text>
  )
}
