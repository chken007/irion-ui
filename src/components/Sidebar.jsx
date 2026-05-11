import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import {
  LayoutDashboard,
  BarChart3,
  Zap,
  Download,
  Settings,
  ChevronDown,
  Store,
  Box,
  ShoppingCart,
  Radio,
  Package
} from 'lucide-react'

const platforms = [
  { id: 1, name: 'Amazon.com', icon: ShoppingCart, color: '#FF9900' },
  { id: 2, name: 'Walmart', icon: Store, color: '#0071DC' },
  { id: 3, name: 'Target', icon: Radio, color: '#CC0000' },
  { id: 4, name: 'Instacart', icon: Package, color: '#43B02A' },
  { id: 5, name: 'Flipkart', icon: Box, color: '#F7C600' },
]

const navGroups = [
  {
    label: 'MY WORKSPACE',
    items: [
      { to: '/', label: 'Dashboard', icon: LayoutDashboard },
    ],
  },
  {
    label: 'DIGITAL SHELF',
    items: [
      { to: '/analytics', label: 'Analytics', icon: BarChart3 },
      { to: '/actions', label: 'Actions', icon: Zap },
    ],
  },
  {
    label: 'RETAIL MEDIA',
    items: [
      { to: '/ingestion', label: 'Ingestion', icon: Download },
    ],
  },
]

const retailers = [
  { name: 'Amazon', status: 'connected', color: '#28A745' },
  { name: 'Walmart', status: 'connected', color: '#28A745' },
  { name: 'Target', status: 'connected', color: '#28A745' },
  { name: 'Instacart', status: 'error', color: '#DC3545' },
]

export default function Sidebar() {
  const [platformOpen, setPlatformOpen] = useState(false)
  const [activePlatform, setActivePlatform] = useState(platforms[0])

  return (
    <aside className="w-60 flex-shrink-0 flex flex-col h-screen sticky top-0"
      style={{ backgroundColor: 'var(--bg-sidebar)' }}>

      {/* Logo */}
      <div className="px-5 py-4 flex items-center gap-2.5 border-b" style={{ borderColor: 'rgba(255,255,255,0.08)' }}>
        <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #007BFF, #00A896)' }}>
          <Box size={18} color="#fff" />
        </div>
        <span className="text-lg font-bold tracking-tight text-white">Irion</span>
      </div>

      {/* Platform Selector */}
      <div className="px-3 pt-3 pb-2 relative">
        <button
          onClick={() => setPlatformOpen(!platformOpen)}
          className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors"
          style={{ backgroundColor: 'rgba(255,255,255,0.05)', color: '#fff' }}
        >
          <activePlatform.icon size={16} color={activePlatform.color} />
          <span className="flex-1 text-left">{activePlatform.name}</span>
          <ChevronDown size={14} style={{ transform: platformOpen ? 'rotate(180deg)' : '', transition: 'transform 0.2s' }} />
        </button>

        {platformOpen && (
          <div className="absolute left-3 right-3 top-full mt-1 rounded-lg overflow-hidden z-20"
            style={{ backgroundColor: '#242F3D', boxShadow: '0 8px 24px rgba(0,0,0,0.3)', border: '1px solid rgba(255,255,255,0.08)' }}>
            {platforms.map(p => (
              <button
                key={p.name}
                onClick={() => { 
                  setActivePlatform(p)
                  const data = {id: p.id, name: p.name}
                  sessionStorage.setItem('irion_retailer', JSON.stringify(data))
                  window.dispatchEvent(new CustomEvent('retailer-changed', {detail: data}))
                  setPlatformOpen(false) 
                }}
                className="w-full flex items-center gap-2 px-3 py-2.5 text-sm transition-colors hover:bg-white/5"
                style={{ color: activePlatform.name === p.name ? '#fff' : '#B0BEC5' }}
              >
                <p.icon size={16} color={p.color} />
                {p.name}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Navigation Groups */}
      <nav className="flex-1 px-3 py-2 space-y-4 overflow-y-auto">
        {navGroups.map(group => (
          <div key={group.label}>
            <div className="text-[10px] font-semibold uppercase tracking-wider px-3 mb-1"
              style={{ color: 'rgba(255,255,255,0.3)' }}>
              {group.label}
            </div>
            <div className="space-y-0.5">
              {group.items.map(item => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-150"
                  style={({ isActive }) => ({
                    color: isActive ? '#fff' : '#B0BEC5',
                    backgroundColor: isActive ? 'var(--bg-sidebar-active)' : 'transparent',
                  })}
                >
                  <item.icon size={17} />
                  {item.label}
                </NavLink>
              ))}
            </div>
          </div>
        ))}
      </nav>

      {/* Settings at bottom */}
      <div className="px-3 pb-2">
        <NavLink
          to="/settings"
          className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-150"
          style={({ isActive }) => ({
            color: isActive ? '#fff' : '#B0BEC5',
            backgroundColor: isActive ? 'var(--bg-sidebar-active)' : 'transparent',
          })}
        >
          <Settings size={17} />
          Settings
        </NavLink>
      </div>

      {/* Connected Retailers */}
      <div className="px-4 py-3 border-t" style={{ borderColor: 'rgba(255,255,255,0.08)' }}>
        <div className="text-[10px] font-semibold uppercase tracking-wider mb-2" style={{ color: 'rgba(255,255,255,0.3)' }}>
          Connected Retailers
        </div>
        <div className="space-y-1.5">
          {retailers.map(r => (
            <div key={r.name} className="flex items-center gap-2 text-xs" style={{ color: '#B0BEC5' }}>
              <span className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ backgroundColor: r.color }} />
              {r.name}
              <span className="ml-auto" style={{ color: r.status === 'connected' ? '#28A745' : '#DC3545', fontSize: '10px' }}>
                {r.status === 'connected' ? '●' : '○'}
              </span>
            </div>
          ))}
        </div>
      </div>
    </aside>
  )
}
