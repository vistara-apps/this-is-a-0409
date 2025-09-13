import React, { useState } from 'react'
import { useProjects } from '../contexts/ProjectContext'
import Card from '../components/ui/Card'
import Button from '../components/ui/Button'
import Badge from '../components/ui/Badge'
import Input from '../components/ui/Input'
import { 
  Plus, 
  Filter, 
  Search, 
  Calendar, 
  DollarSign, 
  MoreHorizontal,
  CheckCircle,
  Clock,
  AlertCircle
} from 'lucide-react'

function Projects() {
  const { projects, createProject } = useProjects()
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [showCreateForm, setShowCreateForm] = useState(false)

  const filteredProjects = projects.filter(project => {
    const matchesSearch = project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         project.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === 'all' || project.status === statusFilter
    return matchesSearch && matchesStatus
  })

  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="w-4 h-4 text-success" />
      case 'in-progress':
        return <Clock className="w-4 h-4 text-primary" />
      default:
        return <AlertCircle className="w-4 h-4 text-yellow-600" />
    }
  }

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

  const CreateProjectForm = () => {
    const [formData, setFormData] = useState({
      title: '',
      description: '',
      budget: '',
      dueDate: ''
    })

    const handleSubmit = (e) => {
      e.preventDefault()
      createProject({
        ...formData,
        budget: parseFloat(formData.budget),
        clientId: 'client-' + Date.now(),
        creatorId: 'creator-1'
      })
      setShowCreateForm(false)
      setFormData({ title: '', description: '', budget: '', dueDate: '' })
    }

    return (
      <Card variant="elevated" className="mb-6">
        <Card.Header>
          <h3 className="text-lg font-semibold">Create New Project</h3>
        </Card.Header>
        <Card.Content>
          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              label="Project Title"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              required
            />
            <div>
              <label className="block text-sm font-medium text-neutral-700 mb-1">
                Description
              </label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className="w-full px-3 py-2 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                rows="3"
                required
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input
                label="Budget ($)"
                type="number"
                value={formData.budget}
                onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                required
              />
              <Input
                label="Due Date"
                type="date"
                value={formData.dueDate}
                onChange={(e) => setFormData({ ...formData, dueDate: e.target.value })}
                required
              />
            </div>
            <div className="flex space-x-3">
              <Button type="submit">Create Project</Button>
              <Button 
                type="button" 
                variant="outline" 
                onClick={() => setShowCreateForm(false)}
              >
                Cancel
              </Button>
            </div>
          </form>
        </Card.Content>
      </Card>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-neutral-900">Projects</h1>
          <p className="text-neutral-600 mt-1">
            Manage and track all your creative projects
          </p>
        </div>
        <Button onClick={() => setShowCreateForm(true)} className="mt-4 sm:mt-0">
          <Plus className="w-4 h-4 mr-2" />
          New Project
        </Button>
      </div>

      {/* Create Project Form */}
      {showCreateForm && <CreateProjectForm />}

      {/* Filters and Search */}
      <Card>
        <Card.Content>
          <div className="flex flex-col sm:flex-row sm:items-center space-y-4 sm:space-y-0 sm:space-x-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-neutral-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Search projects..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                />
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <Filter className="w-5 h-5 text-neutral-400" />
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="border border-neutral-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              >
                <option value="all">All Status</option>
                <option value="pending">Pending</option>
                <option value="in-progress">In Progress</option>
                <option value="completed">Completed</option>
              </select>
            </div>
          </div>
        </Card.Content>
      </Card>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProjects.map((project) => (
          <Card key={project.id} variant="elevated" className="hover:shadow-lg transition-shadow">
            <Card.Content>
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-2">
                  {getStatusIcon(project.status)}
                  <Badge variant={getStatusBadge(project.status)}>
                    {project.status.replace('-', ' ')}
                  </Badge>
                </div>
                <button className="text-neutral-400 hover:text-neutral-600">
                  <MoreHorizontal className="w-5 h-5" />
                </button>
              </div>

              <h3 className="font-semibold text-neutral-900 mb-2">{project.title}</h3>
              <p className="text-sm text-neutral-600 mb-4 line-clamp-2">
                {project.description}
              </p>

              {/* Progress Bar */}
              <div className="mb-4">
                <div className="flex justify-between items-center mb-1">
                  <span className="text-xs text-neutral-600">Progress</span>
                  <span className="text-xs text-neutral-600">{project.progress}%</span>
                </div>
                <div className="w-full bg-neutral-200 rounded-full h-2">
                  <div 
                    className="bg-primary h-2 rounded-full transition-all" 
                    style={{ width: `${project.progress}%` }}
                  ></div>
                </div>
              </div>

              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center text-neutral-600">
                  <Calendar className="w-4 h-4 mr-1" />
                  {new Date(project.dueDate).toLocaleDateString()}
                </div>
                <div className="flex items-center font-semibold text-neutral-900">
                  <DollarSign className="w-4 h-4 mr-1" />
                  {formatCurrency(project.budget)}
                </div>
              </div>

              {/* Tasks Preview */}
              {project.tasks && project.tasks.length > 0 && (
                <div className="mt-4 pt-4 border-t border-neutral-100">
                  <p className="text-xs text-neutral-600 mb-2">
                    {project.tasks.filter(t => t.status === 'completed').length} of {project.tasks.length} tasks completed
                  </p>
                  <div className="space-y-1">
                    {project.tasks.slice(0, 2).map((task) => (
                      <div key={task.id} className="flex items-center text-xs">
                        <div className={`w-2 h-2 rounded-full mr-2 ${
                          task.status === 'completed' ? 'bg-success' :
                          task.status === 'in-progress' ? 'bg-primary' : 'bg-neutral-300'
                        }`}></div>
                        <span className="text-neutral-600">{task.title}</span>
                      </div>
                    ))}
                    {project.tasks.length > 2 && (
                      <p className="text-xs text-neutral-500 ml-4">
                        +{project.tasks.length - 2} more tasks
                      </p>
                    )}
                  </div>
                </div>
              )}
            </Card.Content>
          </Card>
        ))}
      </div>

      {filteredProjects.length === 0 && (
        <Card>
          <Card.Content className="text-center py-12">
            <div className="w-16 h-16 bg-neutral-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Plus className="w-8 h-8 text-neutral-400" />
            </div>
            <h3 className="text-lg font-medium text-neutral-900 mb-2">No projects found</h3>
            <p className="text-neutral-600 mb-4">
              {searchTerm || statusFilter !== 'all' 
                ? 'Try adjusting your search or filters' 
                : 'Get started by creating your first project'
              }
            </p>
            {!searchTerm && statusFilter === 'all' && (
              <Button onClick={() => setShowCreateForm(true)}>
                <Plus className="w-4 h-4 mr-2" />
                Create Project
              </Button>
            )}
          </Card.Content>
        </Card>
      )}
    </div>
  )
}

export default Projects