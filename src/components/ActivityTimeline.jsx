import React from 'react'
import { CheckCircle2, UserCheck, CalendarDays, Bus, BookOpen } from 'lucide-react'

const IconMap = {
  submission: <CheckCircle2 size={14} className="text-emerald-500" />,
  attendance: <UserCheck size={14} className="text-blue-500" />,
  exam:       <CalendarDays size={14} className="text-purple-500" />,
  transport:  <Bus size={14} className="text-amber-500" />,
  academic:   <BookOpen size={14} className="text-indigo-500" />,
}

export default function ActivityTimeline({ activities }) {
  return (
    <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-100 dark:border-slate-800">
      <h3 className="font-bold text-slate-800 dark:text-white text-sm mb-4">Recent Activity</h3>
      <div className="space-y-4 relative before:absolute before:left-[9px] before:top-1 before:bottom-1 before:w-px before:bg-slate-100 dark:before:bg-slate-800">
        {activities.map((a, i) => (
          <div key={a.id || i} className="relative pl-7">
            <div className="absolute left-0 top-0.5 w-[18px] h-[18px] rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 flex items-center justify-center z-10">
              {IconMap[a.type] || IconMap.academic}
            </div>
            <p className="text-sm font-medium text-slate-700 dark:text-white leading-snug">{a.text}</p>
            <p className="text-[11px] text-slate-400 mt-0.5">{a.time}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
