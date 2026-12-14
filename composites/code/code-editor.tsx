import { Box, Code, Input, Text } from '../../builtins'
import { FileMark } from '../../atoms/code/file-mark'
import { PlusMinus } from '../../atoms/code/plus-minus'
import { Divider } from '../../atoms/content/divider'
import { unifiedDiff } from '../../helpers/diff'

export type CodeEditorProps = {
  id: string
  path: string
  original: string
  value: string
  onChange: (text: string) => void
  onSave: (text: string) => void
}

/** A text box for a file, with what you changed below it. Enter saves. */
export function CodeEditor({ id, path, original, value, onChange, onSave }: CodeEditorProps) {
  const { hunks, additions, deletions } = unifiedDiff(original, value)
  return (
    <Box flexDirection="column">
      <Box flexDirection="row" gap="sm">
        <FileMark path={path} />
        <Text weight="semibold">{path}</Text>
        <PlusMinus additions={additions} deletions={deletions} />
      </Box>
      <Input
        key={id}
        rows={Math.min(18, value.split('\n').length + 1)}
        placeholder="Write some code"
        submitLabel="save"
        value={value}
        onInput={onChange}
        onSubmit={onSave}
      />
      <Divider />
      {hunks ? <Code source={hunks} format="diff" path={path} /> : <Text dimColor>No changes.</Text>}
    </Box>
  )
}
