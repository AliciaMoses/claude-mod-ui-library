import { Box, Text } from '../../builtins'
import { Example } from '../example'
import { CodeEditor } from '../../composites/code/code-editor'
import { CommitLog } from '../../composites/code/commit-log'
import { ConsoleOutput } from '../../composites/code/console-output'
import { DiffView } from '../../composites/code/diff-view'
import { FileHeader } from '../../composites/code/file-header'
import { FileTree } from '../../composites/code/file-tree'
import { JsonViewer } from '../../composites/code/json-viewer'
import { MermaidEditor } from '../../composites/code/mermaid-editor'
import { RebaseView } from '../../composites/code/rebase-view'
import { SchemaTables } from '../../composites/code/schema-tables'
import { StackTrace } from '../../composites/code/stack-trace'
import { TestResults } from '../../composites/code/test-results'
import { Checkbox } from '../../atoms/forms/checkbox'
import { toggle } from '../../helpers/toggle'
import { start } from '../state'
import type { PageProps } from '../state'

const PATCH = `diff --git a/src/greet.ts b/src/greet.ts
--- a/src/greet.ts
+++ b/src/greet.ts
@@ -1,2 +1,2 @@
-export const greet = () => 'hello'
+export const greet = (name: string) => \`hello \${name}\`
 export const bye = () => 'bye'
diff --git a/src/new.ts b/src/new.ts
new file mode 100644
--- /dev/null
+++ b/src/new.ts
@@ -0,0 +1 @@
+export const added = true
`

const TRACE = `TypeError: Cannot read properties of undefined (reading 'price')
    at lineTotal (/app/src/cart.ts:14:22)
    at total (/app/src/cart.ts:9:23)
    at renderWithHooks (/app/node_modules/react-dom/index.js:16305:18)`

const OUTPUT = `Building the library
[warn] badge.tsx has no test
[error] tabs.tsx: missing import
Finished in 2s`

export function CodePage({ state, set, surface }: PageProps) {
  const fold = (path: string) => set({ closed: toggle(state.closed, path) })
  return (
    <Box flexDirection="column" gap={1}>
      <Example name="CodeEditor">
        <CodeEditor
          id="editor"
          path="src/greet.ts"
          original={start.code}
          value={state.code}
          onChange={code => set({ code })}
          onSave={code => set({ code })}
        />
      </Example>
      <Example name="CommitLog">
        <CommitLog
          id="log"
          commits={[{ hash: 'a1b2c3d', author: 'Ada Lovelace', when: 'today', message: 'Greet by name', patch: PATCH }]}
          open={state.commits}
          onToggle={hash => set({ commits: toggle(state.commits, hash) })}
        />
      </Example>
      <Example name="ConsoleOutput">
        <ConsoleOutput
          id="console"
          command="npm run build"
          output={OUTPUT}
          exitCode={1}
          state={state.console}
          onChange={next => set({ console: next })}
        />
      </Example>
      <Example name="DiffView">
        <DiffView
          id="diff"
          patch={PATCH}
          closed={state.closed}
          onToggle={path => set({ closed: toggle(state.closed, path) })}
        />
      </Example>
      <Example name="FileHeader">
        <FileHeader path="src/app.tsx" status="modified" additions={12} deletions={3} />
      </Example>
      <Example name="FileTree">
        <FileTree
          id="tree"
          files={[
            { path: 'src/app.tsx', status: 'modified' },
            { path: 'src/elements/badge.tsx', status: 'added' },
            { path: 'README.md' },
          ]}
          value={state.file}
          closed={state.closed}
          onToggle={fold}
          onSelect={file => set({ file })}
        />
        <Text dimColor>{`You picked ${state.file || 'nothing yet'}.`}</Text>
      </Example>
      <Example name="JsonViewer">
        <Checkbox id="raw" label="Raw" isOn={state.isRaw} onChange={isRaw => set({ isRaw })} />
        <JsonViewer
          id="json"
          isRaw={state.isRaw}
          value={{ name: 'library', tags: ['ui', 'mods'], isReady: true }}
          closed={state.closed}
          onToggle={fold}
          onSelect={ran => set({ ran })}
        />
      </Example>
      <Example name="MermaidEditor">
        <MermaidEditor id="mermaid" surface={surface} value={state.diagram} onChange={diagram => set({ diagram })} />
      </Example>
      <Example name="RebaseView">
        <RebaseView id="rebase" steps={state.rebase} onChange={rebase => set({ rebase })} />
      </Example>
      <Example name="SchemaTables">
        <SchemaTables tables={{ users: { id: 'int', team: '→ teams.id' }, teams: { id: 'int', name: 'text' } }} />
      </Example>
      <Example name="StackTrace">
        <StackTrace
          id="trace"
          trace={TRACE}
          open={state.frames}
          onToggle={frame => set({ frames: toggle(state.frames, frame) })}
        />
      </Example>
      <Example name="TestResults">
        <TestResults
          id="tests"
          tests={[
            { id: 'badge', name: 'adds a badge', result: 'passed' },
            { id: 'menu', name: 'opens a menu', result: 'failed', detail: 'Expected Save, got Open' },
            { id: 'chart', name: 'draws a chart', result: 'skipped' },
          ]}
          open={state.tests}
          onToggle={test => set({ tests: toggle(state.tests, test) })}
        />
      </Example>
    </Box>
  )
}
