import React, { useState } from 'react'
import { Link, Navigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import Button from '../components/ui/Button'
import Input from '../components/ui/Input'
import Card from '../components/ui/Card'

function Register() {
  const { register, user } = useAuth()
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: 'creator',
    agreeToTerms: false
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  if (user) {
    return <Navigate to="/" replace />
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (step === 1) {
      if (formData.password !== formData.confirmPassword) {
        setError('Passwords do not match')
        return
      }
      if (formData.password.length < 6) {
        setError('Password must be at least 6 characters')
        return
      }
      setStep(2)
      return
    }

    if (!formData.agreeToTerms) {
      setError('Please agree to the terms and conditions')
      return
    }

    setLoading(true)
    setError('')

    try {
      await register(formData)
    } catch (err) {
      setError('Registration failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const steps = [
    { number: 1, title: 'Account Details', active: step >= 1 },
    { number: 2, title: 'Profile Setup', active: step >= 2 }
  ]

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center space-x-3">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">CF</span>
            </div>
            <h1 className="text-2xl font-bold text-neutral-900">CreatorFlow</h1>
          </div>
          <p className="text-neutral-600 mt-2">Create your account</p>
        </div>

        {/* Progress Steps */}
        <div className="flex items-center justify-center mb-8">
          {steps.map((stepItem, index) => (
            <React.Fragment key={stepItem.number}>
              <div className="flex items-center">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  stepItem.active ? 'bg-primary text-white' : 'bg-neutral-200 text-neutral-600'
                }`}>
                  {stepItem.number}
                </div>
                <span className={`ml-2 text-sm ${
                  stepItem.active ? 'text-primary font-medium' : 'text-neutral-600'
                }`}>
                  {stepItem.title}
                </span>
              </div>
              {index < steps.length - 1 && (
                <div className={`w-8 h-0.5 mx-4 ${
                  step > stepItem.number ? 'bg-primary' : 'bg-neutral-200'
                }`}></div>
              )}
            </React.Fragment>
          ))}
        </div>

        <Card variant="elevated">
          <Card.Content>
            <form onSubmit={handleSubmit} className="space-y-4">
              {error && (
                <div className="p-3 bg-error/10 border border-error/20 rounded-lg">
                  <p className="text-sm text-error">{error}</p>
                </div>
              )}

              {step === 1 && (
                <>
                  <Input
                    label="Full Name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Enter your full name"
                    required
                  />

                  <Input
                    label="Email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="Enter your email"
                    required
                  />

                  <Input
                    label="Password"
                    type="password"
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    placeholder="Create a password"
                    required
                  />

                  <Input
                    label="Confirm Password"
                    type="password"
                    value={formData.confirmPassword}
                    onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                    placeholder="Confirm your password"
                    required
                  />
                </>
              )}

              {step === 2 && (
                <>
                  <div>
                    <label className="block text-sm font-medium text-neutral-700 mb-3">
                      I am a...
                    </label>
                    <div className="space-y-3">
                      <label className="flex items-center p-3 border border-neutral-300 rounded-lg cursor-pointer hover:bg-neutral-50">
                        <input
                          type="radio"
                          name="role"
                          value="creator"
                          checked={formData.role === 'creator'}
                          onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                          className="mr-3"
                        />
                        <div>
                          <p className="font-medium text-neutral-900">Creator</p>
                          <p className="text-sm text-neutral-600">I offer creative services to clients</p>
                        </div>
                      </label>
                      <label className="flex items-center p-3 border border-neutral-300 rounded-lg cursor-pointer hover:bg-neutral-50">
                        <input
                          type="radio"
                          name="role"
                          value="client"
                          checked={formData.role === 'client'}
                          onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                          className="mr-3"
                        />
                        <div>
                          <p className="font-medium text-neutral-900">Client</p>
                          <p className="text-sm text-neutral-600">I need creative services for my projects</p>
                        </div>
                      </label>
                    </div>
                  </div>

                  <div className="border-t border-neutral-200 pt-4">
                    <label className="flex items-start">
                      <input
                        type="checkbox"
                        checked={formData.agreeToTerms}
                        onChange={(e) => setFormData({ ...formData, agreeToTerms: e.target.checked })}
                        className="mt-1 mr-3"
                        required
                      />
                      <span className="text-sm text-neutral-600">
                        I agree to the{' '}
                        <Link to="/terms" className="text-primary hover:underline">
                          Terms of Service
                        </Link>{' '}
                        and{' '}
                        <Link to="/privacy" className="text-primary hover:underline">
                          Privacy Policy
                        </Link>
                      </span>
                    </label>
                  </div>
                </>
              )}

              <div className="flex space-x-3">
                {step > 1 && (
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setStep(step - 1)}
                    className="flex-1"
                  >
                    Back
                  </Button>
                )}
                <Button type="submit" className="flex-1" disabled={loading}>
                  {loading ? 'Creating Account...' : step === 1 ? 'Next' : 'Create Account'}
                </Button>
              </div>
            </form>
          </Card.Content>
        </Card>

        <div className="text-center mt-6">
          <p className="text-neutral-600">
            Already have an account?{' '}
            <Link to="/login" className="text-primary hover:underline font-medium">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}

export default Register