import type { RenderChildren } from 'claude-code'

import { Overlay } from '../../atoms/components/overlay'
import { DialogCard } from './dialog-card'

export type DialogProps = { title: string; children: RenderChildren; actions: RenderChildren }

/** A DialogCard over the middle of the Box it is in. Put it last in that Box. */
export function Dialog({ title, children, actions }: DialogProps) {
  return (
    <Overlay>
      <DialogCard title={title} actions={actions}>
        {children}
      </DialogCard>
    </Overlay>
  )
}
