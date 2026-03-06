import './App.css'
import { useState } from 'react'
import { TodoForm } from './components/TodoForm.jsx'
import { TodoList } from './components/TodoList.jsx'
import { TodoFilters } from './components/TodoFilters.jsx'
import { useLocalStorage } from './hooks/useLocalStorage.js'

function App() {
  const [todos, setTodos] = useLocalStorage('todos', [])
  const [filter, setFilter] = useState('all')

  const handleAddTodo = (text) => {
    const newTodo = {
      id: typeof crypto !== 'undefined' && crypto.randomUUID
        ? crypto.randomUUID()
        : `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`,
      text,
      completed: false,
    }
    setTodos((previous) => [...previous, newTodo])
  }

  const handleToggleTodo = (id) => {
    setTodos((previous) =>
      previous.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo,
      ),
    )
  }

  const handleDeleteTodo = (id) => {
    setTodos((previous) => previous.filter((todo) => todo.id !== id))
  }

  const filteredTodos = todos.filter((todo) => {
    if (filter === 'active') return !todo.completed
    if (filter === 'completed') return todo.completed
    return true
  })

  const remainingCount = todos.filter((todo) => !todo.completed).length

  return (
    <div className="app">
      <main className="todo-app" aria-label="Todo application">
        <header className="todo-header">
          <p className="todo-kicker">React · Local Storage</p>
          <h1 className="todo-title">Today&apos;s focus</h1>
          <p className="todo-subtitle">
            Capture what matters, check it off, and pick up right where you left
            off—even after closing the tab.
          </p>
        </header>

        <TodoForm onAdd={handleAddTodo} />

        <section className="todo-controls">
          <TodoFilters filter={filter} onChange={setFilter} />
          <p className="todo-count">
            {remainingCount === 0
              ? 'All clear. Nice work!'
              : `${remainingCount} task${remainingCount === 1 ? '' : 's'} left`}
          </p>
        </section>

        <TodoList
          todos={filteredTodos}
          onToggle={handleToggleTodo}
          onDelete={handleDeleteTodo}
        />
      </main>
    </div>
  )
}

export default App
