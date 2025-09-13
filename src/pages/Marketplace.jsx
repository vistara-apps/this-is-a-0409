import React, { useState } from 'react'
import Card from '../components/ui/Card'
import Button from '../components/ui/Button'
import Badge from '../components/ui/Badge'
import Input from '../components/ui/Input'
import { 
  Search, 
  Filter, 
  Star, 
  MapPin, 
  Clock, 
  DollarSign,
  Heart,
  Eye,
  Users
} from 'lucide-react'

function Marketplace() {
  const [searchTerm, setSearchTerm] = useState('')
  const [categoryFilter, setCategoryFilter] = useState('all')
  const [budgetFilter, setBudgetFilter] = useState('all')

  // Mock marketplace data
  const projects = [
    {
      id: 1,
      title: 'Modern E-commerce Website Design',
      description: 'Looking for a talented designer to create a modern, responsive e-commerce website for our fashion brand. Need someone with experience in Shopify and modern design trends.',
      budget: 3500,
      budgetType: 'fixed',
      category: 'Web Design',
      client: {
        name: 'Fashion Forward Co.',
        rating: 4.8,
        reviews: 23,
        location: 'New York, NY'
      },
      proposals: 12,
      timePosted: '2 hours ago',
      deadline: '2024-02-20',
      featured: true,
      skills: ['Shopify', 'UI/UX Design', 'Responsive Design', 'E-commerce']
    },
    {
      id: 2,
      title: 'Brand Identity for Tech Startup',
      description: 'Seeking a creative professional to develop a complete brand identity package including logo, color palette, typography, and brand guidelines for our AI startup.',
      budget: 2800,
      budgetType: 'fixed',
      category: 'Branding',
      client: {
        name: 'AI Innovations Inc.',
        rating: 4.9,
        reviews: 15,
        location: 'San Francisco, CA'
      },
      proposals: 8,
      timePosted: '5 hours ago',
      deadline: '2024-02-25',
      featured: false,
      skills: ['Logo Design', 'Brand Identity', 'Typography', 'Color Theory']
    },
    {
      id: 3,
      title: 'Mobile App UI/UX Design',
      description: 'Need an experienced mobile app designer to create an intuitive and engaging user interface for our fitness tracking app. iOS and Android versions required.',
      budget: 4200,
      budgetType: 'fixed',
      category: 'Mobile Design',
      client: {
        name: 'FitLife Technologies',
        rating: 4.7,
        reviews: 31,
        location: 'Austin, TX'
      },
      proposals: 15,
      timePosted: '1 day ago',
      deadline: '2024-03-01',
      featured: true,
      skills: ['Mobile UI', 'UX Design', 'Prototyping', 'User Research']
    },
    {
      id: 4,
      title: 'Social Media Content Creation',
      description: 'Looking for a creative content creator to design engaging social media posts, stories, and campaigns for our lifestyle brand across Instagram, Facebook, and TikTok.',
      budget: 150,
      budgetType: 'hourly',
      category: 'Social Media',
      client: {
        name: 'Lifestyle Brands LLC',
        rating: 4.6,
        reviews: 42,
        location: 'Los Angeles, CA'
      },
      proposals: 23,
      timePosted: '3 hours ago',
      deadline: '2024-02-15',
      featured: false,
      skills: ['Social Media Design', 'Content Creation', 'Photography', 'Video Editing']
    },
    {
      id: 5,
      title: 'WordPress Website Development',
      description: 'Need a WordPress developer to build a custom website for our consulting firm. Must be responsive, SEO-optimized, and include a client portal.',
      budget: 5000,
      budgetType: 'fixed',
      category: 'Web Development',
      client: {
        name: 'Elite Consulting Group',
        rating: 4.8,
        reviews: 19,
        location: 'Chicago, IL'
      },
      proposals: 7,
      timePosted: '6 hours ago',
      deadline: '2024-03-15',
      featured: false,
      skills: ['WordPress', 'PHP', 'Responsive Design', 'SEO']
    },
    {
      id: 6,
      title: 'Product Photography & Editing',
      description: 'Seeking a professional photographer to shoot and edit product photos for our new jewelry collection. Need high-quality images for e-commerce and marketing.',
      budget: 85,
      budgetType: 'hourly',
      category: 'Photography',
      client: {
        name: 'Artisan Jewelry Co.',
        rating: 4.9,
        reviews: 28,
        location: 'Portland, OR'
      },
      proposals: 18,
      timePosted: '4 hours ago',
      deadline: '2024-02-18',
      featured: true,
      skills: ['Product Photography', 'Photo Editing', 'Lighting', 'Retouching']
    }
  ]

  const categories = [
    'all', 'Web Design', 'Branding', 'Mobile Design', 'Social Media', 
    'Web Development', 'Photography', 'Video', 'Illustration'
  ]

  const filteredProjects = projects.filter(project => {
    const matchesSearch = project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         project.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         project.skills.some(skill => skill.toLowerCase().includes(searchTerm.toLowerCase()))
    const matchesCategory = categoryFilter === 'all' || project.category === categoryFilter
    let matchesBudget = true
    
    if (budgetFilter !== 'all') {
      const budget = project.budgetType === 'hourly' ? project.budget * 40 : project.budget
      switch (budgetFilter) {
        case 'under-1000':
          matchesBudget = budget < 1000
          break
        case '1000-3000':
          matchesBudget = budget >= 1000 && budget <= 3000
          break
        case '3000-5000':
          matchesBudget = budget >= 3000 && budget <= 5000
          break
        case 'over-5000':
          matchesBudget = budget > 5000
          break
      }
    }
    
    return matchesSearch && matchesCategory && matchesBudget
  })

  const formatBudget = (amount, type) => {
    if (type === 'hourly') {
      return `$${amount}/hr`
    }
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0
    }).format(amount)
  }

  const featuredProjects = filteredProjects.filter(p => p.featured)
  const regularProjects = filteredProjects.filter(p => !p.featured)

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-neutral-900">Marketplace</h1>
          <p className="text-neutral-600 mt-1">
            Discover new projects and connect with clients
          </p>
        </div>
        <div className="flex space-x-3 mt-4 sm:mt-0">
          <Button variant="outline">
            <Heart className="w-4 h-4 mr-2" />
            Saved Projects
          </Button>
          <Button>
            <Eye className="w-4 h-4 mr-2" />
            My Proposals
          </Button>
        </div>
      </div>

      {/* Filters */}
      <Card>
        <Card.Content>
          <div className="space-y-4">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-neutral-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search projects, skills, or keywords..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              />
            </div>

            {/* Category and Budget Filters */}
            <div className="flex flex-col sm:flex-row sm:items-center space-y-3 sm:space-y-0 sm:space-x-4">
              <div className="flex items-center space-x-2">
                <Filter className="w-5 h-5 text-neutral-400" />
                <select
                  value={categoryFilter}
                  onChange={(e) => setCategoryFilter(e.target.value)}
                  className="border border-neutral-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                >
                  {categories.map(category => (
                    <option key={category} value={category}>
                      {category === 'all' ? 'All Categories' : category}
                    </option>
                  ))}
                </select>
              </div>

              <select
                value={budgetFilter}
                onChange={(e) => setBudgetFilter(e.target.value)}
                className="border border-neutral-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              >
                <option value="all">All Budgets</option>
                <option value="under-1000">Under $1,000</option>
                <option value="1000-3000">$1,000 - $3,000</option>
                <option value="3000-5000">$3,000 - $5,000</option>
                <option value="over-5000">Over $5,000</option>
              </select>
            </div>
          </div>
        </Card.Content>
      </Card>

      {/* Featured Projects */}
      {featuredProjects.length > 0 && (
        <div>
          <h2 className="text-xl font-semibold text-neutral-900 mb-4">Featured Projects</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            {featuredProjects.map((project) => (
              <Card key={project.id} variant="elevated" className="border-accent border-2">
                <Card.Content>
                  <div className="flex items-start justify-between mb-4">
                    <Badge variant="accent">Featured</Badge>
                    <button className="text-neutral-400 hover:text-error transition-colors">
                      <Heart className="w-5 h-5" />
                    </button>
                  </div>

                  <h3 className="text-lg font-semibold text-neutral-900 mb-2">
                    {project.title}
                  </h3>
                  <p className="text-neutral-600 mb-4 line-clamp-3">
                    {project.description}
                  </p>

                  {/* Skills */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.skills.slice(0, 3).map((skill) => (
                      <Badge key={skill} variant="default" className="text-xs">
                        {skill}
                      </Badge>
                    ))}
                    {project.skills.length > 3 && (
                      <Badge variant="default" className="text-xs">
                        +{project.skills.length - 3}
                      </Badge>
                    )}
                  </div>

                  {/* Project Details */}
                  <div className="space-y-3 mb-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center text-neutral-600 text-sm">
                        <DollarSign className="w-4 h-4 mr-1" />
                        {formatBudget(project.budget, project.budgetType)}
                        <span className="ml-2 text-neutral-400">•</span>
                        <span className="ml-2">{project.budgetType === 'fixed' ? 'Fixed Price' : 'Hourly'}</span>
                      </div>
                      <div className="flex items-center text-neutral-600 text-sm">
                        <Users className="w-4 h-4 mr-1" />
                        {project.proposals} proposals
                      </div>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center text-neutral-600 text-sm">
                        <Clock className="w-4 h-4 mr-1" />
                        {project.timePosted}
                      </div>
                      <div className="text-neutral-600 text-sm">
                        Due: {new Date(project.deadline).toLocaleDateString()}
                      </div>
                    </div>
                  </div>

                  {/* Client Info */}
                  <div className="flex items-center justify-between pt-4 border-t border-neutral-100">
                    <div>
                      <p className="font-medium text-neutral-900">{project.client.name}</p>
                      <div className="flex items-center text-sm text-neutral-600">
                        <Star className="w-4 h-4 text-yellow-400 mr-1" />
                        {project.client.rating} ({project.client.reviews} reviews)
                        <span className="mx-2">•</span>
                        <MapPin className="w-4 h-4 mr-1" />
                        {project.client.location}
                      </div>
                    </div>
                    <Button size="sm">
                      Submit Proposal
                    </Button>
                  </div>
                </Card.Content>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* Regular Projects */}
      <div>
        <h2 className="text-xl font-semibold text-neutral-900 mb-4">
          All Projects ({regularProjects.length})
        </h2>
        <div className="space-y-4">
          {regularProjects.map((project) => (
            <Card key={project.id} variant="elevated" className="hover:shadow-lg transition-shadow">
              <Card.Content>
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <h3 className="text-lg font-semibold text-neutral-900">
                        {project.title}
                      </h3>
                      <Badge variant="default">{project.category}</Badge>
                    </div>
                    <p className="text-neutral-600 mb-3 line-clamp-2">
                      {project.description}
                    </p>

                    {/* Skills */}
                    <div className="flex flex-wrap gap-2 mb-3">
                      {project.skills.map((skill) => (
                        <Badge key={skill} variant="default" className="text-xs">
                          {skill}
                        </Badge>
                      ))}
                    </div>

                    {/* Project Meta */}
                    <div className="flex flex-wrap items-center gap-4 text-sm text-neutral-600">
                      <div className="flex items-center">
                        <DollarSign className="w-4 h-4 mr-1" />
                        {formatBudget(project.budget, project.budgetType)}
                      </div>
                      <div className="flex items-center">
                        <Users className="w-4 h-4 mr-1" />
                        {project.proposals} proposals
                      </div>
                      <div className="flex items-center">
                        <Clock className="w-4 h-4 mr-1" />
                        {project.timePosted}
                      </div>
                      <div className="flex items-center">
                        <Star className="w-4 h-4 text-yellow-400 mr-1" />
                        {project.client.rating}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start space-x-2 ml-4">
                    <button className="text-neutral-400 hover:text-error transition-colors p-2">
                      <Heart className="w-5 h-5" />
                    </button>
                    <Button size="sm">
                      Submit Proposal
                    </Button>
                  </div>
                </div>
              </Card.Content>
            </Card>
          ))}
        </div>

        {filteredProjects.length === 0 && (
          <Card>
            <Card.Content className="text-center py-12">
              <div className="w-16 h-16 bg-neutral-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Search className="w-8 h-8 text-neutral-400" />
              </div>
              <h3 className="text-lg font-medium text-neutral-900 mb-2">No projects found</h3>
              <p className="text-neutral-600 mb-4">
                Try adjusting your search terms or filters to find more projects
              </p>
              <Button variant="outline" onClick={() => {
                setSearchTerm('')
                setCategoryFilter('all')
                setBudgetFilter('all')
              }}>
                Clear Filters
              </Button>
            </Card.Content>
          </Card>
        )}
      </div>
    </div>
  )
}

export default Marketplace