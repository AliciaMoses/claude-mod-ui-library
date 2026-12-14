import { Box, Text } from '../../builtins'
import { Alert } from '../../atoms/components/alert'
import { plainText } from '../../helpers/plain-text'
import { parseTrace } from '../../helpers/stack'
import { StackFrame } from './stack-frame'

export type StackTraceProps = {
  id: string
  trace: string
  open: readonly string[]
  onToggle: (frame: string) => void
}

/** An error and the calls that led to it, from Python, Node, Java or Go. Any other text is shown as it is. `open` lists the frames that are unfolded. */
export function StackTrace({ id, trace, open, onToggle }: StackTraceProps) {
  const errors = parseTrace(trace)
  if (errors.length === 0) return <Text>{plainText(trace)}</Text>
  return (
    <Box flexDirection="column" gap="md">
      {errors.map(({ type, message, frames }, i) => (
        <Alert icon="✕" color="error" title={message ? `${type}: ${message}` : type}>
          {frames.map((frame, j) => {
            const key = `${i}-${j}`
            return (
              <StackFrame
                id={`${id}-${key}`}
                frame={frame}
                isOpen={open.includes(key)}
                onToggle={() => onToggle(key)}
              />
            )
          })}
        </Alert>
      ))}
    </Box>
  )
}
