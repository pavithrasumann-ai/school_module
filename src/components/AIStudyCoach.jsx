import React from 'react'
import { Sparkles, ArrowRight } from 'lucide-react'

export default function AIStudyCoach({ recommendations }) {
  return (
    <div className="bg-gradient-to-br from-slate-900 to-indigo-950 p-5 rounded-2xl text-white">
      <div className="flex items-center gap-2 mb-4">
        <div className="p-1.5 bg-indigo-500/20 rounded-lg">
          <Sparkles className="text-indigo-400" size={16} />
        </div>
        <h3 className="font-bold text-sm">AI Study Coach</h3>
      </div>

      <p className="text-indigo-200 text-xs mb-4">Today's study recommendations:</p>

      <div className="space-y-2 mb-5">
        {recommendations.map((rec, i) => (
          <div key={i} className="flex items-start gap-2.5 p-2.5 bg-white/5 rounded-xl border border-white/10">
            <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-indigo-400 shrink-0" />
            <p className="text-xs font-medium leading-relaxed">{rec}</p>
          </div>
        ))}
      </div>

      <button className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-500 transition-colors rounded-xl font-bold text-xs flex items-center justify-center gap-1.5 group">
        Ask AI Assistant
        <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
      </button>
    </div>
  )
}
