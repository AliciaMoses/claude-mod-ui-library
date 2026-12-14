import type { RenderChildren } from 'claude-code'

import { Box, Text } from '../../builtins'

export type FieldProps = { label: string; hint?: string; error?: string; children: RenderChildren }

/** A label above a control, with a hint or an error below: `<Field label="Name" hint="Shown to others"><Input … /></Field>` */
export function Field({ label, hint, error, children }: FieldProps) {
  return (
    <Box flexDirection="column">
      <Text weight="medium">{label}</Text>
      {children}
      {error ? <Text color="error">{error}</Text> : hint && <Text dimColor>{hint}</Text>}
    </Box>
  )
}
