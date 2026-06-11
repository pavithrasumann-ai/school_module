import React from 'react'
import { motion } from 'framer-motion'
import { cn } from '../lib/utils'

export default function StatisticCard({ title, value, subtext, icon: Icon, color, className }) {
  return (
    <motion.div
      whileHover={{ y: -3 }}
      transition={{ duration: 0.2 }}
      className={cn(
        "bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-100 dark:border-slate-800 flex items-center gap-3",
        className
      )}
    >
      <div className={cn("p-2.5 rounded-xl shrink-0", color)}>
        {Icon && <Icon size={20} className="text-white" />}
      </div>
      <div className="min-w-0">
        <p className="text-xs text-slate-500 dark:text-slate-400 font-medium truncate">{title}</p>
        <p className="text-xl font-bold text-slate-800 dark:text-white leading-tight">{value}</p>
        {subtext && <p className="text-[11px] font-semibold text-emerald-500 mt-0.5">{subtext}</p>}
      </div>
    </motion.div>
  )
}
