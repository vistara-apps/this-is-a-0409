import React, { createContext, useContext, useState, useEffect } from 'react'

const ProjectContext = createContext({})

export function useProjects() {
  return useContext(ProjectContext)
}

export function ProjectProvider({ children }) {
  const [projects, setProjects] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Load mock data
    const mockProjects = [
      {
        id: '1',
        title: 'Brand Identity for Tech Startup',
        description: 'Complete brand identity package including logo, colors, and guidelines',
        status: 'in-progress',
        dueDate: '2024-02-15',
        budget: 2500,
        clientId: 'client1',
        creatorId: 'creator1',
        progress: 65,
        tasks: [
          { id: 't1', title: 'Logo Design', status: 'completed', dueDate: '2024-01-20' },
          { id: 't2', title: 'Color Palette', status: 'completed', dueDate: '2024-01-25' },
          { id: 't3', title: 'Brand Guidelines', status: 'in-progress', dueDate: '2024-02-10' },
          { id: 't4', title: 'Final Presentation', status: 'pending', dueDate: '2024-02-15' }
        ]
      },
      {
        id: '2',
        title: 'Website Redesign',
        description: 'Modern website redesign with focus on user experience',
        status: 'pending',
        dueDate: '2024-03-01',
        budget: 4000,
        clientId: 'client2',
        creatorId: 'creator1',
        progress: 20,
        tasks: [
          { id: 't5', title: 'Research & Discovery', status: 'in-progress', dueDate: '2024-01-30' },
          { id: 't6', title: 'Wireframes', status: 'pending', dueDate: '2024-02-10' },
          { id: 't7', title: 'Visual Design', status: 'pending', dueDate: '2024-02-20' },
          { id: 't8', title: 'Development', status: 'pending', dueDate: '2024-02-28' }
        ]
      },
      {
        id: '3',
        title: 'Mobile App UI Design',
        description: 'Clean and modern UI design for fitness tracking app',
        status: 'completed',
        dueDate: '2024-01-10',
        budget: 3200,
        clientId: 'client3',
        creatorId: 'creator1',
        progress: 100,
        tasks: [
          { id: 't9', title: 'User Research', status: 'completed', dueDate: '2023-12-15' },
          { id: 't10', title: 'UI Design', status: 'completed', dueDate: '2024-01-05' },
          { id: 't11', title: 'Prototype', status: 'completed', dueDate: '2024-01-10' }
        ]
      }
    ]
    
    setProjects(mockProjects)
    setLoading(false)
  }, [])

  const createProject = (projectData) => {
    const newProject = {
      id: Date.now().toString(),
      ...projectData,
      status: 'pending',
      progress: 0,
      tasks: []
    }
    setProjects(prev => [...prev, newProject])
    return newProject
  }

  const updateProject = (id, updates) => {
    setProjects(prev => 
      prev.map(project => 
        project.id === id ? { ...project, ...updates } : project
      )
    )
  }

  const deleteProject = (id) => {
    setProjects(prev => prev.filter(project => project.id !== id))
  }

  const addTask = (projectId, task) => {
    const newTask = {
      id: Date.now().toString(),
      ...task,
      status: 'pending'
    }
    
    setProjects(prev => 
      prev.map(project => 
        project.id === projectId 
          ? { ...project, tasks: [...project.tasks, newTask] }
          : project
      )
    )
  }

  const updateTask = (projectId, taskId, updates) => {
    setProjects(prev => 
      prev.map(project => 
        project.id === projectId 
          ? {
              ...project,
              tasks: project.tasks.map(task => 
                task.id === taskId ? { ...task, ...updates } : task
              )
            }
          : project
      )
    )
  }

  const value = {
    projects,
    createProject,
    updateProject,
    deleteProject,
    addTask,
    updateTask,
    loading
  }

  return (
    <ProjectContext.Provider value={value}>
      {children}
    </ProjectContext.Provider>
  )
}