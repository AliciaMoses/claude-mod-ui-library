import { Text } from '../../builtins'

export type StepperItemProps = { label: string; state: 'done' | 'current' | 'next' }

const MARKS = { done: '✓', current: '◉', next: '○' }

/** One stage of a process. Stepper puts them in a row. */
export function StepperItem({ label, state }: StepperItemProps) {
  return <Text color={state === 'next' ? 'inactive' : 'suggestion'}>{`${MARKS[state]} ${label}`}</Text>
}
