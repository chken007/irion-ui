import { AreaChart, Area, ResponsiveContainer } from 'recharts'
import { TrendingUp, TrendingDown, Minus } from 'lucide-react'

const sparklineData = Array.from({ length: 20 }, (_, i) => ({
  v: 20 + Math.sin(i * 0.5) * 10 + Math.random() * 15,
}))

export default function SparklineCard({
  title,
  value,
  change,
  changePct,
  trend = 'up',
  accentColor,
  subtitle,
  data = sparklineData,
}) {
  const TrendIcon = trend === 'up' ? TrendingUp : trend === 'down' ? TrendingDown : Minus
  const trendColor = trend === 'up' ? 'var(--accent-green)' : trend === 'down' ? 'var(--accent-red)' : 'var(--text-muted)'
  const sparkColor = accentColor || (trend === 'up' ? 'var(--accent-green)' : trend === 'down' ? 'var(--accent-red)' : 'var(--accent-blue)')

  return (
    <div
      className="rounded-xl p-5 border transition-all duration-200 hover:shadow-lg cursor-pointer"
      style={{
        backgroundColor: 'var(--bg-card)',
        borderColor: 'var(--border-color)',
        boxShadow: 'var(--shadow-sm)',
      }}
    >
      <div className="text-xs font-medium uppercase tracking-wider mb-2" style={{ color: 'var(--text-muted)' }}>
        {title}
      </div>

      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <div className="text-2xl font-bold tracking-tight mb-0.5" style={{ color: 'var(--text-primary)' }}>
            {value}
          </div>
          {subtitle && (
            <div className="text-xs" style={{ color: 'var(--text-muted)' }}>{subtitle}</div>
          )}
          <div className="flex items-center gap-1 mt-1.5">
            <TrendIcon size={14} color={trendColor} />
            <span className="text-sm font-medium" style={{ color: trendColor }}>
              {change || changePct}
            </span>
            <span className="text-xs" style={{ color: 'var(--text-muted)' }}>vs last period</span>
          </div>
        </div>

        {/* Sparkline */}
        <div style={{ width: 80, height: 40 }}>
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data}>
              <defs>
                <linearGradient id={`spark-${title}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={sparkColor} stopOpacity={0.3} />
                  <stop offset="100%" stopColor={sparkColor} stopOpacity={0} />
                </linearGradient>
              </defs>
              <Area
                type="monotone"
                dataKey="v"
                stroke={sparkColor}
                strokeWidth={1.5}
                fill={`url(#spark-${title})`}
                dot={false}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  )
}
