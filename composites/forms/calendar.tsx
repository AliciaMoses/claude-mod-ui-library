import { Box, Button, Text } from '../../builtins'
import { Cell } from '../../atoms/content/cell'
import { CalendarDay } from '../../atoms/forms/calendar-day'
import { addMonths, monthName, weeksOf } from '../../helpers/month'

export type CalendarProps = {
  id: string
  month: string
  value: string
  onMonth: (month: string) => void
  onChange: (day: string) => void
}

/** A month to pick a day from: `<Calendar id="due" month="2026-12" value="2026-12-25" onMonth={setMonth} onChange={setDay} />` */
export function Calendar({ id, month, value, onMonth, onChange }: CalendarProps) {
  return (
    <Box flexDirection="column" alignSelf="flex-start">
      <Box flexDirection="row" justifyContent="space-between">
        <Button key={`${id}-previous`} plain label="‹" onPress={() => onMonth(addMonths(month, -1))} />
        <Text weight="semibold">{monthName(month)}</Text>
        <Button key={`${id}-next`} plain label="›" onPress={() => onMonth(addMonths(month, 1))} />
      </Box>
      <Box flexDirection="row">
        {['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'].map(name => (
          <Cell width={4}>
            <Text dimColor>{name}</Text>
          </Cell>
        ))}
      </Box>
      {weeksOf(month).map(week => (
        <Box flexDirection="row">
          {week.map(day => (
            <Cell width={4}>
              {day && (
                <CalendarDay id={`${id}-${day}`} day={day} isSelected={day === value} onPress={() => onChange(day)} />
              )}
            </Cell>
          ))}
        </Box>
      ))}
    </Box>
  )
}
