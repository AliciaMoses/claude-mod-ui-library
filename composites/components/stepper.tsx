import { Box } from '../../builtins'
import { StepperItem } from '../../atoms/components/stepper-item'

export type StepperProps = { steps: readonly string[]; current: number }

/** A row of StepperItem, where `current` counts from 0: `<Stepper steps={['Plan', 'Build', 'Ship']} current={1} />` */
export function Stepper({ steps, current }: StepperProps) {
  return (
    <Box flexDirection="row" columnGap="md" rowGap="xs" flexWrap="wrap">
      {steps.map((label, i) => (
        <StepperItem label={label} state={i < current ? 'done' : i === current ? 'current' : 'next'} />
      ))}
    </Box>
  )
}
