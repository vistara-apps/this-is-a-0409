import React from 'react'
import { useAuth } from '../contexts/AuthContext'
import { Search, Bell, ChevronDown } from 'lucide-react'
import Button from './ui/Button'

function Header() {
  const { user, logout } = useAuth()

  return (
    <header className="bg-surface border-b border-neutral-100 px-6 py-4">
      <div className="flex items-center justify-between">
        {/* Search */}
        <div className="flex-1 max-w-lg">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-neutral-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search projects, clients, tasks..."
              className="w-full pl-10 pr-4 py-2 border border-neutral-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            />
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center space-x-4">
          {/* Notifications */}
          <button className="relative p-2 text-neutral-600 hover:text-neutral-900 transition-colors">
            <Bell className="w-5 h-5" />
            <span className="absolute -top-1 -right-1 bg-error text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
              3
            </span>
          </button>

          {/* User Menu */}
          <div className="flex items-center space-x-3">
            <div className="text-right">
              <p className="text-sm font-medium text-neutral-900">
                {user?.profileDetails?.name || user?.username}
              </p>
              <p className="text-xs text-neutral-500 capitalize">{user?.role}</p>
            </div>
            <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white text-sm font-medium">
              {user?.profileDetails?.name?.charAt(0) || user?.username?.charAt(0)}
            </div>
            <button className="text-neutral-400 hover:text-neutral-600">
              <ChevronDown className="w-4 h-4" />
            </button>
          </div>

          <Button variant="outline" size="sm" onClick={logout}>
            Logout
          </Button>
        </div>
      </div>
    </header>
  )
}

export default Header