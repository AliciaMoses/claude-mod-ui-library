import { Box, Text } from '../../builtins'
import { PlusMinus } from '../../atoms/code/plus-minus'
import { parsePatch } from '../../helpers/diff'
import { FileDiff } from './file-diff'

export type DiffViewProps = {
  id: string
  patch: string
  closed: readonly string[]
  maxFiles?: number
  onToggle: (path: string) => void
}

/** Every file in a `git diff`, as a FileDiff that folds. `closed` lists the paths that are folded, and only the first `maxFiles` show. */
export function DiffView({ id, patch, closed, maxFiles = 200, onToggle }: DiffViewProps) {
  const files = parsePatch(patch)
  const sum = (count: 'additions' | 'deletions') => files.reduce((total, file) => total + file[count], 0)
  return (
    <Box flexDirection="column">
      <Box flexDirection="row" gap="sm">
        <Text weight="semibold">{`${files.length} changed`}</Text>
        <PlusMinus additions={sum('additions')} deletions={sum('deletions')} />
      </Box>
      {files.slice(0, maxFiles).map(file => (
        <FileDiff
          id={`${id}-${file.path}`}
          file={file}
          isOpen={!closed.includes(file.path)}
          onToggle={() => onToggle(file.path)}
        />
      ))}
      {files.length > maxFiles && <Text dimColor>{`${files.length - maxFiles} more files`}</Text>}
    </Box>
  )
}
