import { Box, Button } from '../../builtins'

export type RangeProps = { id: string; value: number; max?: number; onChange: (value: number) => void }

/** A value from 1 to `max`, picked by pressing a bar: `<Range id="volume" value={3} onChange={setVolume} />` */
export function Range({ id, value, max = 10, onChange }: RangeProps) {
  const steps = Array.from({ length: max }, (_, i) => i + 1)
  return (
    <Box flexDirection="row">
      {steps.map(step => (
        <Button key={`${id}-${step}`} plain label={step <= value ? '▮' : '▯'} onPress={() => onChange(step)} />
      ))}
    </Box>
  )
}
