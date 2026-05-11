export default function ActionsPage() {
  return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <div
        className="rounded-2xl border p-10 text-center max-w-md w-full"
        style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-color)' }}
      >
        <div className="text-5xl mb-4 opacity-50">⚡</div>
        <h1 className="text-xl font-bold mb-2" style={{ color: 'var(--text-primary)' }}>
          Actions
        </h1>
        <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
          Action history and execution log
        </p>
      </div>
    </div>
  )
}
