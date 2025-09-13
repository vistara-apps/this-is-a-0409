import React, { useState } from 'react'
import { useAuth } from '../contexts/AuthContext'
import Card from '../components/ui/Card'
import Button from '../components/ui/Button'
import Input from '../components/ui/Input'
import Badge from '../components/ui/Badge'
import { 
  Camera, 
  Mail, 
  Phone, 
  MapPin, 
  Link, 
  Star,
  Plus,
  Edit,
  Save,
  X
} from 'lucide-react'

function Profile() {
  const { user, updateProfile } = useAuth()
  const [isEditing, setIsEditing] = useState(false)
  const [formData, setFormData] = useState({
    name: user?.profileDetails?.name || '',
    bio: user?.profileDetails?.bio || '',
    skills: user?.profileDetails?.skills || [],
    portfolioUrl: user?.profileDetails?.portfolioUrl || '',
    phone: user?.profileDetails?.phone || '',
    location: user?.profileDetails?.location || '',
    website: user?.profileDetails?.website || ''
  })
  const [newSkill, setNewSkill] = useState('')

  const handleSave = () => {
    updateProfile(formData)
    setIsEditing(false)
  }

  const handleCancel = () => {
    setFormData({
      name: user?.profileDetails?.name || '',
      bio: user?.profileDetails?.bio || '',
      skills: user?.profileDetails?.skills || [],
      portfolioUrl: user?.profileDetails?.portfolioUrl || '',
      phone: user?.profileDetails?.phone || '',
      location: user?.profileDetails?.location || '',
      website: user?.profileDetails?.website || ''
    })
    setIsEditing(false)
  }

  const addSkill = () => {
    if (newSkill.trim() && !formData.skills.includes(newSkill.trim())) {
      setFormData({
        ...formData,
        skills: [...formData.skills, newSkill.trim()]
      })
      setNewSkill('')
    }
  }

  const removeSkill = (skillToRemove) => {
    setFormData({
      ...formData,
      skills: formData.skills.filter(skill => skill !== skillToRemove)
    })
  }

  // Mock data for portfolio and reviews
  const portfolioItems = [
    {
      id: 1,
      title: 'E-commerce Website Redesign',
      category: 'Web Design',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=300&fit=crop',
      description: 'Complete redesign of an e-commerce platform with modern UI/UX'
    },
    {
      id: 2,
      title: 'Brand Identity Package',
      category: 'Branding',
      image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400&h=300&fit=crop',
      description: 'Logo design and brand guidelines for a tech startup'
    },
    {
      id: 3,
      title: 'Mobile App Interface',
      category: 'Mobile Design',
      image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=400&h=300&fit=crop',
      description: 'Clean and intuitive mobile app design for fitness tracking'
    }
  ]

  const reviews = [
    {
      id: 1,
      client: 'Sarah Johnson',
      rating: 5,
      comment: 'Exceptional work! The design exceeded our expectations and was delivered on time.',
      project: 'Brand Identity for Tech Startup',
      date: '2024-01-15'
    },
    {
      id: 2,
      client: 'Michael Chen',
      rating: 5,
      comment: 'Professional, creative, and easy to work with. Highly recommended!',
      project: 'Website Redesign',
      date: '2024-01-10'
    },
    {
      id: 3,
      client: 'Emily Davis',
      rating: 4,
      comment: 'Great attention to detail and excellent communication throughout the project.',
      project: 'Mobile App UI Design',
      date: '2024-01-05'
    }
  ]

  const averageRating = reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-neutral-900">Profile</h1>
          <p className="text-neutral-600 mt-1">
            Manage your professional profile and showcase your work
          </p>
        </div>
        <div className="flex space-x-3 mt-4 sm:mt-0">
          {isEditing ? (
            <>
              <Button onClick={handleSave}>
                <Save className="w-4 h-4 mr-2" />
                Save Changes
              </Button>
              <Button variant="outline" onClick={handleCancel}>
                <X className="w-4 h-4 mr-2" />
                Cancel
              </Button>
            </>
          ) : (
            <Button onClick={() => setIsEditing(true)}>
              <Edit className="w-4 h-4 mr-2" />
              Edit Profile
            </Button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Profile Information */}
        <div className="lg:col-span-2 space-y-6">
          {/* Basic Info */}
          <Card variant="elevated">
            <Card.Content>
              <div className="flex items-start space-x-6">
                {/* Profile Picture */}
                <div className="relative">
                  <div className="w-24 h-24 bg-primary rounded-full flex items-center justify-center text-white text-2xl font-bold">
                    {(formData.name || user?.username)?.charAt(0)?.toUpperCase()}
                  </div>
                  {isEditing && (
                    <button className="absolute -bottom-2 -right-2 bg-primary text-white rounded-full p-2 shadow-lg">
                      <Camera className="w-4 h-4" />
                    </button>
                  )}
                </div>

                {/* Basic Details */}
                <div className="flex-1">
                  {isEditing ? (
                    <div className="space-y-4">
                      <Input
                        label="Full Name"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Enter your full name"
                      />
                      <div>
                        <label className="block text-sm font-medium text-neutral-700 mb-1">
                          Bio
                        </label>
                        <textarea
                          value={formData.bio}
                          onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                          placeholder="Tell clients about yourself and your expertise..."
                          className="w-full px-3 py-2 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                          rows="4"
                        />
                      </div>
                    </div>
                  ) : (
                    <div>
                      <h2 className="text-xl font-bold text-neutral-900">
                        {formData.name || user?.username}
                      </h2>
                      <p className="text-neutral-600 capitalize">{user?.role}</p>
                      <div className="flex items-center mt-2">
                        <Star className="w-4 h-4 text-yellow-400 mr-1" />
                        <span className="text-sm font-medium">{averageRating.toFixed(1)}</span>
                        <span className="text-sm text-neutral-600 ml-1">({reviews.length} reviews)</span>
                      </div>
                      {formData.bio && (
                        <p className="text-neutral-700 mt-3 leading-relaxed">{formData.bio}</p>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </Card.Content>
          </Card>

          {/* Contact Information */}
          <Card variant="elevated">
            <Card.Header>
              <h3 className="text-lg font-semibold text-neutral-900">Contact Information</h3>
            </Card.Header>
            <Card.Content>
              {isEditing ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Input
                    label="Email"
                    type="email"
                    value={user?.email}
                    disabled
                    className="bg-neutral-50"
                  />
                  <Input
                    label="Phone"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+1 (555) 123-4567"
                  />
                  <Input
                    label="Location"
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    placeholder="City, Country"
                  />
                  <Input
                    label="Website"
                    value={formData.website}
                    onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                    placeholder="https://yourwebsite.com"
                  />
                </div>
              ) : (
                <div className="space-y-3">
                  <div className="flex items-center text-neutral-700">
                    <Mail className="w-4 h-4 mr-3 text-neutral-400" />
                    {user?.email}
                  </div>
                  {formData.phone && (
                    <div className="flex items-center text-neutral-700">
                      <Phone className="w-4 h-4 mr-3 text-neutral-400" />
                      {formData.phone}
                    </div>
                  )}
                  {formData.location && (
                    <div className="flex items-center text-neutral-700">
                      <MapPin className="w-4 h-4 mr-3 text-neutral-400" />
                      {formData.location}
                    </div>
                  )}
                  {formData.website && (
                    <div className="flex items-center text-neutral-700">
                      <Link className="w-4 h-4 mr-3 text-neutral-400" />
                      <a href={formData.website} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                        {formData.website}
                      </a>
                    </div>
                  )}
                </div>
              )}
            </Card.Content>
          </Card>

          {/* Skills */}
          <Card variant="elevated">
            <Card.Header>
              <h3 className="text-lg font-semibold text-neutral-900">Skills & Expertise</h3>
            </Card.Header>
            <Card.Content>
              {isEditing ? (
                <div className="space-y-4">
                  <div className="flex space-x-2">
                    <Input
                      value={newSkill}
                      onChange={(e) => setNewSkill(e.target.value)}
                      placeholder="Add a skill"
                      onKeyPress={(e) => e.key === 'Enter' && addSkill()}
                      className="flex-1"
                    />
                    <Button onClick={addSkill}>
                      <Plus className="w-4 h-4" />
                    </Button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {formData.skills.map((skill) => (
                      <Badge key={skill} variant="primary" className="flex items-center space-x-1">
                        <span>{skill}</span>
                        <button
                          onClick={() => removeSkill(skill)}
                          className="ml-1 hover:text-error"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </Badge>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="flex flex-wrap gap-2">
                  {formData.skills.length > 0 ? (
                    formData.skills.map((skill) => (
                      <Badge key={skill} variant="primary">{skill}</Badge>
                    ))
                  ) : (
                    <p className="text-neutral-600">No skills added yet</p>
                  )}
                </div>
              )}
            </Card.Content>
          </Card>

          {/* Portfolio */}
          <Card variant="elevated">
            <Card.Header>
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-neutral-900">Portfolio</h3>
                <Button variant="outline" size="sm">
                  <Plus className="w-4 h-4 mr-2" />
                  Add Work
                </Button>
              </div>
            </Card.Header>
            <Card.Content>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {portfolioItems.map((item) => (
                  <div key={item.id} className="group cursor-pointer">
                    <div className="relative overflow-hidden rounded-lg bg-neutral-100 aspect-video">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-opacity duration-300"></div>
                    </div>
                    <div className="mt-3">
                      <h4 className="font-medium text-neutral-900">{item.title}</h4>
                      <p className="text-sm text-neutral-600">{item.category}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Card.Content>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Stats */}
          <Card variant="elevated">
            <Card.Header>
              <h3 className="text-lg font-semibold text-neutral-900">Stats</h3>
            </Card.Header>
            <Card.Content>
              <div className="space-y-4">
                <div className="flex justify-between">
                  <span className="text-neutral-600">Projects Completed</span>
                  <span className="font-semibold">12</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-neutral-600">Total Earnings</span>
                  <span className="font-semibold">$24,500</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-neutral-600">Client Rating</span>
                  <div className="flex items-center">
                    <Star className="w-4 h-4 text-yellow-400 mr-1" />
                    <span className="font-semibold">{averageRating.toFixed(1)}</span>
                  </div>
                </div>
                <div className="flex justify-between">
                  <span className="text-neutral-600">Response Time</span>
                  <span className="font-semibold">2 hours</span>
                </div>
              </div>
            </Card.Content>
          </Card>

          {/* Recent Reviews */}
          <Card variant="elevated">
            <Card.Header>
              <h3 className="text-lg font-semibold text-neutral-900">Recent Reviews</h3>
            </Card.Header>
            <Card.Content>
              <div className="space-y-4">
                {reviews.slice(0, 2).map((review) => (
                  <div key={review.id} className="border-b border-neutral-100 pb-4 last:border-b-0">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-medium text-neutral-900">{review.client}</span>
                      <div className="flex items-center">
                        {[...Array(review.rating)].map((_, i) => (
                          <Star key={i} className="w-3 h-3 text-yellow-400 fill-current" />
                        ))}
                      </div>
                    </div>
                    <p className="text-sm text-neutral-600 mb-1">{review.comment}</p>
                    <p className="text-xs text-neutral-500">{review.project}</p>
                  </div>
                ))}
                <Button variant="outline" size="sm" className="w-full">
                  View All Reviews
                </Button>
              </div>
            </Card.Content>
          </Card>

          {/* Quick Actions */}
          <Card variant="elevated">
            <Card.Header>
              <h3 className="text-lg font-semibold text-neutral-900">Quick Actions</h3>
            </Card.Header>
            <Card.Content>
              <div className="space-y-2">
                <Button variant="outline" className="w-full justify-start">
                  Update Portfolio
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  Download Resume
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  Share Profile
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  Account Settings
                </Button>
              </div>
            </Card.Content>
          </Card>
        </div>
      </div>
    </div>
  )
}

export default Profile