import type { Color } from 'claude-code'

/** A colour an SVG drawing can use; theme names such as `success` don't work in one. */
export type Hex = `#${string}`

/** One named number, for BarChart and LineChart. */
export type Point = { label: string; value: number }

/** A named share of a whole, for StackedBar and DonutChart. */
export type Part = Point & { color: Color }
