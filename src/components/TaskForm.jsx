import { useState } from 'react'

const STICKERS = ['✨', '🌸', '☕', '💼', '📚', '🛍️', '💪', '🎀', '🍓', '🎧']

const CARD_COLORS = [
  { id: 'blush', label: 'Blush', hex: '#FFE8EE' },
  { id: 'butter', label: 'Butter', hex: '#FFF5D6' },
  { id: 'mint', label: 'Mint', hex: '#E5F5EC' },
  { id: 'lavender', label: 'Lavender', hex: '#F0E8FF' },
  { id: 'peach', label: 'Peach', hex: '#FFEBE0' },
  { id: 'sky', label: 'Sky', hex: '#E4F1FF' },
]

export default function TaskForm({ categories, onAddTask }) {
  const [title, setTitle] = useState('')
  const [note, setNote] = useState('')
  const [category, setCategory] = useState('Work')
  const [priority, setPriority] = useState('Medium')
  const [dueDate, setDueDate] = useState('')
  const [dueTime, setDueTime] = useState('')
  const [isDaily, setIsDaily] = useState(false)
  const [sticker, setSticker] = useState('✨')
  const [cardColor, setCardColor] = useState('blush')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!title.trim()) return

    onAddTask({
      title: title.trim(),
      note: note.trim(),
      category,
      priority,
      dueDate,
      dueTime,
      isDaily,
      sticker,
      cardColor,
    })

    setTitle('')
    setNote('')
    setPriority('Medium')
    setDueDate('')
    setDueTime('')
    setIsDaily(false)
  }

  return (
    <form className="task-form-card" onSubmit={handleSubmit}>
      <div className="form-main-row">
        <input
          type="text"
          className="form-input title-input"
          placeholder="Add a new task..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <button type="submit" className="add-task-btn">
          + Add Task
        </button>
      </div>

      <div className="form-meta-row">
        <input
          type="text"
          className="form-input note-input"
          placeholder="Description or note (optional)"
          value={note}
          onChange={(e) => setNote(e.target.value)}
        />

        <div className="form-selects">
          <select
            className="form-select"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            aria-label="Category"
          >
            {categories
              .filter((c) => c !== 'All')
              .map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
          </select>

          <select
            className="form-select"
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
            aria-label="Priority"
          >
            <option value="High">High Priority</option>
            <option value="Medium">Medium Priority</option>
            <option value="Low">Low Priority</option>
          </select>

          <input
            type="date"
            className="form-select date-input"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
            aria-label="Due date"
          />

          <input
            type="time"
            className="form-select time-input"
            value={dueTime}
            onChange={(e) => setDueTime(e.target.value)}
            aria-label="Reminder time"
          />

          <label className="daily-toggle">
            <input
              type="checkbox"
              checked={isDaily}
              onChange={(e) => setIsDaily(e.target.checked)}
            />
            <span>🔁 Daily</span>
          </label>
        </div>
      </div>

      <div className="form-extras-row">
        <div className="picker-group" aria-label="Choose sticker">
          <span className="picker-label">Sticker:</span>
          {STICKERS.map((s) => (
            <button
              key={s}
              type="button"
              className={`sticker-btn ${sticker === s ? 'active' : ''}`}
              onClick={() => setSticker(s)}
            >
              {s}
            </button>
          ))}
        </div>

        <div className="picker-group" aria-label="Choose card color">
          <span className="picker-label">Color:</span>
          {CARD_COLORS.map((c) => (
            <button
              key={c.id}
              type="button"
              className={`color-dot-btn ${cardColor === c.id ? 'active' : ''}`}
              style={{ backgroundColor: c.hex }}
              onClick={() => setCardColor(c.id)}
              title={c.label}
              aria-label={c.label}
            />
          ))}
        </div>
      </div>
    </form>
  )
}
