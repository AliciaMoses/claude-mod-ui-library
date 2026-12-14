// Parses raw stack traces (Python, JavaScript/Node, Java/Kotlin, Go) into frames.
import { plainText } from './plain-text'

export type Frame = {
  fn?: string
  file?: string
  line?: number
  column?: number
  /** True for the project's own code, rather than a library's or the runtime's. */
  isApp?: boolean
  /** Source lines around the frame, when known. */
  code?: string
  /** Line number of the first line of `code`. */
  codeStartLine?: number
}

export type TraceError = { type: string; message?: string; frames: Frame[] }

const LIBRARY =
  /node_modules|site-packages|dist-packages|[\\/]lib[\\/]python\d|^node:|^internal[\\/]|<frozen |^java\.|^javax\.|^jdk\.|^sun\.|^kotlin\.|^kotlinx\.|^org\.junit|^runtime\/|\/usr\/local\/go\/|\/go\/pkg\/mod\//

const isLibrary = ({ file = '', fn = '' }: Frame): boolean =>
  file === '<anonymous>' || LIBRARY.test(file) || LIBRARY.test(fn)

const num = (text: string | undefined): number | undefined => (text === undefined ? undefined : Number(text))

/** `TypeError: no` as its type and message. */
function errorLine(line: string): { type: string; message?: string } {
  const match = /^([\w.$]+(?: \[\w+\])?):\s?(.*)$/.exec(line.trim())
  return match ? { type: match[1]!, message: match[2] || undefined } : { type: line.trim() || 'Error' }
}

function parsePython(lines: string[]): TraceError[] {
  const errors: TraceError[] = []
  let frames: Frame[] = []
  let isMessage = false
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i]!
    const file = /^\s*File "(.+?)", line (\d+)(?:, in (.+))?$/.exec(line)
    if (file) {
      const frame: Frame = { file: file[1], line: Number(file[2]), fn: file[3] }
      const next = lines[i + 1]
      if (next !== undefined && /^\s{4,}\S/.test(next) && !/^\s*File "/.test(next)) {
        frame.code = next.trim()
        frame.codeStartLine = frame.line
        i++
        // Skip the caret markers newer Pythons print.
        while (lines[i + 1] !== undefined && /^\s*[~^]+\s*$/.test(lines[i + 1]!)) i++
      }
      frames.push(frame)
      isMessage = false
    } else if (line.trim() === '' || line.startsWith('Traceback ')) {
      isMessage = false
    } else if (isMessage) {
      const error = errors[errors.length - 1]!
      error.message = [error.message, line].filter(Boolean).join('\n')
    } else if (frames.length > 0 && /^\S/.test(line)) {
      errors.push({ ...errorLine(line), frames })
      frames = []
      isMessage = true
    }
  }
  if (frames.length > 0) errors.push({ type: 'Error', frames })
  // Python prints the root cause first; show the thrown error first.
  return errors.reverse()
}

const JAVA_FRAME = /^at ([\w$.<>/]+\.[\w$<>]+)\(((?:[\w$]+\.\w+|Native Method|Unknown Source))(?::(\d+))?\)$/
const JS_CALL = /^at (.+?) \((.+?:\d+|<anonymous>|native|index \d+)\)(?: \{)?$/
const JS_PLACE = /^at (async )?(.+:\d+:\d+)(?: \{)?$/

function frameOf(line: string): Frame | undefined {
  const java = JAVA_FRAME.exec(line)
  if (java) return { fn: java[1], file: java[2], line: num(java[3]) }
  const call = JS_CALL.exec(line)
  const place = call ? undefined : JS_PLACE.exec(line)
  if (!call && !place) return undefined
  const at = /^(.*?)(?::(\d+))?(?::(\d+))?$/.exec(call ? call[2]! : place![2]!)!
  return { fn: call ? call[1] : place![1]?.trim(), file: at[1], line: num(at[2]), column: num(at[3]) }
}

const PREFIX = /^(?:Uncaught (?:\(in promise\) )?|Exception in thread "[^"]*" |Caused by: |Suppressed: |\[?cause\]?: )/
const ERROR_NAME = /^[\w.$]*(?:Error|Exception|Exit|Interrupt|Warning|Throwable|Failure|Fault)\w*(?: \[\w+\])?(?::|$)/

/** The error that the lines above some frames describe: its name may come after other output, and its message may take several lines. */
function errorAbove(lines: readonly string[]): TraceError {
  const isHeader = (line: string) => PREFIX.test(line) || ERROR_NAME.test(line)
  const header = lines.map(isHeader).lastIndexOf(true)
  const [first = '', ...rest] = lines.slice(header < 0 ? -1 : header)
  const { type, message } = errorLine(first.replace(PREFIX, ''))
  return { type, message: [message, ...rest].filter(Boolean).join('\n') || undefined, frames: [] }
}

/** Node and Java both print an error, then a line starting `at` for each call. */
function parseAtLines(lines: string[]): TraceError[] {
  const errors: TraceError[] = []
  let above: string[] = []
  for (const raw of lines) {
    const line = raw.trim()
    const frame = frameOf(line)
    const isCut = /^\.\.\. \d+ (?:more|common frames|lines matching)/.test(line)
    if (!frame && !isCut) {
      if (line) above.push(line)
      continue
    }
    if (above.length > 0 || errors.length === 0) errors.push(errorAbove(above))
    above = []
    if (frame) errors[errors.length - 1]!.frames.push(frame)
  }
  return errors
}

function parseGo(lines: string[]): TraceError[] {
  const panic = lines.find(line => line.startsWith('panic: ')) ?? ''
  const error: TraceError = { type: 'panic', message: panic.replace('panic: ', '') || undefined, frames: [] }
  for (let i = 0; i < lines.length; i++) {
    const fn = /^([\w./*()-]+\.[\w.*()-]+)\(.*\)$/.exec(lines[i]!)
    const loc = /^\s+(.+?\.go):(\d+)/.exec(lines[i + 1] ?? '')
    if (fn && loc) {
      error.frames.push({ fn: fn[1], file: loc[1], line: Number(loc[2]) })
      i++
    }
  }
  return [error]
}

/** The thrown error first, then each cause. Empty when the text is not a stack trace it knows. */
export function parseTrace(raw: string): TraceError[] {
  const lines = plainText(raw).split('\n')
  const has = (pattern: RegExp) => lines.some(line => pattern.test(line))
  const parse = has(/^\s*File ".+", line \d+/) ? parsePython : has(/^goroutine \d+ \[/) ? parseGo : parseAtLines
  const errors = parse(lines)
  if (errors.every(error => error.frames.length === 0)) return []
  return errors.map(error => ({
    ...error,
    frames: error.frames.map(frame => ({ ...frame, isApp: !isLibrary(frame) })),
  }))
}
