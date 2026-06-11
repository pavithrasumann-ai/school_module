import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Bell, BookOpen, Calendar, TrendingUp, CheckCheck } from 'lucide-react'
import { notifications as defaultNotifs } from '../data/mockData'

const ICONS = {
  assignment: <BookOpen size={14} className="text-[#84CC16]" />,
  exam:       <Calendar size={14} className="text-[#EF4444]" />,
  alert:      <TrendingUp size={14} className="text-[#22C55E]" />,
}

export default function NotificationsPanel({ items = defaultNotifs }) {
  const unread = items.filter(n => !n.read).length

  return (
    <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-100 dark:border-slate-800">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-bold text-slate-800 dark:text-white flex items-center gap-2 text-sm">
          <Bell size={16} className="text-[#84CC16]" />
          Notifications
          {unread > 0 && (
            <span className="px-1.5 py-0.5 bg-red-100 text-red-650 dark:bg-red-500/10 rounded-full text-[10px] font-bold">{unread}</span>
          )}
        </h3>
        <button className="flex items-center gap-1 text-[11px] font-semibold text-slate-400 hover:text-slate-600 transition-colors">
          <CheckCheck size={12} /> Mark read
        </button>
      </div>

      <div className="space-y-2">
        <AnimatePresence>
          {items.map((n) => (
            <motion.div
              key={n.id}
              initial={{ opacity: 0, x: 8 }}
              animate={{ opacity: 1, x: 0 }}
              className={`flex items-start gap-3 p-3 rounded-xl border transition-colors cursor-pointer ${
                n.read
                  ? 'bg-white dark:bg-slate-900 border-slate-100 dark:border-slate-800'
                  : 'bg-[#E8F5D9]/40 dark:bg-indigo-500/5 border-[#DDF7C8] dark:border-indigo-900/30'
              }`}
            >
              <div className={`p-1.5 rounded-lg mt-0.5 shrink-0 ${n.read ? 'bg-slate-100 dark:bg-slate-800' : 'bg-white dark:bg-slate-800'}`}>
                {ICONS[n.type] || ICONS.alert}
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-1.5">
                  <p className="text-sm font-semibold text-slate-800 dark:text-white truncate">{n.title}</p>
                  {!n.read && <span className="w-1.5 h-1.5 rounded-full bg-[#84CC16] shrink-0" />}
                </div>
                <p className="text-[11px] text-slate-400 mt-0.5 truncate">{n.description}</p>
                <p className="text-[10px] text-slate-300 dark:text-slate-600 mt-1 font-semibold uppercase tracking-wider">{n.time}</p>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  )
}
