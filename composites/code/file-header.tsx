import { Box, Text } from '../../builtins'
import { FileMark } from '../../atoms/code/file-mark'
import { PlusMinus } from '../../atoms/code/plus-minus'
import { StatusLetter } from '../../atoms/code/status-letter'
import type { GitStatus } from '../../atoms/code/status-letter'

export type FileHeaderProps = { path: string; status: GitStatus; additions: number; deletions: number }

/** A changed file on one line: its status, type, path and counts. */
export function FileHeader({ path, status, additions, deletions }: FileHeaderProps) {
  return (
    <Box flexDirection="row" gap="sm">
      <StatusLetter status={status} />
      <FileMark path={path} />
      <Text>{path}</Text>
      <PlusMinus additions={additions} deletions={deletions} />
    </Box>
  )
}
