export default function ScoreCard({ title, value, change, trend, subtitle }) {
  const isUp = trend === 'up'
  const isNeutral = trend === 'neutral'

  return (
    <div
      className="rounded-xl p-5 border transition-all duration-200 hover:shadow-lg hover:shadow-blue-900/10"
      style={{
        backgroundColor: 'var(--bg-card)',
        borderColor: 'var(--border-color)',
      }}
    >
      <div className="text-xs font-medium uppercase tracking-wider mb-2" style={{ color: 'var(--text-muted)' }}>
        {title}
      </div>
      <div className="text-3xl font-bold mb-1 tracking-tight" style={{ color: 'var(--text-primary)' }}>
        {value}
      </div>
      {subtitle && (
        <div className="text-xs mb-2" style={{ color: 'var(--text-muted)' }}>{subtitle}</div>
      )}
      <div className="flex items-center gap-1.5">
        <span
          className="text-sm font-medium"
          style={{
            color: isNeutral ? 'var(--text-muted)' : isUp ? 'var(--accent-green)' : 'var(--accent-red)',
          }}
        >
          {isNeutral ? '—' : isUp ? '↑' : '↓'} {change}
        </span>
        <span className="text-xs" style={{ color: 'var(--text-muted)' }}>vs last period</span>
      </div>
    </div>
  )
}
