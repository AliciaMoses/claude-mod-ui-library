// Draws any pieces in a pane, so a test can check that Claude Code accepts them.
import type { RenderChildren, RenderSurface } from 'claude-code'
import { test } from 'claude-code/testing'
import type { Engine } from 'claude-code/testing'

import { Box } from '../builtins'

export const SURFACES = ['terminal', 'desktop', 'vscode', 'mobile'] as const

const mount = ($: Engine, surface: RenderSurface) =>
  $.ui.mount({
    plugin: 'test',
    component: 'Pane',
    requestId: 'draw',
    surface,
    props: {
      title: 'Draw',
      isFocused: false,
      bodyColumns: 80,
      placement: 'dock',
      scroll: { offset: 0, bodyRows: 20 },
      view: {},
    },
  })

export type Drawing = Awaited<ReturnType<typeof mount>>
/** Draws the pieces on one surface. It fails when the surface refuses them. */
export type Draw = (surface: RenderSurface, pieces: RenderChildren) => Promise<Drawing>

/** A test that is given `draw`. */
export const drawTest = (name: string, body: (draw: Draw) => Promise<void>) =>
  test(name, async ($, on) => {
    let current: RenderChildren
    on('ui.render', { component: 'Pane', requestId: 'draw' }, () => <Box flexDirection="column">{current}</Box>)
    await body((surface, pieces) => {
      current = pieces
      return mount($, surface)
    })
  })

type Found = { key: string | undefined; props: Record<string, unknown> }

/** Keys that more than one element has: Claude Code can't tell those apart. */
export const repeatedKeys = (elements: readonly Found[]): string[] => {
  const keys = elements.flatMap(element => element.key ?? [])
  return keys.filter((key, i) => keys.indexOf(key) !== i)
}

/** Props that a sum gone wrong has ended up in. */
export const badNumbers = (elements: readonly Found[]): string[] =>
  elements.flatMap(({ props }) =>
    Object.entries(props)
      .filter(([, value]) =>
        typeof value === 'number' ? !Number.isFinite(value) : /\b(NaN|undefined|Infinity)\b/.test(String(value ?? '')),
      )
      .map(([name, value]) => `${name}=${String(value).slice(0, 40)}`),
  )
