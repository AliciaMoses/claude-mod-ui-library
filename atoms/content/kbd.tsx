import { Text } from '../../builtins'

export type KbdProps = { children: string }

/** A keyboard key: `<Kbd>Esc</Kbd>` */
export function Kbd({ children }: KbdProps) {
  return <Text inverse>{` ${children} `}</Text>
}
