import { Text } from '../../builtins'

export type PlaceholderProps = { width: number }

/** A placeholder bar for text still loading: `<Placeholder width={20} />` */
export function Placeholder({ width }: PlaceholderProps) {
  return (
    <Text mono color="subtle">
      {'░'.repeat(Math.max(0, width))}
    </Text>
  )
}
