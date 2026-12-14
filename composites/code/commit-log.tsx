import { Box, Text } from '../../builtins'
import { Avatar } from '../../atoms/components/avatar'
import { parsePatch } from '../../helpers/diff'
import { Collapse } from '../components/collapse'
import { FileHeader } from './file-header'

export type Commit = { hash: string; author: string; when: string; message: string; patch: string }
export type CommitLogProps = {
  id: string
  commits: readonly Commit[]
  open: readonly string[]
  onToggle: (hash: string) => void
}

/** Commits, newest first; open one to see its files. `open` lists the hashes that are open. */
export function CommitLog({ id, commits, open, onToggle }: CommitLogProps) {
  return (
    <Box flexDirection="column">
      {commits.map(({ hash, author, when, message, patch }) => (
        <Box flexDirection="row" gap="sm">
          <Avatar name={author} />
          <Collapse id={`${id}-${hash}`} title={message} isOpen={open.includes(hash)} onToggle={() => onToggle(hash)}>
            <Text dimColor>{`${hash} by ${author}, ${when}`}</Text>
            {open.includes(hash) &&
              parsePatch(patch).map(file => (
                <FileHeader
                  path={file.path}
                  status={file.status}
                  additions={file.additions}
                  deletions={file.deletions}
                />
              ))}
          </Collapse>
        </Box>
      ))}
    </Box>
  )
}
