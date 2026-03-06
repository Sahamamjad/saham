import { useState } from 'react'

export function TodoForm({ onAdd }) {
  const [text, setText] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()
    const trimmed = text.trim()
    if (!trimmed) return
    onAdd(trimmed)
    setText('')
  }

  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <input
        className="todo-input"
        type="text"
        placeholder="What do you need to get done?"
        value={text}
        onChange={(event) => setText(event.target.value)}
      />
      <button type="submit" className="todo-add-button">
        Add
      </button>
    </form>
  )
}

