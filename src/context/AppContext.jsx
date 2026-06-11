import React, { createContext, useContext, useState, useEffect } from 'react'

const AppContext = createContext(null)

export function AppProvider({ children }) {
  const [userRole, setUserRole] = useState(() => {
    const saved = localStorage.getItem('school_user')
    if (saved) {
      try {
        const u = JSON.parse(saved)
        return u.role || 'student'
      } catch (e) {
        return 'student'
      }
    }
    return 'student'
  }) // 'admin' | 'principal' | 'teacher' | 'student' | 'parent'
  const [darkMode, setDarkMode] = useState(() => {
    if (typeof window !== 'undefined') {
      return window.matchMedia('(prefers-color-scheme: dark)').matches
    }
    return false
  })
  const [sidebarOpen, setSidebarOpen] = useState(false)        // mobile overlay
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false) // desktop collapse

  // School type: 'cbse' | 'icse' | 'state_board' | 'matriculation' | 'international'
  const [schoolType, setSchoolTypeState] = useState(() => {
    return localStorage.getItem('school_type') || 'cbse'
  })

  // School level: 'primary' | 'secondary' | 'higher_secondary' | 'all'
  const [schoolLevel, setSchoolLevelState] = useState(() => {
    return localStorage.getItem('school_level') || 'higher_secondary'
  })

  const setSchoolType = (val) => {
    setSchoolTypeState(val)
    localStorage.setItem('school_type', val)
  }

  const setSchoolLevel = (val) => {
    setSchoolLevelState(val)
    localStorage.setItem('school_level', val)
  }

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode)
  }, [darkMode])

  return (
    <AppContext.Provider value={{
      userRole, setUserRole,
      darkMode, setDarkMode,
      sidebarOpen, setSidebarOpen,
      sidebarCollapsed, setSidebarCollapsed,
      schoolType, setSchoolType,
      schoolLevel, setSchoolLevel,
    }}>
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  return useContext(AppContext)
}
