import { Box, Code, Text } from '../../builtins'
import { Badge } from '../../atoms/components/badge'
import type { Frame } from '../../helpers/stack'
import { Collapse } from '../components/collapse'

export type StackFrameProps = { id: string; frame: Frame; isOpen: boolean; onToggle: () => void }

/** One call in a StackTrace: its function, and where it is when opened. */
export function StackFrame({ id, frame, isOpen, onToggle }: StackFrameProps) {
  return (
    <Box flexDirection="row" alignItems="flex-start" gap="sm">
      <Collapse id={id} title={frame.fn ?? 'anonymous'} isOpen={isOpen} onToggle={onToggle}>
        <Text dimColor>{[frame.file, frame.line, frame.column].filter(Boolean).join(':')}</Text>
        {frame.code && <Code source={frame.code} startLine={frame.codeStartLine} path={frame.file} />}
      </Collapse>
      {!frame.isApp && (
        <Box>
          <Badge color="inactive">library</Badge>
        </Box>
      )}
    </Box>
  )
}
