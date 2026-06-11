import React from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import {
  TrendingUp,
  Award,
  Calendar,
  Zap,
  BookOpen,
  Clock,
  UserCheck,
  Sparkles,
  ArrowRight,
  FileText,
  CreditCard,
  Users,
  ChevronRight,
  ClipboardCheck,
  GraduationCap,
  ShieldCheck,
  AlertTriangle
} from 'lucide-react'
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip
} from 'recharts'
import PageWrapper from '../components/PageWrapper'

// ── Mock data matching the layout exactly ──
const performanceTrend = [
  { month: 'Term 1', rate: 84 },
  { month: 'Term 2', rate: 87 },
  { month: 'Term 3', rate: 89 },
  { month: 'Finals', rate: 91 },
]

const departmentStaff = [
  { time: 'Science Dept',   subject: 'Physics, Chem, Biology', room: 'Dr. Mehta', icon: GraduationCap, color: 'bg-violet-50 text-violet-500 border border-violet-100', active: true },
  { time: 'Maths Dept',     subject: 'Algebra, Geometry',      room: 'Prof. Nair', icon: BookOpen,      color: 'bg-emerald-50 text-emerald-500 border border-emerald-100' },
  { time: 'Languages',      subject: 'English, French, Hindi', room: 'Mrs. Sen',   icon: FileText,      color: 'bg-orange-50 text-orange-500 border border-orange-100' },
  { time: 'Computer Sci.',  subject: 'Programming, AI, CS',    room: 'Mr. Khan',   icon: Sparkles,      color: 'bg-blue-50 text-blue-500 border border-blue-100' },
]

const aiInsights = [
  { icon: TrendingUp,     color: 'bg-blue-50 text-blue-500 border border-blue-100',     title: 'Predictive dropout rate down 0.8%.', sub: 'Early intervention programs showing high success rates.' },
  { icon: AlertTriangle,  color: 'bg-orange-50 text-[#F97316] border border-orange-100', title: 'Chemistry Lab attendance warning.', sub: 'Grade 11B attendance fell below 78% this week.' },
  { icon: Sparkles,       color: 'bg-purple-50 text-purple-500 border border-purple-100', title: 'Curriculum optimization suggestions.', sub: 'AI recommends 3 hours of extra math labs in Grade 10.' },
]

const recentNotifications = [
  { icon: AlertTriangle, color: 'bg-rose-50 text-[#EF4444] border border-rose-100',           title: 'Emergency SOS Alert resolved', time: '1 hour ago' },
  { icon: UserCheck,     color: 'bg-emerald-50 text-emerald-500 border border-emerald-100', title: 'Board registration portal closed', time: '5 hours ago' },
  { icon: FileText,      color: 'bg-blue-50 text-blue-500 border border-blue-100',           title: 'Annual financial audit draft ready', time: '1 day ago' },
  { icon: Zap,           color: 'bg-rose-50 text-rose-500 border border-rose-100',           title: 'Principal announced School Day date', time: '2 days ago' },
]

const schoolPassPercentages = [
  { class: 'Class 12 — Science',      score: 96, color: 'bg-[#22C55E]' },
  { class: 'Class 12 — Commerce',     score: 92, color: 'bg-[#3B82F6]' },
  { class: 'Class 10 — Section A',    score: 89, color: 'bg-[#F97316]' },
  { class: 'Class 10 — Section B',    score: 74, color: 'bg-[#EF4444]' },
  { class: 'Class 11 — Science',      score: 87, color: 'bg-[#8B5CF6]' },
]

const quickActions = [
  { label: 'Staff Directory',   icon: Users,          color: 'border-emerald-100 text-[#16A34A] hover:bg-[#F0FDF4]', path: '/staff' },
  { label: 'Academic Results',  icon: Award,          color: 'border-orange-100 text-[#D97706] hover:bg-[#FFF7ED]', path: '/academic-monitoring' },
  { label: 'Export Analytics',  icon: FileText,       color: 'border-purple-100 text-[#7C3AED] hover:bg-[#F5F3FF]', path: '/reports' },
  { label: 'AI Analytics',      icon: Sparkles,       color: 'border-blue-100 text-[#2563EB] hover:bg-[#EFF6FF]', path: '/ai' },
  { label: 'Student Directory', icon: GraduationCap,  color: 'border-rose-100 text-[#E11D48] hover:bg-[#FFF1F2]', path: '/students' },
]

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

export default function PrincipalDashboard() {
  const navigate = useNavigate()

  const stats = [
    {
      title: 'School Performance',
      value: '92.4%',
      sub: '↑ 1.2% from last term',
      subColor: 'text-[#22C55E]',
      icon: ShieldCheck,
      iconBg: 'bg-emerald-50 text-[#22C55E] border border-green-100',
      sparkColor: '#22C55E',
      gradientId: 'school-grad',
      pathD: 'M 0 20 C 15 22, 30 14, 45 18 C 60 22, 75 8, 90 10 C 95 11, 100 4, 100 4'
    },
    {
      title: 'Student Statistics',
      value: '1,842',
      sub: '98.6% active enrollment',
      subColor: 'text-[#64748B]',
      icon: GraduationCap,
      iconBg: 'bg-orange-50 text-[#F97316] border border-orange-100',
      sparkColor: '#F97316',
      gradientId: 'students-grad',
      pathD: 'M 0 25 C 15 25, 30 18, 45 22 C 60 12, 75 14, 90 6 C 95 4, 100 8, 100 8'
    },
    {
      title: 'Teacher Statistics',
      value: '74 Active',
      sub: '5 departments managed',
      subColor: 'text-[#64748B]',
      icon: Users,
      iconBg: 'bg-purple-50 text-[#8B5CF6] border border-purple-100',
      sparkColor: '#8B5CF6',
      gradientId: 'teachers-grad',
      pathD: 'M 0 22 C 15 15, 30 25, 45 12 C 60 8, 75 18, 90 14 C 95 12, 100 18, 100 18'
    },
    {
      title: 'Daily Attendance',
      value: '94.8%',
      sub: 'Standard normal rates',
      subColor: 'text-[#3B82F6]',
      icon: Clock,
      iconBg: 'bg-blue-50 text-[#3B82F6] border border-blue-100',
      sparkColor: '#3B82F6',
      gradientId: 'streak-grad',
      pathD: 'M 0 18 C 15 22, 30 10, 45 15 C 60 18, 75 5, 90 8 C 95 9, 100 2, 100 2'
    },
    {
      title: 'Academic Progress',
      value: '89% Pass',
      sub: '92% predicted goal',
      subColor: 'text-[#8B5CF6]',
      icon: Award,
      iconBg: 'bg-rose-50 text-[#F43F5E] border border-rose-100',
      sparkColor: '#F43F5E',
      gradientId: 'progress-grad',
      pathD: 'M 0 24 C 15 20, 30 28, 45 15 C 60 18, 75 8, 90 12 C 95 14, 100 6, 100 6'
    },
  ]

  return (
    <PageWrapper>
      {/* ═══ Header Greeting Section ═══ */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#0F172A] tracking-tight">
            Good Morning, Principal Sharma! 👋
          </h1>
          <p className="text-sm font-medium text-[#64748B] mt-0.5">Education leadership command panel.</p>
        </div>

        {/* Quote */}
        <div className="bg-white border border-[#E2E8F0] rounded-[20px] px-6 py-4 max-w-sm shadow-[0_4px_12px_rgba(15,23,42,0.02)]">
          <p className="text-xs font-semibold text-[#64748B] italic leading-relaxed flex items-start">
            <span className="text-[#22C55E] text-2xl font-bold mr-1.5 leading-none">“</span>
            Leadership is the capacity to translate vision into reality.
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
                  <span className="text-[10px] font-bold text-[#64748B] uppercase tracking-wider">{s.title}</span>
                </div>
                <div className="flex items-baseline">
                  <span className="text-xl font-bold text-[#0F172A] tracking-tight">{s.value}</span>
                  {s.valueLabel && (
                    <span className={s.valueLabelColor}>{s.valueLabel}</span>
                  )}
                </div>
                <p className={`text-[10px] font-bold mt-1.5 ${s.subColor}`}>{s.sub}</p>
              </div>
              <PremiumSparkline strokeColor={s.sparkColor} fillGradientId={s.gradientId} pathD={s.pathD} />
            </motion.div>
          )
        })}
      </div>

      {/* ═══ Staff Overview + AI Insights ═══ */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        {/* Staff & Department Overview */}
        <div className="bg-white rounded-[20px] border border-[#E2E8F0] p-6 shadow-[0_4px_12px_rgba(15,23,42,0.03)]">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-sm font-bold text-[#0F172A] flex items-center gap-2">
              <Users size={16} className="text-[#64748B]" />
              Department Staff Overview
            </h3>
            <button
              onClick={() => navigate('/staff')}
              className="text-xs font-bold text-[#22C55E] hover:text-[#16A34A] transition-colors"
            >
              Manage Staff
            </button>
          </div>
          
          <div className="relative pl-6 border-l border-slate-100 space-y-6">
            {departmentStaff.map((cls, i) => {
              const ClsIcon = cls.icon
              return (
                <div key={i} className="relative flex items-center justify-between py-0.5">
                  <div className="absolute -left-[30px] top-1/2 -translate-y-1/2 flex items-center justify-center">
                    <span className="h-2 w-2 rounded-full bg-slate-350 bg-[#22C55E]" />
                  </div>

                  <div className="flex items-center gap-4 flex-1">
                    <span className="text-xs font-bold text-[#0F172A] w-28 shrink-0">{cls.time}</span>
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${cls.color}`}>
                      <ClsIcon size={15} strokeWidth={2.2} />
                    </div>
                    <span className="text-xs font-semibold text-[#64748B]">{cls.subject}</span>
                  </div>
                  <span className="text-xs font-semibold text-[#0F172A] bg-slate-50 border border-slate-100 px-2 py-0.5 rounded-md">{cls.room}</span>
                </div>
              )
            })}
          </div>
        </div>

        {/* AI Insights and predictions */}
        <div className="bg-white rounded-[20px] border border-[#E2E8F0] p-6 shadow-[0_4px_12px_rgba(15,23,42,0.03)] flex flex-col justify-between">
          <div>
            <h3 className="text-sm font-bold text-[#0F172A] flex items-center gap-2 mb-6">
              <Sparkles size={16} className="text-[#8B5CF6]" />
              AI Predictive Insights
            </h3>
            
            <div className="space-y-3">
              {aiInsights.map((rec, i) => {
                const RecIcon = rec.icon
                return (
                  <div key={i} className="flex items-start gap-4 p-3.5 bg-[#F8FAFC] border border-slate-100 rounded-2xl">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${rec.color}`}>
                      <RecIcon size={16} strokeWidth={2.2} />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-[#0F172A] leading-tight">{rec.title}</p>
                      <p className="text-[10px] font-semibold text-[#64748B] mt-1">{rec.sub}</p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          <button
            onClick={() => navigate('/ai')}
            className="mt-6 w-full py-3 text-xs font-bold text-[#64748B] hover:text-[#0F172A] border border-[#E2E8F0] hover:border-slate-300 rounded-xl hover:bg-slate-50 transition-all flex items-center justify-center gap-1.5"
          >
            Open Principal AI Insights <ArrowRight size={14} strokeWidth={2.5} />
          </button>
        </div>
      </div>

      {/* ═══ School Performance + Academic Trend + Notifications ═══ */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* Academic Performance */}
        <div className="bg-white rounded-[20px] border border-[#E2E8F0] p-6 shadow-[0_4px_12px_rgba(15,23,42,0.03)]">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-sm font-bold text-[#0F172A]">Class Pass percentages</h3>
            <button onClick={() => navigate('/academic-monitoring')} className="text-xs font-bold text-[#22C55E] hover:text-[#16A34A] transition-colors">Details</button>
          </div>
          
          <div className="space-y-4">
            {schoolPassPercentages.map((p, i) => (
              <div key={i}>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-xs font-bold text-[#0F172A]">{p.class}</span>
                  <span className="text-xs font-bold text-[#0F172A]">{p.score}% Pass</span>
                </div>
                <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${p.score}%` }}
                    transition={{ duration: 0.8, delay: 0.1 * i, ease: 'easeOut' }}
                    className={`h-full rounded-full ${p.color}`}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Academic progression trend */}
        <div className="bg-white rounded-[20px] border border-[#E2E8F0] p-6 shadow-[0_4px_12px_rgba(15,23,42,0.03)]">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-sm font-bold text-[#0F172A]">Grade Point Average Trend</h3>
            <span className="text-[10px] font-bold text-[#64748B] bg-slate-50 border border-slate-100 px-2.5 py-1 rounded-lg">This Year ▾</span>
          </div>
          
          <div className="h-44">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={performanceTrend} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F1F5F9" />
                <XAxis dataKey="month" tick={{ fontSize: 10, fontWeight: 600, fill: '#94A3B8' }} axisLine={false} tickLine={false} />
                <YAxis domain={[70, 100]} tick={{ fontSize: 10, fontWeight: 600, fill: '#94A3B8' }} axisLine={false} tickLine={false} />
                <Tooltip
                  contentStyle={{ background: '#ffffff', border: '1px solid #E2E8F0', borderRadius: 12, fontSize: 11, fontWeight: 600, boxShadow: '0 4px 12px rgba(0,0,0,0.02)' }}
                />
                <Line
                  type="monotone"
                  dataKey="rate"
                  stroke="#22C55E"
                  strokeWidth={2}
                  dot={{ r: 4, fill: '#22C55E', stroke: '#ffffff', strokeWidth: 1.5 }}
                  activeDot={{ r: 6 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Critical Alerts & Notifications */}
        <div className="bg-white rounded-[20px] border border-[#E2E8F0] p-6 shadow-[0_4px_12px_rgba(15,23,42,0.03)]">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-sm font-bold text-[#0F172A]">School Alerts Feed</h3>
            <button onClick={() => navigate('/notifications')} className="text-xs font-bold text-[#22C55E] hover:text-[#16A34A] transition-colors">View All</button>
          </div>
          
          <div className="space-y-4.5">
            {recentNotifications.map((n, i) => {
              const NIcon = n.icon
              return (
                <div key={i} className="flex items-start gap-3">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${n.color}`}>
                    <NIcon size={14} strokeWidth={2.2} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-[#0F172A] leading-normal">{n.title}</p>
                    <p className="text-[10px] font-semibold text-[#64748B] mt-0.5">{n.time}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>

      {/* ═══ Quick Actions ═══ */}
      <div>
        <h3 className="text-sm font-bold text-[#0F172A] mb-4">Quick Actions</h3>
        <div className="flex flex-wrap gap-3">
          {quickActions.map((qa, i) => {
            const QIcon = qa.icon
            return (
              <motion.button
                key={i}
                whileHover={{ y: -1.5 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => navigate(qa.path)}
                className={`flex items-center gap-2 px-5 py-3 bg-white border rounded-xl text-xs font-bold transition-all shadow-[0_2px_4px_rgba(15,23,42,0.02)] ${qa.color}`}
              >
                <QIcon size={14} strokeWidth={2.2} />
                {qa.label}
              </motion.button>
            )
          })}
        </div>
      </div>

      {/* ═══ Footer ═══ */}
      <div className="text-center border-t border-slate-100 pt-6 pb-2">
        <p className="text-xs font-semibold text-[#64748B]">© 2026 SmartSchool. All rights reserved.</p>
      </div>
    </PageWrapper>
  )
}
