import type { Color } from 'claude-code'

import { Box, Text } from '../../builtins'
import { Dot } from '../../atoms/components/dot'

export type FeedEvent = { text: string; when: string; color?: Color }
export type FeedProps = { events: readonly FeedEvent[] }

/** What happened, in order: a Dot, the event, and when. */
export function Feed({ events }: FeedProps) {
  return (
    <Box flexDirection="column">
      {events.map(({ text, when, color }) => (
        <Box flexDirection="row" gap="sm">
          <Dot color={color} />
          <Text>{text}</Text>
          <Text dimColor>{when}</Text>
        </Box>
      ))}
    </Box>
  )
}
