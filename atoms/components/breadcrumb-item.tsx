import { Button, Text } from '../../builtins'

export type BreadcrumbItemProps = { id: string; label: string; isSelected: boolean; onPress: () => void }

/** One level of a path; the selected one is bold and can't be pressed. Breadcrumb joins them. */
export function BreadcrumbItem({ id, label, isSelected, onPress }: BreadcrumbItemProps) {
  return isSelected ? <Text weight="semibold">{label}</Text> : <Button key={id} plain label={label} onPress={onPress} />
}
