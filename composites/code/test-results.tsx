import { Box, Text } from '../../builtins'
import { StatTile } from '../../atoms/components/stat-tile'
import { Accordion } from '../components/accordion'

export type TestResult = { id: string; name: string; result: 'passed' | 'failed' | 'skipped'; detail?: string }
export type TestResultsProps = {
  id: string
  tests: readonly TestResult[]
  open: readonly string[]
  onToggle: (test: string) => void
}

const MARKS = { passed: '✓', failed: '✕', skipped: '○' }

/** How many tests passed and failed, then an Accordion of each test's detail. `open` lists the ids that are open. */
export function TestResults({ id, tests, open, onToggle }: TestResultsProps) {
  const count = (result: TestResult['result']) => tests.filter(test => test.result === result).length
  const sections = tests.map(test => ({
    id: test.id,
    title: `${MARKS[test.result]} ${test.name}`,
    content: <Text dimColor>{test.detail ?? test.result}</Text>,
  }))
  return (
    <Box flexDirection="column" gap="md">
      <Box flexDirection="row" gap="lg">
        <StatTile label="Passed" value={count('passed')} color="success" />
        <StatTile label="Failed" value={count('failed')} color="error" />
        <StatTile label="Skipped" value={count('skipped')} />
      </Box>
      <Accordion id={id} sections={sections} open={open} onToggle={onToggle} />
    </Box>
  )
}
