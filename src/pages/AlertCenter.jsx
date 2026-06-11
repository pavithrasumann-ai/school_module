import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Bell, ShieldAlert, BookOpen, Calendar, Trash2, CheckCheck, Plus } from 'lucide-react'
import PageWrapper from '../components/PageWrapper'
import { notifications as defaultNotifs } from '../data/mockData'
import { cn } from '../lib/utils'

const ICON_MAP = {
  alert:      { icon: ShieldAlert, bg: 'bg-rose-50',    color: 'text-rose-500' },
  exam:       { icon: Calendar,    bg: 'bg-amber-50',   color: 'text-[#F59E0B]' },
  assignment: { icon: BookOpen,    bg: 'bg-blue-50',    color: 'text-[#3B82F6]' },
}

export default function AlertCenter() {
  const [notifs, setNotifs] = useState(defaultNotifs)
  const [filter, setFilter] = useState('All')

  const handleMarkAllRead = () => {
    setNotifs(prev => prev.map(n => ({ ...n, read: true })))
  }

  const handleDelete = (id) => {
    setNotifs(prev => prev.filter(n => n.id !== id))
  }

  const filtered = filter === 'All' ? notifs : notifs.filter(n => n.type === filter.toLowerCase())

  return (
    <PageWrapper>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#0F172A] tracking-tight">Alert Center</h1>
          <p className="text-sm font-medium text-[#64748B] mt-0.5">Academic notices, system alerts and announcements.</p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={handleMarkAllRead}
            className="flex items-center gap-1.5 px-4 py-2 text-xs font-bold rounded-xl border border-[#E2E8F0] text-[#64748B] hover:bg-slate-50 transition-colors"
          >
            <CheckCheck size={14} />
            Mark All Read
          </button>
          <button
            onClick={() => alert('New announcement form triggered!')}
            className="flex items-center gap-1.5 px-4 py-2 bg-[#22C55E] text-white rounded-xl font-bold text-xs hover:bg-[#16A34A] transition-colors shadow-sm"
          >
            <Plus size={14} />
            New Announcement
          </button>
        </div>
      </div>

      {/* Filter tab bar */}
      <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-xl w-fit">
        {['All', 'Alert', 'Exam', 'Assignment'].map(t => (
          <button
            key={t}
            onClick={() => setFilter(t)}
            className={cn(
              "px-4 py-2 rounded-lg text-xs font-bold transition-all",
              filter === t
                ? 'bg-white text-[#16A34A] shadow-sm'
                : 'text-[#64748B] hover:text-[#0F172A]'
            )}
          >
            {t}
          </button>
        ))}
      </div>

      {/* List */}
      <div className="grid gap-4">
        <AnimatePresence mode="popLayout">
          {filtered.map((n, idx) => {
            const config = ICON_MAP[n.type] || ICON_MAP.alert
            const Icon = config.icon
            return (
              <motion.article
                key={n.id}
                layout
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.22, delay: idx * 0.04 }}
                className={cn(
                  "bg-white border rounded-[20px] p-5 shadow-[0_4px_12px_rgba(15,23,42,0.02)] hover:shadow-[0_4px_12px_rgba(15,23,42,0.04)] transition-all flex items-start gap-4 relative overflow-hidden",
                  n.read ? 'border-[#E2E8F0]' : 'border-green-150 bg-green-50/5'
                )}
              >
                {!n.read && (
                  <div className="absolute top-0 left-0 w-1 h-full bg-[#22C55E]" />
                )}
                
                {/* Icon Container */}
                <div className={`p-3 rounded-xl shrink-0 ${config.bg}`}>
                  <Icon size={18} className={config.color} />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-bold text-[#0F172A] text-xs">{n.title}</h3>
                    <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">• {n.time}</span>
                  </div>
                  <p className="text-xs text-[#64748B] leading-relaxed font-semibold">{n.description}</p>
                </div>

                <div className="flex items-center gap-2">
                  {!n.read && (
                    <button
                      onClick={() => setNotifs(prev => prev.map(item => item.id === n.id ? { ...item, read: true } : item))}
                      className="text-xs font-bold text-[#22C55E] hover:underline px-2 py-1"
                    >
                      Read
                    </button>
                  )}
                  <button
                    onClick={() => handleDelete(n.id)}
                    className="p-2 text-slate-400 hover:text-[#EF4444] hover:bg-rose-50 rounded-xl transition-colors shrink-0"
                    title="Delete announcement"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </motion.article>
            )
          })}
        </AnimatePresence>

        {filtered.length === 0 && (
          <div className="flex flex-col items-center justify-center gap-3 py-24 text-center rounded-2xl border-2 border-dashed border-[#E2E8F0]">
            <Bell size={40} className="text-slate-300" />
            <p className="font-bold text-[#64748B] text-xs">No {filter.toLowerCase()} notifications found.</p>
          </div>
        )}
      </div>
    </PageWrapper>
  )
}
