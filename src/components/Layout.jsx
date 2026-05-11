import { Outlet, useLocation } from 'react-router-dom'
import { ChevronRight, Calendar, Bell } from 'lucide-react'
import Sidebar from './Sidebar'

const breadcrumbMap = {
  '/': 'Dashboard',
  '/analytics': 'Analytics',
  '/actions': 'Actions',
  '/ingestion': 'Ingestion',
  '/settings': 'Settings',
}

export default function Layout() {
  const location = useLocation()
  const pageTitle = breadcrumbMap[location.pathname] || 'Dashboard'

  return (
    <div className="flex min-h-screen" style={{ backgroundColor: 'var(--bg-primary)' }}>
      <Sidebar />
      <main className="flex-1 overflow-x-hidden flex flex-col">
        {/* Top header bar */}
        <header
          className="sticky top-0 z-10 flex items-center justify-between px-6 py-3 border-b"
          style={{
            backgroundColor: 'var(--bg-card)',
            borderColor: 'var(--border-color)',
            boxShadow: 'var(--shadow-sm)',
          }}
        >
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-sm">
            <span style={{ color: 'var(--text-muted)' }}>Home</span>
            <ChevronRight size={14} style={{ color: 'var(--text-muted)' }} />
            <span style={{ color: 'var(--text-primary)', fontWeight: 600 }}>{pageTitle}</span>
          </div>

          <div className="flex items-center gap-4">
            {/* Date Range */}
            <button
              className="flex items-center gap-2 text-xs px-3 py-1.5 rounded-lg border transition-colors hover:bg-opacity-80"
              style={{
                backgroundColor: 'var(--bg-primary)',
                borderColor: 'var(--border-color)',
                color: 'var(--text-secondary)',
              }}
            >
              <Calendar size={14} />
              Last 30 Days
            </button>

            {/* Notification bell */}
            <button className="relative p-1.5 rounded-lg transition-colors hover:bg-gray-100">
              <Bell size={18} style={{ color: 'var(--text-secondary)' }} />
              <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full" style={{ backgroundColor: 'var(--accent-red)' }} />
            </button>

            {/* User Avatar */}
            <div className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold"
              style={{ backgroundColor: 'var(--accent-blue)', color: '#fff' }}>
              A
            </div>
          </div>
        </header>

        {/* Page content */}
        <div className="p-6 flex-1">
          <Outlet />
        </div>
      </main>
    </div>
  )
}
