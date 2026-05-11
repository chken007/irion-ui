import { Zap } from 'lucide-react'

const typeStyles = {
  PAUSE_AD: { bg: 'rgba(240, 160, 48, 0.1)', color: 'var(--accent-orange)', border: 'rgba(240, 160, 48, 0.3)' },
  PRICE_ALERT: { bg: 'rgba(220, 53, 69, 0.1)', color: 'var(--accent-red)', border: 'rgba(220, 53, 69, 0.3)' },
  RESUME_AD: { bg: 'rgba(40, 167, 69, 0.1)', color: 'var(--accent-green)', border: 'rgba(40, 167, 69, 0.3)' },
  BID_ADJUST: { bg: 'rgba(0, 123, 255, 0.1)', color: 'var(--accent-blue)', border: 'rgba(0, 123, 255, 0.3)' },
}

const defaultActions = [
  { type: 'PAUSE_AD', skuId: 'DEF-002', reason: 'WOS at 1.0 — OOS risk. Halt spend to avoid $2,400/mo waste.', priority: 1 },
  { type: 'PRICE_ALERT', skuId: 'GHI-003', reason: 'Competitor $3.50 lower. Buy Box lost. Adjust price by -$2.00.', priority: 2 },
  { type: 'BID_ADJUST', skuId: 'ABC-001', reason: 'ROAS 3.5x — reduce bids by 15% to improve margin without losing volume.', priority: 3 },
  { type: 'RESUME_AD', skuId: 'JKL-004', reason: 'Inventory restocked to WOS 6.2. Resume paused campaigns to regain rank.', priority: 4 },
]

export default function ActionPanel({ actions = defaultActions }) {
  const sorted = [...actions].sort((a, b) => a.priority - b.priority)

  return (
    <div
      className="rounded-xl p-5 border"
      style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-color)', boxShadow: 'var(--shadow-sm)' }}
    >
      <div className="flex items-center gap-2 mb-4">
        <Zap size={20} style={{ color: 'var(--accent-orange)' }} />
        <h2 className="text-lg font-semibold" style={{ color: 'var(--text-primary)' }}>Recommended Actions</h2>
        <span className="text-xs ml-auto px-2 py-0.5 rounded-full font-medium"
          style={{ backgroundColor: 'rgba(220, 53, 69, 0.1)', color: 'var(--accent-red)' }}>
          {sorted.length} pending
        </span>
      </div>
      <div className="space-y-2">
        {sorted.map((action, i) => {
          const style = typeStyles[action.type] || typeStyles.BID_ADJUST
          return (
            <div
              key={i}
              className="flex items-center gap-3 p-3 rounded-lg transition-colors duration-150 cursor-pointer"
              style={{ backgroundColor: 'var(--bg-primary)' }}
              onMouseEnter={e => e.currentTarget.style.backgroundColor = 'var(--bg-card-hover)'}
              onMouseLeave={e => e.currentTarget.style.backgroundColor = 'var(--bg-primary)'}
            >
              <span className="text-xs w-5 text-center font-mono" style={{ color: 'var(--text-muted)' }}>
                {i + 1}
              </span>
              <span
                className="px-2 py-0.5 rounded text-xs font-semibold tracking-wider flex-shrink-0"
                style={{
                  backgroundColor: style.bg,
                  color: style.color,
                  border: `1px solid ${style.border}`,
                }}
              >
                {action.type.replace('_', ' ')}
              </span>
              <span className="text-sm font-medium flex-shrink-0" style={{ color: 'var(--text-primary)' }}>
                {action.skuId}
              </span>
              <span className="text-xs flex-1 text-right truncate" style={{ color: 'var(--text-muted)' }}>
                {action.reason}
              </span>
            </div>
          )
        })}
      </div>
    </div>
  )
}
