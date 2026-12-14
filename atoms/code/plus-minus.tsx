import { Text } from '../../builtins'

export type PlusMinusProps = { additions: number; deletions: number }

/** Lines added and removed: `<PlusMinus additions={12} deletions={3} />` draws +12 −3. */
export function PlusMinus({ additions, deletions }: PlusMinusProps) {
  return (
    <Text>
      <Text color="success">+{additions}</Text> <Text color="error">−{deletions}</Text>
    </Text>
  )
}
