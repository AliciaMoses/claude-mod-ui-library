import type { Color } from 'claude-code'

import { Box, Text } from '../../builtins'

export type StatTileProps = { label: string; value: string | number; color?: Color }

/** A number with its name: `<StatTile label="Passed" value={42} color="success" />` */
export function StatTile({ label, value, color }: StatTileProps) {
  return (
    <Box flexDirection="column">
      <Text dimColor>{label}</Text>
      <Text size="title" weight="bold" color={color}>
        {value}
      </Text>
    </Box>
  )
}
