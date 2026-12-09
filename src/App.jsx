import { useState, useEffect } from 'react'
import Sidebar from './components/Sidebar'
import StatsCards from './components/StatsCards'
import TaskForm from './components/TaskForm'
import TaskList from './components/TaskList'
import './App.css'

const CATEGORIES = ['All', 'Work', 'Personal', 'Creative', 'Wellness', 'Shopping']

function playReminderChime() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext
    if (!AudioCtx) return
    const ctx = new AudioCtx()
    const now = ctx.currentTime
    ;[523.25, 659.25, 783.99].forEach((freq, idx) => {
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.type = 'sine'
      osc.frequency.setValueAtTime(freq, now + idx * 0.12)
      gain.gain.setValueAtTime(0.12, now + idx * 0.12)
      gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.12 + 0.35)
      osc.connect(gain)
      gain.connect(ctx.destination)
      osc.start(now + idx * 0.12)
      osc.stop(now + idx * 0.12 + 0.36)
    })
  } catch {
    // Ignore audio errors if blocked by browser autoplay policy
  }
}

const STARTER_TASKS = [
  {
    id: 1,
    title: 'Finalize Q4 project roadmap',
    note: 'Align milestones with engineering and design teams',
    category: 'Work',
    priority: 'High',
    dueDate: '2026-12-10',
    sticker: '💼',
    cardColor: 'blush',
    completed: false,
  },
  {
    id: 2,
    title: 'Review UI component accessibility',
    note: 'Check keyboard navigation and color contrast',
    category: 'Creative',
    priority: 'Medium',
    dueDate: '2026-12-12',
    sticker: '🌸',
    cardColor: 'lavender',
    completed: false,
  },
  {
    id: 3,
    title: 'Morning 30-minute run',
    note: 'Keep pace steady and hydrate',
    category: 'Wellness',
    priority: 'Low',
    dueDate: '2026-12-07',
    sticker: '💪',
    cardColor: 'mint',
    completed: true,
  },
]

function App() {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem('pinterest-todo-tasks')
    if (saved) {
      try {
        return JSON.parse(saved)
      } catch {
        return STARTER_TASKS
      }
    }
    return STARTER_TASKS
  })

  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem('todo-dark-mode') === 'true'
  })

  const [activeNav, setActiveNav] = useState('all')
  const [activeCategory, setActiveCategory] = useState('All')
  const [searchQuery, setSearchQuery] = useState('')
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [activeAlert, setActiveAlert] = useState(null)
  const [notifPermission, setNotifPermission] = useState(() => {
    return typeof Notification !== 'undefined' ? Notification.permission : 'denied'
  })

  useEffect(() => {
    localStorage.setItem('pinterest-todo-tasks', JSON.stringify(tasks))
  }, [tasks])

  useEffect(() => {
    localStorage.setItem('todo-dark-mode', String(darkMode))
  }, [darkMode])

  // Check for due reminders every 15 seconds
  useEffect(() => {
    const checkReminders = () => {
      const now = new Date()
      const todayStr = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`
      const currentTime = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`

      setTasks((prevTasks) => {
        let changed = false
        const updated = prevTasks.map((item) => {
          if (item.completed || !item.dueTime) return item
          if (item.lastNotifiedDate === todayStr) return item

          const isForToday = item.isDaily || !item.dueDate || item.dueDate === todayStr
          if (isForToday && item.dueTime === currentTime) {
            changed = true
            playReminderChime()
            setActiveAlert({
              id: item.id,
              title: item.title,
              note: item.note,
              isDaily: item.isDaily,
            })

            if (typeof Notification !== 'undefined' && Notification.permission === 'granted') {
              new Notification('⏰ Task Reminder', {
                body: item.title + (item.note ? ` — ${item.note}` : ''),
              })
            }

            return { ...item, lastNotifiedDate: todayStr }
          }
          return item
        })

        return changed ? updated : prevTasks
      })
    }

    checkReminders()
    const interval = setInterval(checkReminders, 15000)
    return () => clearInterval(interval)
  }, [])

  const requestNotifications = async () => {
    if (typeof Notification === 'undefined') return
    const result = await Notification.requestPermission()
    setNotifPermission(result)
  }

  const addTask = ({ title, note, category, priority, dueDate, dueTime, isDaily, sticker, cardColor }) => {
    const newTask = {
      id: Date.now(),
      title,
      note,
      category,
      priority,
      dueDate,
      dueTime,
      isDaily,
      sticker: sticker || '✨',
      cardColor: cardColor || 'blush',
      completed: false,
    }
    setTasks([newTask, ...tasks])
  }

  const toggleTask = (id) => {
    setTasks(
      tasks.map((item) =>
        item.id === id ? { ...item, completed: !item.completed } : item
      )
    )
  }

  const deleteTask = (id) => {
    setTasks(tasks.filter((item) => item.id !== id))
  }

  const totalTasks = tasks.length
  const completedTasks = tasks.filter((t) => t.completed).length
  const activeTasks = totalTasks - completedTasks

  const filteredTasks = tasks.filter((item) => {
    const matchesNav =
      activeNav === 'all' ||
      (activeNav === 'active' && !item.completed) ||
      (activeNav === 'completed' && item.completed)

    const matchesCategory =
      activeCategory === 'All' || item.category === activeCategory

    const query = searchQuery.toLowerCase()
    const matchesSearch =
      item.title.toLowerCase().includes(query) ||
      (item.note && item.note.toLowerCase().includes(query))

    return matchesNav && matchesCategory && matchesSearch
  })

  return (
    <div className={`dashboard-layout ${darkMode ? 'dark' : ''}`}>
      <Sidebar
        activeNav={activeNav}
        setActiveNav={setActiveNav}
        categories={CATEGORIES}
        activeCategory={activeCategory}
        setActiveCategory={setActiveCategory}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <div className="dashboard-main">
        <header className="dashboard-header">
          <div className="header-left">
            <button
              type="button"
              className="mobile-menu-btn"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open menu"
            >
              ☰
            </button>
            <div>
              <h1>Welcome back! ♡</h1>
              <p className="welcome-text">
                You&apos;ve got this! ✨ Keep going and make it happen ♡
              </p>
            </div>
          </div>

          <div className="header-right">
            <div className="date-pill">
              📅{' '}
              {new Date().toLocaleDateString('en-US', {
                weekday: 'short',
                month: 'short',
                day: 'numeric',
                year: 'numeric',
              })}{' '}
              ♡
            </div>
            {typeof Notification !== 'undefined' && (
              <button
                type="button"
                className={`notif-btn ${notifPermission === 'granted' ? 'enabled' : ''}`}
                onClick={requestNotifications}
                title="Browser reminder notifications"
              >
                {notifPermission === 'granted' ? '🔔 Alerts On' : '🔔 Enable Alerts'}
              </button>
            )}
            <div className="search-box">
              <span className="search-icon">🔍</span>
              <input
                type="text"
                className="search-input"
                placeholder="Search tasks..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>
        </header>

        {activeAlert && (
          <div className="reminder-alert" role="alert">
            <div className="reminder-alert-content">
              <span className="reminder-alert-icon">⏰</span>
              <div>
                <strong>Reminder: {activeAlert.title}</strong>
                {activeAlert.note && <p>{activeAlert.note}</p>}
              </div>
            </div>
            <button
              type="button"
              className="reminder-dismiss-btn"
              onClick={() => setActiveAlert(null)}
            >
              Dismiss
            </button>
          </div>
        )}

        <StatsCards
          total={totalTasks}
          active={activeTasks}
          completed={completedTasks}
        />

        <TaskForm categories={CATEGORIES} onAddTask={addTask} />

        <TaskList
          tasks={filteredTasks}
          onToggle={toggleTask}
          onDelete={deleteTask}
        />
      </div>
    </div>
  )
}

export default App
