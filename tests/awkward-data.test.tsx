import type { RenderChildren, RenderSurface } from 'claude-code'
import { expect } from 'claude-code/testing'

import { Bar } from '../atoms/charts/bar'
import { Heatmap } from '../atoms/charts/heatmap'
import { Sparkline } from '../atoms/charts/sparkline'
import { FileMark } from '../atoms/code/file-mark'
import { Avatar } from '../atoms/components/avatar'
import { Pagination } from '../atoms/components/pagination'
import { Placeholder } from '../atoms/components/placeholder'
import { BarChart } from '../composites/charts/bar-chart'
import { DonutChart } from '../composites/charts/donut-chart'
import { LineChart } from '../composites/charts/line-chart'
import { StackedBar } from '../composites/charts/stacked-bar'
import { ConsoleOutput } from '../composites/code/console-output'
import { DiffView } from '../composites/code/diff-view'
import { FileTree } from '../composites/code/file-tree'
import { JsonViewer } from '../composites/code/json-viewer'
import { MermaidEditor } from '../composites/code/mermaid-editor'
import { StackTrace } from '../composites/code/stack-trace'
import { CommandPalette } from '../composites/components/command-palette'
import { Menu } from '../composites/components/menu'
import { Tabs } from '../composites/components/tabs'
import { DataTable } from '../composites/content/data-table'
import { SelectableTable } from '../composites/content/selectable-table'
import { SortableTable } from '../composites/content/sortable-table'
import { Calendar } from '../composites/forms/calendar'
import { ChipInput } from '../composites/forms/chip-input'
import { Combobox } from '../composites/forms/combobox'
import { SelectField } from '../composites/forms/select-field'
import { badNumbers, drawTest, repeatedKeys, SURFACES } from './draw'
import type { Draw } from './draw'

const nothing = () => {}
const sort = { column: 0, isDescending: false }
const ESC = String.fromCharCode(27)
/** A control character that JSON.stringify leaves as it is, unlike ESC. */
const CSI = String.fromCharCode(0x9b)

const output = (text: string) => (
  <ConsoleOutput
    id="c"
    command="run"
    output={text}
    exitCode={0}
    state={{ filter: 'all', query: '' }}
    onChange={nothing}
  />
)
const trace = (text: string) => <StackTrace id="s" trace={text} open={['0-0']} onToggle={nothing} />
const diff = (patch: string) => <DiffView id="v" patch={patch} closed={[]} onToggle={nothing} />
const option = (value: string) => ({ value, label: value })
const manyNodes = Array.from({ length: 240 }, (_, i) => `n${i}["${'long name '.repeat(6)}${'<br>and more'.repeat(9)}"]`)
const manyFiles = Array.from(
  { length: 3000 },
  (_, i) => `diff --git a/f${i} b/f${i}\n--- a/f${i}\n+++ b/f${i}\n@@ -1 +1 @@\n-a\n+b\n`,
)

const CASES: Record<string, (surface: RenderSurface) => RenderChildren> = {
  'no name': () => <Avatar name="" />,
  'an emoji name': () => <Avatar name="🦊 Fox" />,
  'bars that are too short or too long': () => [<Bar length={-3} />, <Bar length={Infinity} />, <Bar length={NaN} />],
  'a file with no type': () => <FileMark path="Makefile" />,
  'a bad placeholder width': () => <Placeholder width={-1} />,
  'no pages': () => <Pagination id="p" page={1} pageCount={0} onChange={nothing} />,
  'no month': () => <Calendar id="c" month="" value="" onMonth={nothing} onChange={nothing} />,
  'empty charts': surface => [
    <Heatmap rows={[]} />,
    <Sparkline values={[]} />,
    <BarChart values={[]} />,
    <StackedBar parts={[]} />,
    <LineChart surface={surface} name="none" values={[]} />,
    <DonutChart surface={surface} parts={[]} />,
  ],
  'charts of zero': surface => [
    <Heatmap rows={[[0, 0]]} />,
    <Sparkline values={[0]} />,
    <BarChart values={[{ label: 'none', value: 0 }]} />,
    <StackedBar parts={[{ label: 'none', value: 0, color: 'success' }]} />,
    <LineChart surface={surface} name="one" values={[{ label: 'Mon', value: 0 }]} />,
    <DonutChart surface={surface} parts={[{ label: 'none', value: 0, color: '#123456' }]} />,
  ],
  'no choices': () => [
    <SelectField id="s" label="Plan" options={[]} value="" onChange={nothing} />,
    <Menu id="m" options={[]} onSelect={nothing} />,
  ],
  'empty tables': () => [
    <SortableTable id="t" columns={[{ label: 'A', width: 5 }]} rows={[]} sort={sort} onSort={nothing} />,
    <DataTable id="d" columns={[]} rows={[]} state={{ query: 'x', sort, page: 9 }} onChange={nothing} />,
  ],
  'no code': surface => [
    output(''),
    trace(''),
    diff(''),
    <FileTree id="f" files={[]} closed={[]} onToggle={nothing} onSelect={nothing} />,
    <MermaidEditor id="e" surface={surface} value="" onChange={nothing} />,
  ],
  'coloured output': () => output(`${ESC}[31merror${ESC}[0m: no\r\nprogress 1%\rprogress 2%`),
  'coloured words in place of a trace': () => trace(`${ESC}[1mjust words${ESC}[0m`),
  'a coloured patch': () =>
    diff(`diff --git a/x b/x\n--- a/x\n+++ b/x\n${ESC}[36m@@ -1 +1 @@${ESC}[m\n${ESC}[31m-a${ESC}[m\n+b\n`),
  'a control character in JSON': () => (
    <JsonViewer id="j" value={{ [`a${ESC}b`]: `c${ESC}d` }} closed={[]} onToggle={nothing} onSelect={nothing} />
  ),
  'a control character that JSON leaves alone': () =>
    [false, true].map(isRaw => (
      <JsonViewer id="j" value={{ a: `c${CSI}d` }} isRaw={isRaw} closed={[]} onToggle={nothing} onSelect={nothing} />
    )),
  '10,000 lines of output': () => output('a line of output\n'.repeat(10_000)),
  '10,000 JSON values': () => (
    <JsonViewer
      id="j"
      value={Array.from({ length: 10_000 }, (_, i) => i)}
      closed={[]}
      onToggle={nothing}
      onSelect={nothing}
    />
  ),
  '3,000 changed files': () => diff(manyFiles.join('')),
  'a huge diagram': surface => (
    <MermaidEditor id="e" surface={surface} value={`flowchart LR\n${manyNodes.join('\n')}`} onChange={nothing} />
  ),
  'a long diagram': surface => (
    <MermaidEditor
      id="e"
      surface={surface}
      value={`flowchart LR\n${Array.from({ length: 80 }, (_, i) => `n${i} --> n${i + 1}`).join('\n')}`}
      onChange={nothing}
    />
  ),
  'two choices with the same label': () => {
    const options = [
      { value: 'a', label: 'index.ts' },
      { value: 'b', label: 'index.ts' },
    ]
    return [
      <Tabs id="t" options={options} value="b" onChange={nothing} />,
      <Menu id="m" options={options} onSelect={nothing} />,
    ]
  },
  "names that match a control's own": () => [
    <ChipInput id="tags" value={['new', 'query']} onChange={nothing} />,
    <Combobox id="box" options={[option('query')]} value="" query="" onQuery={nothing} onChange={nothing} />,
    <CommandPalette id="run" options={[option('query')]} query="" onQuery={nothing} onSelect={nothing} />,
    <SelectableTable id="pick" columns={[]} rows={[{ id: 'all', cells: [] }]} value={[]} onChange={nothing} />,
    <DataTable
      id="data"
      columns={['search', 'page', 'page'].map(label => ({ label, width: 9 }))}
      rows={[]}
      state={{ query: '', sort, page: 1 }}
      onChange={nothing}
    />,
    <JsonViewer id="json" value={{ 'a.b': 1, a: { b: 2 } }} closed={[]} onToggle={nothing} onSelect={nothing} />,
    <FileTree
      id="tree"
      files={[{ path: 'docs' }, { path: 'docs/one.md' }, { path: '/home/a.ts' }]}
      closed={[]}
      onToggle={nothing}
      onSelect={nothing}
    />,
  ],
}

for (const [name, tree] of Object.entries(CASES)) {
  drawTest(`draws ${name}`, async draw => {
    for (const surface of SURFACES) {
      const ui = await draw(surface, tree(surface))
      const elements = await ui.findAll({})
      expect(elements.length, surface).toBeGreaterThan(0)
      expect(repeatedKeys(elements), surface).toEqual([])
      expect(badNumbers(elements), surface).toEqual([])
      await ui.unmount()
    }
  })
}

const textOf = async (draw: Draw, surface: RenderSurface, tree: RenderChildren) => {
  const ui = await draw(surface, tree)
  const text = (await ui.findAll({ type: 'Text' })).map(element => element.text)
  await ui.unmount()
  return text
}

drawTest('bar charts keep the order given and scale to the largest, even under 1', async draw => {
  const values = [
    { label: '2026', value: 0.5 },
    { label: '2025', value: 0.25 },
  ]
  expect(await textOf(draw, 'terminal', <BarChart values={values} width={8} />)).toEqual([
    '2026',
    '████████',
    ' 0.5',
    '2025',
    '████',
    ' 0.25',
  ])
  expect(await textOf(draw, 'terminal', <Heatmap rows={[[-4, 0.5, 0.25]]} />)).toEqual(['  ██▒▒'])
})

drawTest('a donut names its parts on every surface', async draw => {
  const parts = [
    { label: 'CSS', value: 3, color: '#123456' },
    { label: 'TypeScript', value: 1, color: '#654321' },
  ] as const
  for (const surface of SURFACES) {
    const text = await textOf(draw, surface, <DonutChart surface={surface} parts={parts} />)
    expect(text).toContain('CSS 75%')
    expect(text).toContain('TypeScript 25%')
  }
})

drawTest('long output and long diffs say how much is hidden', async draw => {
  const lines = await textOf(draw, 'terminal', output('line\n'.repeat(510)))
  expect(lines).toContain('10 earlier lines')
  expect(lines).toContain('510')
  expect(await textOf(draw, 'terminal', diff(manyFiles.join('')))).toContain('2800 more files')
})
