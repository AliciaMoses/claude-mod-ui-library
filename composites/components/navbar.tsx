import type { RenderChildren } from 'claude-code'

import { Box, Text } from '../../builtins'
import { Nav } from './nav'
import type { NavProps } from './nav'

export type NavbarProps = Omit<NavProps, 'isRow'> & { brand: string; children?: RenderChildren }

/** A bar for the top of a pane: the `brand`, a Nav in a row, and anything at the right (`children`). It wraps when narrow. */
export function Navbar({ brand, children, ...nav }: NavbarProps) {
  return (
    <Box
      flexDirection="row"
      justifyContent="space-between"
      alignItems="center"
      flexWrap="wrap"
      columnGap="md"
      rowGap="xs"
    >
      <Box flexDirection="row" columnGap="lg" rowGap="xs" flexWrap="wrap">
        <Text weight="bold">{brand}</Text>
        <Nav {...nav} isRow />
      </Box>
      {children}
    </Box>
  )
}
