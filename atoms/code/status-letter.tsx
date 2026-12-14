import { Text } from '../../builtins'

// Git's own letters, in the colours editors give them.
const STATUSES = {
  modified: { letter: 'M', color: 'warning' },
  added: { letter: 'A', color: 'success' },
  deleted: { letter: 'D', color: 'error' },
  renamed: { letter: 'R', color: 'warning' },
  copied: { letter: 'C', color: 'warning' },
  binary: { letter: 'B', color: 'suggestion' },
  untracked: { letter: 'U', color: 'success' },
  ignored: { letter: 'I', color: 'inactive' },
} as const

export type GitStatus = keyof typeof STATUSES
export type StatusLetterProps = { status: GitStatus }

/** A file's git status: `<StatusLetter status="modified" />` draws M. */
export function StatusLetter({ status }: StatusLetterProps) {
  const { letter, color } = STATUSES[status]
  return (
    <Text color={color} weight="bold">
      {letter}
    </Text>
  )
}
