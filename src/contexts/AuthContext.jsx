import React, { createContext, useContext, useState, useEffect } from 'react'

const AuthContext = createContext({})

export function useAuth() {
  return useContext(AuthContext)
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Simulate auth check
    const storedUser = localStorage.getItem('creatorflow_user')
    if (storedUser) {
      setUser(JSON.parse(storedUser))
    }
    setLoading(false)
  }, [])

  const login = async (email, password) => {
    // Simulate login
    const mockUser = {
      id: '1',
      email,
      username: email.split('@')[0],
      role: 'creator',
      profileDetails: {
        name: 'John Doe',
        bio: 'Creative professional specializing in digital design',
        skills: ['UI/UX Design', 'Branding', 'Web Development'],
        portfolioUrl: 'https://johndoe.com'
      }
    }
    localStorage.setItem('creatorflow_user', JSON.stringify(mockUser))
    setUser(mockUser)
    return mockUser
  }

  const register = async (userData) => {
    // Simulate registration
    const newUser = {
      id: Date.now().toString(),
      ...userData,
      profileDetails: {
        name: userData.name,
        bio: '',
        skills: [],
        portfolioUrl: ''
      }
    }
    localStorage.setItem('creatorflow_user', JSON.stringify(newUser))
    setUser(newUser)
    return newUser
  }

  const logout = () => {
    localStorage.removeItem('creatorflow_user')
    setUser(null)
  }

  const updateProfile = (profileData) => {
    const updatedUser = {
      ...user,
      profileDetails: {
        ...user.profileDetails,
        ...profileData
      }
    }
    localStorage.setItem('creatorflow_user', JSON.stringify(updatedUser))
    setUser(updatedUser)
  }

  const value = {
    user,
    login,
    register,
    logout,
    updateProfile,
    loading
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}