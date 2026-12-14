import { Box, Text } from '../../builtins'
import { ButtonGroup } from '../../atoms/components/button-group'
import { Card } from '../../atoms/components/card'
import { SearchBox } from '../../atoms/forms/search-box'
import { parseConsole } from '../../helpers/console'
import { contains } from '../../helpers/search'
import { Status } from '../components/status'
import { LogLine } from './log-line'

export type ConsoleState = { filter: string; query: string }
export type ConsoleOutputProps = {
  id: string
  command: string
  output: string
  exitCode: number
  maxLines?: number
  state: ConsoleState
  onChange: (state: ConsoleState) => void
}

const FILTERS = [
  { value: 'all', label: 'All' },
  { value: 'error', label: 'Errors' },
  { value: 'warning', label: 'Warnings' },
]

/** A command and what it printed, with a search box and buttons to show only errors or warnings. Only the last `maxLines` show. Start `state` at { filter: 'all', query: '' }. */
export function ConsoleOutput({ id, command, output, exitCode, maxLines = 500, state, onChange }: ConsoleOutputProps) {
  const { filter, query } = state
  const lines = parseConsole(output)
    .filter(line => filter === 'all' || line.level === filter)
    .filter(line => contains(line.text, query))
  const hidden = Math.max(0, lines.length - maxLines)
  return (
    <Card title={`$ ${command}`}>
      <Status color={exitCode === 0 ? 'success' : 'error'}>{`exit ${exitCode}`}</Status>
      <ButtonGroup id={id} options={FILTERS} value={filter} onChange={next => onChange({ filter: next, query })} />
      <SearchBox
        id={`${id}-search`}
        placeholder="Search output"
        value={query}
        onChange={next => onChange({ filter, query: next })}
      />
      <Box flexDirection="column">
        {hidden > 0 && <Text dimColor>{`${hidden} earlier lines`}</Text>}
        {lines.slice(hidden).map(line => (
          <LogLine line={line} />
        ))}
        {lines.length === 0 && <Text dimColor>Nothing to show.</Text>}
      </Box>
    </Card>
  )
}
