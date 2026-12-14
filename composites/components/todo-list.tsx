import { Box, Input } from '../../builtins'
import { CloseButton } from '../../atoms/components/close-button'
import { Checkbox } from '../../atoms/forms/checkbox'

export type Todo = { text: string; isDone: boolean }
export type TodoListProps = { id: string; todos: readonly Todo[]; onChange: (todos: Todo[]) => void }

/** A Checkbox and CloseButton for each thing to do, and a text box that adds one. */
export function TodoList({ id, todos, onChange }: TodoListProps) {
  const add = (text: string) => {
    if (text.trim()) onChange([...todos, { text: text.trim(), isDone: false }])
  }
  return (
    <Box flexDirection="column">
      {todos.map((todo, i) => (
        <Box flexDirection="row" justifyContent="space-between">
          <Checkbox
            id={`${id}-${i}`}
            label={todo.text}
            isOn={todo.isDone}
            onChange={isDone => onChange(todos.map((other, j) => (j === i ? { ...todo, isDone } : other)))}
          />
          <CloseButton id={`${id}-${i}-remove`} onPress={() => onChange(todos.filter((_, j) => j !== i))} />
        </Box>
      ))}
      <Input key={`${id}-new`} placeholder="Add a task" submitLabel="add" value="" onSubmit={add} />
    </Box>
  )
}
