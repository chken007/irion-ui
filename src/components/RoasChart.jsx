import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts'

const defaultData = [
  { category: 'Electronics', roas: 3.8 },
  { category: 'Home & Kitchen', roas: 2.9 },
  { category: 'Health', roas: 4.5 },
  { category: 'Beauty', roas: 3.1 },
  { category: 'Grocery', roas: 2.2 },
  { category: 'Sports', roas: 3.6 },
]

const targetROAS = 3.0

export default function RoasChart({ data }) {
  const d = (data && data.length) ? data : defaultData
  return (
    <div
      className="rounded-xl p-5 border"
      style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-color)', boxShadow: 'var(--shadow-sm)' }}
    >
      <h2 className="text-lg font-semibold mb-1" style={{ color: 'var(--text-primary)' }}>ROAS by Category</h2>
      <p className="text-xs mb-4" style={{ color: 'var(--text-muted)' }}>Target ROAS: {targetROAS}x</p>
      <div style={{ width: '100%', height: 300 }}>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={d} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" vertical={false} />
          <XAxis
            dataKey="category"
            tick={{ fill: 'var(--text-secondary)', fontSize: 11 }}
            axisLine={{ stroke: 'var(--border-color)' }}
            tickLine={false}
            angle={-30}
            textAnchor="end"
            height={60}
          />
          <YAxis
            tick={{ fill: 'var(--text-muted)', fontSize: 12 }}
            axisLine={false}
            tickLine={false}
            domain={[0, 'auto']}
            tickFormatter={(v) => `${v}x`}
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
            formatter={(value) => [`${value}x`, 'ROAS']}
          />
          <Bar dataKey="roas" radius={[4, 4, 0, 0]} barSize={36}>
            {d.map((entry, index) => (
              <Cell
                key={index}
                fill={entry.roas >= targetROAS ? 'var(--accent-teal)' : 'var(--accent-orange)'}
                fillOpacity={0.7}
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
      </div>
    </div>
  )
}
