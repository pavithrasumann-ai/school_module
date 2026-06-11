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
  MessageSquare,
  ClipboardCheck,
  FlaskConical,
  Monitor,
  BookOpenCheck,
  Percent,
  Check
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
import { student } from '../data/mockData'

// ── Local Data matching the reference image exactly ──

const attendanceTrend = [
  { week: 'Week 1', rate: 80 },
  { week: 'Week 2', rate: 94 },
  { week: 'Week 3', rate: 90 },
  { week: 'Week 4', rate: 96 },
]

const todayClasses = [
  { time: '09:00 AM', subject: 'Physics',         room: 'Hall B', icon: BookOpenCheck, color: 'bg-violet-50 text-violet-500 border border-violet-100', active: true },
  { time: '10:00 AM', subject: 'Mathematics',     room: 'Hall A', icon: Percent,       color: 'bg-emerald-50 text-emerald-500 border border-emerald-100' },
  { time: '11:00 AM', subject: 'Chemistry Lab',   room: 'Lab 1',  icon: FlaskConical,  color: 'bg-orange-50 text-orange-500 border border-orange-100' },
  { time: '12:30 PM', subject: 'English',         room: 'Hall C', icon: BookOpen,      color: 'bg-rose-50 text-rose-500 border border-rose-100' },
  { time: '01:30 PM', subject: 'Computer Science',room: 'Lab 2',  icon: Monitor,       color: 'bg-blue-50 text-blue-500 border border-blue-100' },
]

const aiRecommendations = [
  { icon: TrendingUp,     color: 'bg-blue-50 text-blue-500 border border-blue-100',     title: 'Your attendance is low in Chemistry.', sub: 'Try to improve by attending all classes.' },
  { icon: BookOpenCheck,  color: 'bg-purple-50 text-purple-500 border border-purple-100', title: 'Physics exam in 3 days.', sub: 'Review important formulas and notes.' },
  { icon: ClipboardCheck, color: 'bg-emerald-50 text-emerald-500 border border-emerald-100', title: 'Algebra Assignment is pending.', sub: 'Submit before the deadline tomorrow.' },
]

const recentNotifications = [
  { icon: FileText,      color: 'bg-orange-50 text-orange-500 border border-orange-100',     title: 'Physics assignment due tomorrow', time: '2 hours ago' },
  { icon: UserCheck,     color: 'bg-emerald-50 text-emerald-500 border border-emerald-100', title: 'Attendance updated', time: '5 hours ago' },
  { icon: CreditCard,    color: 'bg-blue-50 text-blue-500 border border-blue-100',           title: 'Hall ticket is now available', time: '1 day ago' },
  { icon: FlaskConical,  color: 'bg-rose-50 text-rose-500 border border-rose-100',           title: 'Chemistry practical on Friday', time: '2 days ago' },
]

const performanceData = [
  { subject: 'Mathematics',     score: 95, color: 'bg-[#22C55E]' },
  { subject: 'Physics',         score: 88, color: 'bg-[#F97316]' },
  { subject: 'Chemistry',       score: 76, color: 'bg-[#EF4444]' },
  { subject: 'English',         score: 92, color: 'bg-[#3B82F6]' },
  { subject: 'Computer Science',score: 90, color: 'bg-[#8B5CF6]' },
]

const quickActions = [
  { label: 'View Attendance',   icon: ClipboardCheck, color: 'border-emerald-100 text-[#16A34A] hover:bg-[#F0FDF4]', path: '/student/attendance' },
  { label: 'Submit Assignment', icon: FileText,       color: 'border-orange-100 text-[#D97706] hover:bg-[#FFF7ED]', path: '/student/assignments' },
  { label: 'Hall Ticket',       icon: CreditCard,     color: 'border-purple-100 text-[#7C3AED] hover:bg-[#F5F3FF]', path: '/student/examinations' },
  { label: 'Ask AI Assistant',  icon: Sparkles,       color: 'border-blue-100 text-[#2563EB] hover:bg-[#EFF6FF]', path: '/student/ai-insights' },
  { label: 'Digital ID',        icon: Award,          color: 'border-rose-100 text-[#E11D48] hover:bg-[#FFF1F2]', path: '/student/digital-id' },
]

// ── Premium SVG Sparkline Component with Soft Gradient Underlay ──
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
        <path
          d={`${pathD} L 100 30 L 0 30 Z`}
          fill={`url(#${fillGradientId})`}
        />
        <path
          d={pathD}
          fill="none"
          stroke={strokeColor}
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  )
}

// ── Component ────────────────────────────────────────────────────────────────

export default function StudentDashboard() {
  const navigate = useNavigate()

  const stats = [
    {
      title: 'Attendance',
      value: '96%',
      sub: '↑ 2.4% from last month',
      subColor: 'text-[#22C55E]',
      icon: Clock,
      iconBg: 'bg-emerald-50 text-[#22C55E] border border-green-100',
      sparkColor: '#22C55E',
      gradientId: 'attend-grad',
      pathD: 'M 0 20 C 15 22, 30 14, 45 18 C 60 22, 75 8, 90 10 C 95 11, 100 4, 100 4'
    },
    {
      title: 'Assignments',
      value: '2',
      valueLabel: 'Pending',
      valueLabelColor: 'font-inter text-[#F97316] text-xs font-medium ml-1.5',
      sub: 'Submit by tomorrow',
      subColor: 'text-[#64748B]',
      icon: BookOpen,
      iconBg: 'bg-orange-50 text-[#F97316] border border-orange-100',
      sparkColor: '#F97316',
      gradientId: 'assign-grad',
      pathD: 'M 0 25 C 15 25, 30 18, 45 22 C 60 12, 75 14, 90 6 C 95 4, 100 8, 100 8'
    },
    {
      title: 'Next Exam',
      value: 'Physics',
      sub: '3 Days Left',
      subColor: 'text-[#8B5CF6]',
      icon: Calendar,
      iconBg: 'bg-purple-50 text-[#8B5CF6] border border-purple-100',
      sparkColor: '#8B5CF6',
      gradientId: 'exam-grad',
      pathD: 'M 0 22 C 15 15, 30 25, 45 12 C 60 8, 75 18, 90 14 C 95 12, 100 18, 100 18'
    },
    {
      title: 'Learning Streak',
      value: '12 Days',
      sub: 'Keep it up!',
      subColor: 'text-[#3B82F6]',
      icon: Zap,
      iconBg: 'bg-blue-50 text-[#3B82F6] border border-blue-100',
      sparkColor: '#3B82F6',
      gradientId: 'streak-grad',
      pathD: 'M 0 18 C 15 22, 30 10, 45 15 C 60 18, 75 5, 90 8 C 95 9, 100 2, 100 2'
    },
    {
      title: 'English Score',
      value: '82/100',
      sub: 'Good job!',
      subColor: 'text-[#F43F5E]',
      icon: Award,
      iconBg: 'bg-rose-50 text-[#F43F5E] border border-rose-100',
      sparkColor: '#F43F5E',
      gradientId: 'english-grad',
      pathD: 'M 0 24 C 15 20, 30 28, 45 15 C 60 18, 75 8, 90 12 C 95 14, 100 6, 100 6'
    },
  ]

  return (
    <PageWrapper>
      {/* ═══ Header Greeting Section ═══ */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h1 className="font-sans text-[32px] font-bold text-[#0F172A] tracking-tight">
            Good Morning, Pavithra! 👋
          </h1>
          <p className="font-inter text-sm font-medium text-[#64748B] mt-0.5">Keep going! You're doing great.</p>
        </div>

        {/* Clean Motivational Quote Card */}
        <div className="bg-white border border-[#E2E8F0] rounded-[20px] px-6 py-4 max-w-sm shadow-[0_4px_12px_rgba(15,23,42,0.02)]">
          <p className="font-inter text-xs font-normal text-[#64748B] italic leading-relaxed flex items-start">
            <span className="text-[#22C55E] text-2xl font-bold mr-1.5 leading-none">“</span>
            Success is the sum of small efforts, repeated day in and day out.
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

      {/* ═══ Today's Classes + AI Recommendations ═══ */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        {/* Today's Classes */}
        <div className="bg-white rounded-[20px] border border-[#E2E8F0] p-6 shadow-[0_4px_12px_rgba(15,23,42,0.03)]">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-sans text-xl font-semibold text-[#0F172A] flex items-center gap-2">
              <Calendar size={16} className="text-[#64748B]" />
              Today's Classes
            </h3>
            <button
              onClick={() => navigate('/student/attendance')}
              className="font-inter text-xs font-medium text-[#22C55E] hover:text-[#16A34A] transition-colors"
            >
              View Full Schedule
            </button>
          </div>
          
          <div className="relative pl-6 border-l border-slate-100 space-y-6">
            {todayClasses.map((cls, i) => {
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
                    <span className="font-inter text-sm font-semibold text-[#0F172A]">{cls.subject}</span>
                  </div>
                  <span className="font-inter text-xs font-normal text-[#64748B] bg-slate-50 border border-slate-100 px-2 py-0.5 rounded-md">{cls.room}</span>
                </div>
              )
            })}
          </div>
        </div>

        {/* AI Recommendations */}
        <div className="bg-white rounded-[20px] border border-[#E2E8F0] p-6 shadow-[0_4px_12px_rgba(15,23,42,0.03)] flex flex-col justify-between">
          <div>
            <h3 className="font-sans text-xl font-semibold text-[#0F172A] flex items-center gap-2 mb-6">
              <Sparkles size={16} className="text-[#8B5CF6]" />
              AI Recommendations
            </h3>
            
            <div className="space-y-3">
              {aiRecommendations.map((rec, i) => {
                const RecIcon = rec.icon
                return (
                  <div key={i} className="flex items-start gap-4 p-3.5 bg-[#F8FAFC] border border-slate-100 rounded-2xl">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${rec.color}`}>
                      <RecIcon size={16} strokeWidth={2.2} />
                    </div>
                    <div>
                      <p className="font-inter text-xs font-semibold text-[#0F172A] leading-tight">{rec.title}</p>
                      <p className="font-inter text-[10px] font-normal text-[#64748B] mt-1">{rec.sub}</p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          <button
            onClick={() => navigate('/student/ai-insights')}
            className="font-inter mt-6 w-full py-3 text-xs font-medium text-[#64748B] hover:text-[#0F172A] border border-[#E2E8F0] hover:border-slate-300 rounded-xl hover:bg-slate-50 transition-all flex items-center justify-center gap-1.5"
          >
            Ask AI Assistant <ArrowRight size={14} strokeWidth={2.5} />
          </button>
        </div>
      </div>

      {/* ═══ Performance Overview + Attendance Trend + Recent Notifications ═══ */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* Performance Overview */}
        <div className="bg-white rounded-[20px] border border-[#E2E8F0] p-6 shadow-[0_4px_12px_rgba(15,23,42,0.03)]">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-sans text-xl font-semibold text-[#0F172A]">Performance Overview</h3>
            <button className="font-inter text-xs font-medium text-[#22C55E] hover:text-[#16A34A] transition-colors">View Detailed Report</button>
          </div>
          
          <div className="space-y-4">
            {performanceData.map((p, i) => (
              <div key={i}>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="font-inter text-xs font-medium text-[#0F172A]">{p.subject}</span>
                  <span className="font-manrope text-xs font-bold text-[#0F172A]">{p.score}%</span>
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

        {/* Attendance Trend */}
        <div className="bg-white rounded-[20px] border border-[#E2E8F0] p-6 shadow-[0_4px_12px_rgba(15,23,42,0.03)]">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-sans text-xl font-semibold text-[#0F172A]">Attendance Trend</h3>
            <span className="font-inter text-[10px] font-medium text-[#64748B] bg-slate-50 border border-slate-100 px-2.5 py-1 rounded-lg">This Month ▾</span>
          </div>
          
          <div className="h-44">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={attendanceTrend} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F1F5F9" />
                <XAxis dataKey="week" tick={{ fontFamily: 'Manrope', fontSize: 10, fontWeight: 700, fill: '#94A3B8' }} axisLine={false} tickLine={false} />
                <YAxis domain={[60, 100]} tick={{ fontFamily: 'Manrope', fontSize: 10, fontWeight: 700, fill: '#94A3B8' }} axisLine={false} tickLine={false} />
                <Tooltip
                  contentStyle={{ fontFamily: 'Inter', background: '#ffffff', border: '1px solid #E2E8F0', borderRadius: 12, fontSize: 11, fontWeight: 500, boxShadow: '0 4px 12px rgba(0,0,0,0.02)' }}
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

        {/* Recent Notifications */}
        <div className="bg-white rounded-[20px] border border-[#E2E8F0] p-6 shadow-[0_4px_12px_rgba(15,23,42,0.03)]">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-sans text-xl font-semibold text-[#0F172A]">Recent Notifications</h3>
            <button onClick={() => navigate('/student/notifications')} className="font-inter text-xs font-medium text-[#22C55E] hover:text-[#16A34A] transition-colors">View All</button>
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
                    <p className="font-inter text-xs font-normal text-[#0F172A] leading-normal">{n.title}</p>
                    <p className="font-inter text-[10px] font-normal text-[#64748B] mt-0.5">{n.time}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>

      {/* ═══ Quick Actions ═══ */}
      <div>
        <h3 className="font-sans text-xl font-semibold text-[#0F172A] mb-4">Quick Actions</h3>
        <div className="flex flex-wrap gap-3">
          {quickActions.map((qa, i) => {
            const QIcon = qa.icon
            return (
              <motion.button
                key={i}
                whileHover={{ y: -1.5 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => navigate(qa.path)}
                className={`font-inter flex items-center gap-2 px-5 py-3 bg-white border rounded-xl text-xs font-medium transition-all shadow-[0_2px_4px_rgba(15,23,42,0.02)] ${qa.color}`}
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
        <p className="font-inter text-xs font-normal text-[#64748B]">© 2026 SmartSchool. All rights reserved.</p>
      </div>
    </PageWrapper>
  )
}
