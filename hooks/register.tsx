// /preview-ui-library opens a pane that draws every component in the library, a
// page for each category.
import type { Register } from 'claude-code'

import { Box } from '../builtins'
import { ButtonGroup } from '../atoms/components/button-group'
import { ComponentsPage } from './pages/components'
import { ContentPage } from './pages/content'
import { ChartsPage } from './pages/charts'
import { CodePage } from './pages/code'
import { FormsPage } from './pages/forms'
import { LayoutPage } from './pages/layout'
import { options, start } from './state'
import type { State } from './state'

const PANE = 'preview-ui-library'

const PAGES = {
  Layout: LayoutPage,
  Content: ContentPage,
  Forms: FormsPage,
  Components: ComponentsPage,
  Charts: ChartsPage,
  Code: CodePage,
}

let page: keyof typeof PAGES = 'Layout'
let state: State = start

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    await $.command.register({ name: 'preview-ui-library', description: 'Show the UI library in a pane' })
    return next(e)
  })

  on('command.run', { command: 'preview-ui-library' }, async $ => {
    await $.ui.open({ id: PANE, title: 'UI library' })
    return { text: 'UI library opened.' }
  })

  on('ui.render', { component: 'Pane', requestId: PANE }, ($, e) => {
    const Page = PAGES[page]
    const set = (change: Partial<State>) => {
      state = { ...state, ...change }
      $.ui.invalidate('ui.render')
    }
    const open = (name: string) => {
      page = name as keyof typeof PAGES
      $.ui.invalidate('ui.render')
    }

    return (
      <Box flexDirection="column" gap={1}>
        <ButtonGroup id="page" options={options(...Object.keys(PAGES))} value={page} onChange={open} />
        <Page state={state} set={set} surface={e.surface} />
      </Box>
    )
  })
}
