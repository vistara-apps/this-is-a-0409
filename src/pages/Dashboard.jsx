import React from 'react'
import { useProjects } from '../contexts/ProjectContext'
import { useAuth } from '../contexts/AuthContext'
import Card from '../components/ui/Card'
import Button from '../components/ui/Button'
import Badge from '../components/ui/Badge'
import { 
  Plus, 
  TrendingUp, 
  DollarSign, 
  Clock, 
  CheckCircle,
  AlertCircle,
  Users
} from 'lucide-react'

function Dashboard() {
  const { projects } = useProjects()
  const { user } = useAuth()

  const stats = {
    totalProjects: projects.length,
    completedProjects: projects.filter(p => p.status === 'completed').length,
    inProgressProjects: projects.filter(p => p.status === 'in-progress').length,
    totalEarnings: projects
      .filter(p => p.status === 'completed')
      .reduce((sum, p) => sum + p.budget, 0)
  }

  const recentProjects = projects.slice(0, 3)

  const getStatusBadge = (status) => {
    const variants = {
      'completed': 'success',
      'in-progress': 'primary',
      'pending': 'warning'
    }
    return variants[status] || 'default'
  }

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount)
  }

  return (
    <div className="space-y-6">
      {/* Welcome Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-neutral-900">
            Welcome back, {user?.profileDetails?.name || user?.username}!
          </h1>
          <p className="text-neutral-600 mt-1">
            Here's what's happening with your projects today.
          </p>
        </div>
        <Button className="mt-4 sm:mt-0">
          <Plus className="w-4 h-4 mr-2" />
          New Project
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card variant="elevated">
          <Card.Content className="flex items-center">
            <div className="p-2 bg-primary/10 rounded-lg">
              <TrendingUp className="w-6 h-6 text-primary" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-neutral-600">Total Projects</p>
              <p className="text-2xl font-bold text-neutral-900">{stats.totalProjects}</p>
            </div>
          </Card.Content>
        </Card>

        <Card variant="elevated">
          <Card.Content className="flex items-center">
            <div className="p-2 bg-success/10 rounded-lg">
              <CheckCircle className="w-6 h-6 text-success" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-neutral-600">Completed</p>
              <p className="text-2xl font-bold text-neutral-900">{stats.completedProjects}</p>
            </div>
          </Card.Content>
        </Card>

        <Card variant="elevated">
          <Card.Content className="flex items-center">
            <div className="p-2 bg-accent/10 rounded-lg">
              <Clock className="w-6 h-6 text-accent" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-neutral-600">In Progress</p>
              <p className="text-2xl font-bold text-neutral-900">{stats.inProgressProjects}</p>
            </div>
          </Card.Content>
        </Card>

        <Card variant="elevated">
          <Card.Content className="flex items-center">
            <div className="p-2 bg-yellow-100 rounded-lg">
              <DollarSign className="w-6 h-6 text-yellow-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-neutral-600">Total Earnings</p>
              <p className="text-2xl font-bold text-neutral-900">
                {formatCurrency(stats.totalEarnings)}
              </p>
            </div>
          </Card.Content>
        </Card>
      </div>

      {/* Recent Projects & Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Projects */}
        <Card variant="elevated">
          <Card.Header>
            <h3 className="text-lg font-semibold text-neutral-900">Recent Projects</h3>
          </Card.Header>
          <Card.Content className="space-y-4">
            {recentProjects.map((project) => (
              <div key={project.id} className="flex items-center justify-between p-4 border border-neutral-100 rounded-lg">
                <div className="flex-1">
                  <h4 className="font-medium text-neutral-900">{project.title}</h4>
                  <p className="text-sm text-neutral-600 mt-1">
                    Due: {new Date(project.dueDate).toLocaleDateString()}
                  </p>
                  <div className="flex items-center mt-2 space-x-3">
                    <Badge variant={getStatusBadge(project.status)}>
                      {project.status.replace('-', ' ')}
                    </Badge>
                    <span className="text-sm text-neutral-600">
                      {project.progress}% complete
                    </span>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-neutral-900">
                    {formatCurrency(project.budget)}
                  </p>
                </div>
              </div>
            ))}
            {recentProjects.length === 0 && (
              <div className="text-center py-8">
                <AlertCircle className="w-12 h-12 text-neutral-400 mx-auto mb-4" />
                <p className="text-neutral-600">No projects yet. Create your first project!</p>
              </div>
            )}
          </Card.Content>
        </Card>

        {/* Quick Actions */}
        <Card variant="elevated">
          <Card.Header>
            <h3 className="text-lg font-semibold text-neutral-900">Quick Actions</h3>
          </Card.Header>
          <Card.Content className="space-y-4">
            <Button variant="outline" className="w-full justify-start">
              <Plus className="w-4 h-4 mr-3" />
              Create New Project
            </Button>
            <Button variant="outline" className="w-full justify-start">
              <Users className="w-4 h-4 mr-3" />
              Invite Client
            </Button>
            <Button variant="outline" className="w-full justify-start">
              <TrendingUp className="w-4 h-4 mr-3" />
              Browse Marketplace
            </Button>
            <Button variant="outline" className="w-full justify-start">
              <CheckCircle className="w-4 h-4 mr-3" />
              Update Profile
            </Button>
          </Card.Content>
        </Card>
      </div>

      {/* Activity Feed */}
      <Card variant="elevated">
        <Card.Header>
          <h3 className="text-lg font-semibold text-neutral-900">Recent Activity</h3>
        </Card.Header>
        <Card.Content>
          <div className="space-y-4">
            <div className="flex items-start space-x-3">
              <div className="w-2 h-2 bg-success rounded-full mt-2"></div>
              <div>
                <p className="text-sm text-neutral-900">
                  <span className="font-medium">Mobile App UI Design</span> was completed
                </p>
                <p className="text-xs text-neutral-500">2 hours ago</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
              <div>
                <p className="text-sm text-neutral-900">
                  New task added to <span className="font-medium">Brand Identity for Tech Startup</span>
                </p>
                <p className="text-xs text-neutral-500">4 hours ago</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <div className="w-2 h-2 bg-accent rounded-full mt-2"></div>
              <div>
                <p className="text-sm text-neutral-900">
                  Message received from client about <span className="font-medium">Website Redesign</span>
                </p>
                <p className="text-xs text-neutral-500">1 day ago</p>
              </div>
            </div>
          </div>
        </Card.Content>
      </Card>
    </div>
  )
}

export default Dashboard