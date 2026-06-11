import React from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import {
  Clock,
  Calendar,
  BookOpen,
  Award,
  Truck,
  Bell,
  Settings,
  ArrowRight,
  FileText,
  UserCheck,
  AlertTriangle,
  Info
} from 'lucide-react'
import PageWrapper from '../components/PageWrapper'

// ── Simplified Mock Data for Parent child safety ──
const rfidCheckpoints = [
  { time: '07:42 AM', status: 'Bus Boarded (Route B-14)', location: 'Home Stop', icon: Truck,        color: 'bg-violet-50 text-violet-500 border border-violet-100', active: false },
  { time: '08:35 AM', status: 'School Reached',            location: 'Main Gate', icon: UserCheck,    color: 'bg-emerald-50 text-emerald-500 border border-emerald-100' },
  { time: '09:02 AM', status: 'Classroom Entry',           location: 'Room 302',  icon: BookOpen,     color: 'bg-orange-50 text-orange-500 border border-orange-100' },
  { time: '04:15 PM', status: 'Return Bus Boarded',        location: 'Bus Bay 1', icon: Truck,        color: 'bg-rose-50 text-rose-500 border border-rose-100' },
  { time: '05:02 PM', status: 'Dropped & Safe',            location: 'Home Stop', icon: UserCheck,    color: 'bg-blue-50 text-blue-500 border border-blue-100', active: true },
]

const academicOverview = [
  { subject: 'Mathematics', grade: 'A (95%)', attendance: '98%', comment: 'Outstanding analytical skills.' },
  { subject: 'Physics',         grade: 'A- (88%)', attendance: '94%', comment: 'Participates actively in class.' },
  { subject: 'Chemistry',       grade: 'B (76%)',  attendance: '92%', comment: 'Needs focus on practical equations.' },
  { subject: 'English',         grade: 'A (92%)',  attendance: '98%', comment: 'Exceptional creative writing.' },
  { subject: 'Computer Sci.',   grade: 'A (90%)',  attendance: '96%', comment: 'Excellent programming logic.' },
]

const importantNotifications = [
  { title: 'Bus Route B-14 minor delay warning', time: '2 hours ago', type: 'alert', desc: 'Expect a 10-15 minute delay due to traffic on Route B-14.' },
  { title: 'Physics assignment deadline extended', time: '4 hours ago', type: 'info', desc: 'The submission deadline for the Electromagnetism task is now Wednesday.' },
  { title: 'Chemistry practical lab schedule change', time: '1 day ago', type: 'info', desc: 'Friday practical will begin at 10:00 AM instead of 09:00 AM.' },
]

const quickActions = [
  { label: 'Daily Attendance',  icon: Clock,          color: 'border-emerald-100 text-[#16A34A] hover:bg-[#F0FDF4]', path: '/attendance' },
  { label: 'Live Bus Tracking', icon: Truck,          color: 'border-orange-100 text-[#D97706] hover:bg-[#FFF7ED]', path: '/transport' },
  { label: 'View Exam Dates',   icon: Calendar,       color: 'border-purple-100 text-[#7C3AED] hover:bg-[#F5F3FF]', path: '/examinations' },
  { label: 'Academic Reports',  icon: FileText,       color: 'border-blue-100 text-[#2563EB] hover:bg-[#EFF6FF]', path: '/reports' },
  { label: 'Settings',          icon: Settings,       color: 'border-rose-100 text-[#E11D48] hover:bg-[#FFF1F2]', path: '/settings' },
]

// ── Premium Sparkline ──
function PremiumSparkline({ strokeColor, fillGradientId, pathD }) {
  return (
    <div className="w-full h-10 mt-3 overflow-hidden">
      <svg className="w-full h-full" viewBox="0 0 100 30" preserveAspectRatio="none">
        <defs>
          <linearGradient id={fillGradientId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={strokeColor} stopOpacity="0.12" />
            <stop offset="100%" stopColor={strokeColor} stopOpacity="0.0" />
          </linearGradient>
        </defs>
        <path d={`${pathD} L 100 30 L 0 30 Z`} fill={`url(#${fillGradientId})`} />
        <path d={pathD} fill="none" stroke={strokeColor} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
  )
}

export default function ParentDashboard() {
  const navigate = useNavigate()

  const stats = [
    {
      title: 'Child Attendance',
      value: '96%',
      sub: 'Excellent attendance rate',
      subColor: 'text-[#22C55E]',
      icon: Clock,
      iconBg: 'bg-emerald-50 text-[#22C55E] border border-green-100',
      sparkColor: '#22C55E',
      gradientId: 'attend-grad',
      pathD: 'M 0 20 C 15 22, 30 14, 45 18 C 60 22, 75 8, 90 10 C 95 11, 100 4, 100 4'
    },
    {
      title: 'Upcoming Exams',
      value: '3 Exams',
      sub: 'Physics exam in 3 days',
      subColor: 'text-[#64748B]',
      icon: Calendar,
      iconBg: 'bg-orange-50 text-[#F97316] border border-orange-100',
      sparkColor: '#F97316',
      gradientId: 'exams-grad',
      pathD: 'M 0 25 C 15 25, 30 18, 45 22 C 60 12, 75 14, 90 6 C 95 4, 100 8, 100 8'
    },
    {
      title: 'Pending Assignments',
      value: '1 Pending',
      valueLabel: 'Math',
      valueLabelColor: 'font-inter text-[#F97316] text-xs font-medium ml-1.5',
      sub: 'Submit by tomorrow',
      subColor: 'text-[#64748B]',
      icon: BookOpen,
      iconBg: 'bg-purple-50 text-[#8B5CF6] border border-purple-100',
      sparkColor: '#8B5CF6',
      gradientId: 'assign-grad',
      pathD: 'M 0 22 C 15 15, 30 25, 45 12 C 60 8, 75 18, 90 14 C 95 12, 100 18, 100 18'
    },
    {
      title: 'Academic Performance',
      value: '8.7 GPA',
      sub: 'Rank #5 in class',
      subColor: 'text-[#3B82F6]',
      icon: Award,
      iconBg: 'bg-blue-50 text-[#3B82F6] border border-blue-100',
      sparkColor: '#3B82F6',
      gradientId: 'grade-grad',
      pathD: 'M 0 18 C 15 22, 30 10, 45 15 C 60 18, 75 5, 90 8 C 95 9, 100 2, 100 2'
    },
    {
      title: 'Transportation Status',
      value: 'Safe & Dropped',
      sub: 'Route B-14 • Home Stop',
      subColor: 'text-[#22C55E]',
      icon: Truck,
      iconBg: 'bg-emerald-50 text-[#22C55E] border border-green-100',
      sparkColor: '#22C55E',
      gradientId: 'trans-grad',
      pathD: 'M 0 20 C 10 25, 20 18, 30 22 C 40 10, 50 15, 60 22 C 70 8, 80 12, 90 25 C 95 28, 100 2, 100 2'
    },
  ]

  return (
    <PageWrapper>
      {/* ═══ Header Greeting Section ═══ */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h1 className="font-sans text-[32px] font-bold text-[#0F172A] tracking-tight">
            Good Morning, Parthiban! 👋
          </h1>
          <p className="font-inter text-sm font-medium text-[#64748B] mt-0.5">Monitoring safety status, transit routes, and academics for Pavithra S.</p>
        </div>

        {/* Motivation Quote Card */}
        <div className="bg-white border border-[#E2E8F0] rounded-[20px] px-6 py-4 max-w-sm shadow-[0_4px_12px_rgba(15,23,42,0.02)]">
          <p className="font-inter text-xs font-normal text-[#64748B] italic leading-relaxed flex items-start">
            <span className="text-[#22C55E] text-2xl font-bold mr-1.5 leading-none">“</span>
            At the end of the day, the most overwhelming key to a child's success is the positive involvement of parents.
            <span className="text-[#22C55E] text-2xl font-bold ml-1 leading-none">”</span>
          </p>
        </div>
      </div>

      {/* ═══ 5 Metric Cards Row ═══ */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        {stats.map((s, idx) => {
          const Icon = s.icon
          return (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.05 * idx, duration: 0.4 }}
              className="bg-white rounded-[20px] border border-[#E2E8F0] p-5 shadow-[0_4px_12px_rgba(15,23,42,0.03)] flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${s.iconBg}`}>
                    <Icon size={16} strokeWidth={2.2} />
                  </div>
                  <span className="font-sans text-[10px] font-semibold text-[#64748B] uppercase tracking-wider">{s.title}</span>
                </div>
                <div className="flex items-baseline">
                  <span className="font-manrope text-2xl font-bold text-[#0F172A] tracking-tight">{s.value}</span>
                  {s.valueLabel && (
                    <span className={s.valueLabelColor}>{s.valueLabel}</span>
                  )}
                </div>
                <p className={`font-inter text-[10px] font-medium mt-1.5 ${s.subColor}`}>{s.sub}</p>
              </div>
              <PremiumSparkline strokeColor={s.sparkColor} fillGradientId={s.gradientId} pathD={s.pathD} />
            </motion.div>
          )
        })}
      </div>

      {/* ═══ Live Transportation Tracking + Academic Overview Table ═══ */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        {/* Live Transportation Tracking */}
        <div className="bg-white rounded-[20px] border border-[#E2E8F0] p-6 shadow-[0_4px_12px_rgba(15,23,42,0.03)]">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-sans text-xl font-semibold text-[#0F172A] flex items-center gap-2">
              <Truck size={16} className="text-[#64748B]" />
              Live Transportation Tracking
            </h3>
            <button
              onClick={() => navigate('/transport')}
              className="font-inter text-xs font-medium text-[#22C55E] hover:text-[#16A34A] transition-colors"
            >
              Live Bus Tracking Map
            </button>
          </div>
          
          <div className="relative pl-6 border-l border-slate-100 space-y-6">
            {rfidCheckpoints.map((cls, i) => {
              const ClsIcon = cls.icon
              return (
                <div key={i} className="relative flex items-center justify-between py-0.5">
                  {/* Timeline bullet */}
                  <div className="absolute -left-[30px] top-1/2 -translate-y-1/2 flex items-center justify-center">
                    {cls.active ? (
                      <span className="relative flex h-3 w-3">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                        <span className="relative inline-flex rounded-full h-3 w-3 bg-[#22C55E]" />
                      </span>
                    ) : (
                      <span className="h-2 w-2 rounded-full bg-slate-300" />
                    )}
                  </div>

                  <div className="flex items-center gap-4 flex-1">
                    <span className="font-manrope text-xs font-bold text-[#64748B] w-20 shrink-0">{cls.time}</span>
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${cls.color}`}>
                      <ClsIcon size={15} strokeWidth={2.2} />
                    </div>
                    <span className="font-inter text-sm font-semibold text-[#0F172A]">{cls.status}</span>
                  </div>
                  <span className="font-inter text-xs font-normal text-[#64748B] bg-slate-50 border border-slate-100 px-2 py-0.5 rounded-md">{cls.location}</span>
                </div>
              )
            })}
          </div>
        </div>

        {/* Child Academic Overview */}
        <div className="bg-white rounded-[20px] border border-[#E2E8F0] p-6 shadow-[0_4px_12px_rgba(15,23,42,0.03)]">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-sans text-xl font-semibold text-[#0F172A] flex items-center gap-2">
              <Award size={16} className="text-[#64748B]" />
              Child Academic Overview
            </h3>
            <button
              onClick={() => navigate('/reports')}
              className="font-inter text-xs font-medium text-[#22C55E] hover:text-[#16A34A] transition-colors"
            >
              Academic Reports
            </button>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-100 text-[10px] font-bold text-[#64748B] uppercase tracking-wider">
                  <th className="pb-3 pr-2">Subject</th>
                  <th className="pb-3 px-2">Grade</th>
                  <th className="pb-3 px-2">Attendance</th>
                  <th className="pb-3 pl-2">Teacher Remarks</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-inter text-xs">
                {academicOverview.map((item, idx) => (
                  <tr key={idx} className="hover:bg-slate-50/50 transition-colors">
                    <td className="py-3 pr-2 font-semibold text-[#0F172A]">{item.subject}</td>
                    <td className="py-3 px-2">
                      <span className="font-manrope font-bold text-[#0F172A]">{item.grade}</span>
                    </td>
                    <td className="py-3 px-2 font-manrope text-slate-500">{item.attendance}</td>
                    <td className="py-3 pl-2 text-slate-500 leading-snug">{item.comment}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>

      {/* ═══ Important Notifications + Quick Actions ═══ */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* Important Notifications */}
        <div className="lg:col-span-2 bg-white rounded-[20px] border border-[#E2E8F0] p-6 shadow-[0_4px_12px_rgba(15,23,42,0.03)]">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-sans text-xl font-semibold text-[#0F172A] flex items-center gap-2">
              <Bell size={16} className="text-[#64748B]" />
              Important Notifications
            </h3>
            <button onClick={() => navigate('/notifications')} className="font-inter text-xs font-medium text-[#22C55E] hover:text-[#16A34A] transition-colors">View All</button>
          </div>
          
          <div className="space-y-4">
            {importantNotifications.map((n, i) => (
              <div key={i} className="flex items-start gap-3.5 p-3.5 bg-slate-50 border border-slate-100 rounded-2xl">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                  n.type === 'alert' ? 'bg-orange-50 text-[#F97316] border border-orange-100' : 'bg-blue-50 text-[#3B82F6] border border-blue-100'
                }`}>
                  {n.type === 'alert' ? <AlertTriangle size={14} /> : <Info size={14} />}
                </div>
                <div className="min-w-0">
                  <div className="flex items-center justify-between">
                    <p className="font-inter text-xs font-semibold text-[#0F172A]">{n.title}</p>
                    <span className="font-inter text-[10px] text-[#94A3B8] font-normal shrink-0">{n.time}</span>
                  </div>
                  <p className="font-inter text-[11px] text-[#64748B] mt-1 leading-relaxed">{n.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-[20px] border border-[#E2E8F0] p-6 shadow-[0_4px_12px_rgba(15,23,42,0.03)] flex flex-col justify-between">
          <div>
            <h3 className="font-sans text-xl font-semibold text-[#0F172A] mb-6">Quick Actions</h3>
            <div className="flex flex-col gap-2.5">
              {quickActions.map((qa, i) => {
                const QIcon = qa.icon
                return (
                  <button
                    key={i}
                    onClick={() => navigate(qa.path)}
                    className={`font-inter flex items-center justify-between p-3.5 bg-white border rounded-xl text-xs font-medium transition-all shadow-[0_2px_4px_rgba(15,23,42,0.02)] ${qa.color}`}
                  >
                    <span className="flex items-center gap-2.5">
                      <QIcon size={14} strokeWidth={2.2} />
                      {qa.label}
                    </span>
                    <ArrowRight size={12} strokeWidth={2.5} />
                  </button>
                )
              })}
            </div>
          </div>
          <div className="mt-6 text-center border-t border-slate-100 pt-4">
            <p className="font-inter text-[10px] text-[#94A3B8]">Safe school environment verified.</p>
          </div>
        </div>

      </div>

      {/* ═══ Footer ═══ */}
      <div className="text-center border-t border-slate-100 pt-6 pb-2">
        <p className="font-inter text-xs font-normal text-[#64748B]">© 2026 SmartSchool ERP. All rights reserved.</p>
      </div>
    </PageWrapper>
  )
}
