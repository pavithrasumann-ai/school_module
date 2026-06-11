import React from 'react'
import { useLocation, Navigate } from 'react-router-dom'
import Sidebar from './components/Sidebar'
import Navbar from './components/Navbar'
import AppRoutes from './routes/AppRoutes'
import { useApp } from './context/AppContext'
import { useAuth } from './context/AuthContext'

const AUTH_PATHS = ['/login', '/forgot-password', '/reset-password']

export default function App() {
  const { sidebarCollapsed } = useApp()
  const { user } = useAuth()
  const location = useLocation()
  const isAuthPage = AUTH_PATHS.includes(location.pathname)

  if (isAuthPage) {
    return <AppRoutes />
  }

  if (!user) {
    return <Navigate to="/login" replace />
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] dark:bg-slate-950 font-sans antialiased transition-colors duration-300">
      <Sidebar />

      {/* Main content — shifts right on desktop based on sidebar state */}
      <div
        className={`min-h-screen flex flex-col transition-all duration-300 ease-in-out
          ${sidebarCollapsed ? 'md:pl-20' : 'md:pl-64'}`}
      >
        <Navbar />
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-screen-2xl mx-auto w-full">
          <AppRoutes />
        </main>
      </div>
    </div>
  )
}
