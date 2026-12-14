import { Button } from '../../builtins'

export type CloseButtonProps = { id: string; onPress: () => void }

/** A ✕ that closes or removes something: `<CloseButton id="close" onPress={close} />` */
export function CloseButton({ id, onPress }: CloseButtonProps) {
  return <Button key={id} plain label="✕" onPress={onPress} />
}
