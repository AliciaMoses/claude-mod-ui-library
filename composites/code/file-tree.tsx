import type { RenderElement } from 'claude-code'

import { Box } from '../../builtins'
import { StatusLetter } from '../../atoms/code/status-letter'
import type { GitStatus } from '../../atoms/code/status-letter'
import { TreeRow } from '../../atoms/code/tree-row'
import { CollapseButton } from '../../atoms/components/collapse-button'
import { ListGroupItem } from '../../atoms/components/list-group-item'
import { nestFiles } from '../../helpers/file-tree'
import type { TreeNode } from '../../helpers/file-tree'

export type TreeFile = { path: string; status?: GitStatus }
export type FileTreeProps = {
  id: string
  files: readonly TreeFile[]
  value?: string
  closed: readonly string[]
  onToggle: (folder: string) => void
  onSelect: (path: string) => void
}

/** Files in their folders, with their git status. `value` is the selected file, and `closed` lists the folders that are folded. */
export function FileTree({ id, files, value, closed, onToggle, onSelect }: FileTreeProps) {
  const drawFile = ({ name, path, file }: TreeNode<TreeFile>, depth: number) => (
    <TreeRow depth={depth + 1}>
      <ListGroupItem id={`${id}-${path}`} label={name} isSelected={path === value} onPress={() => onSelect(path)}>
        {file?.status && <StatusLetter status={file.status} />}
      </ListGroupItem>
    </TreeRow>
  )
  const drawFolder = ({ name, path, children }: TreeNode<TreeFile>, depth: number): RenderElement[] => {
    const isOpen = !closed.includes(path)
    const row = (
      <TreeRow depth={depth}>
        <CollapseButton id={`${id}-${path}/`} label={name} isOpen={isOpen} onToggle={() => onToggle(path)} />
      </TreeRow>
    )
    return isOpen ? [row, ...draw(children, depth + 1)] : [row]
  }
  const draw = (nodes: readonly TreeNode<TreeFile>[], depth: number): RenderElement[] =>
    nodes.flatMap(node => (node.file ? drawFile(node, depth) : drawFolder(node, depth)))

  return <Box flexDirection="column">{draw(nestFiles(files), 0)}</Box>
}
