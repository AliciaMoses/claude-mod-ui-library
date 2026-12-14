import { Box, Text } from '../../builtins'

export type HeadingProps = { title: string; hint?: string; isLarge?: boolean }

/** A title with a quieter line under it: `<Heading title="Profile" hint="Shown to others" />` */
export function Heading({ title, hint, isLarge = false }: HeadingProps) {
  return (
    <Box flexDirection="column" flexShrink={1}>
      <Text size={isLarge ? 'title' : 'body'} weight={isLarge ? 'bold' : 'semibold'}>
        {title}
      </Text>
      {hint && <Text dimColor>{hint}</Text>}
    </Box>
  )
}
