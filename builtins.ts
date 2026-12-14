// Claude Code's own components, by name. Nothing is redefined here: Claude Code
// supplies their props and draws them. Import them from this file.
import type { ElementTable } from 'claude-code'

type Builtins = ElementTable<'vscode'>

const builtin = <Name extends keyof Builtins>(name: Name) =>
  (({ children, ...props }: { children?: unknown }) => h(name, props, children)) as Builtins[Name]

export const Box = builtin('Box')
export const Text = builtin('Text')
export const Button = builtin('Button')
export const Input = builtin('Input')
export const Select = builtin('Select')
export const Link = builtin('Link')
export const Code = builtin('Code')
export const Markdown = builtin('Markdown')
export const Progress = builtin('Progress')
export const Image = builtin('Image')

// Not in the terminal: one there stops the whole drawing. Use atoms/content/picture.tsx.
export const Svg = builtin('Svg')
