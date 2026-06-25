import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { Bell, BookOpen, Calendar, AlertTriangle, Megaphone, ChevronRight, Check, Filter, Sparkles } from 'lucide-react'
import PageWrapper from '../components/PageWrapper'
import { useApp } from '../context/AppContext'

const FILTERS = ['All', 'Assignments', 'Examinations', 'Attendance', 'Announcements', 'General']

const ICON_MAP = {
  BookOpen: BookOpen,
  Calendar: Calendar,
  AlertTriangle: AlertTriangle,
  Megaphone: Megaphone,
  Bell: Bell,
  Sparkles: Sparkles
}

export default function StudentNotifications() {
  const { notifications, setNotifications } = useApp()
  const [filter, setFilter] = useState('All')
  const navigate = useNavigate()

  const list = notifications || []
  const filtered = filter === 'All' ? list : list.filter(n => n.type === filter)
  const unreadCount = list.filter(n => !n.read).length

  const markAllRead = () => {
    const updated = list.map(n => ({ ...n, read: true }))
    setNotifications(updated)
  }

  const handleNotificationClick = (n) => {
    // 1. Mark as read
    const updated = list.map(notif => notif.id === n.id ? { ...notif, read: true } : notif)
    setNotifications(updated)

    // 2. Navigate based on notification ID
    switch (n.id) {
      case 1: // Mathematics Assignment Due Tomorrow
        navigate('/student/assignments', { state: { highlightId: 9, tab: 'Pending' } })
        break
      case 2: // Final Exam Schedule Released
        navigate('/student/examinations', { state: { highlightSection: 'exam-schedule' } })
        break
      case 3: // Attendance Warning - Chemistry
        navigate('/student/attendance', { state: { highlightSubject: 'Chemistry' } })
        break
      case 4: // Cultural Fest Registration Open
        navigate('/student/announcements', { state: { highlightId: 101 } })
        break
      case 5: // Physics Lab Report Graded
        navigate('/student/assignments', { state: { highlightId: 10, tab: 'Graded' } })
        break
      case 6: // Library Book Return Reminder
        navigate('/student/library', { state: { highlightId: 201 } })
        break
      case 7: // Sports Day - June 25
        navigate('/student/announcements', { state: { highlightId: 102 } })
        break
      case 8: // Internal Assessment Marks Published
        navigate('/student/examinations', { state: { highlightSection: 'internal-marks' } })
        break
      case 9: // Late Entry Recorded
        navigate('/student/attendance', { state: { highlightHistory: 'Late' } })
        break
      case 10: // Fee Payment Due - Sem 4
        navigate('/fees')
        break
      case 11: // New Study Recommendation
        navigate('/student/ai-insights', { state: { highlightRecommendation: 'Practice Algebra Chapter 5' } })
        break
      default:
        break
    }
  }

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
        {filtered.map((n, idx) => {
          const IconComponent = ICON_MAP[n.iconName] || Bell
          return (
            <motion.div key={n.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: idx * 0.03 }}
              onClick={() => handleNotificationClick(n)}
              className={`flex items-start gap-4 p-4 rounded-2xl border transition-all cursor-pointer ${n.read ? 'bg-white border-[#E2E8F0] hover:bg-slate-50/50' : 'bg-emerald-50/30 border-emerald-100 hover:bg-emerald-50/50'}`}>
              <div className={`inline-flex p-2.5 rounded-xl shrink-0 ${n.bg}`}>
                <IconComponent size={18} className={n.color} />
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
          )
        })}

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
