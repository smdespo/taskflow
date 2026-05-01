// src/components/TaskItem.jsx
export default function TaskItem({ task, onToggle, onDelete }) {
  return (
    <li className={`task-item ${task.is_completed ? 'completed' : ''}`}>
      <button
        className={`check-btn ${task.is_completed ? 'checked' : ''}`}
        onClick={() => onToggle(task.id, task.is_completed)}
        aria-label={task.is_completed ? 'Mark incomplete' : 'Mark complete'}
      >
        {task.is_completed && (
          <svg viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path
              d="M2.5 7L5.5 10.5L11.5 3.5"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        )}
      </button>

      <span className="task-text">{task.task_text}</span>

      <button
        className="delete-btn"
        onClick={() => onDelete(task.id)}
        aria-label="Delete task"
      >
        <svg viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M3 3L11 11M11 3L3 11"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      </button>
    </li>
  )
}
