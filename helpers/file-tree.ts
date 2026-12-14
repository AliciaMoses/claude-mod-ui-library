export type TreeNode<T> = { name: string; path: string; file?: T; children: TreeNode<T>[] }

/** Nests file paths into folders: folders first, then files, each by name. */
export function nestFiles<T extends { path: string }>(files: readonly T[]): TreeNode<T>[] {
  const root: TreeNode<T> = { name: '', path: '', children: [] }
  for (const file of files) {
    let at = root
    const names = file.path.split('/').filter(Boolean)
    names.forEach((name, i) => {
      const isFile = i === names.length - 1
      let child = at.children.find(node => node.name === name && Boolean(node.file) === isFile)
      if (!child) {
        const path = isFile ? file.path : names.slice(0, i + 1).join('/')
        child = { name, path, file: isFile ? file : undefined, children: [] }
        at.children.push(child)
      }
      at = child
    })
  }
  const sort = (node: TreeNode<T>) => {
    node.children.sort((a, b) => Number(!!a.file) - Number(!!b.file) || a.name.localeCompare(b.name))
    node.children.forEach(sort)
  }
  sort(root)
  return root.children
}
