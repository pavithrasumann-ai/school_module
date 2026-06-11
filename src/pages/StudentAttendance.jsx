import React, { useState } from 'react'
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
  { date: '2026-06-05', session: 'Morning', status: 'Present', time: '08:15 AM', remarks: 'On-time' },
  { date: '2026-06-05', session: 'Afternoon', status: 'Present', time: '01:22 PM', remarks: 'Lab session' },
  { date: '2026-06-04', session: 'Morning', status: 'Present', time: '08:28 AM', remarks: 'On-time' },
  { date: '2026-06-04', session: 'Afternoon', status: 'Present', time: '01:15 PM', remarks: 'Normal' },
  { date: '2026-06-03', session: 'Morning', status: 'Late', time: '08:42 AM', remarks: 'Bus delayed' },
  { date: '2026-06-03', session: 'Afternoon', status: 'Present', time: '01:20 PM', remarks: 'Normal' },
  { date: '2026-06-02', session: 'Morning', status: 'Absent', time: '--', remarks: 'Sick leave' },
  { date: '2026-06-02', session: 'Afternoon', status: 'Absent', time: '--', remarks: 'Sick leave' },
]

export default function StudentAttendance() {
  const [bunkCount, setBunkCount] = useState(1)
  const currentPresent = 142
  const currentTotal = 148

  const projectedPercent = ((currentPresent) / (currentTotal + bunkCount)) * 100
  let maxBunks = 0
  while (((currentPresent) / (currentTotal + maxBunks + 1)) * 100 >= 75) maxBunks++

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

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-[20px] border border-[#E2E8F0] p-6 shadow-[0_4px_12px_rgba(15,23,42,0.02)]">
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

        <div className="bg-white rounded-[20px] border border-[#E2E8F0] p-6 shadow-[0_4px_12px_rgba(15,23,42,0.02)]">
          <h3 className="font-bold text-sm text-[#0F172A] mb-6">Subject-wise Attendance</h3>
          <div className="space-y-4">
            {SUBJECT_STATS.map(({ subject, rate, present, total }, idx) => (
              <div key={subject}>
                <div className="flex items-center justify-between mb-1.5 text-xs">
                  <span className="font-bold text-[#0F172A]">{subject}</span>
                  <div className="flex gap-2 font-semibold text-[#64748B]">
                    <span>{present}/{total}</span>
                    <span className={rate >= 90 ? 'text-[#22C55E]' : rate >= 75 ? 'text-[#F59E0B]' : 'text-[#EF4444]'}>{rate}%</span>
                  </div>
                </div>
                <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                  <motion.div initial={{ width: 0 }} animate={{ width: `${rate}%` }} transition={{ duration: 0.6, delay: 0.05 * idx }}
                    className={`h-full rounded-full ${rate >= 90 ? 'bg-[#22C55E]' : rate >= 75 ? 'bg-[#F59E0B]' : 'bg-[#EF4444]'}`} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-white rounded-[20px] border border-[#E2E8F0] p-6 shadow-[0_4px_12px_rgba(15,23,42,0.02)]">
          <h3 className="font-bold text-sm text-[#0F172A] flex items-center gap-1.5 mb-2"><Sparkles size={16} className="text-[#22C55E]" /> Smart Bunk Advisor</h3>
          <p className="text-xs text-[#64748B] leading-relaxed">Simulate bunks vs. 75% threshold.</p>
          <div className="my-5 p-4 bg-slate-50 border border-slate-100 rounded-2xl space-y-4 text-center">
            <div><p className="text-xs font-semibold text-[#64748B]">Sessions conducted</p><p className="font-manrope text-xl font-bold text-[#0F172A]">{currentTotal}</p></div>
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-[#64748B] uppercase tracking-wider block">Bunks: {bunkCount}</label>
              <input type="range" min="1" max="20" value={bunkCount} onChange={(e) => setBunkCount(+e.target.value)} className="w-full h-1 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-[#22C55E]" />
            </div>
            <div className="pt-2 border-t border-slate-200/50">
              <p className="text-xs font-semibold text-[#64748B]">Projected Rate</p>
              <p className={`font-manrope text-2xl font-bold ${projectedPercent >= 75 ? 'text-[#22C55E]' : 'text-[#EF4444]'}`}>{projectedPercent.toFixed(1)}%</p>
            </div>
          </div>
          <div className={`p-3 rounded-xl flex items-start gap-2 text-xs font-semibold leading-relaxed border ${projectedPercent >= 75 ? 'bg-emerald-50/50 border-emerald-100 text-emerald-700' : 'bg-rose-50/50 border-rose-100 text-rose-700'}`}>
            <Info size={16} className="shrink-0 mt-0.5" />
            {projectedPercent >= 75 ? <span>Safe. Up to <b>{maxBunks}</b> bunks remaining.</span> : <span>Danger! You'll drop below 75%.</span>}
          </div>
        </div>

        <div className="lg:col-span-2 bg-white rounded-[20px] border border-[#E2E8F0] p-6 shadow-[0_4px_12px_rgba(15,23,42,0.02)]">
          <h3 className="font-bold text-sm text-[#0F172A] mb-6 flex items-center gap-1.5"><Calendar size={16} className="text-[#64748B]" /> Attendance History</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead><tr className="border-b border-slate-100 text-[10px] font-bold text-[#94A3B8] uppercase tracking-wider">
                <th className="pb-3 pr-2">Date</th><th className="pb-3 px-2">Session</th><th className="pb-3 px-2">Time</th><th className="pb-3 px-2">Status</th><th className="pb-3 pl-2">Remarks</th>
              </tr></thead>
              <tbody className="divide-y divide-slate-100 text-xs font-semibold">
                {HISTORY.map((h, i) => (
                  <tr key={i} className="hover:bg-slate-50/50 transition-colors">
                    <td className="py-3 pr-2 text-[#0F172A]">{h.date}</td>
                    <td className="py-3 px-2 text-[#64748B]">{h.session}</td>
                    <td className="py-3 px-2 font-mono text-[11px] text-[#0F172A]">{h.time}</td>
                    <td className="py-3 px-2"><span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${h.status === 'Present' ? 'bg-emerald-50 text-[#22C55E]' : h.status === 'Late' ? 'bg-amber-50 text-[#F59E0B]' : 'bg-rose-50 text-[#EF4444]'}`}>{h.status}</span></td>
                    <td className="py-3 pl-2 text-[#64748B] font-normal">{h.remarks}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </PageWrapper>
  )
}
