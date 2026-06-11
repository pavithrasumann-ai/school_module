import React from 'react'
import { CheckCircle2, MapPin } from 'lucide-react'
import { studentTimeline } from '../data/mockData'

export default function SafetyTimeline() {
  return (
    <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border dark:border-slate-800">
      <div className="flex items-center justify-between mb-6">
        <h2 className="font-bold text-slate-800 dark:text-white">Today's Safety Timeline</h2>
        <span className="flex items-center gap-1.5 text-xs font-bold text-emerald-600 bg-emerald-50 dark:bg-emerald-500/10 px-2 py-1 rounded">
          <CheckCircle2 size={14} /> STATUS: SAFE
        </span>
      </div>
      <div className="space-y-6">
        {studentTimeline.map((step, idx) => (
          <div key={idx} className="flex gap-4 relative">
            {idx !== studentTimeline.length - 1 && (
              <div className="absolute left-3 top-6 w-px h-10 bg-slate-200 dark:bg-slate-800" />
            )}
            <div className={`w-6 h-6 rounded-full flex items-center justify-center z-10 ${
              idx === studentTimeline.length - 1 ? 'bg-indigo-600 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-400'
            }`}>
              <div className="w-2 h-2 rounded-full bg-current" />
            </div>
            <div className="flex-1">
              <div className="flex justify-between items-start">
                <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">{step.event}</p>
                <span className="text-xs text-slate-400 font-mono">{step.time}</span>
              </div>
              <p className="text-xs text-slate-500 flex items-center gap-1 mt-0.5">
                <MapPin size={10} /> {step.location}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}