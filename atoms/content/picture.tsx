import type { RenderElement, RenderSurface } from 'claude-code'

import { Svg, Text } from '../../builtins'

export type PictureProps = {
  surface: RenderSurface
  svg: string
  alt: string
  width?: number
  height?: number
  inTerminal?: RenderElement
}

/** An SVG drawing, or `inTerminal` (else `alt`) in its place where there is no SVG. Pass `e.surface` as `surface`. */
export function Picture({ surface, svg, alt, width, height, inTerminal }: PictureProps) {
  return surface === 'terminal' ? (
    (inTerminal ?? <Text>{alt}</Text>)
  ) : (
    <Svg source={svg} alt={alt} width={width} height={height} />
  )
}
