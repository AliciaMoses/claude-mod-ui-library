import { Box } from '../../builtins'
import { RebaseRow } from '../../atoms/code/rebase-row'
import type { RebaseStep } from '../../atoms/code/rebase-row'

export type RebaseViewProps = { id: string; steps: readonly RebaseStep[]; onChange: (steps: RebaseStep[]) => void }

/** The commits of an interactive rebase, in order: choose what happens to each, or move it up. */
export function RebaseView({ id, steps, onChange }: RebaseViewProps) {
  const replace = (i: number, next: RebaseStep) => onChange(steps.map((step, j) => (j === i ? next : step)))
  const moveUp = (i: number) => {
    const above = steps[i - 1]
    if (above) onChange(steps.map((step, j) => (j === i - 1 ? steps[i]! : j === i ? above : step)))
  }
  return (
    <Box flexDirection="column">
      {steps.map((step, i) => (
        <RebaseRow
          id={`${id}-${step.hash}`}
          step={step}
          onChange={next => replace(i, next)}
          onMoveUp={() => moveUp(i)}
        />
      ))}
    </Box>
  )
}
