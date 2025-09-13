import React, { useState } from 'react'
import { useProjects } from '../contexts/ProjectContext'
import { useAuth } from '../contexts/AuthContext'
import Card from '../components/ui/Card'
import Button from '../components/ui/Button'
import Badge from '../components/ui/Badge'
import { 
  TrendingUp, 
  DollarSign, 
  Users, 
  Clock,
  Calendar,
  BarChart3,
  PieChart,
  Download,
  Filter
} from 'lucide-react'

function Analytics() {
  const { projects } = useProjects()
  const { user } = useAuth()
  const [timeRange, setTimeRange] = useState('last-30-days')

  // Calculate analytics data
  const totalProjects = projects.length
  const completedProjects = projects.filter(p => p.status === 'completed')
  const inProgressProjects = projects.filter(p => p.status === 'in-progress')
  const pendingProjects = projects.filter(p => p.status === 'pending')

  const totalEarnings = completedProjects.reduce((sum, p) => sum + p.budget, 0)
  const averageProjectValue = totalProjects > 0 ? totalEarnings / totalProjects : 0
  const completionRate = totalProjects > 0 ? (completedProjects.length / totalProjects) * 100 : 0

  // Monthly earnings simulation
  const monthlyData = [
    { month: 'Jan', earnings: 2400, projects: 3 },
    { month: 'Feb', earnings: 3200, projects: 4 },
    { month: 'Mar', earnings: 2800, projects: 3 },
    { month: 'Apr', earnings: 4200, projects: 5 },
    { month: 'May', earnings: 3600, projects: 4 },
    { month: 'Jun', earnings: 5100, projects: 6 },
  ]

  // Project status distribution
  const statusData = [
    { status: 'Completed', count: completedProjects.length, color: 'bg-success' },
    { status: 'In Progress', count: inProgressProjects.length, color: 'bg-primary' },
    { status: 'Pending', count: pendingProjects.length, color: 'bg-yellow-500' },
  ]

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0
    }).format(amount)
  }

  const StatCard = ({ title, value, change, icon: Icon, color = 'primary' }) => (
    <Card variant="elevated">
      <Card.Content className="flex items-center">
        <div className={`p-3 rounded-lg bg-${color}/10`}>
          <Icon className={`w-6 h-6 text-${color}`} />
        </div>
        <div className="ml-4 flex-1">
          <p className="text-sm font-medium text-neutral-600">{title}</p>
          <p className="text-2xl font-bold text-neutral-900">{value}</p>
          {change && (
            <p className={`text-xs ${change > 0 ? 'text-success' : 'text-error'} flex items-center`}>
              <TrendingUp className="w-3 h-3 mr-1" />
              {change > 0 ? '+' : ''}{change}% vs last period
            </p>
          )}
        </div>
      </Card.Content>
    </Card>
  )

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-neutral-900">Analytics</h1>
          <p className="text-neutral-600 mt-1">
            Track your performance and business insights
          </p>
        </div>
        <div className="flex items-center space-x-3 mt-4 sm:mt-0">
          <select
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
            className="border border-neutral-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
          >
            <option value="last-7-days">Last 7 Days</option>
            <option value="last-30-days">Last 30 Days</option>
            <option value="last-3-months">Last 3 Months</option>
            <option value="last-year">Last Year</option>
          </select>
          <Button variant="outline">
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Projects"
          value={totalProjects}
          change={15}
          icon={BarChart3}
          color="primary"
        />
        <StatCard
          title="Total Earnings"
          value={formatCurrency(totalEarnings)}
          change={23}
          icon={DollarSign}
          color="success"
        />
        <StatCard
          title="Completion Rate"
          value={`${completionRate.toFixed(1)}%`}
          change={8}
          icon={Clock}
          color="accent"
        />
        <StatCard
          title="Avg Project Value"
          value={formatCurrency(averageProjectValue)}
          change={-5}
          icon={TrendingUp}
          color="yellow-500"
        />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Earnings Over Time */}
        <Card variant="elevated">
          <Card.Header>
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-neutral-900">Earnings Over Time</h3>
              <Button variant="outline" size="sm">
                <BarChart3 className="w-4 h-4" />
              </Button>
            </div>
          </Card.Header>
          <Card.Content>
            <div className="space-y-4">
              {monthlyData.map((month, index) => (
                <div key={month.month} className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <span className="text-sm font-medium text-neutral-600 w-8">
                      {month.month}
                    </span>
                    <div className="flex-1">
                      <div className="w-full bg-neutral-200 rounded-full h-2">
                        <div 
                          className="bg-primary h-2 rounded-full transition-all" 
                          style={{ width: `${(month.earnings / 6000) * 100}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-semibold text-neutral-900">
                      {formatCurrency(month.earnings)}
                    </p>
                    <p className="text-xs text-neutral-600">{month.projects} projects</p>
                  </div>
                </div>
              ))}
            </div>
          </Card.Content>
        </Card>

        {/* Project Status Distribution */}
        <Card variant="elevated">
          <Card.Header>
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-neutral-900">Project Status</h3>
              <Button variant="outline" size="sm">
                <PieChart className="w-4 h-4" />
              </Button>
            </div>
          </Card.Header>
          <Card.Content>
            <div className="space-y-4">
              {statusData.map((item) => (
                <div key={item.status} className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className={`w-3 h-3 rounded-full ${item.color}`}></div>
                    <span className="text-sm font-medium text-neutral-700">
                      {item.status}
                    </span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <span className="text-sm text-neutral-600">{item.count} projects</span>
                    <span className="text-sm font-semibold text-neutral-900">
                      {totalProjects > 0 ? ((item.count / totalProjects) * 100).toFixed(1) : 0}%
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Circular Progress Visualization */}
            <div className="mt-6 flex justify-center">
              <div className="relative w-32 h-32">
                <svg className="w-32 h-32 transform -rotate-90" viewBox="0 0 36 36">
                  <path
                    className="text-neutral-200"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3"
                    d="M18 2.0845
                      a 15.9155 15.9155 0 0 1 0 31.831
                      a 15.9155 15.9155 0 0 1 0 -31.831"
                  />
                  <path
                    className="text-success"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeDasharray={`${completionRate}, 100`}
                    d="M18 2.0845
                      a 15.9155 15.9155 0 0 1 0 31.831
                      a 15.9155 15.9155 0 0 1 0 -31.831"
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-lg font-bold text-neutral-900">
                    {completionRate.toFixed(0)}%
                  </span>
                </div>
              </div>
            </div>
            <p className="text-center text-sm text-neutral-600 mt-2">
              Project Completion Rate
            </p>
          </Card.Content>
        </Card>
      </div>

      {/* Recent Activity & Top Skills */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Performance Insights */}
        <Card variant="elevated">
          <Card.Header>
            <h3 className="text-lg font-semibold text-neutral-900">Performance Insights</h3>
          </Card.Header>
          <Card.Content>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 bg-success/10 rounded-lg">
                <div>
                  <p className="text-sm font-medium text-success">Best Month</p>
                  <p className="text-lg font-semibold text-neutral-900">June 2024</p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-neutral-600">6 Projects</p>
                  <p className="text-lg font-semibold text-success">{formatCurrency(5100)}</p>
                </div>
              </div>

              <div className="flex items-center justify-between p-3 bg-primary/10 rounded-lg">
                <div>
                  <p className="text-sm font-medium text-primary">Average Timeline</p>
                  <p className="text-lg font-semibold text-neutral-900">14 Days</p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-neutral-600">Per Project</p>
                  <Badge variant="primary">On Time</Badge>
                </div>
              </div>

              <div className="flex items-center justify-between p-3 bg-accent/10 rounded-lg">
                <div>
                  <p className="text-sm font-medium text-accent">Client Rating</p>
                  <p className="text-lg font-semibold text-neutral-900">4.8/5.0</p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-neutral-600">24 Reviews</p>
                  <Badge variant="accent">Excellent</Badge>
                </div>
              </div>
            </div>
          </Card.Content>
        </Card>

        {/* Top Skills & Categories */}
        <Card variant="elevated">
          <Card.Header>
            <h3 className="text-lg font-semibold text-neutral-900">Popular Skills</h3>
          </Card.Header>
          <Card.Content>
            <div className="space-y-3">
              {[
                { skill: 'UI/UX Design', projects: 8, earnings: 12400 },
                { skill: 'Branding', projects: 5, earnings: 8200 },
                { skill: 'Web Development', projects: 4, earnings: 9800 },
                { skill: 'Mobile Design', projects: 3, earnings: 6300 },
                { skill: 'Social Media', projects: 2, earnings: 2400 },
              ].map((item) => (
                <div key={item.skill} className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-neutral-900">{item.skill}</p>
                    <p className="text-sm text-neutral-600">{item.projects} projects</p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-neutral-900">
                      {formatCurrency(item.earnings)}
                    </p>
                    <div className="w-20 bg-neutral-200 rounded-full h-1.5 mt-1">
                      <div 
                        className="bg-primary h-1.5 rounded-full" 
                        style={{ width: `${(item.projects / 8) * 100}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Card.Content>
        </Card>
      </div>

      {/* Detailed Project Table */}
      <Card variant="elevated">
        <Card.Header>
          <h3 className="text-lg font-semibold text-neutral-900">Project Details</h3>
        </Card.Header>
        <Card.Content>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-neutral-200">
                  <th className="text-left py-3 px-2 font-medium text-neutral-600">Project</th>
                  <th className="text-left py-3 px-2 font-medium text-neutral-600">Status</th>
                  <th className="text-left py-3 px-2 font-medium text-neutral-600">Budget</th>
                  <th className="text-left py-3 px-2 font-medium text-neutral-600">Progress</th>
                  <th className="text-left py-3 px-2 font-medium text-neutral-600">Due Date</th>
                </tr>
              </thead>
              <tbody>
                {projects.map((project) => (
                  <tr key={project.id} className="border-b border-neutral-100">
                    <td className="py-3 px-2">
                      <p className="font-medium text-neutral-900">{project.title}</p>
                    </td>
                    <td className="py-3 px-2">
                      <Badge variant={
                        project.status === 'completed' ? 'success' :
                        project.status === 'in-progress' ? 'primary' : 'warning'
                      }>
                        {project.status.replace('-', ' ')}
                      </Badge>
                    </td>
                    <td className="py-3 px-2 font-semibold text-neutral-900">
                      {formatCurrency(project.budget)}
                    </td>
                    <td className="py-3 px-2">
                      <div className="flex items-center space-x-2">
                        <div className="w-16 bg-neutral-200 rounded-full h-2">
                          <div 
                            className="bg-primary h-2 rounded-full" 
                            style={{ width: `${project.progress}%` }}
                          ></div>
                        </div>
                        <span className="text-sm text-neutral-600">{project.progress}%</span>
                      </div>
                    </td>
                    <td className="py-3 px-2 text-neutral-600">
                      {new Date(project.dueDate).toLocaleDateString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card.Content>
      </Card>
    </div>
  )
}

export default Analytics