import { Box, Text } from '../../builtins'
import { Cell } from '../../atoms/content/cell'

export type TermProps = { label: string; children: string }

/** A name beside its value: `<Term label="Branch">main</Term>`. DescriptionList stacks them. */
export function Term({ label, children }: TermProps) {
  return (
    <Box flexDirection="row" gap="sm">
      <Cell width={16}>
        <Text dimColor>{label}</Text>
      </Cell>
      <Text>{children}</Text>
    </Box>
  )
}
