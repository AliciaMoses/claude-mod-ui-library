import { Box, Button, Text } from '../../builtins'

export type PaginationProps = {
  id: string
  page: number
  pageCount: number
  onChange: (page: number) => void
}

/** Previous and next around the page number: `<Pagination id="results" page={page} pageCount={9} onChange={setPage} />` */
export function Pagination({ id, page, pageCount, onChange }: PaginationProps) {
  const last = Math.max(1, pageCount)
  return (
    <Box flexDirection="row" gap="sm" alignItems="center">
      <Button key={`${id}-previous`} label="‹ Previous" onPress={() => onChange(Math.max(1, page - 1))} />
      <Text>{`${page} of ${last}`}</Text>
      <Button key={`${id}-next`} label="Next ›" onPress={() => onChange(Math.min(last, page + 1))} />
    </Box>
  )
}
