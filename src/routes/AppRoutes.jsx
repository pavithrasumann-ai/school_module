import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Dashboard from '../pages/Dashboard'
import Attendance from '../pages/Attendance'
import Assignments from '../pages/Assignments'
import Examinations from '../pages/Examinations'
import AIAssistant from '../pages/AIAssistant'
import DigitalID from '../pages/DigitalID'
import Settings from '../pages/Settings'
import Login from '../pages/Login'
import NotFound from '../pages/NotFound'
import StudentManagement from '../pages/StudentManagement'
import TransportationDashboard from '../pages/TransportationDashboard'
import AlertCenter from '../pages/AlertCenter'
import AcademicReports from '../pages/AcademicReports'
import ForgotPassword from '../pages/ForgotPassword'
import ResetPassword from '../pages/ResetPassword'

// New Pages
import MyProgress from '../pages/MyProgress'
import FeeManagement from '../pages/FeeManagement'
import Communication from '../pages/Communication'
import Timetable from '../pages/Timetable'
import UserManagement from '../pages/UserManagement'
import SchoolManagement from '../pages/SchoolManagement'

// Student specific pages
import StudentDashboard from '../pages/StudentDashboard'
import StudentAttendance from '../pages/StudentAttendance'
import StudentAssignments from '../pages/StudentAssignments'
import StudentExaminations from '../pages/StudentExaminations'
import StudentDigitalID from '../pages/StudentDigitalID'
import StudentNotifications from '../pages/StudentNotifications'
import StudentAIInsights from '../pages/StudentAIInsights'
import StudentProfileSettings from '../pages/StudentProfileSettings'
import StudentHelpSupport from '../pages/StudentHelpSupport'
import StudentAnnouncements from '../pages/StudentAnnouncements'
import StudentLibrary from '../pages/StudentLibrary'
import StudentHallTicket from '../pages/StudentHallTicket'

export default function AppRoutes(){
  return (
    <Routes>
      <Route path="/login" element={<Login/>} />
      <Route path="/forgot-password" element={<ForgotPassword/>} />
      <Route path="/reset-password" element={<ResetPassword/>} />
      
      {/* Student Specific Routes */}
      <Route path="/student/dashboard" element={<StudentDashboard />} />
      <Route path="/student/attendance" element={<StudentAttendance />} />
      <Route path="/student/assignments" element={<StudentAssignments />} />
      <Route path="/student/examinations" element={<StudentExaminations />} />
      <Route path="/student/digital-id" element={<StudentDigitalID />} />
      <Route path="/student/notifications" element={<StudentNotifications />} />
      <Route path="/student/ai-insights" element={<StudentAIInsights />} />
      <Route path="/student/profile-settings" element={<StudentProfileSettings />} />
      <Route path="/student/help-support" element={<StudentHelpSupport />} />
      <Route path="/student/announcements" element={<StudentAnnouncements />} />
      <Route path="/student/library" element={<StudentLibrary />} />
      <Route path="/student/hall-ticket" element={<StudentHallTicket />} />
      <Route path="/" element={<Dashboard/>} />
      <Route path="/attendance" element={<Attendance/>} />
      <Route path="/assignments" element={<Assignments/>} />
      <Route path="/examinations" element={<Examinations/>} />
      <Route path="/ai" element={<AIAssistant/>} />
      <Route path="/id" element={<DigitalID/>} />
      <Route path="/settings" element={<Settings/>} />
      <Route path="/progress" element={<MyProgress />} />
      <Route path="/fees" element={<FeeManagement />} />
      <Route path="/communication" element={<Communication />} />
      <Route path="/timetable" element={<Timetable />} />
      
      {/* Principal, Admin, Teacher specific routes */}
      <Route path="/students" element={<StudentManagement />} />
      <Route path="/staff" element={<UserManagement />} />
      <Route path="/academic-monitoring" element={<Attendance />} />
      <Route path="/users" element={<UserManagement />} />
      <Route path="/school-mgmt" element={<SchoolManagement />} />
      <Route path="/transport" element={<TransportationDashboard />} />
      <Route path="/tracking" element={<TransportationDashboard />} />
      <Route path="/notifications" element={<AlertCenter />} />
      <Route path="/marks" element={<AcademicReports />} />
      <Route path="/reports" element={<AcademicReports />} />
      
      <Route path="*" element={<NotFound/>} />
    </Routes>
  )
}
