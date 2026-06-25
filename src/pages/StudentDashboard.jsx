import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import {
  TrendingUp,
  Award,
  Calendar,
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
  Check,
  Flame,
  Terminal,
  Database,
  Sigma,
  Network,
  X,
  ChevronDown,
  ChevronUp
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

const trendData = {
  Day: [
    { name: 'Mon', rate: 90 },
    { name: 'Tue', rate: 95 },
    { name: 'Wed', rate: 85 },
    { name: 'Thu', rate: 100 },
    { name: 'Fri', rate: 90 },
  ],
  Week: [
    { name: 'Week 1', rate: 80 },
    { name: 'Week 2', rate: 94 },
    { name: 'Week 3', rate: 90 },
    { name: 'Week 4', rate: 96 },
  ],
  Month: [
    { name: 'Week 1', rate: 80 },
    { name: 'Week 2', rate: 94 },
    { name: 'Week 3', rate: 90 },
    { name: 'Week 4', rate: 96 },
  ],
  Semester: [
    { name: 'Sem 1', rate: 92 },
    { name: 'Sem 2', rate: 95 },
  ]
}

const todayClasses = [
  { time: '09:00 AM', subject: 'Data Structures', room: 'Hall B', icon: Terminal, color: 'bg-violet-50 text-violet-500 border border-violet-100', status: 'completed', teacher: 'Prof. R. Meena' },
  { time: '10:00 AM', subject: 'Database Management Systems', room: 'Hall A', icon: Database, color: 'bg-emerald-50 text-emerald-500 border border-emerald-100', status: 'completed', teacher: 'Prof. K. Aravind' },
  { time: '11:00 AM', subject: 'Artificial Intelligence Lab', room: 'Lab 1', icon: FlaskConical, color: 'bg-orange-50 text-orange-500 border border-orange-100', status: 'live', teacher: 'Prof. S. Nagarajan', liveBadge: true, timeLeft: 'Ends in 35 mins' },
  { time: '12:30 PM', subject: 'Probability & Statistics', room: 'Hall C', icon: Sigma, color: 'bg-rose-50 text-rose-500 border border-rose-100', status: 'upcoming', teacher: 'Prof. V. Shruthi', startsIn: 'Starts in 1h 25m' },
  { time: '01:30 PM', subject: 'Software Engineering', room: 'Lab 2', icon: Monitor, color: 'bg-blue-50 text-blue-500 border border-blue-100', status: 'upcoming', teacher: 'Prof. M. Karthik', startsIn: 'Starts in 2h 25m' },
  { time: '02:30 PM', subject: 'Computer Networks', room: 'Hall B', icon: Network, color: 'bg-orange-50 text-orange-500 border border-orange-100', status: 'upcoming', teacher: 'Prof. A. Rajesh', startsIn: 'Starts in 3h 25m' },
  { time: '03:30 PM', subject: 'Operating Systems', room: 'Hall C', icon: Monitor, color: 'bg-green-50 text-green-500 border border-green-100', status: 'upcoming', teacher: 'Prof. P. Kumar', startsIn: 'Starts in 4h 25m' },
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

const timetableData = {
  days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
  slots: [
    {
      time: '09:00 - 10:00',
      classes: {
        Monday: { subject: 'Data Structures', room: 'Hall B', color: 'text-purple-400' },
        Tuesday: { subject: 'Database Management Systems', room: 'Hall A', color: 'text-emerald-400' },
        Wednesday: { subject: 'Computer Networks', room: 'Hall C', color: 'text-amber-400' },
        Thursday: { subject: 'Operating Systems', room: 'Hall B', color: 'text-green-400' },
        Friday: { subject: 'Software Engineering', room: 'Lab 2', color: 'text-purple-400' },
        Saturday: { subject: 'Web Technologies', room: 'Lab 1', color: 'text-blue-400' },
      }
    },
    {
      time: '10:00 - 11:00',
      classes: {
        Monday: { subject: 'Database Management Systems', room: 'Hall A', color: 'text-emerald-400' },
        Tuesday: { subject: 'Data Structures', room: 'Hall B', color: 'text-purple-400' },
        Wednesday: { subject: 'Operating Systems', room: 'Hall B', color: 'text-green-400' },
        Thursday: { subject: 'Computer Networks', room: 'Hall C', color: 'text-amber-400' },
        Friday: { subject: 'Artificial Intelligence', room: 'Lab 1', color: 'text-yellow-400' },
        Saturday: { subject: 'Library', room: 'Library', color: 'text-slate-450' },
      }
    },
    {
      time: '11:00 - 12:00',
      classes: {
        Monday: { subject: 'Artificial Intelligence', room: 'Lab 1', color: 'text-yellow-400' },
        Tuesday: { subject: 'Operating Systems', room: 'Hall B', color: 'text-green-400' },
        Wednesday: { subject: 'Data Structures', room: 'Hall B', color: 'text-purple-400' },
        Thursday: { subject: 'Database Management Systems', room: 'Hall A', color: 'text-emerald-400' },
        Friday: { subject: 'Computer Networks', room: 'Hall C', color: 'text-amber-400' },
        Saturday: { subject: 'Aptitude Training', room: 'Hall A', color: 'text-blue-400' },
      }
    },
    {
      time: '12:00 - 01:00',
      isBreak: true,
      subject: 'Lunch Break'
    },
    {
      time: '01:00 - 02:00',
      classes: {
        Monday: { subject: 'Probability & Statistics', room: 'Hall C', color: 'text-rose-400' },
        Tuesday: { subject: 'Software Engineering', room: 'Lab 2', color: 'text-purple-400' },
        Wednesday: { subject: 'Artificial Intelligence', room: 'Lab 1', color: 'text-yellow-400' },
        Thursday: { subject: 'Probability & Statistics', room: 'Hall C', color: 'text-rose-400' },
        Friday: { subject: 'Database Management Systems', room: 'Hall A', color: 'text-emerald-400' },
        Saturday: { subject: 'Seminar', room: 'Hall B', color: 'text-blue-400' },
      }
    },
    {
      time: '02:00 - 03:00',
      classes: {
        Monday: { subject: 'Software Engineering', room: 'Lab 2', color: 'text-purple-400' },
        Tuesday: { subject: 'Probability & Statistics', room: 'Hall C', color: 'text-rose-400' },
        Wednesday: { subject: 'Software Engineering', room: 'Lab 2', color: 'text-purple-400' },
        Thursday: { subject: 'Artificial Intelligence', room: 'Lab 1', color: 'text-yellow-400' },
        Friday: { subject: 'Probability & Statistics', room: 'Hall C', color: 'text-rose-400' },
        Saturday: { subject: 'Sports', room: 'Sports Hall', color: 'text-emerald-400' },
      }
    },
    {
      time: '03:00 - 04:00',
      classes: {
        Monday: { subject: 'Aptitude Training', room: 'Hall A', color: 'text-blue-400' },
        Tuesday: { subject: 'Computer Networks', room: 'Hall C', color: 'text-amber-400' },
        Wednesday: { subject: 'Library', room: 'Library', color: 'text-slate-450' },
        Thursday: { subject: 'Seminar', room: 'Hall B', color: 'text-blue-400' },
        Friday: { subject: 'Minor Project', room: 'Lab 1', color: 'text-green-400' },
        Saturday: { subject: 'Mentoring Session', room: 'Hall A', color: 'text-amber-400' },
      }
    }
  ]
}

// ── Premium Sparkline Component with Soft Gradient Underlay ──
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

// ── Animated Flame Icon for Learning Streak ──────────────────────────────────
function FlameIcon() {
  return (
    <div className="streak-flame-wrap">
      {/* Ember particles */}
      <div className="streak-ember streak-ember-1" />
      <div className="streak-ember streak-ember-2" />
      <div className="streak-ember streak-ember-3" />
      <div className="streak-ember streak-ember-4" />
      <div className="streak-ember streak-ember-5" />

      {/* Glassmorphism circle */}
      <div className="streak-flame-circle">
        <svg
          className="streak-flame-svg"
          width="18"
          height="18"
          viewBox="0 0 32 32"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="sfOuter" x1="16" y1="28" x2="16" y2="2" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FF4D00" />
              <stop offset="45%" stopColor="#FF8A00" />
              <stop offset="100%" stopColor="#FFC83D" />
            </linearGradient>
            <linearGradient id="sfMid" x1="16" y1="26" x2="16" y2="8" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FF6A00" />
              <stop offset="55%" stopColor="#FF9E2C" />
              <stop offset="100%" stopColor="#FFD97A" />
            </linearGradient>
            <linearGradient id="sfCore" x1="16" y1="26" x2="16" y2="13" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFB347" />
              <stop offset="50%" stopColor="#FFC83D" />
              <stop offset="100%" stopColor="#FFF3CD" />
            </linearGradient>
            <filter id="sfG" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="0.8" result="b" />
              <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
            </filter>
          </defs>
          <g filter="url(#sfG)">
            <path d="M16 2C16 2 9 9.5 9 16.5C9 19.5 10 21.5 11.5 23.5C11.5 21.5 12.5 19 13.5 17.5C14.5 16 15 15 14.5 13C16 15 17 16.5 17 19C17 20.5 16.5 22 16 23.5C18 22 19.5 19.5 19.5 17C19.5 16 19 14.5 19.5 13.5C20 12.5 21 14 20.5 16C21.5 14.5 23 12 23 9.5C23 6 16 2 16 2Z" fill="url(#sfOuter)" />
            <path d="M12 8C12 8 9 12.5 9 16C9 18 9.5 20 10.5 22C10 20 10 18 10.5 16.5C11 14.5 12 11 12 8Z" fill="url(#sfOuter)" opacity="0.5" />
            <path d="M16 7C16 7 11 13 11 18.5C11 21 12 23 14 25C13.5 23 13 21 14 19C15 17 16 15.5 16 13.5C16 15.5 17 17 18 19C19 21 18.5 23 18 25C20 23 21 21 21 18.5C21 13 16 7 16 7Z" fill="url(#sfMid)" />
            <path d="M16 12C16 12 13 16.5 13 19.5C13 22 14 24 16 26C18 24 19 22 19 19.5C19 16.5 16 12 16 12Z" fill="url(#sfCore)" opacity="0.9" />
            <ellipse cx="16" cy="22" rx="1.8" ry="3" fill="#FFF8E1" opacity="0.4" />
          </g>
        </svg>
      </div>
    </div>
  )
}

// ── Component ────────────────────────────────────────────────────────────────

export default function StudentDashboard() {
  const navigate = useNavigate()
  const [isTimetableOpen, setIsTimetableOpen] = useState(false)
  const [classesExpanded, setClassesExpanded] = useState(false)
  const [trendTab, setTrendTab] = useState('Month')

  React.useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setIsTimetableOpen(false)
      }
    }
    if (isTimetableOpen) {
      window.addEventListener('keydown', handleKeyDown)
    }
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isTimetableOpen])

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
      subColor: 'text-[#F97316]',
      isFlame: true,
      sparkColor: '#F97316',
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
                  {s.isFlame ? (
                    <FlameIcon />
                  ) : (
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center ${s.iconBg}`}>
                      <Icon size={16} strokeWidth={2.2} />
                    </div>
                  )}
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
        <div className="bg-white rounded-[20px] border border-[#E2E8F0] p-6 shadow-[0_4px_12px_rgba(15,23,42,0.03)] flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-sans text-xl font-semibold text-[#0F172A] flex items-center gap-2">
                <Calendar size={16} className="text-[#64748B]" />
                Today's Classes
              </h3>
              <button
                onClick={() => setIsTimetableOpen(true)}
                className="font-inter text-xs font-medium text-[#22C55E] hover:text-[#16A34A] transition-colors"
              >
                View Full Schedule
              </button>
            </div>
            
            <div className="relative pl-6 border-l border-slate-100 space-y-6">
              {todayClasses.slice(0, 5).map((cls, i) => {
                const ClsIcon = cls.icon
                return (
                  <div key={i} className="relative flex items-start justify-between py-0.5">
                    {/* Timeline bullet */}
                    <div className="absolute -left-[31px] top-1.5 flex items-center justify-center bg-white py-1">
                      {cls.status === 'completed' ? (
                        <div className="w-4.5 h-4.5 rounded-full bg-[#22C55E] flex items-center justify-center text-white p-0.5 border border-white shadow-sm">
                          <Check size={11} className="stroke-[3]" />
                        </div>
                      ) : cls.status === 'live' ? (
                        <span className="relative flex h-3 w-3">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                          <span className="relative inline-flex rounded-full h-3 w-3 bg-[#22C55E]" />
                        </span>
                      ) : (
                        <span className="h-2.5 w-2.5 rounded-full bg-slate-300 ring-4 ring-white" />
                      )}
                    </div>

                    <div className="flex items-start gap-4 flex-1">
                      <span className="font-manrope text-xs font-bold text-[#64748B] w-20 shrink-0 mt-2">{cls.time}</span>
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 mt-0.5 ${cls.color}`}>
                        <ClsIcon size={15} strokeWidth={2.2} />
                      </div>
                      <div className="flex flex-col flex-1">
                        <span className="font-inter text-sm font-semibold text-[#0F172A]">{cls.subject}</span>
                        <span className="font-inter text-[11px] text-[#64748B] mt-0.5">{cls.teacher}</span>
                        {cls.liveBadge && (
                          <div className="flex items-center gap-2 mt-1.5">
                            <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-emerald-50 text-[9px] font-bold text-[#22C55E] uppercase tracking-wider">
                              <span className="w-1.5 h-1.5 rounded-full bg-[#22C55E] animate-pulse" /> LIVE
                            </span>
                            <span className="text-[10px] text-[#64748B] font-semibold flex items-center gap-0.5"><Clock size={10} /> {cls.timeLeft}</span>
                          </div>
                        )}
                        {cls.startsIn && (
                          <span className="text-[10px] text-[#64748B] font-semibold flex items-center gap-0.5 mt-1.5"><Clock size={10} /> {cls.startsIn}</span>
                        )}
                      </div>
                    </div>
                    <span className="font-inter text-xs font-normal text-[#64748B] bg-slate-50 border border-slate-100 px-2 py-0.5 rounded-md mt-1">{cls.room}</span>
                  </div>
                )
              })}

              <AnimatePresence initial={false}>
                {classesExpanded && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: 'easeInOut' }}
                    className="space-y-6 overflow-hidden pt-6"
                  >
                    {todayClasses.slice(5).map((cls, i) => {
                      const ClsIcon = cls.icon
                      return (
                        <div key={i + 5} className="relative flex items-start justify-between py-0.5">
                          {/* Timeline bullet */}
                          <div className="absolute -left-[31px] top-1.5 flex items-center justify-center bg-white py-1">
                            {cls.status === 'completed' ? (
                              <div className="w-4.5 h-4.5 rounded-full bg-[#22C55E] flex items-center justify-center text-white p-0.5 border border-white shadow-sm">
                                <Check size={11} className="stroke-[3]" />
                              </div>
                            ) : cls.status === 'live' ? (
                              <span className="relative flex h-3 w-3">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                                <span className="relative inline-flex rounded-full h-3 w-3 bg-[#22C55E]" />
                              </span>
                            ) : (
                              <span className="h-2.5 w-2.5 rounded-full bg-slate-300 ring-4 ring-white" />
                            )}
                          </div>

                          <div className="flex items-start gap-4 flex-1">
                            <span className="font-manrope text-xs font-bold text-[#64748B] w-20 shrink-0 mt-2">{cls.time}</span>
                            <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 mt-0.5 ${cls.color}`}>
                              <ClsIcon size={15} strokeWidth={2.2} />
                            </div>
                            <div className="flex flex-col flex-1">
                              <span className="font-inter text-sm font-semibold text-[#0F172A]">{cls.subject}</span>
                              <span className="font-inter text-[11px] text-[#64748B] mt-0.5">{cls.teacher}</span>
                              {cls.liveBadge && (
                                <div className="flex items-center gap-2 mt-1.5">
                                  <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-emerald-50 text-[9px] font-bold text-[#22C55E] uppercase tracking-wider">
                                    <span className="w-1.5 h-1.5 rounded-full bg-[#22C55E] animate-pulse" /> LIVE
                                  </span>
                                  <span className="text-[10px] text-[#64748B] font-semibold flex items-center gap-0.5"><Clock size={10} /> {cls.timeLeft}</span>
                                </div>
                              )}
                              {cls.startsIn && (
                                <span className="text-[10px] text-[#64748B] font-semibold flex items-center gap-0.5 mt-1.5"><Clock size={10} /> {cls.startsIn}</span>
                              )}
                            </div>
                          </div>
                          <span className="font-inter text-xs font-normal text-[#64748B] bg-slate-50 border border-slate-100 px-2 py-0.5 rounded-md mt-1">{cls.room}</span>
                        </div>
                      )
                    })}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          <button
            onClick={() => setClassesExpanded(!classesExpanded)}
            className="font-inter w-full py-3 mt-6 text-xs font-bold text-[#22C55E] hover:text-[#16A34A] transition-colors flex items-center justify-center gap-1 border border-[#E2E8F0] rounded-xl hover:bg-slate-50"
          >
            {classesExpanded ? (
              <>Show Less <ChevronUp size={14} /></>
            ) : (
              <>+2 More Classes <ChevronDown size={14} /></>
            )}
          </button>
        </div>

        {/* AI Recommendations */}
        <div className="bg-white rounded-[20px] border border-[#E2E8F0] p-6 shadow-[0_4px_12px_rgba(15,23,42,0.03)] flex flex-col justify-between">
          <div className="flex-1 flex flex-col justify-between">
            <div>
              <h3 className="font-sans text-xl font-semibold text-[#0F172A] flex items-center gap-2 mb-6">
                <Sparkles size={16} className="text-[#8B5CF6]" />
                AI Recommendations
              </h3>
              
              {/* 4 Summary Cards Grid */}
              <div className="grid grid-cols-4 gap-3 mb-6">
                {[
                  { label: 'Classes Today', value: '5', icon: Calendar, color: 'text-blue-500 bg-blue-50/50 border-blue-100' },
                  { label: 'Assignment Due', value: '1', icon: BookOpenCheck, color: 'text-emerald-500 bg-emerald-50/50 border-emerald-100' },
                  { label: 'Notes Pending', value: '2', icon: FileText, color: 'text-amber-500 bg-amber-50/50 border-amber-100' },
                  { label: 'Attendance', value: '87%', icon: TrendingUp, color: 'text-purple-500 bg-purple-50/50 border-purple-100' }
                ].map((box, idx) => {
                  const BoxIcon = box.icon
                  return (
                    <div key={idx} className={`rounded-xl p-3 border flex flex-col items-center text-center ${box.color}`}>
                      <BoxIcon size={16} />
                      <span className="font-manrope text-lg font-bold text-[#0F172A] mt-2 leading-none">{box.value}</span>
                      <span className="text-[9px] font-bold text-[#64748B] mt-1.5 uppercase tracking-wide leading-tight">{box.label}</span>
                    </div>
                  )
                })}
              </div>
            </div>

            {/* List items and Button distributed evenly */}
            <div className="flex-1 flex flex-col justify-between gap-4">
              {[
                { title: 'Next Class in 20 mins', sub: 'Artificial Intelligence Lab • Lab 1', icon: Clock, color: 'bg-blue-50 text-blue-500 border border-blue-100' },
                { title: 'Physics Exam in 3 Days', sub: 'Prepare well and score great!', icon: Calendar, color: 'bg-purple-50 text-purple-500 border border-purple-100' },
                { title: 'DBMS Assignment Due Tomorrow', sub: 'Don\'t forget to submit on time.', icon: FileText, color: 'bg-amber-50 text-amber-500 border border-amber-100' }
              ].map((rec, i) => {
                const RecIcon = rec.icon
                return (
                  <div key={i} className="flex items-center justify-between p-3.5 bg-[#F8FAFC] border border-slate-100 rounded-2xl hover:bg-slate-50 transition-colors flex-1 min-h-[64px]">
                    <div className="flex items-start gap-4">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${rec.color}`}>
                        <RecIcon size={15} strokeWidth={2.2} />
                      </div>
                      <div>
                        <p className="font-inter text-xs font-bold text-[#0F172A] leading-tight">{rec.title}</p>
                        <p className="font-inter text-[10px] font-semibold text-[#64748B] mt-1">{rec.sub}</p>
                      </div>
                    </div>
                    <ChevronRight size={14} className="text-slate-400" />
                  </div>
                )
              })}

              <button
                onClick={() => navigate('/student/ai-insights')}
                className="font-inter mt-2 w-full py-3 text-xs font-semibold text-[#64748B] hover:text-[#0F172A] border border-[#E2E8F0] hover:border-slate-300 rounded-xl hover:bg-slate-50 transition-all flex items-center justify-center gap-1.5 shrink-0"
              >
                Ask AI Assistant <ArrowRight size={14} strokeWidth={2.5} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* ═══ Performance Overview + Attendance Trend + Recent Notifications ═══ */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* Performance Overview */}
        <div className="bg-white rounded-[20px] border border-[#E2E8F0] p-6 shadow-[0_4px_12px_rgba(15,23,42,0.03)]">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-sans text-xl font-semibold text-[#0F172A]">Performance Overview</h3>
            <button
              onClick={() => navigate('/student/examinations')}
              className="font-inter text-xs font-medium text-[#22C55E] hover:text-[#16A34A] transition-colors"
            >
              View Detailed Report
            </button>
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
            <div className="flex gap-1 bg-slate-50 border border-slate-100 p-0.5 rounded-xl">
              {['Day', 'Week', 'Month', 'Semester'].map(tab => (
                <button
                  key={tab}
                  onClick={() => setTrendTab(tab)}
                  className={`px-3 py-1 text-[10px] font-bold rounded-lg transition-all ${
                    trendTab === tab
                      ? 'bg-white text-[#22C55E] shadow-sm border border-slate-100/50'
                      : 'text-[#64748B] hover:text-[#0F172A]'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>
          
          <div className="h-44">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={trendData[trendTab]} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F1F5F9" />
                <XAxis dataKey="name" tick={{ fontFamily: 'Manrope', fontSize: 10, fontWeight: 700, fill: '#94A3B8' }} axisLine={false} tickLine={false} />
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

      {/* ═══ Footer ═══ */}
      <div className="text-center border-t border-slate-100 pt-6 pb-2">
        <p className="font-inter text-xs font-normal text-[#64748B]">© 2026 SmartSchool. All rights reserved.</p>
      </div>

      {/* ═══ Weekly Timetable Modal Popup ═══ */}
      <AnimatePresence>
        {isTimetableOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsTimetableOpen(false)}
              className="absolute inset-0 bg-[#0F172A]/75 backdrop-blur-md"
            />

            {/* Modal Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
              className="relative z-10 w-full max-w-4xl bg-[#1E293B]/90 border border-[#334155]/80 shadow-[0_12px_40px_rgba(0,0,0,0.5)] rounded-2xl p-6 text-white backdrop-blur-xl overflow-hidden"
            >
              {/* Header */}
              <div className="flex items-center justify-between mb-4 border-b border-[#334155]/80 pb-3">
                <h3 className="font-sans text-lg font-bold text-white flex items-center gap-2">
                  <Calendar size={18} className="text-[#22C55E]" />
                  Full Time Table
                </h3>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setIsTimetableOpen(false)}
                    className="font-inter text-xs font-semibold text-[#22C55E] hover:text-[#16A34A] transition-colors flex items-center gap-1"
                  >
                    View Less <ChevronUp size={14} />
                  </button>
                  <button
                    onClick={() => setIsTimetableOpen(false)}
                    className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-[#334155]/50 transition-colors"
                  >
                    <X size={18} />
                  </button>
                </div>
              </div>

              {/* Table */}
              <div className="overflow-x-auto rounded-xl border border-[#334155]/80">
                <table className="w-full text-left border-collapse min-w-[700px]">
                  <thead>
                    <tr className="bg-[#0F172A]/60 border-b border-[#334155]/85">
                      <th className="py-3 px-4 text-xs font-bold text-slate-300 uppercase tracking-wider text-center border-r border-[#334155]/50">Time / Day</th>
                      {timetableData.days.map(d => (
                        <th key={d} className="py-3 px-2 text-xs font-bold text-slate-300 uppercase tracking-wider text-center border-r border-[#334155]/50 last:border-r-0">{d}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#334155]/50 text-xs">
                    {timetableData.slots.map((slot, i) => (
                      <tr key={i} className="hover:bg-[#334155]/20 transition-colors">
                        <td className="py-3 px-3 font-semibold text-slate-200 text-center border-r border-[#334155]/50">{slot.time}</td>
                        {slot.isBreak ? (
                          <td colSpan={6} className="py-3 px-4 text-center font-bold text-sky-400 tracking-wider bg-[#0F172A]/40 italic border-r border-[#334155]/50 last:border-r-0">
                            {slot.subject}
                          </td>
                        ) : (
                          timetableData.days.map(d => {
                            const cls = slot.classes[d]
                            return (
                              <td key={d} className="py-3.5 px-2 text-center border-r border-[#334155]/40 last:border-r-0">
                                {cls ? (
                                  <div>
                                    <span className={`font-bold block ${cls.color || 'text-white'}`}>{cls.subject}</span>
                                    <span className="text-[10px] text-slate-400 font-medium block mt-0.5">{cls.room}</span>
                                  </div>
                                ) : (
                                  <span className="text-slate-600">-</span>
                                )}
                              </td>
                            )
                          })
                        )}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <div className="text-center border-t border-slate-100 pt-6 pb-2">
        <p className="font-inter text-xs font-normal text-[#64748B]">© 2026 SmartSchool. All rights reserved.</p>
      </div>
    </PageWrapper>
  )
}
