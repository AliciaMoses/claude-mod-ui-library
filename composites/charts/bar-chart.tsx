import type { Color } from 'claude-code'

import { Box, Text } from '../../builtins'
import { Bar } from '../../atoms/charts/bar'
import { Cell } from '../../atoms/content/cell'
import type { Point } from '../../helpers/part'

export type BarChartProps = { values: readonly Point[]; width?: number; color?: Color }

/** A Bar for each value, the largest `width` long: `<BarChart values={[{ label: 'Mon', value: 3 }, { label: 'Tue', value: 8 }]} />` */
export function BarChart({ values, width = 24, color }: BarChartProps) {
  const most = Math.max(0, ...values.map(({ value }) => value)) || 1
  const labelWidth = Math.max(0, ...values.map(({ label }) => label.length)) + 1
  return (
    <Box flexDirection="column">
      {values.map(({ label, value }) => (
        <Box flexDirection="row">
          <Cell width={labelWidth}>
            <Text>{label}</Text>
          </Cell>
          <Bar length={(value / most) * width} color={color} />
          <Text dimColor>{` ${value}`}</Text>
        </Box>
      ))}
    </Box>
  )
}
