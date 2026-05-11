import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts'

const fallback = [
  { name: 'Won', value: 72, color: 'var(--accent-teal)' },
  { name: 'Lost', value: 18, color: 'var(--accent-red)' },
  { name: 'Shared', value: 10, color: 'var(--accent-orange)' },
]

export default function BuyBoxChart({ data }) {
  const d = (data && data.length) ? data : fallback

  return (
    <div className="rounded-xl p-5 border" style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-color)', boxShadow: 'var(--shadow-sm)', minHeight: 400 }}>
      <h2 className="text-lg font-semibold mb-1" style={{ color: 'var(--text-primary)' }}>Buy Box Win Rate</h2>
      <p className="text-xs mb-4" style={{ color: 'var(--text-muted)' }}>Share of Buy Box across all SKUs</p>
      <div style={{ width: '100%', height: 240 }}>
        <ResponsiveContainer>
          <PieChart>
            <Pie data={d} cx="50%" cy="50%" innerRadius={55} outerRadius={90} paddingAngle={3} dataKey="value" stroke="var(--bg-card)" strokeWidth={2}>
              {d.map((e, i) => <Cell key={i} fill={e.color} />)}
            </Pie>
            <Tooltip contentStyle={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: '8px', color: 'var(--text-primary)', fontSize: '12px', boxShadow: 'var(--shadow-md)' }} formatter={(v, n) => [`${v}%`, n]} />
          </PieChart>
        </ResponsiveContainer>
      </div>
      <div className="flex justify-center gap-6 mt-2">
        {d.map((e, i) => (
          <div key={i} className="flex items-center gap-2 text-xs" style={{ color: 'var(--text-secondary)' }}>
            <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: e.color }} />
            {e.name} <span style={{ color: 'var(--text-primary)', fontWeight: 600 }}>{e.value}%</span>
          </div>
        ))}
      </div>
    </div>
  )
}
