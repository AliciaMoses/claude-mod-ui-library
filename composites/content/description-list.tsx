import { Box } from '../../builtins'
import { Term } from './term'

export type DescriptionListProps = { items: Readonly<Record<string, string>> }

/** A stack of Term: `<DescriptionList items={{ Branch: 'main', Author: 'Ada' }} />` */
export function DescriptionList({ items }: DescriptionListProps) {
  return (
    <Box flexDirection="column">
      {Object.entries(items).map(([label, value]) => (
        <Term label={label}>{value}</Term>
      ))}
    </Box>
  )
}
