import { useState } from 'react'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const handleLogin = async (e) => {
    e.preventDefault()
    setError('')
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      })
      const data = await res.json()
      if (data.token) {
        sessionStorage.setItem('irion_token', data.token)
        sessionStorage.setItem('irion_user', JSON.stringify(data))
        window.location.href = '/'
      } else {
        setError(data.message || 'Login failed')
      }
    } catch {
      setError('Network error')
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center" style={{ backgroundColor: 'var(--bg-primary)' }}>
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <div className="text-3xl font-bold mb-1" style={{ color: 'var(--text-primary)' }}>⬡ Irion</div>
          <p className="text-sm" style={{ color: 'var(--text-muted)' }}>Retail Execution Engine</p>
        </div>
        <form onSubmit={handleLogin} className="rounded-xl p-6 border space-y-4" style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-color)' }}>
          <h2 className="text-lg font-semibold" style={{ color: 'var(--text-primary)' }}>Sign In</h2>
          {error && <div className="text-xs px-3 py-2 rounded" style={{ backgroundColor: '#FFF5F5', color: 'var(--accent-red)' }}>{error}</div>}
          <div>
            <label className="block text-xs font-medium mb-1" style={{ color: 'var(--text-secondary)' }}>Email</label>
            <input type="email" value={email} onChange={e => setEmail(e.target.value)} required
              className="w-full px-3 py-2 rounded-lg border text-sm" style={{ borderColor: 'var(--border-color)', backgroundColor: 'var(--bg-primary)', color: 'var(--text-primary)' }} />
          </div>
          <div>
            <label className="block text-xs font-medium mb-1" style={{ color: 'var(--text-secondary)' }}>Password</label>
            <input type="password" value={password} onChange={e => setPassword(e.target.value)} required
              className="w-full px-3 py-2 rounded-lg border text-sm" style={{ borderColor: 'var(--border-color)', backgroundColor: 'var(--bg-primary)', color: 'var(--text-primary)' }} />
          </div>
          <button type="submit" className="w-full py-2 rounded-lg text-sm font-semibold text-white" style={{ backgroundColor: 'var(--accent-blue)' }}>
            Sign In
          </button>
          <p className="text-xs text-center" style={{ color: 'var(--text-muted)' }}>admin@irion.io / admin123</p>
        </form>
      </div>
    </div>
  )
}
