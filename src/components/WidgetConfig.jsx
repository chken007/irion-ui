import { useState } from 'react'
import { ChevronDown, ChevronRight, SlidersHorizontal, Eye, EyeOff } from 'lucide-react'

const widgetSections = [
  {
    title: 'Performance Metrics',
    widgets: [
      { id: 'scorecards', label: 'Score Cards', defaultOn: true },
      { id: 'sparklines', label: 'Sparkline Cards', defaultOn: true },
      { id: 'spotlight', label: 'AI Spotlight', defaultOn: true },
    ],
  },
  {
    title: 'Charts & Graphs',
    widgets: [
      { id: 'wos', label: 'WOS Chart', defaultOn: true },
      { id: 'roas', label: 'ROAS Chart', defaultOn: true },
      { id: 'buybox', label: 'Buy Box Pie', defaultOn: true },
    ],
  },
  {
    title: 'Data',
    widgets: [
      { id: 'actions', label: 'Recommended Actions', defaultOn: true },
      { id: 'table', label: 'SKU Data Table', defaultOn: true },
    ],
  },
]

export default function WidgetConfig({ visible, onToggle }) {
  const [expanded, setExpanded] = useState({ 'Performance Metrics': true, 'Charts & Graphs': true, Data: true })
  const [toggles, setToggles] = useState(() => {
    const init = {}
    widgetSections.forEach(s => s.widgets.forEach(w => { init[w.id] = w.defaultOn }))
    return init
  })

  const handleToggle = (id) => {
    const next = { ...toggles, [id]: !toggles[id] }
    setToggles(next)
    if (onToggle) onToggle(id, next[id])
  }

  const toggleSection = (title) => {
    setExpanded(prev => ({ ...prev, [title]: !prev[title] }))
  }

  return (
    <div
      className="rounded-xl border overflow-hidden"
      style={{
        backgroundColor: 'var(--bg-card)',
        borderColor: 'var(--border-color)',
        boxShadow: 'var(--shadow-sm)',
      }}
    >
      {/* Header */}
      <div className="px-4 py-3 border-b flex items-center gap-2" style={{ borderColor: 'var(--border-color)' }}>
        <SlidersHorizontal size={16} style={{ color: 'var(--text-secondary)' }} />
        <span className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>Widget Configuration</span>
      </div>

      {/* Sections */}
      <div className="p-2">
        {widgetSections.map(section => (
          <div key={section.title} className="mb-1">
            <button
              onClick={() => toggleSection(section.title)}
              className="w-full flex items-center gap-1.5 px-2 py-2 rounded-lg text-xs font-semibold uppercase tracking-wider transition-colors hover:bg-gray-50"
              style={{ color: 'var(--text-muted)' }}
            >
              {expanded[section.title] ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
              {section.title}
            </button>

            {expanded[section.title] && (
              <div className="space-y-0.5 pl-2">
                {section.widgets.map(w => (
                  <button
                    key={w.id}
                    onClick={() => handleToggle(w.id)}
                    className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-colors hover:bg-gray-50"
                    style={{ color: toggles[w.id] ? 'var(--text-primary)' : 'var(--text-muted)' }}
                  >
                    {toggles[w.id] ? <Eye size={15} /> : <EyeOff size={15} />}
                    {w.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
