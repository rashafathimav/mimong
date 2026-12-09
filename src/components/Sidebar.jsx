export default function Sidebar({
  activeNav,
  setActiveNav,
  categories,
  activeCategory,
  setActiveCategory,
  darkMode,
  setDarkMode,
  isOpen,
  onClose,
}) {
  const navItems = [
    { id: 'all', label: 'All Tasks', icon: '📋' },
    { id: 'active', label: 'Active', icon: '⏳' },
    { id: 'completed', label: 'Completed', icon: '✅' },
  ]

  return (
    <>
      {isOpen && <div className="sidebar-backdrop" onClick={onClose} />}
      <aside className={`sidebar ${isOpen ? 'open' : ''}`}>
        <div className="sidebar-header">
          <div className="logo-card">
            <div className="logo">
              <span className="logo-text">Mimong ♡</span>
            </div>
            <span className="logo-sub">Plan • Focus • Glow ♡</span>
          </div>
          <button
            className="mobile-close-btn"
            onClick={onClose}
            aria-label="Close sidebar"
          >
            ✕
          </button>
        </div>

        <nav className="sidebar-nav">
          <div className="nav-section-label">Overview</div>
          {navItems.map((item) => (
            <button
              key={item.id}
              className={`nav-item ${activeNav === item.id ? 'active' : ''}`}
              onClick={() => {
                setActiveNav(item.id)
                onClose()
              }}
            >
              <span className="nav-icon">{item.icon}</span>
              <span className="nav-label">{item.label}</span>
              {activeNav === item.id && <span className="nav-heart">♡</span>}
            </button>
          ))}

          <div className="nav-section-label">— Categories —</div>
          {categories.map((cat) => (
            <button
              key={cat}
              className={`nav-item ${activeCategory === cat ? 'active' : ''}`}
              onClick={() => {
                setActiveCategory(cat)
                onClose()
              }}
            >
              <span className="nav-dot" />
              <span>{cat}</span>
            </button>
          ))}
        </nav>

        <div className="sidebar-footer">
          <button
            className="theme-toggle-btn"
            onClick={() => setDarkMode(!darkMode)}
          >
            <span>{darkMode ? '☀️' : '🌙'}</span>
            <span>{darkMode ? 'Light Mode' : 'Dark Mode'}</span>
          </button>
        </div>
      </aside>
    </>
  )
}
