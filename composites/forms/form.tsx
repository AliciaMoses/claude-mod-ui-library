import type { RenderChildren } from 'claude-code'

import { Button, Text } from '../../builtins'
import { Alert } from '../../atoms/components/alert'
import { DialogCard } from '../components/dialog-card'

export type FormProps = {
  id: string
  title: string
  problems?: readonly string[]
  submitLabel?: string
  onSubmit: () => void
  onCancel?: () => void
  children: RenderChildren
}

/** A DialogCard of fields with Save and Cancel, and any `problems` listed at the top. `helpers/validate.ts` finds them. */
export function Form({ id, title, problems = [], submitLabel = 'Save', onSubmit, onCancel, children }: FormProps) {
  return (
    <DialogCard
      title={title}
      actions={[
        onCancel && <Button key={`${id}-cancel`} label="Cancel" onPress={onCancel} />,
        <Button key={`${id}-submit`} label={submitLabel} variant="primary" onPress={onSubmit} />,
      ]}
    >
      {problems.length > 0 && (
        <Alert icon="✕" color="error" title="Please fix these first">
          {problems.map(problem => (
            <Text>{problem}</Text>
          ))}
        </Alert>
      )}
      {children}
    </DialogCard>
  )
}
