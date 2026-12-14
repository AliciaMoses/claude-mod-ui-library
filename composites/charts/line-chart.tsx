import type { RenderSurface } from 'claude-code'

import { Sparkline } from '../../atoms/charts/sparkline'
import { Picture } from '../../atoms/content/picture'
import type { Hex, Point } from '../../helpers/part'
import { lineChart } from '../../helpers/svg'

export type LineChartProps = {
  surface: RenderSurface
  name: string
  values: readonly Point[]
  color?: Hex
  width?: number
}

/** A line through the values: a Picture, or a Sparkline in the terminal. `color` is a hex colour. */
export function LineChart({ surface, name, values, color = '#d97757', width = 400 }: LineChartProps) {
  const numbers = values.map(({ value }) => value)
  return (
    <Picture
      surface={surface}
      svg={lineChart(values, color, width)}
      alt={`${name}: ${values.map(({ label, value }) => `${label} ${value}`).join(', ')}`}
      width={width}
      inTerminal={<Sparkline values={numbers} color={color} />}
    />
  )
}
