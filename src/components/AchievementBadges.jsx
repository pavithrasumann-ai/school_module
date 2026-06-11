import React from 'react'
import { motion } from 'framer-motion'
import { Trophy } from 'lucide-react'

export default function AchievementBadges({ achievements }) {
  return (
    <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-100 dark:border-slate-800">
      <h3 className="font-bold text-slate-800 dark:text-white flex items-center gap-2 text-sm mb-4">
        <Trophy size={16} className="text-amber-500" />
        Achievements
      </h3>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {achievements.map((a, i) => (
          <motion.div
            key={a.id}
            whileHover={{ scale: 1.04 }}
            className={`bg-gradient-to-br ${a.color} p-4 rounded-xl text-white flex flex-col items-center justify-center text-center`}
          >
            <span className="text-2xl mb-1.5">{a.icon}</span>
            <span className="text-[9px] font-bold uppercase tracking-wider leading-tight">{a.title}</span>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
