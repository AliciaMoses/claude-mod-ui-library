// Months are written `2026-12` and days `2026-12-25`, so they sort and compare as text.

const NAMES = 'January February March April May June July August September October November December'.split(' ')

/** The month's year and its place from 0. Anything that isn't a month counts as this month, so an empty one works. */
function parse(month: string): [year: number, index: number] {
  const [, year, number] = /^(\d{4})-(0[1-9]|1[0-2])$/.exec(month) ?? []
  const now = new Date()
  return year && number ? [Number(year), Number(number) - 1] : [now.getFullYear(), now.getMonth()]
}

/** `December 2026` */
export function monthName(month: string): string {
  const [year, index] = parse(month)
  return `${NAMES[index]} ${year}`
}

/** The month `by` months later, or earlier when it is negative. */
export function addMonths(month: string, by: number): string {
  const [year, index] = parse(month)
  return new Date(Date.UTC(year, index + by, 1)).toISOString().slice(0, 7)
}

/** The month's days in weeks of seven, Monday first, with '' where a week runs into another month. */
export function weeksOf(month: string): string[][] {
  const [year, index] = parse(month)
  const blanks = (new Date(Date.UTC(year, index, 1)).getUTCDay() + 6) % 7
  const dayCount = new Date(Date.UTC(year, index + 1, 0)).getUTCDate()
  return Array.from({ length: Math.ceil((blanks + dayCount) / 7) }, (_, week) =>
    Array.from({ length: 7 }, (_, weekday) => {
      const day = week * 7 + weekday - blanks + 1
      return day < 1 || day > dayCount ? '' : new Date(Date.UTC(year, index, day)).toISOString().slice(0, 10)
    }),
  )
}
