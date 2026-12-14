# Claude mod UI library

UI components for building panes in [Claude Code mods](https://code.claude.com/docs/en/plugins/mods/overview), written in TypeScript. A mod is a plugin that changes or adds to Claude Code's interface and behaviour. Panes are drawn in the terminal, the Desktop app and VS Code.

## Contents

- [Requirements](#requirements)
- [Installation](#installation)
- [Usage](#usage)
- [Components](#components)
- [Props](#props)
- [Pitfalls](#pitfalls)
- [Development](#development)
- [Claude Code documentation](#claude-code-documentation)

## Requirements

- Claude Code 2.1.295 or later, the first version that draws Buttons with children. The library is tested with 2.1.347.
- A mod to put the library in ([Create a mod](https://code.claude.com/docs/en/plugins/mods/create)): a folder with `.claude-plugin/plugin.json` and `hooks/hooks.json`.

There are no packages to install and no build step.

## Installation

A mod can only import files inside its own folder, so each mod gets its own copy of the library in `hooks/library/`:

```sh
git clone https://github.com/AliciaMoses/claude-mod-ui-library.git
mkdir -p my-mod/hooks/library
cp -r claude-mod-ui-library/{atoms,composites,helpers,builtins.ts} my-mod/hooks/library/
```

## Usage

`hooks/hooks.json` names the module to load:

```json
{ "modules": ["./register.tsx"] }
```

`hooks/register.tsx` adds a `/demo` command that opens a pane with a Card and Tabs in it:

```tsx
import type { Register } from 'claude-code'

import { Card } from './library/atoms/components/card'
import { Tabs } from './library/composites/components/tabs'

const options = [
  { value: 'files', label: 'Files' },
  { value: 'log', label: 'Log' },
]
let tab = 'files'

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    await $.command.register({ name: 'demo', description: 'Open the demo pane' })
    return next(e)
  })

  on('command.run', { command: 'demo' }, async $ => {
    await $.ui.open({ id: 'demo', title: 'Demo' })
    return { text: 'Demo opened.' }
  })

  on('ui.render', { component: 'Pane', requestId: 'demo' }, $ => {
    const setTab = (value: string) => {
      tab = value
      $.ui.invalidate('ui.render')
    }
    return (
      <Card title="Demo">
        <Tabs id="demo-tabs" options={options} value={tab} onChange={setTab} />
      </Card>
    )
  })
}
```

Start Claude Code with the mod loaded, then run `/demo`:

```sh
claude --plugin-dir ./my-mod
```

Components hold no state: the mod keeps the values, passes them in, and calls `$.ui.invalidate('ui.render')` to redraw when one changes.

## Components

Each component is in its own file, named in kebab case: `StatTile` is in `atoms/components/stat-tile.tsx`. The comment above each component says what it draws, and its props type is exported from the same file.

### Atoms

An atom uses only Claude Code's own components and `helpers/`.

| Folder | Components |
| --- | --- |
| `charts/` | Bar, Heatmap, Sparkline |
| `code/` | FileMark, PlusMinus, RebaseRow, StatusLetter, TreeRow |
| `components/` | Alert, Avatar, Badge, BreadcrumbItem, ButtonGroup, Card, Chip, CloseButton, CollapseButton, Dot, ListGroupItem, Overlay, Pagination, Placeholder, StatTile, StepperItem, Tab, Tooltip |
| `content/` | Cell, Divider, Heading, Kbd, Picture |
| `forms/` | CalendarDay, Checkbox, Field, InputGroup, NumberStepper, Radio, Range, Rating, SearchBox, Switch |

### Composites

A composite is built from atoms or other composites.

| Folder | Components |
| --- | --- |
| `charts/` | BarChart, DonutChart, Legend, LineChart, StackedBar |
| `code/` | CodeEditor, CommitLog, ConsoleOutput, DiffView, FileDiff, FileHeader, FileTree, JsonViewer, LogLine, MermaidEditor, RebaseView, SchemaTables, StackFrame, StackTrace, TestResults |
| `components/` | Accordion, AvatarStack, Banner, Breadcrumb, Collapse, CommandPalette, DialogCard, Dialog, Drawer, EmptyState, Feed, ListGroup, MediaObject, MenuButton, MenuOnHover, Menu, Nav, Navbar, Popover, Status, Stepper, Tabs, Toast, TodoList |
| `content/` | DataTable, DescriptionList, PageHeading, SelectableTable, SortableTable, TableRow, Table, Term |
| `forms/` | Calendar, CheckboxGroup, ChipInput, Combobox, Datepicker, FormSection, Form, RadioGroup, SelectField, SwitchField, TextField |
| `layout/` | Grid |

### Built-ins

`builtins.ts` exports Claude Code's own components, so they are imported the same way as the rest: Box, Button, Code, Image, Input, Link, Markdown, Progress, Select, Svg, Text.

## Props

Shared props mean the same thing in every component.

- `id`: prefix for the keys of a component's controls.
- `options`: a list of `{ value, label }`. `value` is the picked one.
- `isSelected`: one of several. `isOn`: on or off. `isOpen`: unfolded.
- `open` or `closed`: the ids that are unfolded or folded. `helpers/toggle.ts` adds or removes one.
- `onChange` gets the new value, `onSelect` gets what was chosen, `onToggle` opens or closes, `onPress` is a plain press.
- `onSubmit`: Enter in a text box, or a Form's main button. In TextField and SearchBox it defaults to `onChange`.
- A second value has a handler named after it: `query` and `onQuery`, `sort` and `onSort`, `month` and `onMonth`.
- `state`: several values in one object, all changed through `onChange` (DataTable, ConsoleOutput).
- A button with one job is named after it: `onClose`, `onRemove`, `onSave`, `onCancel`, `onMoveUp`.
- `surface`: pass `e.surface` from the `ui.render` hook.
- Days are written `2026-12-25` and months `2026-12`.

## Pitfalls

Claude Code rejects the whole drawing, which leaves a pane blank, if it contains any of these:

- **Control characters**, such as colour codes, in text. Pass text from commands and files through `plainText` in `helpers/plain-text.ts`. ConsoleOutput's `output`, DiffView's `patch`, StackTrace's `trace` and JsonViewer's `value` are already cleaned. Clean anything else yourself.
- **More than 20,000 nodes**, where each string inside an element also counts, or nesting deeper than 32. Limit long lists, as `maxLines` does in ConsoleOutput.
- **`Svg` in the terminal.** Use Picture, which draws `inTerminal` or `alt` there.
- **`hover` without a `key`** on that Box or one around it.

These draw, but wrongly:

- **Repeated ids.** Claude Code can't tell apart two controls with the same key. Give each component in a pane its own `id`.
- **Floating Boxes** (`position="absolute"`) are painted under later siblings. Put Overlay, Dialog and Drawer last in their Box. Content that opens downwards should take up space instead.
- **Character drawings**, such as bars, need `mono` to line up outside the terminal.
- **Tooltip and MenuOnHover** need a pointer. Use MenuButton where there may be none.
- **Colours inside an SVG** must be hex; theme names don't work. This applies to LineChart and DonutChart.

## Development

### Preview

The repo is itself a mod. Its `/preview-ui-library` command opens a pane that shows every component. Load it for one session:

```sh
claude --plugin-dir .
```

Or install it from the local folder, so the command is there in every session:

```sh
claude plugin marketplace add "$PWD"
claude plugin install preview-ui-library@claude-mod-ui-library
```

### Tests

```sh
bash test.sh
```

This type-checks the library, checks that atoms import no other components, and runs the tests in `tests/`.

### Adding a component

- One component per file. Export its props type and data types from the same file.
- A component that uses another piece is a composite, not an atom.
- Never redefine a built-in: import it from `builtins.ts`.
- Highlights use the theme colour `suggestion`.
- Keep no state in it.
- Show it on its page in `hooks/pages/`.

### Spacing

Use step names for `gap` and `padding`; each app sizes the steps itself. Set `gap` on the parent, not margins on the children.

- `sm` between items in a row, and for padding inside a Card.
- `md` between blocks, and from a title to its content; `lg` between larger groups.
- `xs` between the lines of a wrapped row.
- Numbers only to align characters: column widths, tree indents, tooltip geometry.

## Claude Code documentation

- [Mods overview](https://code.claude.com/docs/en/plugins/mods/overview): what a mod can do, and where mods run.
- [Create a mod](https://code.claude.com/docs/en/plugins/mods/create): writing, reloading and validating one.
- [Draw in the interface](https://code.claude.com/docs/en/plugins/mods/interface): panes, elements, presses and input.
- [Interface gallery](https://code.claude.com/docs/en/plugins/mods/gallery): the built-in elements, with sample code.
- [Mods reference](https://code.claude.com/docs/en/plugins/mods/reference): file layout, what each app draws, and limits.
- [Type declarations](https://github.com/anthropics/claude-code/blob/main/mods/types/claude-code.d.ts): every event, method and prop.
