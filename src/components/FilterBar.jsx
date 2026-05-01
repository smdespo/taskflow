// src/components/FilterBar.jsx
export default function FilterBar({ filter, setFilter, counts }) {
  const filters = [
    { key: 'all',     label: 'All',       count: counts.all },
    { key: 'pending', label: 'Pending',   count: counts.pending },
    { key: 'done',    label: 'Completed', count: counts.done },
  ]

  return (
    <div className="filter-bar">
      {filters.map(({ key, label, count }) => (
        <button
          key={key}
          className={`filter-btn ${filter === key ? 'active' : ''}`}
          onClick={() => setFilter(key)}
        >
          {label}
          <span className="filter-count">{count}</span>
        </button>
      ))}
    </div>
  )
}
