import React, { useState, useEffect, useRef } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Calendar, Download, Award, TrendingUp, BarChart3 } from 'lucide-react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts'
import PageWrapper from '../components/PageWrapper'
import { student } from '../data/mockData'

const EXAMS = [
  { id: 1, subject: 'Data Structures', date: '20 Jun 2026', time: '09:00 AM', venue: 'Hall A', type: 'Final', daysLeft: 13 },
  { id: 2, subject: 'Database Management Systems', date: '23 Jun 2026', time: '09:00 AM', venue: 'Hall B', type: 'Final', daysLeft: 16 },
  { id: 3, subject: 'Artificial Intelligence Lab', date: '26 Jun 2026', time: '09:00 AM', venue: 'Lab 1', type: 'Final', daysLeft: 19 },
  { id: 4, subject: 'Probability & Statistics', date: '29 Jun 2026', time: '09:00 AM', venue: 'Hall C', type: 'Final', daysLeft: 22 },
  { id: 5, subject: 'Software Engineering', date: '02 Jul 2026', time: '09:00 AM', venue: 'Lab 2', type: 'Final', daysLeft: 25 },
]

const INTERNAL_MARKS = [
  { subject: 'Data Structures', ca1: 24, ca2: 23, ca3: 25, total: 72, max: 75 },
  { subject: 'Database Management Systems', ca1: 20, ca2: 22, ca3: 21, total: 63, max: 75 },
  { subject: 'Artificial Intelligence Lab', ca1: 18, ca2: 20, ca3: 22, total: 60, max: 75 },
  { subject: 'Probability & Statistics', ca1: 23, ca2: 24, ca3: 24, total: 71, max: 75 },
  { subject: 'Software Engineering', ca1: 25, ca2: 24, ca3: 25, total: 74, max: 75 },
]

const SEMESTER_RESULTS = [
  { subject: 'Data Structures', grade: 'A+', gpa: 10, marks: 95, max: 100 },
  { subject: 'Database Management Systems', grade: 'A', gpa: 9, marks: 88, max: 100 },
  { subject: 'Artificial Intelligence Lab', grade: 'B+', gpa: 8, marks: 76, max: 100 },
  { subject: 'Probability & Statistics', grade: 'A+', gpa: 10, marks: 92, max: 100 },
  { subject: 'Software Engineering', grade: 'A', gpa: 9, marks: 90, max: 100 },
]

const PERFORMANCE_TREND = [
  { sem: 'Sem 1', gpa: 8.2 }, { sem: 'Sem 2', gpa: 8.5 }, { sem: 'Sem 3', gpa: 8.7 }, { sem: 'Sem 4', gpa: 9.0 },
]

const SUBJECT_COMPARISON = [
  { subject: 'DS', score: 95 }, { subject: 'DBMS', score: 88 }, { subject: 'AI Lab', score: 76 }, { subject: 'P&S', score: 92 }, { subject: 'SE', score: 90 },
]

export default function StudentExaminations() {
  const navigate = useNavigate()
  const location = useLocation()
  const [highlightedSection, setHighlightedSection] = useState(null)
  
  const scheduleRef = useRef(null)
  const internalRef = useRef(null)

  useEffect(() => {
    if (location.state && location.state.highlightSection) {
      const sec = location.state.highlightSection
      setHighlightedSection(sec)

      const timer = setTimeout(() => {
        setHighlightedSection(null)
      }, 1500)
      return () => clearTimeout(timer)
    }
  }, [location.state])

  useEffect(() => {
    if (highlightedSection) {
      const ref = highlightedSection === 'exam-schedule' ? scheduleRef : highlightedSection === 'internal-marks' ? internalRef : null
      if (ref && ref.current) {
        ref.current.scrollIntoView({ behavior: 'smooth', block: 'center' })
      }
    }
  }, [highlightedSection])

  const cgpa = (SEMESTER_RESULTS.reduce((s, r) => s + r.gpa, 0) / SEMESTER_RESULTS.length).toFixed(2)

  return (
    <PageWrapper>
      <div>
        <h1 className="text-2xl font-bold text-[#0F172A] tracking-tight">Examinations</h1>
        <p className="text-sm font-medium text-[#64748B] mt-0.5">Schedules, hall tickets, marks, and performance analytics.</p>
      </div>

      {/* Upcoming Schedule */}
      <div 
        ref={scheduleRef}
        className={`bg-white rounded-[20px] border p-6 shadow-[0_4px_12px_rgba(15,23,42,0.02)] transition-all ${
          highlightedSection === 'exam-schedule' ? 'flash-highlight-effect border-emerald-500' : 'border-[#E2E8F0]'
        }`}
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <h3 className="font-bold text-sm text-[#0F172A] flex items-center gap-1.5"><Calendar size={16} className="text-[#64748B]" /> Upcoming Examination Schedule</h3>
          <button 
            onClick={() => navigate('/student/hall-ticket')} 
            className="flex items-center gap-1.5 px-4 py-2 bg-[#22C55E] hover:bg-[#16A34A] text-white rounded-xl text-xs font-bold transition-colors shadow-sm"
          >
            <Download size={14} /> Hall Ticket
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead><tr className="border-b border-slate-100 text-[10px] font-bold text-[#94A3B8] uppercase tracking-wider">
              <th className="pb-3 pr-2">Subject</th><th className="pb-3 px-2">Date</th><th className="pb-3 px-2">Time</th><th className="pb-3 px-2">Venue</th><th className="pb-3 px-2">Type</th><th className="pb-3 pl-2">Days Left</th>
            </tr></thead>
            <tbody className="divide-y divide-slate-100 text-xs font-semibold">
              {EXAMS.map(e => (
                <tr key={e.id} className="hover:bg-slate-50/50 transition-colors">
                  <td className="py-3.5 pr-2 font-bold text-[#0F172A]">{e.subject}</td>
                  <td className="py-3.5 px-2 text-[#64748B]">{e.date}</td>
                  <td className="py-3.5 px-2 text-[#0F172A] font-mono text-[11px]">{e.time}</td>
                  <td className="py-3.5 px-2 text-[#64748B]">{e.venue}</td>
                  <td className="py-3.5 px-2"><span className="px-2 py-0.5 rounded bg-blue-50 text-[#3B82F6] text-[10px] font-bold border border-blue-100">{e.type}</span></td>
                  <td className="py-3.5 pl-2"><span className={`font-manrope font-bold ${e.daysLeft <= 14 ? 'text-[#EF4444]' : 'text-[#22C55E]'}`}>{e.daysLeft} days</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Internal Assessment & Semester Results */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div 
          ref={internalRef}
          className={`bg-white rounded-[20px] border p-6 shadow-[0_4px_12px_rgba(15,23,42,0.02)] transition-all ${
            highlightedSection === 'internal-marks' ? 'flash-highlight-effect border-emerald-500' : 'border-[#E2E8F0]'
          }`}
        >
          <h3 className="font-bold text-sm text-[#0F172A] mb-6">Internal Assessment Marks</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs font-semibold">
              <thead><tr className="border-b border-slate-100 text-[10px] font-bold text-[#94A3B8] uppercase tracking-wider">
                <th className="pb-3">Subject</th><th className="pb-3 text-center">CA-1</th><th className="pb-3 text-center">CA-2</th><th className="pb-3 text-center">CA-3</th><th className="pb-3 text-center">Total</th>
              </tr></thead>
              <tbody className="divide-y divide-slate-100">
                {INTERNAL_MARKS.map(m => (
                  <tr key={m.subject} className="hover:bg-slate-50/50 transition-colors">
                    <td className="py-3 font-bold text-[#0F172A]">{m.subject}</td>
                    <td className="py-3 text-center text-[#64748B]">{m.ca1}/25</td>
                    <td className="py-3 text-center text-[#64748B]">{m.ca2}/25</td>
                    <td className="py-3 text-center text-[#64748B]">{m.ca3}/25</td>
                    <td className="py-3 text-center font-manrope font-bold text-[#0F172A]">{m.total}/{m.max}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="bg-white rounded-[20px] border border-[#E2E8F0] p-6 shadow-[0_4px_12px_rgba(15,23,42,0.02)]">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-bold text-sm text-[#0F172A]">Semester Results</h3>
            <div className="flex items-center gap-3">
              <button
                onClick={() => alert('Viewing semester history...')}
                className="font-inter text-xs font-medium text-[#22C55E] hover:text-[#16A34A] transition-colors"
              >
                View History
              </button>
              <span className="text-xs font-bold text-[#22C55E] bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-100">CGPA: {cgpa}</span>
            </div>
          </div>
          <div className="space-y-3">
            {SEMESTER_RESULTS.map(r => (
              <div key={r.subject} className="flex items-center justify-between p-3 bg-slate-50 border border-slate-100 rounded-xl">
                <div><p className="text-xs font-bold text-[#0F172A]">{r.subject}</p><p className="text-[10px] text-[#64748B] mt-0.5">{r.marks}/{r.max}</p></div>
                <div className="text-right"><p className="font-manrope text-sm font-bold text-[#0F172A]">{r.grade}</p><p className="text-[10px] text-[#64748B]">GPA {r.gpa}</p></div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Analytics Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-[20px] border border-[#E2E8F0] p-6 shadow-[0_4px_12px_rgba(15,23,42,0.02)]">
          <h3 className="font-bold text-sm text-[#0F172A] mb-6 flex items-center gap-1.5"><TrendingUp size={16} className="text-[#22C55E]" /> GPA Progression</h3>
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={PERFORMANCE_TREND} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                <XAxis dataKey="sem" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#94A3B8', fontWeight: 700 }} />
                <YAxis domain={[7, 10]} axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#94A3B8', fontWeight: 700 }} />
                <Tooltip contentStyle={{ background: '#fff', border: '1px solid #E2E8F0', borderRadius: 12, fontSize: 11 }} />
                <Line type="monotone" dataKey="gpa" stroke="#22C55E" strokeWidth={2.5} dot={{ r: 4, fill: '#22C55E', stroke: '#fff', strokeWidth: 2 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white rounded-[20px] border border-[#E2E8F0] p-6 shadow-[0_4px_12px_rgba(15,23,42,0.02)]">
          <h3 className="font-bold text-sm text-[#0F172A] mb-6 flex items-center gap-1.5"><BarChart3 size={16} className="text-[#3B82F6]" /> Subject Comparison</h3>
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={SUBJECT_COMPARISON} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                <XAxis dataKey="subject" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#94A3B8', fontWeight: 700 }} />
                <YAxis domain={[0, 100]} axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#94A3B8', fontWeight: 700 }} />
                <Tooltip contentStyle={{ background: '#fff', border: '1px solid #E2E8F0', borderRadius: 12, fontSize: 11 }} />
                <Bar dataKey="score" fill="#3B82F6" radius={[6, 6, 0, 0]} maxBarSize={36} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </PageWrapper>
  )
}
