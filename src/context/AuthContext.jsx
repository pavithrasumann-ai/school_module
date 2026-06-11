import React, { createContext, useContext, useState, useEffect } from 'react'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('school_user')
    return saved ? JSON.parse(saved) : null
  })
  const [sosTriggered, setSosTriggered] = useState(false)
  const [alerts, setAlerts] = useState([])

  const login = (email, password, role) => {
    // Simple mock authentication
    let name = ''
    if (role === 'admin') name = 'System Admin'
    else if (role === 'principal') name = 'Principal Sharma'
    else if (role === 'teacher') name = 'Mr. Arun Kumar'
    else if (role === 'student') name = 'Pavithra S.'
    else if (role === 'parent') name = 'Parthiban (Guardian)'

    const userData = { email, role, name, id: role === 'student' ? 'S001' : 'U002' }
    setUser(userData)
    localStorage.setItem('school_user', JSON.stringify(userData))
    return true
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('school_user')
  }

  const triggerSOS = (type = 'medical') => {
    setSosTriggered(true)
    const newAlert = {
      id: Date.now(),
      title: 'EMERGENCY SOS ALERT',
      description: `Emergency ${type} alert triggered by ${user?.name || 'Anonymous User'}!`,
      type: 'emergency',
      time: 'Just now',
      read: false,
    }
    setAlerts(prev => [newAlert, ...prev])
  }

  const clearSOS = () => {
    setSosTriggered(false)
  }

  return (
    <AuthContext.Provider value={{
      user,
      login,
      logout,
      sosTriggered,
      triggerSOS,
      clearSOS,
      alerts,
      setAlerts
    }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}
