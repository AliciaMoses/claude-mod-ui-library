import type { Color } from 'claude-code'

import { Text } from '../../builtins'

export type FileMarkProps = { path: string; color?: Color }

/** A file's type, as editors put before its name: `<FileMark path="src/app.tsx" />` draws TSX. */
export function FileMark({ path, color = 'suggestion' }: FileMarkProps) {
  const name = path.split('/').pop() ?? ''
  const type = /[^.]\.([^.]+)$/.exec(name)?.[1]
  return (
    <Text color={color} weight="bold">
      {type?.toUpperCase() ?? '•'}
    </Text>
  )
}
