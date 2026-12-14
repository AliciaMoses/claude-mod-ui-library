import type { Color } from 'claude-code'

import { Box, Text } from '../../builtins'

export type HeatmapProps = { rows: readonly (readonly number[])[]; color?: Color }

const SHADES = ' ░▒▓█'

/** A grid that is darker where numbers are higher: `<Heatmap rows={[[0, 3, 5], [1, 4, 2]]} />` */
export function Heatmap({ rows, color = 'success' }: HeatmapProps) {
  const most = Math.max(0, ...rows.flat()) || 1
  const shade = (value: number) => (SHADES[Math.ceil((value / most) * (SHADES.length - 1))] ?? ' ').repeat(2)
  return (
    <Box mono flexDirection="column">
      {rows.map(row => (
        <Text color={color}>{row.map(shade).join('')}</Text>
      ))}
    </Box>
  )
}
