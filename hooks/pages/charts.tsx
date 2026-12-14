import { Box } from '../../builtins'
import { Example } from '../example'
import { BarChart } from '../../composites/charts/bar-chart'
import { DonutChart } from '../../composites/charts/donut-chart'
import { Heatmap } from '../../atoms/charts/heatmap'
import { LineChart } from '../../composites/charts/line-chart'
import { Sparkline } from '../../atoms/charts/sparkline'
import { StackedBar } from '../../composites/charts/stacked-bar'
import { points } from '../state'
import type { PageProps } from '../state'

export function ChartsPage({ surface }: PageProps) {
  return (
    <Box flexDirection="column" gap={1}>
      <Example name="BarChart">
        <BarChart values={points({ Mon: 3, Tue: 8, Wed: 5 })} />
      </Example>
      <Example name="DonutChart">
        <DonutChart
          surface={surface}
          parts={[
            { label: 'TypeScript', value: 70, color: '#4782c8' },
            { label: 'CSS', value: 30, color: '#e5489a' },
          ]}
        />
      </Example>
      <Example name="Heatmap">
        <Heatmap
          rows={[
            [0, 3, 5, 1, 4],
            [1, 4, 2, 5, 0],
            [2, 0, 1, 3, 5],
          ]}
        />
      </Example>
      <Example name="LineChart">
        <LineChart surface={surface} name="Commits" values={points({ Jan: 4, Feb: 9, Mar: 6 })} />
      </Example>
      <Example name="Sparkline">
        <Sparkline values={[3, 5, 4, 8, 6, 9]} />
      </Example>
      <Example name="StackedBar">
        <StackedBar
          parts={[
            { label: 'Passed', value: 42, color: 'success' },
            { label: 'Failed', value: 8, color: 'error' },
          ]}
        />
      </Example>
    </Box>
  )
}
