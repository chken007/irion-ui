export default function KpiCard({ title, value, metric, color, tags = [], progress }) {
  return (
    <div
      className="rounded-xl p-4 border transition-all duration-200 hover:shadow-md"
      style={{
        backgroundColor: 'var(--bg-card)',
        borderColor: 'var(--border-color)',
        borderLeft: `3px solid ${color || 'var(--accent-blue)'}`,
        boxShadow: 'var(--shadow-sm)',
      }}
    >
      <div className="text-xs font-semibold uppercase tracking-wider mb-1" style={{ color: color || 'var(--accent-blue)' }}>
        {title}
      </div>
      <div className="text-xl font-bold mb-0.5" style={{ color: 'var(--text-primary)' }}>
        {value}
      </div>
      {metric && (
        <div className="text-xs mb-2" style={{ color: 'var(--text-muted)' }}>{metric}</div>
      )}

      {/* Tags */}
      {tags && tags.length > 0 && (
        <div className="flex flex-wrap gap-1 mb-2">
          {tags.map((tag, i) => (
            <span
              key={i}
              className="text-xs px-2 py-0.5 rounded-full"
              style={{
                backgroundColor: `${color}15`,
                color: color,
                border: `1px solid ${color}30`,
              }}
            >
              {tag}
            </span>
          ))}
        </div>
      )}

      {/* Progress bar */}
      {progress !== undefined && (
        <div className="mt-2">
          <div className="flex justify-between text-xs mb-1">
            <span style={{ color: 'var(--text-muted)' }}>Progress</span>
            <span style={{ color: 'var(--text-primary)', fontWeight: 600 }}>{progress}%</span>
          </div>
          <div className="w-full h-1.5 rounded-full overflow-hidden" style={{ backgroundColor: 'var(--bg-secondary)' }}>
            <div
              className="h-full rounded-full transition-all"
              style={{
                width: `${progress}%`,
                backgroundColor: progress >= 80 ? 'var(--accent-green)' : progress >= 50 ? 'var(--accent-orange)' : 'var(--accent-red)',
              }}
            />
          </div>
        </div>
      )}
    </div>
  )
}
