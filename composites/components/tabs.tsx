import { Box } from '../../builtins'
import { Tab } from '../../atoms/components/tab'
import type { Option } from '../../helpers/option'

export type TabsProps = {
  id: string
  options: readonly Option[]
  value: string
  onChange: (value: string) => void
}

/** A row of Tab: `<Tabs id="page" options={[{ value: 'files', label: 'Files 3' }]} value={page} onChange={setPage} />` */
export function Tabs({ id, options, value, onChange }: TabsProps) {
  return (
    <Box flexDirection="row" columnGap="md" rowGap="xs" flexWrap="wrap">
      {options.map(option => (
        <Tab
          id={`${id}-${option.value}`}
          label={option.label}
          isSelected={option.value === value}
          onPress={() => onChange(option.value)}
        />
      ))}
    </Box>
  )
}
