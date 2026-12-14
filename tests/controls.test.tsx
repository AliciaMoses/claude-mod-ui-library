import type { RenderChildren } from 'claude-code'
import { expect } from 'claude-code/testing'

import { RebaseRow } from '../atoms/code/rebase-row'
import { Pagination } from '../atoms/components/pagination'
import { NumberStepper } from '../atoms/forms/number-stepper'
import { SearchBox } from '../atoms/forms/search-box'
import { JsonViewer } from '../composites/code/json-viewer'
import { MermaidEditor } from '../composites/code/mermaid-editor'
import { RebaseView } from '../composites/code/rebase-view'
import { Toast } from '../composites/components/toast'
import { SelectField } from '../composites/forms/select-field'
import { drawTest } from './draw'
import type { Drawing } from './draw'

/** Draws the tree, acts on it, and checks what its handlers were given. */
const reports = (
  name: string,
  tree: (report: (value: unknown) => void) => RenderChildren,
  act: (ui: Drawing) => Promise<unknown>,
  expected: unknown[],
) =>
  drawTest(name, async draw => {
    const got: unknown[] = []
    await act(
      await draw(
        'desktop',
        tree(value => void got.push(value)),
      ),
    )
    expect(got).toEqual(expected)
  })

const steps = (['a', 'b', 'c'] as const).map(hash => ({ hash, message: hash, action: 'pick' as const }))

reports(
  'a commit moves up, and the first one stays',
  report => (
    <RebaseView id="r" steps={steps} onChange={next => report(next.map(step => step.hash + step.action).join(' '))} />
  ),
  async ui => {
    await ui.press({ key: 'r-c-up' })
    await ui.press({ key: 'r-a-up' })
    await ui.select({ key: 'r-b', value: 'drop' })
  },
  ['apick cpick bpick', 'apick bdrop cpick'],
)

reports(
  "a commit's action is chosen from the list",
  report => <RebaseRow id="r" step={steps[0]!} onChange={step => report(step.action)} onMoveUp={() => report('up')} />,
  async ui => {
    await ui.select({ key: 'r', value: 'squash' })
    await ui.press({ key: 'r-up' })
  },
  ['squash', 'up'],
)

reports(
  'a toast closes',
  report => <Toast id="t" icon="✓" title="Saved" onClose={() => report('closed')} />,
  ui => ui.press({ key: 't-close' }),
  ['closed'],
)

reports(
  'a select field gives the choice',
  report => (
    <SelectField
      id="s"
      label="Plan"
      options={['Free', 'Pro'].map(value => ({ value, label: value }))}
      value="Free"
      onChange={report}
    />
  ),
  ui => ui.select({ key: 's', value: 'Pro' }),
  ['Pro'],
)

reports(
  'a diagram can be typed',
  report => <MermaidEditor id="m" surface="desktop" value="" onChange={report} />,
  ui => ui.input({ key: 'm', text: 'flowchart LR', kind: 'change' }),
  ['flowchart LR'],
)

reports(
  'a number stays between its limits',
  report => [
    <NumberStepper id="low" value={1} min={1} max={5} onChange={report} />,
    <NumberStepper id="high" value={5} min={1} max={5} onChange={report} />,
  ],
  async ui => {
    for (const key of ['low-down', 'low-up', 'high-up', 'high-down']) await ui.press({ key })
  },
  [1, 2, 5, 4],
)

reports(
  'pages stay between the first and the last',
  report => [
    <Pagination id="none" page={1} pageCount={0} onChange={report} />,
    <Pagination id="last" page={3} pageCount={3} onChange={report} />,
  ],
  async ui => {
    for (const key of ['none-next', 'none-previous', 'last-next', 'last-previous']) await ui.press({ key })
  },
  [1, 1, 3, 2],
)

reports(
  'a search box reports typing, and Enter too',
  report => <SearchBox id="q" value="" onChange={report} onSubmit={text => report(`enter ${text}`)} />,
  async ui => {
    await ui.input({ key: 'q', text: 'ab', kind: 'change' })
    await ui.input({ key: 'q', text: 'ab' })
  },
  ['ab', 'enter ab'],
)

reports(
  'JSON values give their path, with unclear names in quotes',
  report => <JsonViewer id="j" value={{ 'a.b': 1, a: { b: 2 } }} closed={[]} onToggle={report} onSelect={report} />,
  async ui => {
    for (const path of ['$["a.b"]', '$.a.b', '$.a']) await ui.press({ key: `j-${path}` })
  },
  ['$["a.b"]', '$.a.b', '$.a'],
)
