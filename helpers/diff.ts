// Line diffs and unified-patch parsing.
import { plainText } from './plain-text'

type FileStatus = 'added' | 'modified' | 'deleted' | 'renamed' | 'copied' | 'binary'

/** One file's part of a patch. */
export type FilePatch = {
  path: string
  status: FileStatus
  /** Unified hunks only (from the first `@@`), ready for `<Code format="diff">`. */
  hunks: string
  additions: number
  deletions: number
}

type Op = { kind: ' ' | '+' | '-'; text: string; a: number; b: number }

const MAX_CELLS = 4_000_000

/** The edit script turning `before` into `after`, line by line (LCS). */
function editScript(before: string[], after: string[]): Op[] {
  let start = 0
  while (start < before.length && start < after.length && before[start] === after[start]) start++
  let endA = before.length
  let endB = after.length
  while (endA > start && endB > start && before[endA - 1] === after[endB - 1]) {
    endA--
    endB--
  }
  const a = before.slice(start, endA)
  const b = after.slice(start, endB)
  const ops: Op[] = []
  for (let i = 0; i < start; i++) ops.push({ kind: ' ', text: before[i]!, a: i, b: i })

  if (a.length * b.length > MAX_CELLS) {
    // Too big to align: one replace block.
    a.forEach((text, i) => ops.push({ kind: '-', text, a: start + i, b: start }))
    b.forEach((text, j) => ops.push({ kind: '+', text, a: start + a.length, b: start + j }))
  } else {
    const n = a.length
    const m = b.length
    const width = m + 1
    const lcs = new Uint32Array((n + 1) * (m + 1))
    for (let i = n - 1; i >= 0; i--) {
      for (let j = m - 1; j >= 0; j--) {
        lcs[i * width + j] =
          a[i] === b[j]
            ? lcs[(i + 1) * width + j + 1]! + 1
            : Math.max(lcs[(i + 1) * width + j]!, lcs[i * width + j + 1]!)
      }
    }
    let i = 0
    let j = 0
    while (i < n || j < m) {
      if (i < n && j < m && a[i] === b[j]) {
        ops.push({ kind: ' ', text: a[i]!, a: start + i, b: start + j })
        i++
        j++
      } else if (i < n && (j >= m || lcs[(i + 1) * width + j]! >= lcs[i * width + j + 1]!)) {
        // Removals before additions, as git prints them.
        ops.push({ kind: '-', text: a[i]!, a: start + i, b: start + j })
        i++
      } else {
        ops.push({ kind: '+', text: b[j]!, a: start + i, b: start + j })
        j++
      }
    }
  }
  for (let k = 0; endA + k < before.length; k++) {
    ops.push({ kind: ' ', text: before[endA + k]!, a: endA + k, b: endB + k })
  }
  return ops
}

function splitLines(text: string): string[] {
  if (text === '') return []
  const lines = text.replace(/\r\n/g, '\n').split('\n')
  if (lines[lines.length - 1] === '') lines.pop()
  return lines
}

const CONTEXT = 3

/** Unified hunks between two texts, with three unchanged lines around each change. */
export function unifiedDiff(before: string, after: string): { hunks: string; additions: number; deletions: number } {
  const ops = editScript(splitLines(before), splitLines(after))
  let additions = 0
  let deletions = 0
  const changed: number[] = []
  ops.forEach((op, i) => {
    if (op.kind === '+') additions++
    if (op.kind === '-') deletions++
    if (op.kind !== ' ') changed.push(i)
  })
  if (changed.length === 0) return { hunks: '', additions, deletions }

  // Group changes whose context windows touch.
  const groups: Array<[number, number]> = []
  for (const i of changed) {
    const last = groups[groups.length - 1]
    if (last && i - last[1] <= CONTEXT * 2 + 1) last[1] = i
    else groups.push([i, i])
  }
  const out: string[] = []
  for (const [first, lastChange] of groups) {
    const from = Math.max(0, first - CONTEXT)
    const to = Math.min(ops.length - 1, lastChange + CONTEXT)
    const slice = ops.slice(from, to + 1)
    const head = slice[0]!
    const oldCount = slice.filter(op => op.kind !== '+').length
    const newCount = slice.filter(op => op.kind !== '-').length
    const oldStart = oldCount === 0 ? head.a : head.a + 1
    const newStart = newCount === 0 ? head.b : head.b + 1
    out.push(`@@ -${oldStart},${oldCount} +${newStart},${newCount} @@`)
    for (const op of slice) out.push(op.kind + op.text)
  }
  return { hunks: out.join('\n'), additions, deletions }
}

/** A path as git writes it: in quotes, with `\303\251` for é, when it has unusual characters. */
function unquote(path: string): string {
  if (!/^".*"$/.test(path)) return path
  const encoded = path
    .slice(1, -1)
    .replace(/%/g, '%25')
    .replace(/\\(\d{3})/g, (_, octal: string) => `%${parseInt(octal, 8).toString(16).padStart(2, '0')}`)
    .replace(/\\(.)/g, '$1')
  try {
    return decodeURIComponent(encoded)
  } catch {
    return path.slice(1, -1)
  }
}

/** The path that two sides such as `a/one.ts` and `b/one.ts` share. Git can be set to leave the letters out. */
function sharedPath(before: string, after: string): string {
  if (after === '/dev/null') return before.replace(/^[a-z]\//, '')
  if (before === '/dev/null') return after.replace(/^[a-z]\//, '')
  return before !== after && before.slice(2) === after.slice(2) ? after.slice(2) : after
}

/** The path in `diff --git a/one.ts b/one.ts`. A renamed file gives its own in a later line. */
function gitPath(line: string): string {
  const sides = line.slice('diff --git '.length)
  const middle = (sides.length - 1) / 2
  return sharedPath(unquote(sides.slice(0, middle)), unquote(sides.slice(middle + 1)))
}

const STATUS_LINES: [start: string, status: FileStatus][] = [
  ['new file mode ', 'added'],
  ['deleted file mode ', 'deleted'],
  ['rename to ', 'renamed'],
  ['copy to ', 'copied'],
  ['Binary files ', 'binary'],
  ['GIT binary patch', 'binary'],
]

/** Splits a `git diff` / `git show` / plain unified patch into files. */
export function parsePatch(patch: string): FilePatch[] {
  const files: FilePatch[] = []
  let file: FilePatch | undefined
  let before = ''
  // How many lines of each side the open hunk still has. They tell a removed
  // `-- comment` from a `--- file` line, and where a patch's last hunk stops.
  let left = { old: 0, new: 0 }

  const start = (path: string): FilePatch => {
    const next: FilePatch = { path, status: 'modified', hunks: '', additions: 0, deletions: 0 }
    files.push(next)
    return next
  }

  for (const line of plainText(patch).split('\n')) {
    if (file && (left.old > 0 || left.new > 0) && /^[ +-]|^$/.test(line)) {
      file.hunks += `\n${line}`
      if (line[0] !== '+') left.old--
      if (line[0] !== '-') left.new--
      if (line[0] === '+') file.additions++
      if (line[0] === '-') file.deletions++
      continue
    }
    const hunk = /^@@ -\d+(?:,(\d+))? \+\d+(?:,(\d+))? @@/.exec(line)
    if (file && hunk) {
      file.hunks += file.hunks ? `\n${line}` : line
      left = { old: Number(hunk[1] ?? 1), new: Number(hunk[2] ?? 1) }
    } else if (file?.hunks && line.startsWith('\\')) {
      file.hunks += `\n${line}`
    } else if (line.startsWith('diff --git ')) {
      file = start(gitPath(line))
    } else if (line.startsWith('--- ')) {
      before = unquote(line.slice(4).split('\t')[0]!)
    } else if (line.startsWith('+++ ') && before) {
      const after = unquote(line.slice(4).split('\t')[0]!)
      if (!file || file.hunks) file = start(sharedPath(before, after))
      if (before === '/dev/null') file.status = 'added'
      if (after === '/dev/null') file.status = 'deleted'
      before = ''
    } else if (file && !file.hunks) {
      const found = STATUS_LINES.find(([words]) => line.startsWith(words))
      if (found) file.status = found[1]
      if (found?.[1] === 'renamed' || found?.[1] === 'copied') file.path = unquote(line.slice(found[0].length))
    }
  }
  return files
}

/** The first `maxLines` lines of some hunks. The last hunk's counts are put right, as one that stops short isn't drawn as a diff. */
export function cutHunks(hunks: string, maxLines: number): string {
  const lines = hunks.split('\n')
  if (lines.length <= maxLines) return hunks
  const kept = lines.slice(0, maxLines)
  const last = kept.map(line => line.startsWith('@@')).lastIndexOf(true)
  const body = kept.slice(last + 1).filter(line => !line.startsWith('\\'))
  if (body.length === 0) return kept.slice(0, last).join('\n')
  const removed = body.filter(line => line.startsWith('-')).length
  const added = body.filter(line => line.startsWith('+')).length
  kept[last] = kept[last]!.replace(
    /^@@ -(\d+)(?:,\d+)? \+(\d+)(?:,\d+)? @@/,
    `@@ -$1,${body.length - added} +$2,${body.length - removed} @@`,
  )
  return kept.join('\n')
}
