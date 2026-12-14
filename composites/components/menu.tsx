import { Card } from '../../atoms/components/card'
import type { Option } from '../../helpers/option'
import { ListGroup } from './list-group'

export type MenuProps = { id: string; options: readonly Option[]; value?: string; onSelect: (value: string) => void }

/** A ListGroup in a Card: `<Menu id="file" options={[{ value: 'open', label: 'Open' }]} onSelect={run} />` */
export function Menu({ id, options, value, onSelect }: MenuProps) {
  return (
    <Card>
      <ListGroup id={id} options={options} value={value} onSelect={onSelect} />
    </Card>
  )
}
