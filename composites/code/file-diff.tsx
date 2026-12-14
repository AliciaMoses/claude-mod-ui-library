import { Box, Code, Text } from '../../builtins'
import { Card } from '../../atoms/components/card'
import { CollapseButton } from '../../atoms/components/collapse-button'
import { cutHunks } from '../../helpers/diff'
import type { FilePatch } from '../../helpers/diff'
import { FileHeader } from './file-header'

export type FileDiffProps = {
  id: string
  file: FilePatch
  isOpen: boolean
  maxLines?: number
  onToggle: () => void
}

/** One changed file: a FileHeader that folds its changes. DiffView lists them. `maxLines` keeps a huge one from filling the pane. */
export function FileDiff({ id, file, isOpen, maxLines = 300, onToggle }: FileDiffProps) {
  const hidden = file.hunks.split('\n').length - maxLines
  return (
    <Card>
      <Box flexDirection="row" gap="sm">
        <CollapseButton id={id} isOpen={isOpen} onToggle={onToggle} />
        <FileHeader path={file.path} status={file.status} additions={file.additions} deletions={file.deletions} />
      </Box>
      {isOpen &&
        (file.hunks ? (
          <Code source={cutHunks(file.hunks, maxLines)} format="diff" path={file.path} />
        ) : (
          <Text dimColor>No text changes.</Text>
        ))}
      {isOpen && hidden > 0 && <Text dimColor>{`${hidden} more lines`}</Text>}
    </Card>
  )
}
