import { Button } from '../../builtins'

export type CollapseButtonProps = { id: string; label?: string; isOpen: boolean; onToggle: () => void }

/** The ▾ or ▸ that opens and closes something: `<CollapseButton id="more" label="More" isOpen={isOpen} onToggle={flip} />` */
export function CollapseButton({ id, label = '', isOpen, onToggle }: CollapseButtonProps) {
  return <Button key={id} plain label={`${isOpen ? '▾' : '▸'} ${label}`.trim()} onPress={onToggle} />
}
