import React from 'react'
import { Calendar, ChevronRight } from 'lucide-react'

export default function ExamWidget({ exams }) {
  return (
    <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-100 dark:border-slate-800">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-bold text-slate-800 dark:text-white flex items-center gap-2 text-sm">
          <Calendar size={16} className="text-rose-500" />
          Upcoming Exams
        </h3>
      </div>

      <div className="space-y-2">
        {exams.map((exam) => (
          <div key={exam.id} className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 group cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
            <div className="flex items-center gap-3">
              {/* Date badge */}
              <div className="w-10 h-10 rounded-lg bg-white dark:bg-slate-700 flex flex-col items-center justify-center border border-slate-100 dark:border-slate-600 shrink-0">
                <span className="text-[9px] font-bold text-slate-400 uppercase leading-none">{exam.date.split(' ')[1]}</span>
                <span className="text-sm font-bold text-indigo-600 leading-none">{exam.date.split(' ')[0]}</span>
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-700 dark:text-white">{exam.subject}</p>
                <div className="flex items-center gap-2 mt-0.5">
                  <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${
                    exam.priority === 'High' ? 'bg-rose-100 text-rose-600 dark:bg-rose-500/10 dark:text-rose-400' : 'bg-amber-100 text-amber-600 dark:bg-amber-500/10 dark:text-amber-400'
                  }`}>{exam.priority}</span>
                  <span className="text-[11px] text-slate-400">{exam.daysLeft}d left</span>
                </div>
              </div>
            </div>
            <ChevronRight size={14} className="text-slate-300 group-hover:translate-x-0.5 transition-transform" />
          </div>
        ))}
      </div>
    </div>
  )
}
