import { expect, test } from 'claude-code/testing'

import { parseConsole } from '../helpers/console'
import { cutHunks, parsePatch, unifiedDiff } from '../helpers/diff'
import { nestFiles } from '../helpers/file-tree'
import { describeDiagram, diagramSvg, parseMermaid } from '../helpers/mermaid'
import { addMonths, monthName, weeksOf } from '../helpers/month'
import { plainText } from '../helpers/plain-text'
import { filterRows, sortRows } from '../helpers/rows'
import { parseTrace } from '../helpers/stack'
import { donut, lineChart } from '../helpers/svg'
import type { Point } from '../helpers/part'
import { isEmail, isFilled, validate } from '../helpers/validate'

test('console lines get their level', () => {
  const lines = parseConsole('ok\n\n[warn] old\nerror: bad\nterrors')
  expect(lines.map(line => `${line.number} ${line.level}`).join()).toBe('1 info,3 warning,4 error,5 info')
})

const patch = (header: string, body: string) => `diff --git a/one.sql b/one.sql\n${header}${body}`
const summary = (text: string) =>
  parsePatch(text)
    .map(f => `${f.status} ${f.path} +${f.additions} -${f.deletions}`)
    .join()

test('patches are split into files with their status and counts', () => {
  const sides = '--- a/one.sql\n+++ b/one.sql\n'
  expect(summary(patch(sides, '@@ -1 +1 @@\n-a\n+b\n'))).toBe('modified one.sql +1 -1')
  expect(summary(patch('new file mode 100644\n--- /dev/null\n+++ b/one.sql\n', '@@ -0,0 +1 @@\n+a\n'))).toBe(
    'added one.sql +1 -0',
  )
  expect(summary(patch('deleted file mode 100644\n--- a/one.sql\n+++ /dev/null\n', '@@ -1 +0,0 @@\n-a\n'))).toBe(
    'deleted one.sql +0 -1',
  )
  expect(summary(patch('rename from one.sql\nrename to two.sql\n', ''))).toBe('renamed two.sql +0 -0')
  expect(summary(patch('Binary files a/one.sql and b/one.sql differ\n', ''))).toBe('binary one.sql +0 -0')
  expect(summary(`${sides}@@ -1 +1 @@\n-a\n+b\n`)).toBe('modified one.sql +1 -1')
  expect(summary('not a patch')).toBe('')
})

test('a removed line that starts with -- is not a new file', () => {
  const body = '@@ -1,2 +1 @@\n--- a comment\n-select 1\n+++ plus\n'
  expect(summary(patch('--- a/one.sql\n+++ b/one.sql\n', body))).toBe('modified one.sql +1 -2')
})

test('patches are read however git is set up', () => {
  const body = '@@ -1 +1 @@\n-a\n+b\n'
  const path = (header: string) =>
    parsePatch(`${header}\n${body}`)
      .map(file => `${file.status} ${file.path}`)
      .join()
  expect(path('diff --git src/a.ts src/a.ts\n--- src/a.ts\n+++ src/a.ts')).toBe('modified src/a.ts')
  expect(path('diff --git i/src/a.ts w/src/a.ts\n--- i/src/a.ts\n+++ w/src/a.ts')).toBe('modified src/a.ts')
  expect(path('diff --git a/my file.ts b/my file.ts\n--- a/my file.ts\t\n+++ b/my file.ts\t')).toBe(
    'modified my file.ts',
  )
  expect(path('diff --git "a/caf\\303\\251.ts" "b/caf\\303\\251.ts"')).toBe('modified café.ts')
  expect(path('diff --git a/a.ts b/lib/b.ts\nrename from a.ts\nrename to lib/b.ts\n--- a/a.ts\n+++ b/lib/b.ts')).toBe(
    'renamed lib/b.ts',
  )
  expect(path('--- old.txt\t2026-01-01\n+++ new.txt\t2026-01-02')).toBe('modified new.txt')
})

test('text after the last change is not part of it', () => {
  const one = patch('--- a/one.sql\n+++ b/one.sql\n', '@@ -1 +1 @@\n-a\n+b\n')
  expect(summary(`${one}-- \n2.50.0\n`)).toBe('modified one.sql +1 -1')
  const [first, second] = parsePatch(`${one}\ncommit abc\n\n    - a list\n\n${one}`)
  expect(first!.hunks).toBe('@@ -1 +1 @@\n-a\n+b')
  expect(second!.hunks).toBe(first!.hunks)
})

test('a long diff is cut to one that still adds up', () => {
  const hunks = '@@ -1,2 +1,2 @@\n-a\n+b\n c\n@@ -9,3 +9,4 @@ fn\n x\n-y\n+z\n+w\n v'
  expect(cutHunks(hunks, 99)).toBe(hunks)
  expect(cutHunks(hunks, 7)).toBe('@@ -1,2 +1,2 @@\n-a\n+b\n c\n@@ -9,2 +9,1 @@ fn\n x\n-y')
  expect(cutHunks(hunks, 5)).toBe('@@ -1,2 +1,2 @@\n-a\n+b\n c')
})

test('two texts are compared line by line', () => {
  const { hunks, additions, deletions } = unifiedDiff('a\nb\nc\n', 'a\nB\nc\n')
  expect(hunks).toBe('@@ -1,3 +1,3 @@\n a\n-b\n+B\n c')
  expect([additions, deletions].join()).toBe('1,1')
  expect(unifiedDiff('same', 'same').hunks).toBe('')
})

test('files nest into folders, even when a file and a folder share a name', () => {
  const show = (paths: string[]) => {
    const walk = (nodes: ReturnType<typeof nestFiles>): string =>
      nodes.map(node => (node.file ? node.name : `${node.name}(${walk(node.children)})`)).join(' ')
    return walk(nestFiles(paths.map(path => ({ path }))))
  }
  expect(show(['b.ts', 'src/z.ts', 'src/a.ts', 'a.ts'])).toBe('src(a.ts z.ts) a.ts b.ts')
  expect(show(['docs', 'docs/one.md'])).toBe('docs(one.md) docs')
  expect(show(['/home/a.ts'])).toBe('home(a.ts)')
})

test('stack traces are read in each language, and other text gives nothing', () => {
  const read = (trace: string) =>
    parseTrace(trace)
      .map(error => `${error.type}: ${error.frames.map(f => `${f.fn}@${f.line}${f.isApp ? '' : ' lib'}`).join(' ')}`)
      .join(' | ')
  expect(read('TypeError: no\n    at go (/app/a.ts:4:2)\n    at run (/app/node_modules/x/i.js:9:1)')).toBe(
    'TypeError: go@4 run@9 lib',
  )
  expect(
    read('Traceback (most recent call last):\n  File "/app/a.py", line 3, in go\n    boom()\nValueError: no'),
  ).toBe('ValueError: go@3')
  expect(
    read(
      'java.lang.Error: no\n\tat app.Main.go(Main.java:7)\nCaused by: app.Bad: why\n\tat app.Main.run(Main.java:9)\n\t... 2 more',
    ),
  ).toBe('java.lang.Error: app.Main.go@7 | app.Bad: app.Main.run@9')
  expect(read('panic: no\n\ngoroutine 1 [running]:\nmain.main()\n\t/app/main.go:5 +0x1')).toBe('panic: main.main@5')
  expect(parseTrace('just some words').length).toBe(0)
})

test("Node's uncaught errors are read, with what is around them left out", () => {
  const read = (trace: string) =>
    parseTrace(trace).map(({ type, message, frames }) => [
      type,
      message,
      ...frames.map(f => `${f.fn}@${f.line}${f.isApp ? '' : ' lib'}`),
    ])
  expect(
    read(
      '/app/a.js:3\n  throw new Error("x")\n  ^\n\nError: x\n    at go (/app/a.js:3:9)\n    at Object.<anonymous> (/app/a.js:6:1)\n    at node:internal/main:33:47 {\n  errno: -2\n}\n\nNode.js v20.1.0',
    ),
  ).toEqual([['Error', 'x', 'go@3', 'Object.<anonymous>@6', 'undefined@33 lib']])
  expect(
    read('Error: top\n    at a (/app/a.js:1:1) {\n  [cause]: TypeError [ERR_X]: low\n      at b (/app/b.js:2:2)\n}'),
  ).toEqual([
    ['Error', 'top', 'a@1'],
    ['TypeError [ERR_X]', 'low', 'b@2'],
  ])
})

test('a message may take several lines, and other output is left out', () => {
  const read = (trace: string) => parseTrace(trace).map(error => [error.type, error.message, error.frames.length])
  expect(
    read(
      'INFO ready\nTraceback (most recent call last):\n  File "/a.py", line 3, in go\nValueError: no\n  really\n\nbye',
    ),
  ).toEqual([['ValueError', 'no\n  really', 1]])
  expect(read('app started\njava.lang.Error: no\nreally\n\tat app.Main.go(Main.java:7)')).toEqual([
    ['java.lang.Error', 'no\nreally', 1],
  ])
  expect(read('meet me\n  at the pub\nbye')).toEqual([])
})

test('control characters go, and tabs and new lines stay', () => {
  const ESC = String.fromCharCode(27)
  const BEL = String.fromCharCode(7)
  expect(plainText(`${ESC}[1;31mred${ESC}[0m\ta\r\nb${BEL} ${ESC}]8;;https://x.y${BEL}link${ESC}]8;;${BEL} é 🦊`)).toBe(
    'red\ta\nb link é 🦊',
  )
  expect(parseConsole(`${ESC}[31merror${ESC}[0m: no`)[0]!.level).toBe('error')
})

test('months have the right days, and a bad one counts as this month', () => {
  const days = (month: string) => weeksOf(month).flat().filter(Boolean).length
  expect([days('2026-02'), days('2028-02'), days('2100-02'), days('2026-12')].join()).toBe('28,29,28,31')
  expect(weeksOf('2026-12')[0]!.join()).toBe(',2026-12-01,2026-12-02,2026-12-03,2026-12-04,2026-12-05,2026-12-06')
  expect(weeksOf('2027-02').length).toBe(4)
  expect([addMonths('2026-12', 1), addMonths('2026-01', -1)].join()).toBe('2027-01,2025-12')
  expect(monthName('2026-12')).toBe('December 2026')
  for (const bad of ['', 'soon', '2026-13']) {
    expect(/^[A-Z][a-z]+ \d{4}$/.test(monthName(bad))).toBe(true)
    expect(/^\d{4}-\d{2}$/.test(addMonths(bad, 1))).toBe(true)
    expect(
      weeksOf(bad)
        .flat()
        .filter(Boolean)
        .every(day => /^\d{4}-\d{2}-\d{2}$/.test(day)),
    ).toBe(true)
  }
})

test('rows sort numbers by size and words by alphabet, and are searched without capitals', () => {
  const rows = [
    ['b', 10],
    ['a', 9],
    ['C', 100],
  ] as const
  expect(
    sortRows(rows, { column: 1, isDescending: false })
      .map(row => row[0])
      .join(''),
  ).toBe('abC')
  expect(
    sortRows(rows, { column: 0, isDescending: true })
      .map(row => row[0])
      .join(''),
  ).toBe('Cba')
  expect(filterRows(rows, 'c').length).toBe(1)
})

test('form values are checked against their rules', () => {
  expect(Object.keys(validate({ name: ' ', email: 'x' }, { name: isFilled, email: isEmail })).join()).toBe('name,email')
  expect(Object.keys(validate({ name: 'Ada', email: 'a@b.co' }, { name: isFilled, email: isEmail })).length).toBe(0)
})

const points = (values: number[], labels: string[] = []): Point[] =>
  values.map((value, i) => ({ value, label: labels[i] ?? '' }))

test('a line chart has round numbers beside it that cover every value', () => {
  const ticks = (...values: number[]) =>
    [...lineChart(points(values), '#123456', 300).matchAll(/text-anchor="end"[^>]*>([^<]*)</g)]
      .map(match => match[1])
      .join(' ')
  expect(ticks(4, 9, 6)).toBe('0 5 10')
  expect(ticks(1)).toBe('0 0.5 1')
  expect(ticks(0.2, 0.4)).toBe('0 0.1 0.2 0.3 0.4')
  expect(ticks(-5, -1, -3)).toBe('-6 -4 -2 0')
  expect(ticks(0)).toBe('0 0.5')
  const heights = [...lineChart(points([-5, -1, -3]), '#123456', 300).matchAll(/cy="([\d.]+)"/g)].map(m => Number(m[1]))
  expect(heights[0]! > heights[2]! && heights[2]! > heights[1]!).toBe(true)
})

test('a ring shows its total without stray digits', () => {
  const part = (value: number) => ({ label: '', value, color: '#123456' })
  expect(donut([part(0.1), part(0.2)])).toContain('>0.3<')
})

test('diagrams take any alphabet, settings at the top, and wide notes', () => {
  expect(describeDiagram(parseMermaid('---\ntitle: x\n---\nflowchart LR\n  é --> b'))).toBe(
    'Flowchart with 2 nodes and 1 edges: é, b',
  )
  const { svg, width } = diagramSvg(
    parseMermaid(`sequenceDiagram\n  Ada->>Bob: hi\n  Note over Ada: ${'wide '.repeat(20)}`),
  )!
  const shift = Number(/translate\((-?\d+)/.exec(svg)![1])
  const note = /class="nt" x="(-?[\d.]+)" y="[\d.]+" width="([\d.]+)"/.exec(svg)!
  expect(shift + Number(note[1])).toBeGreaterThanOrEqual(0)
  expect(shift + Number(note[1]) + Number(note[2])).toBeLessThanOrEqual(width)
})

test('drawings are whole, and never let text break out of them', () => {
  const svgs = [
    donut([{ label: '<b>"x"', value: 3, color: '#123456' }]),
    lineChart(points([1, 5], ['<i>', 'Tue']), '#123456', 300),
    diagramSvg(parseMermaid('flowchart LR\n  a["<x"] -->|yes| b{Ok?}\n  b --> a'))!.svg,
    diagramSvg(parseMermaid('sequenceDiagram\n  Ada->>Bob: hi\n  Note over Bob: thinks'))!.svg,
  ]
  for (const svg of svgs) {
    expect(/^<svg[\s\S]*<\/svg>$/.test(svg)).toBe(true)
    expect(/NaN|undefined|\{\{|<b>|<i>|<x/.test(svg)).toBe(false)
  }
  expect(diagramSvg(parseMermaid('pie\n  "a": 1'))).toBe(null)
  expect(describeDiagram(parseMermaid('flowchart LR\n  a --> b'))).toBe('Flowchart with 2 nodes and 1 edges: a, b')
})
