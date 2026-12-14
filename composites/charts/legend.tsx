import { Box } from '../../builtins'
import type { Part } from '../../helpers/part'
import { Status } from '../components/status'

export type LegendProps = { parts: readonly Part[] }

/** A Status for each part of a chart, with its share. StackedBar and DonutChart use it. */
export function Legend({ parts }: LegendProps) {
  const total = parts.reduce((sum, part) => sum + part.value, 0) || 1
  return (
    <Box flexDirection="row" columnGap="md" rowGap="xs" flexWrap="wrap">
      {parts.map(({ label, value, color }) => (
        <Status color={color}>{`${label} ${Math.round((value / total) * 100)}%`}</Status>
      ))}
    </Box>
  )
}
