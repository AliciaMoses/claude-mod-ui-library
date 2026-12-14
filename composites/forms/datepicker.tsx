import { Popover } from '../components/popover'
import { Calendar } from './calendar'
import type { CalendarProps } from './calendar'

export type DatepickerProps = CalendarProps & { placeholder?: string; isOpen: boolean; onToggle: () => void }

/** A button showing the picked day, with a Calendar below it while `isOpen`. Close it in `onChange`. Put it in a Field for a label. */
export function Datepicker({
  id,
  value,
  placeholder = 'Choose a date',
  isOpen,
  onToggle,
  ...calendar
}: DatepickerProps) {
  return (
    <Popover id={id} label={value || placeholder} isOpen={isOpen} onToggle={onToggle}>
      <Calendar id={id} value={value} {...calendar} />
    </Popover>
  )
}
