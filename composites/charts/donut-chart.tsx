import type { RenderSurface } from 'claude-code'

import { Box } from '../../builtins'
import { Picture } from '../../atoms/content/picture'
import type { Hex, Part } from '../../helpers/part'
import { donut } from '../../helpers/svg'
import { Legend } from './legend'
import { StackedBar } from './stacked-bar'

export type DonutChartProps = {
  surface: RenderSurface
  parts: readonly (Part & { color: Hex })[]
  size?: number
}

/** Shares of a whole as a ring with a Legend, or a StackedBar in the terminal. Colours are hex. */
export function DonutChart({ surface, parts, size = 140 }: DonutChartProps) {
  if (surface === 'terminal') return <StackedBar parts={parts} />
  return (
    <Box flexDirection="column" gap="md">
      <Picture
        surface={surface}
        svg={donut(parts, size)}
        alt={parts.map(({ label, value }) => `${label} ${value}`).join(', ')}
        width={size}
        height={size}
      />
      <Legend parts={parts} />
    </Box>
  )
}
