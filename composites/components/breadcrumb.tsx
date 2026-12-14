import { Box, Text } from '../../builtins'
import { BreadcrumbItem } from '../../atoms/components/breadcrumb-item'

export type BreadcrumbProps = { id: string; path: readonly string[]; onSelect: (level: number) => void }

/** BreadcrumbItem after BreadcrumbItem; `onSelect` gets the pressed one's place in `path`, from 0. */
export function Breadcrumb({ id, path, onSelect }: BreadcrumbProps) {
  return (
    <Box flexDirection="row" columnGap="sm" rowGap="xs" flexWrap="wrap">
      {path.map((label, level) => [
        level > 0 && <Text dimColor>›</Text>,
        <BreadcrumbItem
          id={`${id}-${level}`}
          label={label}
          isSelected={level === path.length - 1}
          onPress={() => onSelect(level)}
        />,
      ])}
    </Box>
  )
}
