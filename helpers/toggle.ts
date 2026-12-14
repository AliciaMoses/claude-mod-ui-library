/** `list` with `item` added, or taken out if it was there: `setOpen(toggle(open, id))`. */
export const toggle = (list: readonly string[], item: string): string[] =>
  list.includes(item) ? list.filter(other => other !== item) : [...list, item]
