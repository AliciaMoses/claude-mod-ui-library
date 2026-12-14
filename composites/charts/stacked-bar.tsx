import { Box } from '../../builtins'
import { Bar } from '../../atoms/charts/bar'
import type { Part } from '../../helpers/part'
import { Legend } from './legend'

export type StackedBarProps = { parts: readonly Part[]; width?: number }

/** Shares of a whole as one bar, with a Legend below. */
export function StackedBar({ parts, width = 32 }: StackedBarProps) {
  const total = parts.reduce((sum, part) => sum + part.value, 0) || 1
  return (
    <Box flexDirection="column">
      <Box flexDirection="row">
        {parts.map(({ value, color }) => (
          <Bar length={(value / total) * width} color={color} />
        ))}
      </Box>
      <Legend parts={parts} />
    </Box>
  )
}
