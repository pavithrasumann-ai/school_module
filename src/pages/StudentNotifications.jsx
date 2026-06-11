import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Bell, BookOpen, Calendar, AlertTriangle, Megaphone, ChevronRight, Check, Filter } from 'lucide-react'
import PageWrapper from '../components/PageWrapper'

const FILTERS = ['All', 'Assignments', 'Examinations', 'Attendance', 'Announcements', 'General']

const NOTIFICATIONS = [
  { id: 1, type: 'Assignments', title: 'Mathematics Assignment Due Tomorrow', desc: 'Algebra Worksheet – Chapter 5 is due on June 10, 2026. Submit before 11:59 PM.', time: '2 hours ago', read: false, icon: BookOpen, color: 'text-[#3B82F6]', bg: 'bg-blue-50' },
  { id: 2, type: 'Examinations', title: 'Final Exam Schedule Released', desc: 'Final examinations begin June 20, 2026. Download your hall ticket from the Examinations module.', time: '5 hours ago', read: false, icon: Calendar, color: 'text-[#8B5CF6]', bg: 'bg-violet-50' },
  { id: 3, type: 'Attendance', title: 'Attendance Warning – Chemistry', desc: 'Your attendance in Chemistry is 88%. Maintain above 85% to avoid shortage.', time: '1 day ago', read: false, icon: AlertTriangle, color: 'text-[#F59E0B]', bg: 'bg-amber-50' },
  { id: 4, type: 'Announcements', title: 'Cultural Fest Registration Open', desc: 'Annual cultural fest "Spectra 2026" registrations open. Last date: June 15, 2026.', time: '1 day ago', read: true, icon: Megaphone, color: 'text-[#22C55E]', bg: 'bg-emerald-50' },
  { id: 5, type: 'Assignments', title: 'Physics Lab Report Graded', desc: 'You scored 85/100 on Newton Laws Lab Report. Check teacher feedback in Assignments.', time: '2 days ago', read: true, icon: BookOpen, color: 'text-[#3B82F6]', bg: 'bg-blue-50' },
  { id: 6, type: 'General', title: 'Library Book Return Reminder', desc: '"Data Structures & Algorithms" is due for return on June 12, 2026.', time: '2 days ago', read: true, icon: Bell, color: 'text-[#64748B]', bg: 'bg-slate-50' },
  { id: 7, type: 'Announcements', title: 'Sports Day – June 25', desc: 'Annual sports day on June 25. All students must report to the ground by 8:00 AM.', time: '3 days ago', read: true, icon: Megaphone, color: 'text-[#22C55E]', bg: 'bg-emerald-50' },
  { id: 8, type: 'Examinations', title: 'Internal Assessment Marks Published', desc: 'CA-3 marks for all subjects are published. Check the Examinations module.', time: '4 days ago', read: true, icon: Calendar, color: 'text-[#8B5CF6]', bg: 'bg-violet-50' },
  { id: 9, type: 'Attendance', title: 'Late Entry Recorded', desc: 'A late entry was recorded on June 3 at 08:42 AM. Reason: Bus delayed.', time: '5 days ago', read: true, icon: AlertTriangle, color: 'text-[#F59E0B]', bg: 'bg-amber-50' },
  { id: 10, type: 'General', title: 'Fee Payment Due – Sem 4', desc: 'Semester 4 fee payment of ₹45,000 is due by June 30, 2026.', time: '1 week ago', read: true, icon: Bell, color: 'text-[#64748B]', bg: 'bg-slate-50' },
]

export default function StudentNotifications() {
  const [filter, setFilter] = useState('All')
  const [notifications, setNotifications] = useState(NOTIFICATIONS)

  const filtered = filter === 'All' ? notifications : notifications.filter(n => n.type === filter)
  const unreadCount = notifications.filter(n => !n.read).length

  const markAllRead = () => setNotifications(prev => prev.map(n => ({ ...n, read: true })))
  const markRead = (id) => setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n))

  return (
    <PageWrapper>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[#0F172A] tracking-tight">Notifications</h1>
          <p className="text-sm font-medium text-[#64748B] mt-0.5">{unreadCount} unread notification{unreadCount !== 1 ? 's' : ''}</p>
        </div>
        {unreadCount > 0 && (
          <button onClick={markAllRead} className="flex items-center gap-1.5 px-4 py-2 bg-white border border-[#E2E8F0] hover:bg-slate-50 rounded-xl text-xs font-bold text-[#64748B] transition-colors">
            <Check size={14} /> Mark all read
          </button>
        )}
      </div>

      {/* Filters */}
      <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-xl overflow-x-auto">
        {FILTERS.map(f => (
          <button key={f} onClick={() => setFilter(f)}
            className={`px-4 py-2 rounded-lg text-xs font-bold whitespace-nowrap transition-all ${filter === f ? 'bg-white text-[#16A34A] shadow-sm' : 'text-[#64748B] hover:text-[#0F172A]'}`}>
            {f}
          </button>
        ))}
      </div>

      {/* Notification List */}
      <div className="space-y-2">
        {filtered.map((n, idx) => (
          <motion.div key={n.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: idx * 0.03 }}
            onClick={() => markRead(n.id)}
            className={`flex items-start gap-4 p-4 rounded-2xl border transition-all cursor-pointer ${n.read ? 'bg-white border-[#E2E8F0] hover:bg-slate-50/50' : 'bg-emerald-50/30 border-emerald-100 hover:bg-emerald-50/50'}`}>
            <div className={`inline-flex p-2.5 rounded-xl shrink-0 ${n.bg}`}>
              <n.icon size={18} className={n.color} />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between gap-2">
                <h3 className={`text-sm leading-snug ${n.read ? 'font-semibold text-[#0F172A]' : 'font-bold text-[#0F172A]'}`}>{n.title}</h3>
                {!n.read && <div className="w-2 h-2 rounded-full bg-[#22C55E] shrink-0 mt-1.5" />}
              </div>
              <p className="text-xs text-[#64748B] mt-1 leading-relaxed line-clamp-2">{n.desc}</p>
              <div className="flex items-center gap-2 mt-2">
                <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded border ${n.bg} ${n.color}`}>{n.type}</span>
                <span className="text-[10px] font-semibold text-[#94A3B8]">{n.time}</span>
              </div>
            </div>
          </motion.div>
        ))}

        {filtered.length === 0 && (
          <div className="flex flex-col items-center justify-center gap-3 py-20 text-center rounded-2xl border-2 border-dashed border-[#E2E8F0]">
            <Bell size={36} className="text-slate-300" />
            <p className="font-bold text-[#64748B] text-xs">No notifications in this category.</p>
          </div>
        )}
      </div>
    </PageWrapper>
  )
}
