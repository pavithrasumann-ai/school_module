import React from 'react'
import { QrCode, ArrowRight } from 'lucide-react'

export default function DigitalIDPreview({ student }) {
  return (
    <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm overflow-hidden group">
      <h3 className="font-bold text-slate-800 dark:text-white mb-6">Digital Student ID</h3>
      
      <div className="relative bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-800 dark:to-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-700">
        <div className="flex gap-4">
          <div className="w-16 h-20 rounded-lg bg-slate-200 dark:bg-slate-700 overflow-hidden border border-white dark:border-slate-600">
             <div className="w-full h-full bg-slate-300 dark:bg-slate-600 flex items-center justify-center text-white text-xl font-bold">
               {student.name.charAt(0)}
             </div>
          </div>
          <div className="flex-1">
            <h4 className="text-xs font-black text-indigo-600 dark:text-indigo-400 uppercase tracking-widest mb-1">{student.schoolName}</h4>
            <p className="text-sm font-bold text-slate-800 dark:text-white leading-tight">{student.name}</p>
            <p className="text-[10px] text-slate-500 font-medium">Roll: {student.rollNumber} | Class: {student.class}</p>
            <div className="mt-3 inline-block px-2 py-0.5 bg-white dark:bg-slate-700 rounded text-[9px] font-bold text-slate-600 dark:text-slate-300 border border-slate-100 dark:border-slate-600">
              Blood: {student.bloodGroup}
            </div>
          </div>
          <div className="self-end">
            <QrCode size={24} className="text-slate-400" />
          </div>
        </div>
      </div>
      
      <button className="w-full mt-6 py-3 border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors rounded-2xl font-bold text-sm flex items-center justify-center gap-2">
        View Full ID Card
        <ArrowRight size={16} />
      </button>
    </div>
  )
}
