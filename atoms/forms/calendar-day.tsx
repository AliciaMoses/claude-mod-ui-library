import { Button, Text } from '../../builtins'

export type CalendarDayProps = { id: string; day: string; isSelected: boolean; onPress: () => void }

/** One day you can press, written `2026-12-25` and shown as 25. Calendar lays out a month of them. */
export function CalendarDay({ id, day, isSelected, onPress }: CalendarDayProps) {
  const label = String(Number(day.slice(-2))).padStart(2)
  return (
    <Button key={id} plain label={label} onPress={onPress}>
      <Text
        color={isSelected ? 'suggestion' : undefined}
        weight={isSelected ? 'bold' : 'regular'}
        underline={isSelected}
      >
        {label}
      </Text>
    </Button>
  )
}
