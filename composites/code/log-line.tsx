import { Box, Text } from '../../builtins'
import { Cell } from '../../atoms/content/cell'
import type { ConsoleLine } from '../../helpers/console'

export type LogLineProps = { line: ConsoleLine }

const COLORS = { error: 'error', warning: 'warning', info: undefined } as const

/** One numbered line of a command's output, coloured by its level. ConsoleOutput lists them. */
export function LogLine({ line }: LogLineProps) {
  return (
    <Box mono flexDirection="row">
      <Cell width={5}>
        <Text dimColor>{line.number}</Text>
      </Cell>
      <Text color={COLORS[line.level]}>{line.text}</Text>
    </Box>
  )
}
