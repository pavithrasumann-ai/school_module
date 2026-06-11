import React from 'react'
import { Navigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import AdminDashboard from './AdminDashboard'
import TeacherDashboard from './TeacherDashboard'
import StudentDashboard from './StudentDashboard'
import ParentDashboard from './ParentDashboard'
import PrincipalDashboard from './PrincipalDashboard'

export default function Dashboard() {
  const { userRole } = useApp()

  if (userRole === 'admin') {
    return <AdminDashboard />
  }
  if (userRole === 'principal') {
    return <PrincipalDashboard />
  }
  if (userRole === 'teacher') {
    return <TeacherDashboard />
  }
  if (userRole === 'parent') {
    return <ParentDashboard />
  }
  
  // Default to redirect student role to the student dashboard
  return <Navigate to="/student/dashboard" replace />
}
