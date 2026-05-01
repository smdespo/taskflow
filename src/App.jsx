// src/App.jsx — Main dashboard
import { useState, useMemo } from 'react'
import { useTasks } from './hooks/useTasks'
import TaskInput from './components/TaskInput'
import TaskItem from './components/TaskItem'
import FilterBar from './components/FilterBar'

export default function App() {
  const { tasks, loading, error, addTask, toggleTask, deleteTask } = useTasks()
  const [filter, setFilter] = useState('all')

  const counts = useMemo(() => ({
    all:     tasks.length,
    pending: tasks.filter((t) => !t.is_completed).length,
    done:    tasks.filter((t) =>  t.is_completed).length,
  }), [tasks])

  const filtered = useMemo(() => {
    if (filter === 'pending') return tasks.filter((t) => !t.is_completed)
    if (filter === 'done')    return tasks.filter((t) =>  t.is_completed)
    return tasks
  }, [tasks, filter])

  return (
    <div className="app">
      {/* Background decoration */}
      <div className="bg-blob blob-1" />
      <div className="bg-blob blob-2" />

      <main className="container">
        {/* Header */}
        <header className="header">
          <div className="header-tag">Daily Planner</div>
          <h1 className="title">
            Task<em>Flow</em>
          </h1>
          <p className="subtitle">
            {counts.pending === 0 && counts.all > 0
              ? '🎉 All tasks complete!'
              : `${counts.pending} task${counts.pending !== 1 ? 's' : ''} remaining`}
          </p>
        </header>

        {/* Input */}
        <TaskInput onAdd={addTask} />

        {/* Filter */}
        {tasks.length > 0 && (
          <FilterBar filter={filter} setFilter={setFilter} counts={counts} />
        )}

        {/* Error */}
        {error && (
          <div className="error-banner">
            ⚠️ {error}
          </div>
        )}

        {/* Task list */}
        <section className="task-section">
          {loading ? (
            <div className="state-msg">
              <div className="spinner" />
              Loading tasks…
            </div>
          ) : filtered.length === 0 ? (
            <div className="state-msg empty">
              {filter === 'done'
                ? 'No completed tasks yet.'
                : filter === 'pending'
                ? 'No pending tasks — nice work!'
                : 'No tasks yet. Add one above ↑'}
            </div>
          ) : (
            <ul className="task-list">
              {filtered.map((task) => (
                <TaskItem
                  key={task.id}
                  task={task}
                  onToggle={toggleTask}
                  onDelete={deleteTask}
                />
              ))}
            </ul>
          )}
        </section>

        {/* Progress bar */}
        {tasks.length > 0 && (
          <div className="progress-wrap">
            <div
              className="progress-bar"
              style={{ width: `${(counts.done / counts.all) * 100}%` }}
            />
          </div>
        )}

        <footer className="footer">
          Powered by React + Supabase
        </footer>
      </main>
    </div>
  )
}
