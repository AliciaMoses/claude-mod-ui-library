import { Button, Text } from '../../builtins'

export type TabProps = { id: string; label: string; isSelected: boolean; onPress: () => void }

/** One tab, underlined when selected. Tabs puts several in a row. */
export function Tab({ id, label, isSelected, onPress }: TabProps) {
  return (
    <Button key={id} plain label={label} onPress={onPress}>
      <Text color={isSelected ? 'suggestion' : undefined} underline={isSelected} dimColor={!isSelected}>
        {label}
      </Text>
    </Button>
  )
}
