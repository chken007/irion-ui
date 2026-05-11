import { useState, useEffect, useMemo } from 'react'
import { TrendingUp, TrendingDown, AlertTriangle, Lightbulb, Zap } from 'lucide-react'
import SparklineCard from '../components/SparklineCard'
import KpiCard from '../components/KpiCard'
import WidgetConfig from '../components/WidgetConfig'
import Spotlight from '../components/Spotlight'
import ActionPanel from '../components/ActionPanel'
import WosChart from '../components/WosChart'
import RoasChart from '../components/RoasChart'
import BuyBoxChart from '../components/BuyBoxChart'
import DataTable from '../components/DataTable'
import ErrorBoundary from '../components/ErrorBoundary'

function apiFetch(path) {
  const token = sessionStorage.getItem('irion_token')
  const headers = token ? { 'Authorization': `Bearer ${token}` } : {}
  return fetch(path, { headers })
    .then(r => {
      if (!r.ok) throw new Error(`HTTP ${r.status}`)
      return r.json()
    })
    .catch(() => null)
}

const sparkData = {
  up: Array.from({ length: 20 }, (_, i) => ({ v: 50 + i * 1.5 + Math.sin(i * 0.8) * 8 + Math.random() * 5 })),
  down: Array.from({ length: 20 }, (_, i) => ({ v: 80 - i * 2.2 + Math.cos(i * 0.6) * 10 + Math.random() * 6 })),
  flat: Array.from({ length: 20 }, (_, i) => ({ v: 60 + Math.sin(i * 0.4) * 4 + Math.random() * 4 })),
}

function timeAgo(date) {
  if (!date) return '...'
  const s = Math.round((Date.now() - date.getTime()) / 1000)
  if (s < 10) return 'just now'
  if (s < 60) return `${s}s ago`
  if (s < 3600) return `${Math.round(s / 60)}m ago`
  return `${Math.round(s / 3600)}h ago`
}

export default function Dashboard() {
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [scorecards, setScorecards] = useState(null)
  const [insights, setInsights] = useState(null)
  const [actions, setActions] = useState(null)
  const [wosData, setWosData] = useState(null)
  const [roasData, setRoasData] = useState(null)
  const [buyboxData, setBuyboxData] = useState(null)
  const [tableData, setTableData] = useState(null)
  const [lastSync, setLastSync] = useState(null)
  const [retailerKey, setRetailerKey] = useState(0)
  const [widgetVisibility, setWidgetVisibility] = useState({
    scorecards: true, sparklines: true, spotlight: true,
    wos: true, roas: true, buybox: true, actions: true, table: true,
  })

  // Listen for retailer changes from Sidebar
  useEffect(() => {
    const handler = () => {
      setRetailerKey(k => k + 1)
      setLoading(true)
      setError(null)
    }
    window.addEventListener('retailer-changed', handler)
    return () => window.removeEventListener('retailer-changed', handler)
  }, [])

  useEffect(() => {
    let cancelled = false
    let timer
    async function load() {
      try {
        const retailer = JSON.parse(sessionStorage.getItem('irion_retailer') || '{}')
        const rid = retailer.id ? `?retailerId=${retailer.id}` : ''
        const [wos, roas, buybox, recs] = await Promise.all([
          apiFetch(`/api/v1/analytics/wos${rid}`),
          apiFetch(`/api/v1/analytics/roas${rid}`),
          apiFetch(`/api/v1/analytics/buybox${rid}`),
          apiFetch(`/api/v1/actions/recommendations`),
        ])
        if (cancelled) return
        if (!wos || !Array.isArray(wos)) throw new Error('API offline')

        setWosData((wos || []).map(m => ({ sku: m.skuId, wos: m.wos })))
        setRoasData((roas || []).map(m => ({ category: m.category || 'Unknown', roas: m.roas ? Number(m.roas.toFixed(1)) : 0 })))
        setBuyboxData([
          { name: 'Won', value: Math.round(buybox.filter(m => m.buyBoxStatus === 'WON').length * 100 / buybox.length), color: 'var(--accent-teal)' },
          { name: 'Lost', value: Math.round(buybox.filter(m => m.buyBoxStatus === 'LOST').length * 100 / buybox.length), color: 'var(--accent-red)' },
          { name: 'Shared', value: Math.round(buybox.filter(m => m.buyBoxStatus === 'SHARED').length * 100 / buybox.length), color: 'var(--accent-orange)' },
        ])

        setTableData(wos.map(m => {
          const r = roas.find(rr => rr.skuId === m.skuId)
          const b = buybox.find(bb => bb.skuId === m.skuId)
          return {
            sku: m.skuId,
            name: m.productName || r?.productName || '\u2014',
            category: m.category || r?.category || b?.category || '\u2014',
            wos: m.wos != null && m.wos < 999 ? Number(m.wos.toFixed(2)) : '—',
            roas: r?.roas != null ? Number(r.roas.toFixed(1)) : 0,
            buyBox: b?.buyBoxWinRate != null ? Math.round(b.buyBoxWinRate) : 0,
            stock: m.wos < 1.5 ? 'OOS Risk' : m.wos < 3 ? 'Low' : 'Healthy',
          }
        }))

        const avgWosItems = wos.filter(m => m.wos < 999)
        const avgWos = avgWosItems.length ? avgWosItems.reduce((s, m) => s + m.wos, 0) / avgWosItems.length : 0
        const risky = wos.filter(m => m.wos < 2).length
        const activeAds = roas.filter(m => m.roas != null)
        const avgRoas = activeAds.length ? activeAds.reduce((s, m) => s + (m.roas || 0), 0) / activeAds.length : 0
        const avgBB = buybox.reduce((s, m) => s + m.buyBoxWinRate, 0) / buybox.length

        setScorecards([
          { title: 'Overall Health', value: `${Math.max(0, Math.round((1 - risky/wos.length) * 100))}%`, trend: risky < wos.length * 0.1 ? 'up' : 'down', accentColor: risky < wos.length * 0.1 ? 'var(--accent-teal)' : 'var(--accent-red)', subtitle: `${risky} at risk` },
          { title: 'Avg Inventory (WOS)', value: (avgWos < 0.01 ? '<0.01' : avgWos.toFixed(2)) + 'w', trend: avgWos < 2 ? 'down' : 'up', accentColor: avgWos < 2 ? 'var(--accent-red)' : 'var(--accent-green)', subtitle: `${risky} below 2w` },
          { title: 'Ad Efficiency (ROAS)', value: avgRoas.toFixed(1) + 'x', trend: avgRoas > 2 ? 'up' : 'down', accentColor: avgRoas > 2 ? 'var(--accent-blue)' : 'var(--accent-red)', subtitle: `${activeAds.length} active campaigns` },
          { title: 'Buy Box Win Rate', value: Math.round(avgBB) + '%', trend: avgBB > 50 ? 'up' : 'down', accentColor: avgBB > 50 ? 'var(--accent-purple)' : 'var(--accent-red)', subtitle: `${buybox.filter(m => m.buyBoxStatus === 'WON').length} winning SKUs` },
        ])

        const items = []
        const critical = wos.filter(m => m.wos < 1.5)
        const warn = wos.filter(m => m.wos >= 1.5 && m.wos < 3)
        const lost = buybox.filter(m => m.buyBoxStatus === 'LOST')
        const noAd = roas.filter(m => m.roas == null)
        if (critical.length) items.push({ title: `${critical.map(m => m.skuId).join(', ')} at OOS risk`, description: `WOS below 1.5 \u2014 pause ads to avoid wasted spend. Stock won't last 2 weeks at current velocity.`, severity: 'critical' })
        if (lost.length) items.push({ title: `${lost.map(m => m.skuId).join(', ')} lost Buy Box`, description: 'Competitors winning. Check pricing and consider adjustments.', severity: 'warning' })
        if (warn.length) items.push({ title: `${warn.length} SKUs with low inventory`, description: `WOS 1.5\u20133: ${warn.map(m => m.skuId).join(', ')}. Plan reorder to avoid stockout.`, severity: 'warning' })
        if (noAd.length) items.push({ title: `${noAd.length} SKUs with no ads`, description: `${noAd.map(m => m.skuId).join(', ')} not running campaigns. Launch Sponsored Products.`, severity: 'info' })
        setInsights(items)

        setActions((recs || []).map((a, i) => ({
          type: a.actionType || a.type || 'UNKNOWN',
          skuId: a.productId || a.skuId || '?',
          reason: a.reason || '',
          priority: i + 1,
        })))

        setLoading(false)
        setLastSync(new Date())
        // Poll every 30 seconds
        if (!cancelled) timer = setTimeout(load, 30000)
      } catch (e) {
        if (!cancelled) { setError(e.message); setLoading(false); timer = setTimeout(load, 30000) }
      }
    }
    load()
    return () => { cancelled = true; clearTimeout(timer) }
  }, [retailerKey])

  // Update timeAgo display every 10s
  useEffect(() => {
    const i = setInterval(() => {
      if (lastSync) setLastSync(new Date(lastSync))
    }, 10000)
    return () => clearInterval(i)
  }, [lastSync])

  const handleWidgetToggle = (id, visible) => {
    setWidgetVisibility(prev => ({ ...prev, [id]: visible }))
  }

  return (
    <div className="space-y-6">
      {/* Status bar */}
      {loading && (
        <div className="flex items-center gap-2 text-sm px-4 py-2 rounded-lg" style={{ backgroundColor: 'var(--bg-card)', color: 'var(--accent-blue)', boxShadow: 'var(--shadow-sm)' }}>
          <div className="w-3 h-3 rounded-full border-2 border-blue-500 border-t-transparent animate-spin" />
          Loading dashboard data...
        </div>
      )}
      {error && (
        <div className="flex items-center gap-2 text-sm px-4 py-2 rounded-lg" style={{ backgroundColor: '#FFF5F5', color: 'var(--accent-red)', border: '1px solid #FECACA' }}>
          <AlertTriangle size={16} />
          API Error: {error} \u2014 showing fallback data
        </div>
      )}

      {/* Dual-column layout */}
      <div className="flex gap-6">
        {/* Left: Widget Configuration Panel */}
        <div className="w-72 flex-shrink-0 hidden xl:block">
          <div className="sticky top-20 space-y-4">
            <WidgetConfig onToggle={handleWidgetToggle} />

            {/* Quick Stats */}
            <div className="rounded-xl p-4 border" style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-color)', boxShadow: 'var(--shadow-sm)' }}>
              <div className="flex items-center gap-2 mb-3">
                <Lightbulb size={16} style={{ color: 'var(--accent-orange)' }} />
                <span className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>Quick Stats</span>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-xs">
                  <span style={{ color: 'var(--text-muted)' }}>Last sync</span>
                  <span style={{ color: 'var(--accent-green)', fontWeight: 600 }}>{timeAgo(lastSync)}</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span style={{ color: 'var(--text-muted)' }}>SKUs tracked</span>
                  <span style={{ color: 'var(--text-primary)', fontWeight: 600 }}>{wosData ? wosData.length : '...'}</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span style={{ color: 'var(--text-muted)' }}>Active campaigns</span>
                  <span style={{ color: 'var(--text-primary)', fontWeight: 600 }}>{roasData ? roasData.length : '...'}</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span style={{ color: 'var(--text-muted)' }}>Data freshness</span>
                  <span style={{ color: 'var(--accent-teal)', fontWeight: 600 }}>Real-time</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Data Display */}
        <div className="flex-1 min-w-0 space-y-6">
          {/* Sparkline Cards Row */}
          {widgetVisibility.sparklines && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {(scorecards || [
                { title: 'Overall Health', value: '67%', change: '+2.3%', trend: 'up', accentColor: 'var(--accent-teal)', subtitle: '3 at risk' },
                { title: 'Avg Inventory (WOS)', value: '3.2w', change: '-0.5w', trend: 'down', accentColor: 'var(--accent-red)', subtitle: '2 critical' },
                { title: 'Ad Efficiency (ROAS)', value: '3.8x', change: '+0.3x', trend: 'up', accentColor: 'var(--accent-blue)', subtitle: '12 active' },
                { title: 'Buy Box Win Rate', value: '72%', change: '+4.1%', trend: 'up', accentColor: 'var(--accent-purple)', subtitle: '6 winning' },
              ]).map((card, i) => (
                <SparklineCard
                  key={i}
                  {...card}
                  data={card.trend === 'up' ? sparkData.up : card.trend === 'down' ? sparkData.down : sparkData.flat}
                />
              ))}
            </div>
          )}

          {/* AI Spotlight + Buy Box Pie */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {widgetVisibility.spotlight && (
              <div className="lg:col-span-2">
                <Spotlight insights={insights || undefined} />
              </div>
            )}
            {widgetVisibility.buybox && (
              <div>
                <ErrorBoundary><BuyBoxChart data={buyboxData} /></ErrorBoundary>
              </div>
            )}
          </div>

          {/* Actions Panel */}
          {widgetVisibility.actions && (
            <ActionPanel actions={actions || undefined} />
          )}

          {/* Charts Row */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {widgetVisibility.wos && (
              <div className="min-w-0"><ErrorBoundary><WosChart data={wosData || undefined} /></ErrorBoundary></div>
            )}
            {widgetVisibility.roas && (
              <div className="min-w-0"><ErrorBoundary><RoasChart data={roasData || undefined} /></ErrorBoundary></div>
            )}
          </div>

          {/* SKU Data Table */}
          {widgetVisibility.table && (
            <DataTable data={tableData || undefined} />
          )}
        </div>
      </div>
    </div>
  )
}
