const FILTER_OPTIONS = [
  { id: 'all', label: 'All' },
  { id: 'active', label: 'Active' },
  { id: 'completed', label: 'Completed' },
]

export function TodoFilters({ filter, onChange }) {
  return (
    <div className="todo-filters" role="radiogroup" aria-label="Filter todos">
      {FILTER_OPTIONS.map((option) => (
        <button
          key={option.id}
          type="button"
          className={`todo-filter-button ${filter === option.id ? 'todo-filter-button-active' : ''}`}
          onClick={() => onChange(option.id)}
          role="radio"
          aria-checked={filter === option.id}
        >
          {option.label}
        </button>
      ))}
    </div>
  )
}

