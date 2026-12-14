import { Box, Button, Select, Text } from '../../builtins'

const ACTIONS = ['pick', 'reword', 'squash', 'fixup', 'drop'] as const
export type RebaseStep = { hash: string; message: string; action: (typeof ACTIONS)[number] }

export type RebaseRowProps = {
  id: string
  step: RebaseStep
  onChange: (step: RebaseStep) => void
  onMoveUp: () => void
}

/** One commit of a rebase: what happens to it, and a button that moves it up. RebaseView lists them. */
export function RebaseRow({ id, step, onChange, onMoveUp }: RebaseRowProps) {
  const setAction = (value: string) => {
    const action = ACTIONS.find(name => name === value)
    if (action) onChange({ ...step, action })
  }
  return (
    <Box flexDirection="row" gap="sm" alignItems="center">
      <Select
        key={id}
        options={ACTIONS.map(name => ({ value: name, label: name }))}
        value={step.action}
        onSelect={setAction}
      />
      <Button key={`${id}-up`} plain label="↑" onPress={onMoveUp} />
      <Text dimColor>{step.hash}</Text>
      <Text strikethrough={step.action === 'drop'}>{step.message}</Text>
    </Box>
  )
}
