import { Brain } from 'lucide-react'

const severityColors = {
  critical: 'var(--accent-red)',
  warning: 'var(--accent-orange)',
  info: 'var(--accent-blue)',
  success: 'var(--accent-green)',
}

const severityLabels = {
  critical: 'CRITICAL',
  warning: 'WARNING',
  info: 'INFO',
  success: 'SUCCESS',
}

const defaultInsights = [
  {
    title: 'DEF-002 at OOS risk',
    description: 'WOS dropped to 1.0 — pause ads immediately to avoid wasting $2,400/month on out-of-stock SKU.',
    severity: 'critical',
  },
  {
    title: 'GHI-003 lost Buy Box',
    description: 'Competitor pricing $3.50 below yours — consider price adjustment to regain Buy Box share.',
    severity: 'warning',
  },
  {
    title: 'ABC-001 performing well',
    description: 'WOS at 5.8, ROAS 3.5x — healthy inventory and ad efficiency. No action needed.',
    severity: 'info',
  },
  {
    title: 'JKL-004 ROAS improved 22%',
    description: 'Ad optimization drove ROAS from 2.1x to 2.6x in the last 7 days. Consider scaling budget.',
    severity: 'success',
  },
]

export default function Spotlight({ insights = defaultInsights }) {
  return (
    <div
      className="rounded-xl p-5 border"
      style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-color)', boxShadow: 'var(--shadow-sm)' }}
    >
      <div className="flex items-center gap-2 mb-4">
        <Brain size={20} style={{ color: 'var(--accent-purple)' }} />
        <h2 className="text-lg font-semibold" style={{ color: 'var(--text-primary)' }}>AI Spotlight</h2>
        <span className="text-xs px-2 py-0.5 rounded-full ml-auto"
          style={{ backgroundColor: 'rgba(124, 58, 237, 0.1)', color: 'var(--accent-purple)', border: '1px solid rgba(124, 58, 237, 0.2)' }}>
          AllyAI
        </span>
      </div>
      <div className="space-y-3">
        {insights.map((item, i) => (
          <div
            key={i}
            className="rounded-lg p-3.5 transition-colors duration-150"
            style={{
              borderLeft: `3px solid ${severityColors[item.severity]}`,
              backgroundColor: 'var(--bg-primary)',
            }}
          >
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xs font-bold tracking-wider px-1.5 py-0.5 rounded"
                style={{
                  backgroundColor: `${severityColors[item.severity]}15`,
                  color: severityColors[item.severity],
                }}
              >
                {severityLabels[item.severity]}
              </span>
              <span className="font-medium text-sm" style={{ color: 'var(--text-primary)' }}>
                {item.title}
              </span>
            </div>
            <p className="text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}
