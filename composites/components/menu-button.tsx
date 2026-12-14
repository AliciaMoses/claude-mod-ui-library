import type { Option } from '../../helpers/option'
import { ListGroup } from './list-group'
import { Popover } from './popover'

export type MenuButtonProps = {
  id: string
  label: string
  options: readonly Option[]
  value?: string
  isOpen: boolean
  onToggle: () => void
  onSelect: (value: string) => void
}

/** A Popover holding a list of choices. Opening it pushes down what follows. */
export function MenuButton({ id, label, options, value, isOpen, onToggle, onSelect }: MenuButtonProps) {
  return (
    <Popover id={id} label={`${label} ${isOpen ? '▴' : '▾'}`} isOpen={isOpen} onToggle={onToggle}>
      <ListGroup id={id} options={options} value={value} onSelect={onSelect} />
    </Popover>
  )
}
