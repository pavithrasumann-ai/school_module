import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Search, UserPlus, SlidersHorizontal, Eye, Edit2, Trash2 } from 'lucide-react'
import PageWrapper from '../components/PageWrapper'
import { students } from '../data/mockData'
import { cn } from '../lib/utils'

export default function StudentsList() {
  const [search, setSearch] = useState('')
  const [filterClass, setFilterClass] = useState('All')

  const filtered = students.filter(s => {
    const matchesSearch = s.name.toLowerCase().includes(search.toLowerCase()) || s.id.toLowerCase().includes(search.toLowerCase())
    const matchesClass = filterClass === 'All' || s.class === filterClass
    return matchesSearch && matchesClass
  })

  const classes = ['All', 'III AI&DS', 'II CSE']

  return (
    <PageWrapper>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-800 dark:text-white">Student Directory</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">Manage and view all enrolled students</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2.5 bg-indigo-600 text-white rounded-xl font-bold text-sm hover:bg-indigo-500 transition-colors shadow-md shadow-indigo-200 dark:shadow-none self-start sm:self-auto">
          <UserPlus size={16} />
          Add Student
        </button>
      </div>

      {/* Filters & Search */}
      <div className="flex flex-col sm:flex-row gap-4 items-center bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm w-full">
        <div className="relative flex-1 w-full">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
          <input
            type="text"
            placeholder="Search by name or ID..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full h-11 pl-10 pr-4 bg-slate-50 dark:bg-slate-800/50 border border-slate-200/60 dark:border-slate-700 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500/20 transition text-sm text-slate-700 dark:text-slate-200"
          />
        </div>
        
        <div className="flex items-center gap-3 w-full sm:w-auto shrink-0 justify-between sm:justify-start">
          <div className="flex items-center gap-2">
            <SlidersHorizontal size={16} className="text-slate-400" />
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Class:</span>
          </div>
          <div className="flex gap-1 bg-slate-100 dark:bg-slate-800 p-1 rounded-xl">
            {classes.map(c => (
              <button
                key={c}
                onClick={() => setFilterClass(c)}
                className={cn(
                  'px-3 py-1.5 rounded-lg text-xs font-bold transition-all',
                  filterClass === c
                    ? 'bg-white dark:bg-slate-700 text-indigo-600 dark:text-indigo-400 shadow-sm'
                    : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'
                )}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Directory Table */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-100 dark:border-slate-800/60 bg-slate-50/50 dark:bg-slate-800/20">
                <th className="p-4 text-xs font-extrabold text-slate-400 uppercase tracking-wider pl-6">Student</th>
                <th className="p-4 text-xs font-extrabold text-slate-400 uppercase tracking-wider">Student ID</th>
                <th className="p-4 text-xs font-extrabold text-slate-400 uppercase tracking-wider">Class</th>
                <th className="p-4 text-xs font-extrabold text-slate-400 uppercase tracking-wider">Guardian</th>
                <th className="p-4 text-xs font-extrabold text-slate-400 uppercase tracking-wider">Status</th>
                <th className="p-4 text-xs font-extrabold text-slate-400 uppercase tracking-wider text-right pr-6">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60">
              {filtered.map((s, idx) => (
                <motion.tr
                  key={s.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2, delay: idx * 0.04 }}
                  className="hover:bg-slate-50/50 dark:hover:bg-slate-800/20 transition-colors"
                >
                  {/* Name and avatar */}
                  <td className="p-4 pl-6">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-[#84CC16] to-[#9FE870] flex items-center justify-center text-white font-extrabold text-sm shadow-sm">
                        {s.name.charAt(0)}
                      </div>
                      <div>
                        <p className="font-bold text-slate-800 dark:text-white text-sm">{s.name}</p>
                        <p className="text-xs text-slate-400 font-medium">Roll: {s.rollNumber}</p>
                      </div>
                    </div>
                  </td>

                  {/* ID */}
                  <td className="p-4">
                    <span className="text-sm font-semibold text-slate-600 dark:text-slate-300 font-mono">{s.id}</span>
                  </td>

                  {/* Class */}
                  <td className="p-4">
                    <span className="px-2.5 py-1 rounded-lg text-xs font-bold bg-indigo-50 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400">
                      {s.class}
                    </span>
                  </td>

                  {/* Guardian / Phone */}
                  <td className="p-4">
                    <div>
                      <p className="text-sm font-semibold text-slate-700 dark:text-slate-300">{s.parentName}</p>
                      <p className="text-xs text-slate-400 font-medium">{s.phone}</p>
                    </div>
                  </td>

                  {/* Status */}
                  <td className="p-4">
                    <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-xs font-bold bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                      {s.status}
                    </span>
                  </td>

                  {/* Actions */}
                  <td className="p-4 text-right pr-6">
                    <div className="flex items-center justify-end gap-2">
                      <button title="View Details" className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-500/10 rounded-xl transition-colors">
                        <Eye size={16} />
                      </button>
                      <button title="Edit Student" className="p-2 text-slate-400 hover:text-amber-600 hover:bg-amber-50 dark:hover:bg-amber-500/10 rounded-xl transition-colors">
                        <Edit2 size={16} />
                      </button>
                      <button title="Delete Student" className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-500/10 rounded-xl transition-colors">
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </motion.tr>
              ))}

              {filtered.length === 0 && (
                <tr>
                  <td colSpan="6" className="p-8 text-center text-slate-400 font-semibold">
                    No students found matching your criteria.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </PageWrapper>
  )
}
