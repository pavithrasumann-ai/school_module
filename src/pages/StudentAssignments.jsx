import React, { useState, useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { BookOpen, CheckCircle, Clock, AlertTriangle, FileText, MessageSquare, ChevronDown, AlertCircle } from 'lucide-react'
import PageWrapper from '../components/PageWrapper'

const TABS = ['Pending', 'Submitted', 'Graded']

const ASSIGNMENTS = [
  { id: 1, title: 'Binary Search Trees Worksheet', subject: 'Data Structures', due: '2026-06-10', status: 'Pending', priority: 'High', teacher: 'Dr. Ramesh', feedback: null, score: null },
  { id: 2, title: 'ER Diagram Normalization Exercise', subject: 'Database Management Systems', due: '2026-06-08', status: 'Pending', priority: 'High', teacher: 'Prof. Lakshmi', feedback: null, score: null },
  { id: 3, title: 'Neural Networks Training Log', subject: 'Artificial Intelligence Lab', due: '2026-06-12', status: 'Pending', priority: 'Medium', teacher: 'Dr. Selvam', feedback: null, score: null },
  { id: 4, title: 'Normal Distribution Analysis', subject: 'Probability & Statistics', due: '2026-06-05', status: 'Submitted', priority: 'Medium', teacher: 'Ms. Priya', feedback: null, score: null, submittedDate: '2026-06-04' },
  { id: 5, title: 'Design Patterns Implementation', subject: 'Software Engineering', due: '2026-06-02', status: 'Submitted', priority: 'Low', teacher: 'Mr. Karthik', feedback: null, score: null, submittedDate: '2026-06-02' },
  { id: 6, title: 'Graph Algorithms Practice Set', subject: 'Data Structures', due: '2026-05-28', status: 'Graded', priority: 'Medium', teacher: 'Dr. Ramesh', feedback: 'Excellent work! Clean solutions and well-structured proofs.', score: 92 },
  { id: 7, title: 'SQL Queries Homework', subject: 'Database Management Systems', due: '2026-05-25', status: 'Graded', priority: 'High', teacher: 'Prof. Lakshmi', feedback: 'Good understanding. Include more diagrams next time.', score: 85 },
  { id: 8, title: 'Model Evaluation Summary', subject: 'Artificial Intelligence Lab', due: '2026-05-20', status: 'Graded', priority: 'Low', teacher: 'Mr. Karthik', feedback: 'Well-structured diagram. Perfect normalization.', score: 96 },
  { id: 9, title: 'Algebra Worksheet – Chapter 5', subject: 'Mathematics', due: '2026-06-10', status: 'Pending', priority: 'High', teacher: 'Dr. Srinivasan', feedback: null, score: null },
  { id: 10, title: 'Newton Laws Lab Report', subject: 'Physics', due: '2026-06-08', status: 'Graded', priority: 'Medium', teacher: 'Prof. Lakshmi', feedback: 'Excellent experiments and error analysis. Keep it up!', score: 85 }
]

const priorityColor = (p) => p === 'High' ? 'bg-rose-50 text-[#EF4444] border-rose-100' : p === 'Medium' ? 'bg-amber-50 text-[#F59E0B] border-amber-100' : 'bg-blue-50 text-[#3B82F6] border-blue-100'

export default function StudentAssignments() {
  const [activeTab, setActiveTab] = useState('Pending')
  const [highlightedId, setHighlightedId] = useState(null)
  const [notFound, setNotFound] = useState(false)
  const location = useLocation()
  const cardRefs = useRef({})

  useEffect(() => {
    if (location.state && location.state.highlightId) {
      const id = Number(location.state.highlightId)
      const targetAss = ASSIGNMENTS.find(a => a.id === id)
      if (targetAss) {
        if (location.state.tab) {
          setActiveTab(location.state.tab)
        } else {
          setActiveTab(targetAss.status)
        }
        setHighlightedId(id)
        
        // Clear highlight
        const timer = setTimeout(() => {
          setHighlightedId(null)
        }, 1500)
        return () => clearTimeout(timer)
      } else {
        setNotFound(true)
      }
    }
  }, [location.state])

  useEffect(() => {
    if (highlightedId) {
      const el = cardRefs.current[highlightedId]
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' })
      }
    }
  }, [activeTab, highlightedId])

  const filtered = ASSIGNMENTS.filter(a => a.status === activeTab)
  const pendingCount = ASSIGNMENTS.filter(a => a.status === 'Pending').length
  const submittedCount = ASSIGNMENTS.filter(a => a.status === 'Submitted').length
  const gradedCount = ASSIGNMENTS.filter(a => a.status === 'Graded').length

  return (
    <PageWrapper>
      <div>
        <h1 className="text-2xl font-bold text-[#0F172A] tracking-tight">Assignments</h1>
        <p className="text-sm font-medium text-[#64748B] mt-0.5">Track submissions, deadlines, and faculty feedback.</p>
      </div>

      {notFound && (
        <div className="p-4 bg-rose-50 border border-rose-100 text-rose-700 rounded-2xl flex items-center gap-2.5 text-xs font-semibold animate-pulse">
          <AlertCircle size={16} className="shrink-0" />
          <span>The requested item is no longer available.</span>
        </div>
      )}

      {/* Summary Cards */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: 'Pending', count: pendingCount, icon: Clock, color: 'text-[#F59E0B]', bg: 'bg-amber-50' },
          { label: 'Submitted', count: submittedCount, icon: FileText, color: 'text-[#3B82F6]', bg: 'bg-blue-50' },
          { label: 'Graded', count: gradedCount, icon: CheckCircle, color: 'text-[#22C55E]', bg: 'bg-emerald-50' },
        ].map(({ label, count, icon: Icon, color, bg }) => (
          <div key={label} className="bg-white rounded-[20px] border border-[#E2E8F0] p-5 shadow-[0_4px_12px_rgba(15,23,42,0.02)]">
            <div className={`inline-flex p-2.5 rounded-xl mb-3 ${bg}`}><Icon size={20} className={color} /></div>
            <p className="font-manrope text-2xl font-bold text-[#0F172A]">{count}</p>
            <p className="text-xs font-semibold text-[#64748B] mt-0.5">{label}</p>
          </div>
        ))}
      </div>

      {/* Tab Bar */}
      <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-xl w-fit">
        {TABS.map(t => (
          <button key={t} onClick={() => setActiveTab(t)}
            className={`px-5 py-2 rounded-lg text-xs font-bold transition-all ${activeTab === t ? 'bg-white text-[#16A34A] shadow-sm' : 'text-[#64748B] hover:text-[#0F172A]'}`}>
            {t}
          </button>
        ))}
      </div>

      {/* Assignment Cards */}
      <div className="space-y-4">
        {filtered.map((a, idx) => {
          const isHighlighted = highlightedId === a.id
          return (
            <motion.div key={a.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: idx * 0.05 }}
              ref={el => cardRefs.current[a.id] = el}
              className={`bg-white rounded-[20px] border p-5 shadow-[0_4px_12px_rgba(15,23,42,0.02)] transition-all ${
                isHighlighted ? 'flash-highlight-effect' : 'border-[#E2E8F0]'
              }`}>
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-4 flex-1">
                  <div className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center shrink-0">
                    <BookOpen size={18} className="text-[#64748B]" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-bold text-sm text-[#0F172A]">{a.title}</h3>
                    <p className="text-xs text-[#64748B] mt-0.5">{a.subject} • {a.teacher}</p>
                    <div className="flex items-center gap-3 mt-2.5 flex-wrap">
                      {a.priority !== 'High' && a.priority !== 'Medium' && (
                        <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded border ${priorityColor(a.priority)}`}>{a.priority}</span>
                      )}
                      <span className="text-[10px] font-semibold text-[#64748B]">Due: {a.due}</span>
                      {a.submittedDate && <span className="text-[10px] font-semibold text-[#22C55E]">Submitted: {a.submittedDate}</span>}
                    </div>
                  </div>
                </div>

                {a.status === 'Graded' && (
                  <div className="text-right shrink-0">
                    <p className={`font-manrope text-xl font-bold ${a.score >= 90 ? 'text-[#22C55E]' : a.score >= 75 ? 'text-[#3B82F6]' : 'text-[#F59E0B]'}`}>{a.score}<span className="text-xs text-[#64748B] font-semibold">/100</span></p>
                    <p className={`text-[10px] font-bold mt-0.5 ${a.score >= 90 ? 'text-[#22C55E]' : a.score >= 75 ? 'text-[#3B82F6]' : 'text-[#F59E0B]'}`}>
                      {a.score >= 90 ? 'Excellent' : a.score >= 75 ? 'Good' : 'Average'}
                    </p>
                  </div>
                )}

                {a.status === 'Pending' && (
                  <button className="px-4 py-2 bg-[#22C55E] hover:bg-[#16A34A] text-white rounded-xl text-xs font-bold transition-colors shrink-0">
                    Submit
                  </button>
                )}
              </div>

              {a.feedback && (
                <div className="mt-4 p-3 bg-slate-50 border border-slate-100 rounded-xl flex items-start gap-2">
                  <MessageSquare size={14} className="text-[#64748B] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-[10px] font-bold text-[#64748B] uppercase tracking-wider mb-0.5">Teacher Feedback</p>
                    <p className="text-xs text-[#0F172A] font-medium leading-relaxed">{a.feedback}</p>
                  </div>
                </div>
              )}
            </motion.div>
          )
        })}

        {filtered.length === 0 && (
          <div className="flex flex-col items-center justify-center gap-3 py-20 text-center rounded-2xl border-2 border-dashed border-[#E2E8F0]">
            <BookOpen size={36} className="text-slate-300" />
            <p className="font-bold text-[#64748B] text-xs">No {activeTab.toLowerCase()} assignments found.</p>
          </div>
        )}
      </div>
    </PageWrapper>
  )
}
