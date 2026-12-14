const ESC = String.fromCharCode(27)
const BEL = String.fromCharCode(7)
const ESCAPE_CODES = new RegExp(`${ESC}\\[[0-9;?]*[ -/]*[@-~]|${ESC}\\][^${BEL}${ESC}]*(?:${BEL}|${ESC}\\\\)`, 'g')

/** Text without colour codes and other control characters. Claude Code won't draw a pane that has them. */
export const plainText = (text: string): string =>
  text
    .replace(/\r\n/g, '\n')
    .replace(ESCAPE_CODES, '')
    .replace(/(?![\t\n])\p{Cc}/gu, '')
