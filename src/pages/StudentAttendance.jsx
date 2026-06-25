import React, { useState, useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Clock, TrendingUp, AlertTriangle, CheckCircle, Info, Calendar, Sparkles } from 'lucide-react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import PageWrapper from '../components/PageWrapper'
import { monthlyAttendance } from '../data/mockData'

const SUBJECT_STATS = [
  { subject: 'Mathematics', rate: 95, present: 38, total: 40 },
  { subject: 'Physics', rate: 92, present: 36, total: 39 },
  { subject: 'Chemistry', rate: 88, present: 35, total: 40 },
  { subject: 'English', rate: 98, present: 39, total: 40 },
  { subject: 'Computer Sci.', rate: 97, present: 39, total: 40 },
]

const SUMMARY = [
  { label: 'Overall Rate', value: '96%', note: '↑ 2.4% from last month', icon: TrendingUp, color: 'text-[#22C55E]', bg: 'bg-emerald-50' },
  { label: 'Days Present', value: '142', note: 'Out of 150 sessions', icon: CheckCircle, color: 'text-[#3B82F6]', bg: 'bg-blue-50' },
  { label: 'Approved Leaves', value: '6', note: 'Medical & duty', icon: Clock, color: 'text-[#F59E0B]', bg: 'bg-amber-50' },
  { label: 'Late Entries', value: '2', note: 'After 08:30 AM', icon: AlertTriangle, color: 'text-[#EF4444]', bg: 'bg-rose-50' },
]

const HISTORY = [
  { date: '05 Jun', morning: 'Present', afternoon: 'Present', reason: 'On Time' },
  { date: '04 Jun', morning: 'Present', afternoon: 'Present', reason: 'Normal' },
  { date: '03 Jun', morning: 'Late', afternoon: 'Present', reason: 'Bus Delayed' },
  { date: '02 Jun', morning: 'Absent', afternoon: 'Absent', reason: 'Sick Leave' },
]

export default function StudentAttendance() {
  const [bunkCount, setBunkCount] = useState(1)
  const [highlightedSubject, setHighlightedSubject] = useState(null)
  const [highlightedHistory, setHighlightedHistory] = useState(false)
  const location = useLocation()
  
  const subjectCardRef = useRef(null)
  const historyRef = useRef(null)

  const currentPresent = 142
  const currentTotal = 148

  const projectedPercent = ((currentPresent) / (currentTotal + bunkCount)) * 100
  let maxBunks = 0
  while (((currentPresent) / (currentTotal + maxBunks + 1)) * 100 >= 75) maxBunks++

  useEffect(() => {
    if (location.state) {
      if (location.state.highlightSubject) {
        const sub = location.state.highlightSubject
        setHighlightedSubject(sub)
        const timer = setTimeout(() => setHighlightedSubject(null), 1500)
        return () => clearTimeout(timer)
      } else if (location.state.highlightHistory) {
        setHighlightedHistory(true)
        const timer = setTimeout(() => setHighlightedHistory(false), 1500)
        return () => clearTimeout(timer)
      }
    }
  }, [location.state])

  useEffect(() => {
    if (highlightedSubject) {
      if (subjectCardRef.current) {
        subjectCardRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' })
      }
    }
  }, [highlightedSubject])

  useEffect(() => {
    if (highlightedHistory) {
      if (historyRef.current) {
        historyRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' })
      }
    }
  }, [highlightedHistory])

  return (
    <PageWrapper>
      <div>
        <h1 className="text-2xl font-bold text-[#0F172A] tracking-tight">Attendance Overview</h1>
        <p className="text-sm font-medium text-[#64748B] mt-0.5">Track your presence, monthly trends, and smart bunk analysis.</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {SUMMARY.map(({ label, value, note, icon: Icon, color, bg }) => (
          <div key={label} className="bg-white rounded-[20px] border border-[#E2E8F0] p-5 shadow-[0_4px_12px_rgba(15,23,42,0.02)]">
            <div className={`inline-flex p-2.5 rounded-xl mb-4 ${bg}`}><Icon size={20} className={color} /></div>
            <p className="font-manrope text-2xl font-bold text-[#0F172A]">{value}</p>
            <p className="text-xs font-semibold text-[#64748B] mt-0.5">{label}</p>
            <p className={`text-xs font-bold mt-2 ${color}`}>{note}</p>
          </div>
        ))}
      </div>

      <div className="flex flex-col gap-6">
        {/* Trends & Subjects Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Monthly Trends (2/3 width) */}
          <div className="lg:col-span-2 bg-white rounded-[20px] border border-[#E2E8F0] pt-6 px-6 pb-4 shadow-[0_4px_12px_rgba(15,23,42,0.02)]">
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-bold text-sm text-[#0F172A]">Monthly Trends</h3>
              <span className="text-[10px] font-bold text-[#64748B] bg-slate-50 border border-slate-100 px-2 py-0.5 rounded-lg">Last 6 Months</span>
            </div>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={monthlyAttendance} margin={{ top: 0, right: 0, left: -25, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                  <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#94A3B8', fontWeight: 700 }} />
                  <YAxis domain={[80, 100]} axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#94A3B8', fontWeight: 700 }} />
                  <Tooltip contentStyle={{ background: '#fff', border: '1px solid #E2E8F0', borderRadius: 12, fontSize: 11 }} cursor={{ fill: '#f8fafc' }} />
                  <Bar dataKey="rate" fill="#22C55E" radius={[6, 6, 0, 0]} maxBarSize={30} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Subject-wise Attendance (1/3 width) */}
          <div 
            ref={subjectCardRef}
            className={`bg-white rounded-[20px] border p-6 shadow-[0_4px_12px_rgba(15,23,42,0.02)] transition-all ${
              highlightedSubject ? 'flash-highlight-effect border-emerald-500' : 'border-[#E2E8F0]'
            }`}
          >
            <h3 className="font-bold text-sm text-[#0F172A] mb-5">Subject-wise Attendance</h3>
            <div className="space-y-3.5">
              {SUBJECT_STATS.map((s, idx) => (
                <div key={idx} className={`flex items-center justify-between p-3 rounded-xl border transition-all ${
                  highlightedSubject === s.subject ? 'bg-emerald-50/70 border-emerald-350 scale-[1.02] shadow-sm' : 'bg-slate-50/50 border-slate-100'
                }`}>
                  <div>
                    <p className="text-xs font-bold text-[#0F172A]">{s.subject}</p>
                    <p className="text-[10px] text-[#64748B] mt-0.5">{s.present} of {s.total} classes</p>
                  </div>
                  <div className="text-right">
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded border ${
                      s.rate >= 90 
                        ? 'bg-emerald-50 text-[#22C55E] border-emerald-100' 
                        : s.rate >= 85 
                        ? 'bg-amber-50 text-[#F59E0B] border-amber-100' 
                        : 'bg-rose-50 text-[#EF4444] border-rose-100'
                    }`}>{s.rate}%</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Lower Grid (Forecast & History) */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Forecast (h-fit to prevent stretching) */}
          <div className="bg-white rounded-[20px] border border-[#E2E8F0] p-6 shadow-[0_4px_12px_rgba(15,23,42,0.02)] flex flex-col h-fit">
            <div>
              <h3 className="font-bold text-sm text-[#0F172A] flex items-center gap-1.5 mb-2">
                <Sparkles size={16} className="text-[#22C55E]" /> Attendance Forecast
              </h3>
              <p className="text-xs text-[#64748B] leading-relaxed mb-4">AI-driven attendance prediction and risk assessment.</p>
              
              <div className="space-y-3">
                <div className="flex justify-between items-center py-1.5 border-b border-slate-100">
                  <span className="text-xs text-[#64748B] font-semibold">Current Attendance</span>
                  <span className="text-xs font-bold text-[#0F172A]">96%</span>
                </div>
                <div className="flex justify-between items-center py-1.5 border-b border-slate-100">
                  <span className="text-xs text-[#64748B] font-semibold">Classes Attended</span>
                  <span className="text-xs font-bold text-[#0F172A]">142/148</span>
                </div>
                <div className="flex justify-between items-center py-1.5 border-b border-slate-100">
                  <span className="text-xs text-[#64748B] font-semibold">Safe Leaves Left</span>
                  <span className="text-xs font-bold text-[#22C55E]">2</span>
                </div>
                <div className="flex justify-between items-center py-1.5 border-b border-slate-100">
                  <span className="text-xs text-[#64748B] font-semibold">Minimum Required</span>
                  <span className="text-xs font-bold text-[#64748B]">75%</span>
                </div>
                <div className="flex justify-between items-center py-1.5">
                  <span className="text-xs text-[#64748B] font-semibold">Risk Level</span>
                  <span className="text-xs font-bold text-[#22C55E] bg-emerald-50 px-2 py-0.5 rounded uppercase tracking-wider text-[10px]">Low</span>
                </div>
              </div>
            </div>

            <div className="mt-4 p-3 bg-emerald-50/50 border border-emerald-100 rounded-xl text-xs text-[#16A34A] leading-relaxed font-semibold">
              <h3 className="text-[10px] uppercase font-bold tracking-wider text-[#22C55E] mb-1">AI Prediction</h3>
              "You can safely miss 2 more classes this week while maintaining attendance above 75%."
            </div>
          </div>

          {/* Attendance History (h-fit to prevent stretching and remove extra whitespace) */}
          <div 
            ref={historyRef}
            className={`lg:col-span-2 bg-white rounded-[20px] border p-6 shadow-[0_4px_12px_rgba(15,23,42,0.02)] h-fit transition-all ${
              highlightedHistory ? 'flash-highlight-effect border-emerald-500' : 'border-[#E2E8F0]'
            }`}
          >
            <h3 className="font-bold text-sm text-[#0F172A] mb-6 flex items-center gap-1.5"><Calendar size={16} className="text-[#64748B]" /> Attendance History</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-100 text-[10px] font-bold text-[#94A3B8] uppercase tracking-wider">
                    <th className="pb-3 pr-2">Date</th>
                    <th className="pb-3 px-2">Morning</th>
                    <th className="pb-3 px-2">Afternoon</th>
                    <th className="pb-3 pl-2">Reason</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-xs font-semibold">
                  {HISTORY.map((h, i) => {
                    const getStatusBadge = (status) => {
                      if (status === 'Present') return 'bg-emerald-50 text-[#22C55E]'
                      if (status === 'Late') return 'bg-amber-50 text-[#F59E0B]'
                      if (status === 'Absent') return 'bg-rose-50 text-[#EF4444]'
                      return 'bg-slate-50 text-slate-500'
                    }
                    const isLateHighlighted = highlightedHistory && h.morning === 'Late'
                    return (
                      <tr key={i} className={`transition-all ${isLateHighlighted ? 'bg-amber-55 text-slate-900 border-l-4 border-l-amber-400 font-bold scale-[1.01] shadow-sm' : 'hover:bg-slate-50/50'}`}>
                        <td className="py-3.5 pr-2 pl-1 text-[#0F172A]">{h.date}</td>
                        <td className="py-3.5 px-2">
                          <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${getStatusBadge(h.morning)}`}>
                            {h.morning}
                          </span>
                        </td>
                        <td className="py-3.5 px-2">
                          <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${getStatusBadge(h.afternoon)}`}>
                            {h.afternoon}
                          </span>
                        </td>
                        <td className="py-3.5 pl-2 text-[#64748B] font-normal">{h.reason}</td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </PageWrapper>
  )
}
