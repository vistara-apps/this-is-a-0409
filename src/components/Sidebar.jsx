import React from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { 
  LayoutDashboard, 
  FolderOpen, 
  Store, 
  BarChart3, 
  User, 
  Settings,
  MessageSquare,
  Bell
} from 'lucide-react'
import { clsx } from 'clsx'

const navigation = [
  { name: 'Dashboard', href: '/', icon: LayoutDashboard },
  { name: 'Projects', href: '/projects', icon: FolderOpen },
  { name: 'Marketplace', href: '/marketplace', icon: Store },
  { name: 'Analytics', href: '/analytics', icon: BarChart3 },
  { name: 'Messages', href: '/messages', icon: MessageSquare },
  { name: 'Notifications', href: '/notifications', icon: Bell },
  { name: 'Profile', href: '/profile', icon: User },
  { name: 'Settings', href: '/settings', icon: Settings },
]

function Sidebar() {
  const location = useLocation()

  return (
    <div className="w-64 bg-neutral-900 text-white flex flex-col">
      {/* Logo */}
      <div className="p-6 border-b border-neutral-800">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-sm">CF</span>
          </div>
          <h1 className="text-xl font-semibold">CreatorFlow</h1>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 py-6 space-y-1">
        {navigation.map((item) => {
          const isActive = location.pathname === item.href
          return (
            <NavLink
              key={item.name}
              to={item.href}
              className={clsx(
                'flex items-center px-3 py-3 text-sm font-medium rounded-lg transition-colors',
                isActive
                  ? 'bg-primary text-white'
                  : 'text-neutral-300 hover:text-white hover:bg-neutral-800'
              )}
            >
              <item.icon className="w-5 h-5 mr-3" />
              {item.name}
            </NavLink>
          )
        })}
      </nav>

      {/* Subscription Status */}
      <div className="p-4 border-t border-neutral-800">
        <div className="bg-neutral-800 rounded-lg p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-medium text-neutral-400">FREE PLAN</span>
            <span className="text-xs bg-accent text-white px-2 py-1 rounded-full">
              UPGRADE
            </span>
          </div>
          <div className="w-full bg-neutral-700 rounded-full h-2">
            <div className="bg-accent h-2 rounded-full" style={{ width: '75%' }}></div>
          </div>
          <p className="text-xs text-neutral-400 mt-2">3 of 4 projects used</p>
        </div>
      </div>
    </div>
  )
}

export default Sidebar