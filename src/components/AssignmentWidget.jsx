import React from 'react'
import { BookOpen, CheckCircle2, Clock } from 'lucide-react'

export default function AssignmentWidget({ assignments }) {
  return (
    <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-100 dark:border-slate-800">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-bold text-slate-800 dark:text-white flex items-center gap-2 text-sm">
          <BookOpen size={16} className="text-purple-600" />
          Assignments
        </h3>
        <span className="text-[11px] font-bold text-slate-400">
          {assignments.filter(a => a.status === 'Pending').length} pending
        </span>
      </div>

      <div className="space-y-2">
        {assignments.map((a) => (
          <div key={a.id} className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className={`p-1.5 rounded-lg ${
                a.status === 'Completed' ? 'bg-emerald-100 dark:bg-emerald-500/10 text-emerald-500' : 'bg-amber-100 dark:bg-amber-500/10 text-amber-500'
              }`}>
                {a.status === 'Completed' ? <CheckCircle2 size={14} /> : <Clock size={14} />}
              </div>
              <div className="min-w-0">
                <p className="text-sm font-semibold text-slate-700 dark:text-white truncate">{a.title}</p>
                <p className="text-[11px] text-slate-400">{a.subject}</p>
              </div>
            </div>
            <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md ${
              a.status === 'Completed' ? 'bg-emerald-100 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400' : 'bg-amber-100 text-amber-600 dark:bg-amber-500/10 dark:text-amber-400'
            }`}>{a.status}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
