import React from 'react'
import { motion } from 'framer-motion'

export default function ProfileCard({ student }) {
  const radius = 32
  const circumference = 2 * Math.PI * radius
  const strokeDashoffset = circumference - (student.attendance / 100) * circumference

  return (
    <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-100 dark:border-slate-800">
      {/* Avatar + name */}
      <div className="flex items-center gap-3 mb-5">
        <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center text-white text-lg font-bold shrink-0">
          {student.name.charAt(0)}
        </div>
        <div className="min-w-0">
          <h3 className="font-bold text-slate-800 dark:text-white truncate">{student.name}</h3>
          <p className="text-xs text-slate-400">Class {student.class} · Roll {student.rollNumber}</p>
        </div>
      </div>

      {/* GPA + Rank row */}
      <div className="grid grid-cols-2 gap-3 mb-5">
        <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 text-center">
          <p className="text-xs text-slate-400 mb-0.5">GPA</p>
          <p className="text-lg font-bold text-indigo-600">{student.gpa}</p>
        </div>
        <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 text-center">
          <p className="text-xs text-slate-400 mb-0.5">Rank</p>
          <p className="text-lg font-bold text-purple-600">#{student.classRank}</p>
        </div>
      </div>

      {/* Attendance ring */}
      <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-semibold text-slate-700 dark:text-slate-200">Attendance</span>
          <span className="text-sm font-bold text-emerald-500">{student.attendance}%</span>
        </div>
        <div className="flex justify-center py-2">
          <svg className="transform -rotate-90 w-20 h-20">
            <circle cx="40" cy="40" r={radius} stroke="currentColor" strokeWidth="6" fill="transparent"
              className="text-slate-100 dark:text-slate-800" />
            <motion.circle
              initial={{ strokeDashoffset: circumference }}
              animate={{ strokeDashoffset }}
              transition={{ duration: 1, delay: 0.3 }}
              cx="40" cy="40" r={radius} stroke="currentColor" strokeWidth="6" fill="transparent"
              strokeDasharray={circumference} className="text-emerald-500" strokeLinecap="round"
            />
          </svg>
        </div>
      </div>
    </div>
  )
}
