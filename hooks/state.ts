// What the preview's controls are set to. A reload starts them over.
import type { RenderSurface } from 'claude-code'

import type { Todo } from '../composites/components/todo-list'
import type { RebaseStep } from '../atoms/code/rebase-row'

export const start = {
  isChecked: false,
  isOn: false,
  radio: 'Small',
  segment: 'List',
  name: '',
  choice: 'main',
  slider: 3,
  count: 2,
  stars: 4,
  tags: ['ui', 'mods'],
  query: '',
  picked: 'main',
  tab: 'Files',
  path: ['home', 'src', 'atoms'],
  results: 1,
  place: 'Inbox',
  day: '',
  month: '2026-12',
  site: '',
  file: '',
  command: '',
  ran: 'nothing yet',
  open: '',
  sections: ['atom'],
  todos: [
    { text: 'Make the atoms', isDone: true },
    { text: 'Build a UI', isDone: false },
  ] as Todo[],
  isMore: false,
  sort: { column: 0, isDescending: false },
  closed: [] as string[],
  frames: ['0-0'],
  console: { filter: 'all', query: '' },
  isRaw: false,
  table: { query: '', sort: { column: 0, isDescending: false }, page: 1 },
  selected: [] as string[],
  extras: ['Tests'],
  form: { name: '', email: '', plan: 'Free', about: '' },
  isPublic: false,
  isSubmitted: false,
  tests: [] as string[],
  commits: [] as string[],
  code: "export const greet = () => 'hello'\n",
  rebase: [
    { hash: 'a1b2c3d', message: 'Add the badge', action: 'pick' },
    { hash: 'b2c3d4e', message: 'Fix a typo', action: 'fixup' },
    { hash: 'c3d4e5f', message: 'Try something', action: 'drop' },
  ] as RebaseStep[],
  diagram: 'flowchart LR\n  Atom --> Composite\n  Composite --> View',
}

export type State = typeof start
export type PageProps = { state: State; set: (change: Partial<State>) => void; surface: RenderSurface }

/** Options whose values are their labels. */
export const options = (...labels: string[]) => labels.map(label => ({ value: label, label }))

/** Values for a chart, from names and numbers. */
export const points = (values: Record<string, number>) =>
  Object.entries(values).map(([label, value]) => ({ label, value }))
