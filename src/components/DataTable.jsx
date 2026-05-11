import { useState, useMemo } from 'react'

const defaultData = [
  { sku: 'ABC-001', name: 'Premium Widget Pro', category: 'Electronics', wos: 5.8, roas: 3.5, buyBox: 85, revenue: '$345K', stock: 'Healthy' },
  { sku: 'DEF-002', name: 'Budget Gadget Lite', category: 'Electronics', wos: 1.0, roas: 1.2, buyBox: 62, revenue: '$87K', stock: 'OOS Risk' },
  { sku: 'GHI-003', name: 'KitchenMaster 3000', category: 'Home & Kitchen', wos: 3.5, roas: 2.8, buyBox: 45, revenue: '$210K', stock: 'Monitor' },
  { sku: 'JKL-004', name: 'HealthBoost Daily', category: 'Health', wos: 6.2, roas: 4.1, buyBox: 91, revenue: '$156K', stock: 'Healthy' },
  { sku: 'MNO-005', name: 'BeautyGlow Serum', category: 'Beauty', wos: 2.1, roas: 3.0, buyBox: 78, revenue: '$198K', stock: 'Low' },
  { sku: 'PQR-006', name: 'SnackBox Variety', category: 'Grocery', wos: 4.3, roas: 2.5, buyBox: 70, revenue: '$92K', stock: 'Healthy' },
  { sku: 'STU-007', name: 'FitGear Band', category: 'Sports', wos: 0.8, roas: 1.8, buyBox: 52, revenue: '$64K', stock: 'OOS Risk' },
  { sku: 'VWX-008', name: 'CleanPro Mop', category: 'Home & Kitchen', wos: 7.0, roas: 3.9, buyBox: 88, revenue: '$112K', stock: 'Healthy' },
]

const stockBadge = {
  'Healthy': { bg: 'rgba(34, 197, 94, 0.15)', color: 'var(--accent-green)', border: 'rgba(34, 197, 94, 0.3)' },
  'Monitor': { bg: 'rgba(245, 158, 11, 0.15)', color: 'var(--accent-orange)', border: 'rgba(245, 158, 11, 0.3)' },
  'Low': { bg: 'rgba(245, 158, 11, 0.15)', color: 'var(--accent-orange)', border: 'rgba(245, 158, 11, 0.3)' },
  'OOS Risk': { bg: 'rgba(239, 68, 68, 0.15)', color: 'var(--accent-red)', border: 'rgba(239, 68, 68, 0.3)' },
}

export default function DataTable({ data = defaultData }) {
  const [sortKey, setSortKey] = useState('sku')
  const [sortDir, setSortDir] = useState('asc')
  const [search, setSearch] = useState('')
  const [filterCategory, setFilterCategory] = useState('All')

  const categories = useMemo(() => {
    const cats = new Set(data.map(d => d.category))
    return ['All', ...Array.from(cats).sort()]
  }, [data])

  const sorted = useMemo(() => {
    const filtered = data.filter(row => {
      const matchSearch = row.sku.toLowerCase().includes(search.toLowerCase()) ||
        row.name.toLowerCase().includes(search.toLowerCase())
      const matchCategory = filterCategory === 'All' || row.category === filterCategory
      return matchSearch && matchCategory
    })

    return [...filtered].sort((a, b) => {
      const aVal = a[sortKey]
      const bVal = b[sortKey]
      if (typeof aVal === 'number') return sortDir === 'asc' ? aVal - bVal : bVal - aVal
      if (typeof aVal === 'string' && aVal.startsWith('$')) {
        return sortDir === 'asc'
          ? parseFloat(aVal.replace(/[$,K]/g, '')) - parseFloat(bVal.replace(/[$,K]/g, ''))
          : parseFloat(bVal.replace(/[$,K]/g, '')) - parseFloat(aVal.replace(/[$,K]/g, ''))
      }
      return sortDir === 'asc' ? String(aVal).localeCompare(String(bVal)) : String(bVal).localeCompare(String(aVal))
    })
  }, [data, sortKey, sortDir, search, filterCategory])

  const handleSort = (key) => {
    if (sortKey === key) {
      setSortDir(sortDir === 'asc' ? 'desc' : 'asc')
    } else {
      setSortKey(key)
      setSortDir('asc')
    }
  }

  const SortIcon = ({ col }) => {
    if (sortKey !== col) return <span style={{ color: 'var(--border-color)' }}>⇅</span>
    return <span style={{ color: 'var(--accent-blue)' }}>{sortDir === 'asc' ? '↑' : '↓'}</span>
  }

  const columns = [
    { key: 'sku', label: 'SKU' },
    { key: 'name', label: 'Product Name' },
    { key: 'category', label: 'Category' },
    { key: 'wos', label: 'WOS' },
    { key: 'roas', label: 'ROAS' },
    { key: 'buyBox', label: 'Buy Box %' },
    { key: 'stock', label: 'Stock Status' },
  ]

  return (
    <div
      className="rounded-xl border overflow-hidden"
      style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-color)' }}
    >
      {/* Header + Filters */}
      <div className="px-5 py-4 border-b flex flex-wrap items-center gap-3 justify-between"
        style={{ borderColor: 'var(--border-color)' }}>
        <h2 className="text-lg font-semibold" style={{ color: 'var(--text-primary)' }}>SKU Performance</h2>
        <div className="flex items-center gap-3 flex-wrap">
          <input
            type="text"
            placeholder="Search SKU or name..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="text-xs px-3 py-1.5 rounded-lg border outline-none transition-colors"
            style={{
              backgroundColor: 'var(--bg-primary)',
              borderColor: 'var(--border-color)',
              color: 'var(--text-primary)',
            }}
          />
          <select
            value={filterCategory}
            onChange={e => setFilterCategory(e.target.value)}
            className="text-xs px-3 py-1.5 rounded-lg border outline-none cursor-pointer"
            style={{
              backgroundColor: 'var(--bg-primary)',
              borderColor: 'var(--border-color)',
              color: 'var(--text-primary)',
            }}
          >
            {categories.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr style={{ backgroundColor: 'var(--bg-primary)' }}>
              {columns.map(col => (
                <th
                  key={col.key}
                  onClick={() => handleSort(col.key)}
                  className="text-left px-4 py-3 text-xs font-semibold uppercase tracking-wider cursor-pointer select-none hover:opacity-80"
                  style={{ color: 'var(--text-muted)' }}
                >
                  <span className="flex items-center gap-1">
                    {col.label} <SortIcon col={col.key} />
                  </span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {sorted.map((row, i) => (
              <tr
                key={row.sku}
                className="transition-colors duration-150"
                style={{
                  backgroundColor: i % 2 === 0 ? 'var(--bg-card)' : 'var(--bg-primary)',
                  borderTop: `1px solid var(--border-color)`,
                }}
                onMouseEnter={e => e.currentTarget.style.backgroundColor = 'var(--bg-card-hover)'}
                onMouseLeave={e => e.currentTarget.style.backgroundColor = i % 2 === 0 ? 'var(--bg-card)' : 'var(--bg-primary)'}
              >
                <td className="px-4 py-3 font-mono text-xs font-medium" style={{ color: 'var(--accent-blue)' }}>{row.sku}</td>
                <td className="px-4 py-3" style={{ color: 'var(--text-primary)' }}>{row.name}</td>
                <td className="px-4 py-3 text-xs" style={{ color: 'var(--text-secondary)' }}>{row.category}</td>
                <td className="px-4 py-3 font-mono" style={{ color: row.wos < 2.0 ? 'var(--accent-red)' : 'var(--text-primary)' }}>
                  {row.wos}
                </td>
                <td className="px-4 py-3 font-mono" style={{ color: row.roas >= 3.0 ? 'var(--accent-green)' : 'var(--text-primary)' }}>
                  {row.roas}x
                </td>
                <td className="px-4 py-3" style={{ color: 'var(--text-primary)' }}>{row.buyBox}%</td>
                <td className="px-4 py-3">
                  <span
                    className="px-2 py-0.5 rounded text-xs font-semibold whitespace-nowrap"
                    style={{
                      backgroundColor: stockBadge[row.stock].bg,
                      color: stockBadge[row.stock].color,
                      border: `1px solid ${stockBadge[row.stock].border}`,
                    }}
                  >
                    {row.stock}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Footer */}
      <div className="px-5 py-3 border-t flex items-center justify-between text-xs"
        style={{ borderColor: 'var(--border-color)', color: 'var(--text-muted)' }}>
        <span>Showing {sorted.length} of {data.length} SKUs</span>
      </div>
    </div>
  )
}
