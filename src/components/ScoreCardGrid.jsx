import ScoreCard from './ScoreCard'

const defaultCards = [
  { title: 'Overall Health', value: '67%', change: '2.3%', trend: 'up' },
  { title: 'Inventory (WOS)', value: '3.2', change: '0.5', trend: 'down', subtitle: 'Target: ≥ 4.0' },
  { title: 'Ad Efficiency', value: '3.8x', change: '0.3x', trend: 'up', subtitle: 'ROAS' },
  { title: 'Buy Box Win Rate', value: '72%', change: '4.1%', trend: 'up' },
  { title: 'Revenue', value: '$1.2M', change: '8.5%', trend: 'up', subtitle: 'Last 30 days' },
]

export default function ScoreCardGrid({ cards = defaultCards }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
      {cards.map((card, i) => (
        <ScoreCard key={i} {...card} />
      ))}
    </div>
  )
}
