import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { BookOpen, Calendar, ClipboardCheck, PlusCircle, Send, CheckCircle2, Star, Clock } from 'lucide-react'
import PageWrapper from '../components/PageWrapper'
import { useApp } from '../context/AppContext'
import { cn } from '../lib/utils'

// Mock Data
const initialAssignments = [
  { id: 1, title: 'Algebra Worksheet — Exercises 1 to 5', subject: 'Mathematics', status: 'Pending', priority: 'High', dueDate: 'Tomorrow', dateAdded: 'Today', teacher: 'Mr. Arun Kumar', feedback: '' },
  { id: 2, title: 'Laws of Motion Notes & Practice', subject: 'Physics', status: 'Completed', priority: 'Medium', dueDate: '10 Jun', dateAdded: 'Yesterday', teacher: 'Mr. Arun Kumar', feedback: 'Good job on the free body diagrams!' },
  { id: 3, title: 'Organic Chemistry Lab Report', subject: 'Chemistry', status: 'Pending', priority: 'Medium', dueDate: '15 Jun', dateAdded: '2 days ago', teacher: 'Dr. Mehta', feedback: '' },
]

export default function Assignments() {
  const { userRole } = useApp()
  const [list, setList] = useState(initialAssignments)

  // Teacher Form State
  const [title, setTitle] = useState('')
  const [subject, setSubject] = useState('Mathematics')
  const [priority, setPriority] = useState('Medium')
  const [dueDate, setDueDate] = useState('')

  // Handle student submission simulation
  const handleMarkSubmitted = (id) => {
    setList(prev => prev.map(item => {
      if (item.id === id) {
        return { ...item, status: 'Completed', feedback: 'Awaiting grading' }
      }
      return item
    }))
    alert('Assignment marked as submitted!')
  }

  // Handle teacher assignment creation
  const handleCreateAssignment = (e) => {
    e.preventDefault()
    if (!title || !dueDate) return

    const newHw = {
      id: Date.now(),
      title,
      subject,
      status: 'Pending',
      priority,
      dueDate,
      dateAdded: 'Just now',
      teacher: 'Mr. Arun Kumar',
      feedback: ''
    }

    setList(prev => [newHw, ...prev])
    setTitle('')
    setDueDate('')
    alert(`Assignment "${title}" assigned to class successfully!`)
  }

  // 1. Render Student / Parent view
  const renderStudentView = () => {
    const pending = list.filter(a => a.status === 'Pending')
    const completed = list.filter(a => a.status === 'Completed')

    return (
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        {/* Pending Assignments */}
        <div className="lg:col-span-2 space-y-4">
          <div className="bg-white rounded-[20px] border border-[#E2E8F0] p-6 shadow-sm">
            <h2 className="text-sm font-bold text-[#0F172A] mb-4 flex items-center gap-2">
              <Clock size={16} className="text-[#F59E0B]" />
              Pending Homework Tasks
            </h2>
            <div className="space-y-3">
              {pending.map(hw => (
                <div key={hw.id} className="flex justify-between items-center p-4 border border-[#E2E8F0] rounded-xl bg-slate-50/50 hover:bg-slate-50 transition-colors">
                  <div>
                    <h3 className="text-xs font-bold text-[#0F172A]">{hw.title}</h3>
                    <p className="text-[10px] text-[#64748B] font-semibold mt-1 uppercase tracking-wide">
                      {hw.subject} • Issued by {hw.teacher}
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className={cn(
                      "text-[9px] font-extrabold uppercase px-2.5 py-0.5 rounded-lg border",
                      hw.priority === 'High' ? 'bg-red-50 border-red-200 text-[#EF4444]' : 'bg-blue-50 border-blue-200 text-[#3B82F6]'
                    )}>
                      {hw.priority}
                    </span>
                    <span className="text-xs font-bold text-[#64748B] mr-2">Due {hw.dueDate}</span>
                    <button
                      onClick={() => handleMarkSubmitted(hw.id)}
                      className="px-3 py-1.5 bg-[#22C55E] text-white text-[10px] font-bold rounded-lg hover:bg-[#16A34A] transition-colors"
                    >
                      Mark Done
                    </button>
                  </div>
                </div>
              ))}
              {pending.length === 0 && (
                <p className="text-xs text-[#64748B] py-6 text-center">🎉 No pending assignments! All caught up.</p>
              )}
            </div>
          </div>
        </div>

        {/* Completed Assignments & Feedback */}
        <div className="space-y-4">
          <div className="bg-white rounded-[20px] border border-[#E2E8F0] p-6 shadow-sm">
            <h2 className="text-sm font-bold text-[#0F172A] mb-4 flex items-center gap-2">
              <CheckCircle2 size={16} className="text-[#22C55E]" />
              Submitted Assignments
            </h2>
            <div className="space-y-3">
              {completed.map(hw => (
                <div key={hw.id} className="p-4 border border-[#E2E8F0] rounded-xl bg-white space-y-2.5">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="text-xs font-bold text-[#0F172A] leading-tight">{hw.title}</h3>
                      <p className="text-[10px] text-[#64748B] font-bold mt-1 uppercase tracking-wide">{hw.subject}</p>
                    </div>
                    <span className="text-[10px] font-bold text-[#22C55E] bg-[#F0FDF4] border border-green-150 px-2 py-0.5 rounded-lg">Graded</span>
                  </div>
                  {hw.feedback && (
                    <div className="p-3 bg-slate-50 border border-[#E2E8F0] rounded-lg text-[10px] font-semibold text-[#64748B]">
                      <p className="font-bold text-[#0F172A] mb-1 flex items-center gap-1">
                        <Star size={12} className="text-[#F59E0B] fill-[#F59E0B]" />
                        Teacher Feedback:
                      </p>
                      "{hw.feedback}"
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    )
  }

  // 2. Render Teacher view
  const renderTeacherView = () => (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
      {/* Create form */}
      <div className="bg-white rounded-[20px] border border-[#E2E8F0] p-6 shadow-sm space-y-4">
        <h3 className="font-bold text-[#0F172A] text-sm">Assign New Homework</h3>
        <form onSubmit={handleCreateAssignment} className="space-y-4">
          <div className="space-y-1">
            <label className="text-[10px] font-bold text-[#64748B] uppercase tracking-wider">Title</label>
            <input
              type="text" required value={title} onChange={e => setTitle(e.target.value)}
              placeholder="e.g. Exercise 3.2: Laws of Thermodynamics"
              className="w-full h-11 bg-slate-50 border border-[#E2E8F0] rounded-xl px-4 text-xs font-semibold outline-none focus:border-[#22C55E] transition"
            />
          </div>

          <div className="space-y-1">
            <label className="text-[10px] font-bold text-[#64748B] uppercase tracking-wider">Subject</label>
            <select
              value={subject} onChange={e => setSubject(e.target.value)}
              className="w-full h-11 bg-slate-55 bg-slate-50 border border-[#E2E8F0] rounded-xl px-3 text-xs font-semibold outline-none"
            >
              <option>Mathematics</option>
              <option>Physics</option>
              <option>Chemistry</option>
              <option>Computer Science</option>
            </select>
          </div>

          <div className="space-y-1">
            <label className="text-[10px] font-bold text-[#64748B] uppercase tracking-wider">Priority</label>
            <div className="flex gap-2">
              {['Low', 'Medium', 'High'].map(p => (
                <button
                  key={p} type="button" onClick={() => setPriority(p)}
                  className={cn(
                    'flex-1 py-2 rounded-xl text-xs font-bold border transition-all',
                    priority === p
                      ? 'border-[#22C55E] bg-[#F0FDF4] text-[#16A34A]'
                      : 'border-[#E2E8F0] text-[#64748B] bg-transparent'
                  )}
                >
                  {p}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-[10px] font-bold text-[#64748B] uppercase tracking-wider">Due Date</label>
            <input
              type="text" required value={dueDate} onChange={e => setDueDate(e.target.value)}
              placeholder="e.g. 15 Jun"
              className="w-full h-11 bg-slate-50 border border-[#E2E8F0] rounded-xl px-4 text-xs font-semibold outline-none focus:border-[#22C55E] transition"
            />
          </div>

          <button type="submit" className="w-full h-11 bg-[#22C55E] hover:bg-[#16A34A] text-white rounded-xl font-bold flex items-center justify-center gap-1.5 transition text-xs">
            <Send size={13} /> Publish Homework
          </button>
        </form>
      </div>

      {/* Tracker list */}
      <div className="lg:col-span-2 bg-white rounded-[20px] border border-[#E2E8F0] p-6 shadow-sm">
        <h3 className="font-bold text-[#0F172A] text-sm mb-4">Class Submissions Tracker</h3>
        <div className="space-y-3">
          {[
            { name: 'Algebra Worksheet', submissions: '18 / 20 Submitted', due: 'Due 15 Jun', type: 'Maths' },
            { name: 'Physics Notes — Newton laws', submissions: '20 / 20 Submitted', due: 'Completed', type: 'Physics' },
          ].map((item, idx) => (
            <div key={idx} className="flex justify-between items-center p-4 border border-[#E2E8F0] rounded-xl bg-slate-50/50">
              <div>
                <p className="font-bold text-[#0F172A] text-xs">{item.name}</p>
                <p className="text-[10px] text-[#64748B] font-semibold mt-0.5 uppercase tracking-wider">{item.type} • {item.due}</p>
              </div>
              <span className="px-3 py-1 bg-green-50 border border-green-150 text-[#16A34A] text-xs font-bold rounded-lg">
                {item.submissions}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )

  // 3. Render Admin/Principal view
  const renderAdminView = () => (
    <div className="bg-white rounded-[20px] border border-[#E2E8F0] p-6 shadow-sm space-y-6">
      <h3 className="font-bold text-[#0F172A] text-sm">School-wide Assignments Submission Statistics</h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-5 bg-slate-50 border border-[#E2E8F0] rounded-xl text-center">
          <p className="text-3xl font-bold text-[#0F172A]">94.2%</p>
          <p className="text-xs font-semibold text-[#64748B] mt-2">Average Submission Rate</p>
        </div>
        <div className="p-5 bg-slate-50 border border-[#E2E8F0] rounded-xl text-center">
          <p className="text-3xl font-bold text-[#22C55E]">Grade 12A</p>
          <p className="text-xs font-semibold text-[#64748B] mt-2">Highest Submissions (99%)</p>
        </div>
        <div className="p-5 bg-slate-50 border border-[#E2E8F0] rounded-xl text-center">
          <p className="text-3xl font-bold text-[#EF4444]">Grade 10B</p>
          <p className="text-xs font-semibold text-[#64748B] mt-2">Lowest Submissions (76%)</p>
        </div>
      </div>
    </div>
  )

  return (
    <PageWrapper>
      <div>
        <h1 className="text-2xl font-bold text-[#0F172A] tracking-tight">Assignments</h1>
        <p className="text-sm font-medium text-[#64748B] mt-0.5">
          {userRole === 'teacher' ? 'Assign homework and evaluate submissions.' : userRole === 'admin' || userRole === 'principal' ? 'Overview of assignment metrics school-wide.' : 'View details, deadlines, and teacher feedback.'}
        </p>
      </div>

      {userRole === 'student' || userRole === 'parent' ? renderStudentView() : null}
      {userRole === 'teacher' ? renderTeacherView() : null}
      {userRole === 'admin' || userRole === 'principal' ? renderAdminView() : null}
    </PageWrapper>
  )
}
