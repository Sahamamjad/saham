import { TodoItem } from './TodoItem.jsx'

export function TodoList({ todos, onToggle, onDelete }) {
  if (!todos.length) {
    return <p className="todo-empty">Nothing here yet. Add your first task!</p>
  }

  return (
    <ul className="todo-list">
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={onToggle}
          onDelete={onDelete}
        />
      ))}
    </ul>
  )
}

