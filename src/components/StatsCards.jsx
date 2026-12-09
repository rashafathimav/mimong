export default function StatsCards({ total, active, completed }) {
  const cards = [
    {
      label: 'Total Tasks',
      value: total,
      icon: '📊',
      tone: 'total',
    },
    {
      label: 'Active Tasks',
      value: active,
      icon: '⚡',
      tone: 'active',
    },
    {
      label: 'Completed Tasks',
      value: completed,
      icon: '✅',
      tone: 'completed',
    },
  ]

  return (
    <section className="stats-grid" aria-label="Task statistics">
      {cards.map((card) => (
        <div key={card.label} className={`stat-card stat-${card.tone}`}>
          <div className="stat-header">
            <span className="stat-label">{card.label}</span>
            <span className="stat-icon">{card.icon}</span>
          </div>
          <div className="stat-value">{card.value}</div>
        </div>
      ))}
    </section>
  )
}
