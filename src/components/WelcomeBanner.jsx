import React from 'react'
import { motion } from 'framer-motion'

export default function WelcomeBanner({ student }) {
  const hour = new Date().getHours()
  const greeting = hour < 12 ? 'Good Morning' : hour < 17 ? 'Good Afternoon' : 'Good Evening'

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="relative overflow-hidden bg-gradient-to-r from-[#84CC16] to-[#65A30D] p-6 sm:p-8 rounded-2xl text-white"
    >
      <div className="relative z-10">
        <p className="text-[#E8F5D9] text-sm font-semibold mb-1">{greeting}</p>
        <h1 className="text-2xl sm:text-3xl font-black mb-1">Welcome back, {student.name.split(' ')[0]} 👋</h1>
        <p className="text-[#E8F5D9]/90 text-sm max-w-md font-medium">{student.motivationalMessage}</p>

        <div className="flex flex-wrap gap-3 mt-5">
          {[
            { label: 'Class', value: student.class },
            { label: 'Roll No', value: student.rollNumber },
            { label: 'Grade', value: student.overallGrade },
            { label: 'GPA', value: student.gpa },
          ].map((item) => (
            <div key={item.label} className="bg-white/15 backdrop-blur-sm rounded-xl px-4 py-2.5">
              <p className="text-[10px] text-[#E8F5D9] uppercase tracking-wider font-bold">{item.label}</p>
              <p className="text-lg font-black leading-tight">{item.value}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Decorative */}
      <div className="absolute top-0 right-0 w-72 h-72 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/4 blur-2xl" />
      <div className="absolute bottom-0 left-0 w-48 h-48 bg-purple-400/10 rounded-full translate-y-1/2 -translate-x-1/4 blur-2xl" />
    </motion.div>
  )
}
