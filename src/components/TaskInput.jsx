// src/components/TaskInput.jsx
import { useState } from 'react'

export default function TaskInput({ onAdd }) {
  const [value, setValue] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!value.trim()) return
    onAdd(value)
    setValue('')
  }

  return (
    <form className="input-form" onSubmit={handleSubmit}>
      <input
        className="task-input"
        type="text"
        placeholder="What needs to be done?"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        autoFocus
      />
      <button className="add-btn" type="submit" disabled={!value.trim()}>
        Add
      </button>
    </form>
  )
}
