// Splits a command's output into lines with a level, from a `[level]` tag or the words in it.
import { plainText } from './plain-text'

type Level = 'error' | 'warning' | 'info'
export type ConsoleLine = { number: number; level: Level; text: string }

const levelOf = (line: string): Level =>
  /^\[err(or)?\]|\berror\b/i.test(line) ? 'error' : /^\[warn(ing)?\]|\bwarn(ing)?\b/i.test(line) ? 'warning' : 'info'

export const parseConsole = (output: string): ConsoleLine[] =>
  plainText(output)
    .split('\n')
    .map((text, i) => ({ number: i + 1, level: levelOf(text), text }))
    .filter(line => line.text.trim() !== '')
