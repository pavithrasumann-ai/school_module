import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Clock, TrendingUp, AlertTriangle, CheckCircle, Save, SlidersHorizontal, UserCheck, Calendar } from 'lucide-react'
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line
} from 'recharts'
import PageWrapper from '../components/PageWrapper'
import { useApp } from '../context/AppContext'
import { students, monthlyAttendance } from '../data/mockData'
import { cn } from '../lib/utils'

// Student/Parent Data
const SUBJECT_STATS = [
  { subject: 'Mathematics',    rate: 95 },
  { subject: 'Physics',        rate: 92 },
  { subject: 'Chemistry',      rate: 88 },
  { subject: 'English',        rate: 98 },
  { subject: 'Computer Sci.',  rate: 97 },
]

const STUDENT_SUMMARY = [
  { label: 'Overall Rate',   value: '96%',   note: '+2.4% from last month', icon: TrendingUp,    color: 'text-emerald-505 text-emerald-600', bg: 'bg-emerald-50' },
  { label: 'Days Present',   value: '142',   note: 'Out of 150 school days', icon: CheckCircle,  color: 'text-indigo-505 text-indigo-650',  bg: 'bg-indigo-50' },
  { label: 'Medical Leaves', value: '4',     note: 'All approved',           icon: Clock,        color: 'text-amber-505 text-amber-600',   bg: 'bg-amber-50' },
  { label: 'Late Entries',   value: '2',     note: 'Requires attention',     icon: AlertTriangle, color: 'text-rose-505 text-rose-600',  bg: 'bg-rose-50' },
]

export default function Attendance() {
  const { userRole } = useApp()

  // State for Teacher
  const [teacherAttendance, setTeacherAttendance] = useState(() => {
    return students.reduce((acc, s) => {
      acc[s.id] = 'Present'
      return acc
    }, {})
  })

  // State for Admin/Principal
  const [selectedDept, setSelectedDept] = useState('All')
  const [selectedClass, setSelectedClass] = useState('All')

  const handleAttendanceChange = (id, status) => {
    setTeacherAttendance(prev => ({ ...prev, [id]: status }))
  }

  const handleSaveAttendance = () => {
    alert('Attendance register submitted and synced to central database successfully!')
  }

  // 1. Render Student / Parent view
  const renderStudentView = () => (
    <div className="space-y-6">
      {/* Summary cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {STUDENT_SUMMARY.map(({ label, value, note, icon: Icon, color, bg }) => (
          <div key={label} className="bg-white rounded-2xl border border-[#E2E8F0] p-5 shadow-[0_4px_12px_rgba(15,23,42,0.02)]">
            <div className={`inline-flex p-2 rounded-xl mb-4 ${bg}`}>
              <Icon size={20} className={color} />
            </div>
            <p className="text-2xl font-bold text-[#0F172A]">{value}</p>
            <p className="text-xs font-semibold text-[#64748B] mt-0.5">{label}</p>
            <p className={`text-xs font-bold mt-2 ${color}`}>{note}</p>
          </div>
        ))}
      </div>

      {/* Chart + Subject breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Monthly trend */}
        <div className="bg-white rounded-[20px] border border-[#E2E8F0] p-6 shadow-[0_4px_12px_rgba(15,23,42,0.02)]">
          <h2 className="text-sm font-bold text-[#0F172A] mb-6">Monthly Attendance Trend</h2>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthlyAttendance} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#64748B' }} />
                <YAxis domain={[80, 100]} axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#64748B' }} />
                <Tooltip
                  contentStyle={{ background: '#ffffff', border: '1px solid #E2E8F0', borderRadius: 12, fontSize: 11, fontWeight: 600 }}
                  cursor={{ fill: '#f8fafc' }}
                />
                <Bar dataKey="rate" fill="#22C55E" radius={[8, 8, 4, 4]} maxBarSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Subject breakdown */}
        <div className="bg-white rounded-[20px] border border-[#E2E8F0] p-6 shadow-[0_4px_12px_rgba(15,23,42,0.02)]">
          <h2 className="text-sm font-bold text-[#0F172A] mb-6">Subject-wise Breakdown</h2>
          <div className="space-y-4">
            {SUBJECT_STATS.map(({ subject, rate }, i) => (
              <div key={subject}>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-xs font-bold text-[#0F172A]">{subject}</span>
                  <span className={`text-xs font-bold ${rate >= 95 ? 'text-[#22C55E]' : rate >= 90 ? 'text-[#F59E0B]' : 'text-[#EF4444]'}`}>{rate}%</span>
                </div>
                <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${rate}%` }}
                    transition={{ duration: 0.9, delay: i * 0.1, ease: 'easeOut' }}
                    className={`h-full rounded-full ${rate >= 95 ? 'bg-[#22C55E]' : rate >= 90 ? 'bg-[#F59E0B]' : 'bg-[#EF4444]'}`}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )

  // 2. Render Teacher view
  const renderTeacherView = () => (
    <div className="bg-white rounded-[20px] border border-[#E2E8F0] p-6 shadow-[0_4px_12px_rgba(15,23,42,0.02)] space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-4 border-b border-[#E2E8F0] pb-4">
        <div>
          <h3 className="font-bold text-[#0F172A] text-base">Class Attendance Registry</h3>
          <p className="text-xs text-[#64748B] mt-0.5">Grade: 10A • Date: {new Date().toLocaleDateString(undefined, { dateStyle: 'long' })}</p>
        </div>
        <button
          onClick={handleSaveAttendance}
          className="flex items-center gap-1.5 px-4 py-2 bg-[#22C55E] text-white rounded-xl font-bold text-xs hover:bg-[#16A34A] transition-colors"
        >
          <Save size={14} />
          Submit Register
        </button>
      </div>

      <div className="space-y-3">
        {students.map((s) => (
          <div key={s.id} className="flex items-center justify-between p-4 rounded-xl border border-[#E2E8F0] bg-slate-50/50">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-green-50 flex items-center justify-center font-bold text-[#16A34A]">
                {s.name.charAt(0)}
              </div>
              <div>
                <p className="text-xs font-bold text-[#0F172A] leading-tight">{s.name}</p>
                <p className="text-[10px] text-[#64748B] font-semibold mt-0.5">Roll No: {s.rollNumber} | Class: {s.class}</p>
              </div>
            </div>

            <div className="flex gap-2">
              {['Present', 'Absent', 'Late'].map(status => (
                <button
                  key={status}
                  onClick={() => handleAttendanceChange(s.id, status)}
                  className={cn(
                    'px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all border',
                    teacherAttendance[s.id] === status
                      ? status === 'Present' ? 'bg-[#F0FDF4] border-green-200 text-[#16A34A]' :
                        status === 'Absent' ? 'bg-red-50 border-red-200 text-red-650' :
                                              'bg-amber-50 border-amber-200 text-amber-650'
                      : 'bg-white border-[#E2E8F0] text-[#64748B] hover:bg-slate-50'
                  )}
                >
                  {status}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )

  // 3. Render Admin/Principal view
  const renderAdminView = () => (
    <div className="space-y-6">
      {/* Analytics filter toolbar */}
      <div className="bg-white rounded-[20px] border border-[#E2E8F0] p-5 shadow-[0_4px_12px_rgba(15,23,42,0.02)] flex flex-wrap gap-4 items-center justify-between">
        <div className="flex items-center gap-2 text-xs font-bold text-[#64748B] uppercase tracking-wider">
          <SlidersHorizontal size={14} /> Filters:
        </div>
        <div className="flex items-center gap-3">
          <select
            value={selectedDept}
            onChange={(e) => setSelectedDept(e.target.value)}
            className="h-10 text-xs font-bold bg-slate-50 border border-[#E2E8F0] rounded-xl px-3 outline-none"
          >
            <option value="All">All Departments</option>
            <option value="Science">Science</option>
            <option value="Commerce">Commerce</option>
            <option value="Arts">Arts</option>
          </select>
          <select
            value={selectedClass}
            onChange={(e) => setSelectedClass(e.target.value)}
            className="h-10 text-xs font-bold bg-slate-50 border border-[#E2E8F0] rounded-xl px-3 outline-none"
          >
            <option value="All">All Classes</option>
            <option value="Class 10A">Class 10A</option>
            <option value="Class 11B">Class 11B</option>
            <option value="Class 12A">Class 12A</option>
          </select>
        </div>
      </div>

      {/* Grid statistics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white border border-[#E2E8F0] rounded-[20px] p-6 shadow-sm">
          <h3 className="text-xs font-bold text-[#64748B] uppercase tracking-wider mb-2">Daily Presence Average</h3>
          <p className="text-3xl font-bold text-[#0F172A]">94.8%</p>
          <div className="mt-4 flex items-center gap-2">
            <span className="text-xs font-bold text-[#22C55E] bg-[#F0FDF4] px-2 py-0.5 rounded-lg border border-green-150">↑ 0.5% today</span>
            <span className="text-[10px] font-semibold text-[#64748B]">vs yesterday average</span>
          </div>
        </div>

        <div className="bg-white border border-[#E2E8F0] rounded-[20px] p-6 shadow-sm">
          <h3 className="text-xs font-bold text-[#64748B] uppercase tracking-wider mb-2">Class with Highest Presence</h3>
          <p className="text-2xl font-bold text-[#0F172A]">Grade 12A Science</p>
          <p className="text-xs font-semibold text-[#22C55E] mt-2">98.2% monthly rate</p>
        </div>

        <div className="bg-white border border-[#E2E8F0] rounded-[20px] p-6 shadow-sm">
          <h3 className="text-xs font-bold text-[#64748B] uppercase tracking-wider mb-2">Action Required (Critical attendance)</h3>
          <p className="text-3xl font-bold text-[#EF4444]">4 Students</p>
          <p className="text-xs font-semibold text-[#64748B] mt-2">Attendance rate fell below 75% threshold</p>
        </div>
      </div>

      {/* Analytics Charts */}
      <div className="bg-white rounded-[20px] border border-[#E2E8F0] p-6 shadow-[0_4px_12px_rgba(15,23,42,0.02)]">
        <h2 className="text-sm font-bold text-[#0F172A] mb-6">School-wide Monthly Attendance Report</h2>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={monthlyAttendance} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
              <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#64748B' }} />
              <YAxis domain={[80, 100]} axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#64748B' }} />
              <Tooltip
                contentStyle={{ background: '#ffffff', border: '1px solid #E2E8F0', borderRadius: 12, fontSize: 11 }}
              />
              <Bar dataKey="rate" fill="#22C55E" radius={[8, 8, 4, 4]} maxBarSize={48} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  )

  return (
    <PageWrapper>
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold text-[#0F172A] tracking-tight">
          {userRole === 'teacher' ? 'Attendance Management' : userRole === 'admin' || userRole === 'principal' ? 'Attendance Analytics' : 'Attendance Overview'}
        </h1>
        <p className="text-sm font-medium text-[#64748B] mt-0.5">
          {userRole === 'teacher' ? 'Manage and file daily presence registers.' : userRole === 'admin' || userRole === 'principal' ? 'Overview of school-wide attendance logs and critical dropouts.' : 'Monitoring your presence records and trends.'}
        </p>
      </div>

      {/* Dynamic Render based on Active Role */}
      {userRole === 'student' || userRole === 'parent' ? renderStudentView() : null}
      {userRole === 'teacher' ? renderTeacherView() : null}
      {userRole === 'admin' || userRole === 'principal' ? renderAdminView() : null}
    </PageWrapper>
  )
}
