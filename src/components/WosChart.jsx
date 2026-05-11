import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine, Cell } from 'recharts'

const defaultData = [
  { sku: 'ABC-001', wos: 5.8 },
  { sku: 'DEF-002', wos: 1.0 },
  { sku: 'GHI-003', wos: 3.5 },
  { sku: 'JKL-004', wos: 6.2 },
  { sku: 'MNO-005', wos: 2.1 },
  { sku: 'PQR-006', wos: 4.3 },
  { sku: 'STU-007', wos: 0.8 },
  { sku: 'VWX-008', wos: 7.0 },
]

const WOS_THRESHOLD = 2.0

export default function WosChart({ data }) {
  const d = data && data.length ? data : defaultData
  return (
    <div
      className="rounded-xl p-5 border"
      style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-color)', boxShadow: 'var(--shadow-sm)' }}
    >
      <h2 className="text-lg font-semibold mb-1" style={{ color: 'var(--text-primary)' }}>Weeks of Supply (WOS)</h2>
      <p className="text-xs mb-4" style={{ color: 'var(--text-muted)' }}>By SKU — threshold at {WOS_THRESHOLD} weeks</p>
      <div style={{ width: '100%', height: 300 }}>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={d} layout="vertical" margin={{ top: 5, right: 20, left: 40, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" horizontal={false} />
          <XAxis
            type="number"
            tick={{ fill: 'var(--text-muted)', fontSize: 12 }}
            axisLine={{ stroke: 'var(--border-color)' }}
            tickLine={false}
          />
          <YAxis
            type="category"
            dataKey="sku"
            tick={{ fill: 'var(--text-secondary)', fontSize: 12 }}
            axisLine={false}
            tickLine={false}
            width={60}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: 'var(--bg-card)',
              border: '1px solid var(--border-color)',
              borderRadius: '8px',
              color: 'var(--text-primary)',
              fontSize: '12px',
              boxShadow: 'var(--shadow-md)',
            }}
            formatter={(value) => [`${value} weeks`, 'WOS']}
          />
          <ReferenceLine
            x={WOS_THRESHOLD}
            stroke="var(--accent-red)"
            strokeDasharray="4 4"
            strokeWidth={2}
            label={{ value: 'OOS Risk', position: 'top', fill: 'var(--accent-red)', fontSize: 10 }}
          />
          <Bar dataKey="wos" radius={[0, 4, 4, 0]} barSize={16}>
            {d.map((entry, index) => (
              <Cell
                key={index}
                fill={entry.wos < WOS_THRESHOLD ? 'var(--accent-red)' : 'var(--accent-teal)'}
                fillOpacity={entry.wos < WOS_THRESHOLD ? 0.8 : 0.6}
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
      </div>
    </div>
  )
}
