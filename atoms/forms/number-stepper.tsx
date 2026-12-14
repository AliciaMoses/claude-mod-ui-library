import { Box, Button, Text } from '../../builtins'

export type NumberStepperProps = {
  id: string
  value: number
  min?: number
  max?: number
  onChange: (value: number) => void
}

/** A number with − and + beside it: `<NumberStepper id="count" value={count} max={10} onChange={setCount} />` */
export function NumberStepper({ id, value, min = 0, max = Infinity, onChange }: NumberStepperProps) {
  return (
    <Box flexDirection="row" gap="sm" alignItems="center">
      <Button key={`${id}-down`} label="−" onPress={() => onChange(Math.max(min, value - 1))} />
      <Text weight="semibold">{value}</Text>
      <Button key={`${id}-up`} label="+" onPress={() => onChange(Math.min(max, value + 1))} />
    </Box>
  )
}
