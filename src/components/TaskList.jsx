function formatDueDate(dateStr) {
  if (!dateStr) return 'No due date'
  const date = new Date(dateStr + 'T00:00:00')
  if (Number.isNaN(date.getTime())) return dateStr
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}

function formatDueTime(timeStr) {
  if (!timeStr) return ''
  const [hours, minutes] = timeStr.split(':').map(Number)
  if (Number.isNaN(hours) || Number.isNaN(minutes)) return timeStr
  const period = hours >= 12 ? 'PM' : 'AM'
  const h12 = hours % 12 || 12
  return `${h12}:${String(minutes).padStart(2, '0')} ${period}`
}

export default function TaskList({ tasks, onToggle, onDelete }) {
  if (tasks.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-icon">📭</div>
        <h3>No tasks found</h3>
        <p>Try adjusting your search or filter, or add a new task above.</p>
      </div>
    )
  }

  return (
    <div className="task-list-card">
      <div className="task-list-header">
        <span>Tasks ({tasks.length})</span>
      </div>

      <div className="task-list">
        {tasks.map((item) => {
          const priority = item.priority || 'Medium'
          const colorClass = item.cardColor ? `card-${item.cardColor}` : 'card-blush'
          return (
            <div
              key={item.id}
              className={`task-row ${colorClass} ${item.completed ? 'is-completed' : ''}`}
            >
              <button
                type="button"
                className={`task-checkbox ${item.completed ? 'checked' : ''}`}
                onClick={() => onToggle(item.id)}
                aria-label={
                  item.completed ? 'Mark as incomplete' : 'Mark as complete'
                }
              >
                {item.completed ? '✓' : ''}
              </button>

              {item.sticker && (
                <span className="task-sticker" aria-hidden="true">
                  {item.sticker}
                </span>
              )}

              <div className="task-content" onClick={() => onToggle(item.id)}>
                <div className="task-title">{item.title}</div>
                {item.note && <div className="task-note">{item.note}</div>}
              </div>

              <div className="task-meta">
                <span className="category-badge">
                  {item.category || 'Personal'}
                </span>
                <span className={`priority-badge priority-${priority.toLowerCase()}`}>
                  {priority}
                </span>
                <span className="due-date">
                  📅 {formatDueDate(item.dueDate)}
                </span>
                {item.dueTime && (
                  <span className="due-time">
                    ⏰ {formatDueTime(item.dueTime)}
                  </span>
                )}
                {item.isDaily && (
                  <span className="daily-badge">🔁 Daily</span>
                )}
              </div>

              <button
                type="button"
                className="delete-task-btn"
                onClick={() => onDelete(item.id)}
                aria-label="Delete task"
                title="Delete task"
              >
                🗑️
              </button>
            </div>
          )
        })}
      </div>
    </div>
  )
}
