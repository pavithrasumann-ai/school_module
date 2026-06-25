import React, { useState, useRef, useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Sparkles, TrendingUp, BookOpen, Target, AlertTriangle, Clock, Brain, Send, MessageSquare, Award, Zap, Shield, ChevronRight, BarChart3, Activity } from 'lucide-react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts'
import PageWrapper from '../components/PageWrapper'

/* ──── AI Mock Data ──── */
const GROWTH_TREND = [
  { month: 'Jan', score: 68 }, { month: 'Feb', score: 72 }, { month: 'Mar', score: 75 }, { month: 'Apr', score: 78 }, { month: 'May', score: 80 }, { month: 'Jun', score: 82 },
]

const SUBJECT_PERFORMANCE = [
  { subject: 'Math', score: 95 }, { subject: 'Physics', score: 88 }, { subject: 'Chemistry', score: 76 }, { subject: 'English', score: 92 }, { subject: 'CS', score: 90 },
]

const RADAR_DATA = [
  { skill: 'Academics', A: 88, fullMark: 100 },
  { skill: 'Attendance', A: 96, fullMark: 100 },
  { skill: 'Assignments', A: 82, fullMark: 100 },
  { skill: 'Aptitude', A: 65, fullMark: 100 },
  { skill: 'Programming', A: 72, fullMark: 100 },
  { skill: 'Communication', A: 60, fullMark: 100 },
]

const ATTENDANCE_VS_ACADEMIC = [
  { month: 'Jan', attendance: 92, academic: 78 }, { month: 'Feb', attendance: 94, academic: 80 },
  { month: 'Mar', attendance: 90, academic: 82 }, { month: 'Apr', attendance: 96, academic: 85 },
  { month: 'May', attendance: 98, academic: 88 }, { month: 'Jun', attendance: 96, academic: 90 },
]

const STRENGTHS = ['Mathematics', 'Problem Solving', 'Logical Reasoning', 'Data Structures']
const WEAKNESSES = ['Communication Skills', 'Aptitude', 'Time Management']

const RECOMMENDATIONS = [
  { title: 'Practice Algebra Chapter 5', desc: 'Your weakest chapter in the last exam. Spend 40 min daily on practice problems.', priority: 'High', icon: BookOpen, color: 'text-[#EF4444]', bg: 'bg-rose-50' },
  { title: 'Revise Physics Formulas', desc: 'Create a formula sheet for Electromagnetic Waves — upcoming in the final exam.', priority: 'Medium', icon: Brain, color: 'text-[#F59E0B]', bg: 'bg-amber-50' },
  { title: 'Complete Chemistry Assignments', desc: '2 pending assignments with High priority. Complete before June 12.', priority: 'High', icon: AlertTriangle, color: 'text-[#EF4444]', bg: 'bg-rose-50' },
  { title: 'Improve English Communication', desc: 'Join the weekly debate club and practice essay writing for 20 min daily.', priority: 'Medium', icon: MessageSquare, color: 'text-[#F59E0B]', bg: 'bg-amber-50' },
  { title: 'Solve Aptitude Mock Tests', desc: 'Complete 2 aptitude mock tests per week on the placement prep portal.', priority: 'High', icon: Target, color: 'text-[#EF4444]', bg: 'bg-rose-50' },
  { title: 'Practice DSA on LeetCode', desc: 'Solve at least 3 medium-level problems daily. Focus on Trees and Graphs.', priority: 'Medium', icon: Zap, color: 'text-[#F59E0B]', bg: 'bg-amber-50' },
]

const RISKS = [
  { label: 'Attendance Risk', level: 'Low', percent: 15, color: '#22C55E', suggestion: 'Your attendance is well above 90%. Keep it up!' },
  { label: 'Academic Risk', level: 'Medium', percent: 45, color: '#F59E0B', suggestion: 'Chemistry marks are below average. Focus on organic chemistry and solve previous year papers.' },
  { label: 'Assignment Risk', level: 'High', percent: 72, color: '#EF4444', suggestion: 'You have 3 pending assignments past the recommended submission window. Submit within 48 hours.' },
]

const STUDY_PLAN = [
  { subject: 'Mathematics', topic: 'Algebra Chapter 5 – Quadratic Equations', time: '1 Hour', icon: '📐', color: 'border-l-[#3B82F6]' },
  { subject: 'Physics Revision', topic: 'Electromagnetic Waves – Formulas & Derivations', time: '45 Minutes', icon: '⚡', color: 'border-l-[#8B5CF6]' },
  { subject: 'Chemistry Assignment', topic: 'Organic Chemistry Notes – Complete Submission', time: '30 Minutes', icon: '🧪', color: 'border-l-[#22C55E]' },
  { subject: 'English Practice', topic: 'Essay Writing – "Impact of AI on Education"', time: '20 Minutes', icon: '📝', color: 'border-l-[#F59E0B]' },
  { subject: 'Aptitude', topic: 'Number Series & Probability – Mock Test', time: '30 Minutes', icon: '🎯', color: 'border-l-[#EF4444]' },
  { subject: 'DSA Practice', topic: 'Binary Trees – 3 LeetCode Problems', time: '45 Minutes', icon: '💻', color: 'border-l-[#06B6D4]' },
]

const PLACEMENT_SKILLS = [
  { skill: 'Aptitude', score: 62, target: 80 },
  { skill: 'Programming', score: 72, target: 85 },
  { skill: 'Communication', score: 58, target: 75 },
  { skill: 'Technical Knowledge', score: 85, target: 90 },
  { skill: 'Problem Solving', score: 78, target: 85 },
]

/* ──── AI Chat Bot Responses ──── */
const AI_RESPONSES = {
  'how can i improve my attendance': 'Based on your data, your attendance is at 96% — which is excellent! To maintain it:\n• Set a daily morning alarm at 7:00 AM\n• Use the bus tracking feature to avoid delays\n• Plan sick-leave ahead when possible\n\nYour Chemistry attendance (88%) needs attention — try not to miss any more Chemistry sessions.',
  'what subjects need improvement': 'Based on your performance analytics:\n\n🔴 Chemistry (76%) — Focus on Organic Chemistry chapters. Solve 10 problems daily.\n🟡 Physics (88%) — Good, but formulas need revision. Create a formula sheet.\n🟢 Mathematics (95%) — Excellent! Keep practicing.\n🟢 English (92%) — Strong performance.\n🟢 CS (90%) — Great work on programming.\n\nPriority: Chemistry → Physics → Others',
  'suggest a study plan for upcoming exams': 'Here\'s your AI-optimized study plan for the finals:\n\n📐 Mathematics (Jun 20) — 2 hrs/day for 13 days\n⚡ Physics (Jun 23) — 1.5 hrs/day, start formula revision now\n🧪 Chemistry (Jun 26) — 2 hrs/day, focus on weak chapters\n📝 English (Jun 29) — 1 hr/day, essay practice\n💻 CS (Jul 2) — 1.5 hrs/day, practical + theory\n\nTotal daily study: ~5-6 hours. Take 10-min breaks every 50 min.',
  'how prepared am i for placements': 'Your Placement Readiness Score: 76%\n\n✅ Strong Areas:\n• Technical Knowledge (85%)\n• Problem Solving (78%)\n\n⚠️ Needs Improvement:\n• Communication Skills (58%) — Join debate club\n• Aptitude (62%) — Complete 2 mock tests/week\n• Programming (72%) — Solve 3 DSA problems/day\n\nEstimated timeline to reach 85%: 6-8 weeks with consistent practice.',
}

const DEFAULT_RESPONSE = 'I\'m your AI study assistant! I can help with:\n\n📊 Academic performance analysis\n📅 Personalized study plans\n🎯 Placement preparation tips\n📈 Attendance & risk insights\n\nTry asking me specific questions about your studies!'

export default function StudentAIInsights() {
  const [messages, setMessages] = useState([
    { role: 'ai', text: 'Hi! I\'m your AI Study Assistant. 👋\n\nI can analyze your academic data and provide personalized insights. Ask me anything about your studies, attendance, exam preparation, or placement readiness!' }
  ])
  const [input, setInput] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const chatEndRef = useRef(null)
  
  const [highlightedRec, setHighlightedRec] = useState(null)
  const recRefs = useRef({})
  const location = useLocation()

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  useEffect(() => {
    if (location.state && location.state.highlightRecommendation) {
      const recTitle = location.state.highlightRecommendation
      setHighlightedRec(recTitle)
      
      const timer = setTimeout(() => {
        setHighlightedRec(null)
      }, 1500)
      return () => clearTimeout(timer)
    }
  }, [location.state])

  useEffect(() => {
    if (highlightedRec) {
      const el = recRefs.current[highlightedRec]
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' })
      }
    }
  }, [highlightedRec])

  const handleSend = () => {
    if (!input.trim()) return
    const userMsg = input.trim()
    setMessages(prev => [...prev, { role: 'user', text: userMsg }])
    setInput('')
    setIsTyping(true)

    setTimeout(() => {
      const key = Object.keys(AI_RESPONSES).find(k => userMsg.toLowerCase().includes(k))
      const response = key ? AI_RESPONSES[key] : DEFAULT_RESPONSE
      setMessages(prev => [...prev, { role: 'ai', text: response }])
      setIsTyping(false)
    }, 1200)
  }

  const quickQuestions = [
    'How can I improve my attendance?',
    'What subjects need improvement?',
    'Suggest a study plan for upcoming exams.',
    'How prepared am I for placements?'
  ]

  return (
    <PageWrapper>
      <div>
        <h1 className="text-2xl font-bold text-[#0F172A] tracking-tight flex items-center gap-2"><Sparkles className="text-[#22C55E]" size={24} /> AI Insights</h1>
        <p className="text-sm font-medium text-[#64748B] mt-0.5">AI-powered analytics, recommendations, and study planning.</p>
      </div>

      {/* ────── Section 1: Growth Score ────── */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-white rounded-[20px] border border-[#E2E8F0] p-6 shadow-[0_4px_12px_rgba(15,23,42,0.02)]">
          <h3 className="font-bold text-sm text-[#0F172A] flex items-center gap-1.5 mb-5"><Award size={16} className="text-[#22C55E]" /> Growth Score</h3>
          <div className="flex flex-col items-center gap-3">
            <div className="relative w-32 h-32">
              <svg viewBox="0 0 36 36" className="w-full h-full -rotate-90">
                <path d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="#E2E8F0" strokeWidth="3" />
                <motion.path d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="#22C55E" strokeWidth="3" strokeLinecap="round"
                  initial={{ strokeDasharray: '0 100' }} animate={{ strokeDasharray: '82 100' }} transition={{ duration: 1.2, ease: 'easeOut' }} />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="font-manrope text-3xl font-bold text-[#0F172A]">82%</span>
                <span className="text-[10px] font-bold text-[#22C55E]">Improving ↑</span>
              </div>
            </div>
            <div className="w-full space-y-2 mt-2">
              <div className="flex items-center justify-between text-xs"><span className="font-semibold text-[#64748B]">Trend</span><span className="font-bold text-[#22C55E]">+14% (6 months)</span></div>
              <div className="flex items-center justify-between text-xs"><span className="font-semibold text-[#64748B]">Rank</span><span className="font-bold text-[#0F172A]">12 / 60</span></div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-[20px] border border-[#E2E8F0] p-6 shadow-[0_4px_12px_rgba(15,23,42,0.02)]">
          <h3 className="font-bold text-sm text-[#0F172A] mb-4">Strengths</h3>
          <div className="space-y-2">
            {STRENGTHS.map(s => (
              <div key={s} className="flex items-center gap-2 p-2.5 bg-emerald-50/50 border border-emerald-100 rounded-xl text-xs font-semibold text-emerald-700">
                <div className="w-1.5 h-1.5 rounded-full bg-[#22C55E]" /> {s}
              </div>
            ))}
          </div>
          <h3 className="font-bold text-sm text-[#0F172A] mt-5 mb-4">Areas to Improve</h3>
          <div className="space-y-2">
            {WEAKNESSES.map(w => (
              <div key={w} className="flex items-center gap-2 p-2.5 bg-amber-50/50 border border-amber-100 rounded-xl text-xs font-semibold text-amber-700">
                <div className="w-1.5 h-1.5 rounded-full bg-[#F59E0B]" /> {w}
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-[20px] border border-[#E2E8F0] p-6 shadow-[0_4px_12px_rgba(15,23,42,0.02)]">
          <h3 className="font-bold text-sm text-[#0F172A] mb-4 flex items-center gap-1.5"><TrendingUp size={16} className="text-[#22C55E]" /> Growth Trend</h3>
          <div className="h-52">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={GROWTH_TREND} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#94A3B8', fontWeight: 700 }} />
                <YAxis domain={[60, 100]} axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#94A3B8', fontWeight: 700 }} />
                <Tooltip contentStyle={{ background: '#fff', border: '1px solid #E2E8F0', borderRadius: 12, fontSize: 11 }} />
                <Line type="monotone" dataKey="score" stroke="#22C55E" strokeWidth={2.5} dot={{ r: 4, fill: '#22C55E', stroke: '#fff', strokeWidth: 2 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* ────── Section 2: Smart Recommendations ────── */}
      <div className="bg-white rounded-[20px] border border-[#E2E8F0] p-6 shadow-[0_4px_12px_rgba(15,23,42,0.02)]">
        <h3 className="font-bold text-sm text-[#0F172A] flex items-center gap-1.5 mb-5"><Zap size={16} className="text-[#F59E0B]" /> Smart Learning Recommendations</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {RECOMMENDATIONS.map((r, idx) => {
            const isHighlighted = highlightedRec === r.title
            return (
              <motion.div key={idx} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: idx * 0.05 }}
                ref={el => recRefs.current[r.title] = el}
                className={`p-4 bg-slate-50 border rounded-2xl transition-all group cursor-pointer ${
                  isHighlighted ? 'flash-highlight-effect border-emerald-500' : 'border-slate-100 hover:border-[#22C55E]/30'
                }`}>
                <div className="flex items-start gap-3">
                  <div className={`inline-flex p-2 rounded-xl shrink-0 ${r.bg}`}><r.icon size={16} className={r.color} /></div>
                  <div>
                    <h4 className="text-xs font-bold text-[#0F172A] group-hover:text-[#22C55E] transition-colors">{r.title}</h4>
                    <p className="text-[11px] text-[#64748B] mt-1 leading-relaxed">{r.desc}</p>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>

      {/* ────── Section 3: Placement Readiness & Risk ────── */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-[20px] border border-[#E2E8F0] p-6 shadow-[0_4px_12px_rgba(15,23,42,0.02)]">
          <div className="flex items-center justify-between mb-5">
            <h3 className="font-bold text-sm text-[#0F172A] flex items-center gap-1.5"><Target size={16} className="text-[#3B82F6]" /> Placement Readiness</h3>
            <span className="text-xs font-bold text-[#3B82F6] bg-blue-50 px-2.5 py-1 rounded-lg border border-blue-100">76%</span>
          </div>
          <div className="space-y-4">
            {PLACEMENT_SKILLS.map((s, idx) => (
              <div key={s.skill}>
                <div className="flex items-center justify-between mb-1.5 text-xs">
                  <span className="font-bold text-[#0F172A]">{s.skill}</span>
                  <div className="flex gap-2 font-semibold">
                    <span className={s.score >= s.target ? 'text-[#22C55E]' : 'text-[#F59E0B]'}>{s.score}%</span>
                    <span className="text-[#94A3B8]">/ {s.target}%</span>
                  </div>
                </div>
                <div className="h-2 bg-slate-100 rounded-full overflow-hidden relative">
                  <motion.div initial={{ width: 0 }} animate={{ width: `${s.score}%` }} transition={{ duration: 0.6, delay: 0.05 * idx }}
                    className={`h-full rounded-full ${s.score >= s.target ? 'bg-[#22C55E]' : s.score >= 70 ? 'bg-[#3B82F6]' : 'bg-[#F59E0B]'}`} />
                  <div className="absolute top-0 h-full w-px bg-[#0F172A]/20" style={{ left: `${s.target}%` }} />
                </div>
              </div>
            ))}
          </div>
          <div className="mt-5 h-52">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart outerRadius="70%" data={RADAR_DATA}>
                <PolarGrid stroke="#E2E8F0" />
                <PolarAngleAxis dataKey="skill" tick={{ fontSize: 9, fill: '#64748B', fontWeight: 700 }} />
                <PolarRadiusAxis domain={[0, 100]} tick={false} axisLine={false} />
                <Radar name="You" dataKey="A" stroke="#22C55E" fill="#22C55E" fillOpacity={0.15} strokeWidth={2} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white rounded-[20px] border border-[#E2E8F0] p-6 shadow-[0_4px_12px_rgba(15,23,42,0.02)]">
          <h3 className="font-bold text-sm text-[#0F172A] flex items-center gap-1.5 mb-5"><Shield size={16} className="text-[#EF4444]" /> Risk Prediction</h3>
          <div className="space-y-5">
            {RISKS.map((r, idx) => (
              <motion.div key={r.label} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 * idx }}
                className="p-4 bg-slate-50 border border-slate-100 rounded-2xl">
                <div className="flex items-center justify-between mb-3">
                  <h4 className="text-xs font-bold text-[#0F172A]">{r.label}</h4>
                  <span className="text-xs font-bold px-2.5 py-0.5 rounded-lg" style={{ color: r.color, backgroundColor: `${r.color}15`, border: `1px solid ${r.color}25` }}>{r.level}</span>
                </div>
                <div className="h-2 bg-slate-200/50 rounded-full overflow-hidden mb-3">
                  <motion.div initial={{ width: 0 }} animate={{ width: `${r.percent}%` }} transition={{ duration: 0.8, delay: 0.1 * idx }}
                    className="h-full rounded-full" style={{ backgroundColor: r.color }} />
                </div>
                <div className="flex items-start gap-2 p-2.5 bg-white border border-slate-100 rounded-xl">
                  <Sparkles size={12} className="text-[#22C55E] shrink-0 mt-0.5" />
                  <p className="text-[11px] text-[#64748B] leading-relaxed">{r.suggestion}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* ────── Section 4: AI Study Planner ────── */}
      <div className="bg-white rounded-[20px] border border-[#E2E8F0] p-6 shadow-[0_4px_12px_rgba(15,23,42,0.02)]">
        <div className="flex items-center justify-between mb-5">
          <h3 className="font-bold text-sm text-[#0F172A] flex items-center gap-1.5"><Clock size={16} className="text-[#8B5CF6]" /> Today's AI Study Plan</h3>
          <span className="text-[10px] font-bold text-[#64748B] bg-slate-50 border border-slate-100 px-2 py-0.5 rounded-lg">Total: ~4 hrs 30 min</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {STUDY_PLAN.map((s, idx) => (
            <motion.div key={idx} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: idx * 0.05 }}
              className={`p-4 bg-slate-50 border border-slate-100 rounded-2xl border-l-4 ${s.color}`}>
              <div className="flex items-start gap-3">
                <span className="text-xl">{s.icon}</span>
                <div>
                  <h4 className="text-xs font-bold text-[#0F172A]">{s.subject}</h4>
                  <p className="text-[11px] text-[#64748B] mt-0.5 leading-relaxed">{s.topic}</p>
                  <span className="inline-flex items-center gap-1 mt-2 text-[10px] font-bold text-[#8B5CF6]"><Clock size={10} /> {s.time}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* ────── Section 5: Performance Analytics ────── */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-[20px] border border-[#E2E8F0] p-6 shadow-[0_4px_12px_rgba(15,23,42,0.02)]">
          <h3 className="font-bold text-sm text-[#0F172A] mb-5 flex items-center gap-1.5"><BarChart3 size={16} className="text-[#3B82F6]" /> Subject Performance</h3>
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={SUBJECT_PERFORMANCE} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                <XAxis dataKey="subject" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#94A3B8', fontWeight: 700 }} />
                <YAxis domain={[0, 100]} axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#94A3B8', fontWeight: 700 }} />
                <Tooltip contentStyle={{ background: '#fff', border: '1px solid #E2E8F0', borderRadius: 12, fontSize: 11 }} cursor={{ fill: '#f8fafc' }} />
                <Bar dataKey="score" fill="#3B82F6" radius={[6, 6, 0, 0]} maxBarSize={36} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white rounded-[20px] border border-[#E2E8F0] p-6 shadow-[0_4px_12px_rgba(15,23,42,0.02)]">
          <h3 className="font-bold text-sm text-[#0F172A] mb-5 flex items-center gap-1.5"><Activity size={16} className="text-[#22C55E]" /> Attendance vs Academic</h3>
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={ATTENDANCE_VS_ACADEMIC} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#94A3B8', fontWeight: 700 }} />
                <YAxis domain={[60, 100]} axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#94A3B8', fontWeight: 700 }} />
                <Tooltip contentStyle={{ background: '#fff', border: '1px solid #E2E8F0', borderRadius: 12, fontSize: 11 }} />
                <Line type="monotone" dataKey="attendance" stroke="#22C55E" strokeWidth={2.5} name="Attendance %" dot={{ r: 3, fill: '#22C55E', stroke: '#fff', strokeWidth: 2 }} />
                <Line type="monotone" dataKey="academic" stroke="#3B82F6" strokeWidth={2.5} name="Academic %" dot={{ r: 3, fill: '#3B82F6', stroke: '#fff', strokeWidth: 2 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
          <div className="flex justify-center gap-6 mt-3">
            <div className="flex items-center gap-1.5 text-[10px] font-bold text-[#64748B]"><div className="w-3 h-1.5 rounded-full bg-[#22C55E]" /> Attendance</div>
            <div className="flex items-center gap-1.5 text-[10px] font-bold text-[#64748B]"><div className="w-3 h-1.5 rounded-full bg-[#3B82F6]" /> Academic</div>
          </div>
        </div>
      </div>

      {/* ────── Section 6: AI Chat Widget ────── */}
      <div className="bg-white rounded-[20px] border border-[#E2E8F0] shadow-[0_4px_12px_rgba(15,23,42,0.02)] overflow-hidden">
        <div className="px-6 py-4 border-b border-[#E2E8F0] bg-gradient-to-r from-emerald-50/50 to-blue-50/50">
          <h3 className="font-bold text-sm text-[#0F172A] flex items-center gap-1.5"><MessageSquare size={16} className="text-[#22C55E]" /> AI Assistant</h3>
          <p className="text-[10px] text-[#64748B] mt-0.5">Ask anything about your studies, exams, or placements.</p>
        </div>

        {/* Chat Messages */}
        <div className="h-80 overflow-y-auto p-4 space-y-3">
          <AnimatePresence>
            {messages.map((msg, idx) => (
              <motion.div key={idx} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[80%] p-3.5 rounded-2xl text-xs leading-relaxed ${msg.role === 'user'
                  ? 'bg-[#22C55E] text-white rounded-br-md font-semibold'
                  : 'bg-slate-50 border border-slate-100 text-[#0F172A] rounded-bl-md font-medium'
                }`}>
                  {msg.role === 'ai' && <div className="flex items-center gap-1.5 mb-1.5"><Sparkles size={12} className="text-[#22C55E]" /><span className="text-[10px] font-bold text-[#22C55E]">AI Assistant</span></div>}
                  <div className="whitespace-pre-wrap">{msg.text}</div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
          {isTyping && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex justify-start">
              <div className="p-3 bg-slate-50 border border-slate-100 rounded-2xl rounded-bl-md">
                <div className="flex items-center gap-1.5">
                  <div className="flex gap-1">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#22C55E] animate-bounce" style={{ animationDelay: '0ms' }} />
                    <div className="w-1.5 h-1.5 rounded-full bg-[#22C55E] animate-bounce" style={{ animationDelay: '150ms' }} />
                    <div className="w-1.5 h-1.5 rounded-full bg-[#22C55E] animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                  <span className="text-[10px] text-[#64748B] font-semibold">Analyzing your data...</span>
                </div>
              </div>
            </motion.div>
          )}
          <div ref={chatEndRef} />
        </div>

        {/* Quick Questions */}
        <div className="px-4 pb-2 flex items-center gap-1.5 flex-wrap">
          {quickQuestions.map((q, idx) => (
            <button key={idx} onClick={() => { setInput(q); }} className="px-3 py-1.5 bg-slate-50 border border-slate-100 hover:border-[#22C55E]/30 hover:bg-emerald-50/30 rounded-xl text-[10px] font-semibold text-[#64748B] hover:text-[#0F172A] transition-all">
              {q}
            </button>
          ))}
        </div>

        {/* Input */}
        <div className="px-4 pb-4 pt-2">
          <div className="flex items-center gap-2 p-1.5 pl-4 bg-slate-50 border border-slate-200 rounded-2xl focus-within:border-[#22C55E]/50 focus-within:ring-2 focus-within:ring-[#22C55E]/10 transition-all">
            <input type="text" placeholder="Ask anything about your studies..." value={input} onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              className="flex-1 bg-transparent text-xs font-medium text-[#0F172A] placeholder:text-[#94A3B8] outline-none" />
            <button onClick={handleSend} disabled={!input.trim()}
              className="p-2.5 bg-[#22C55E] hover:bg-[#16A34A] disabled:opacity-40 disabled:cursor-not-allowed text-white rounded-xl transition-colors">
              <Send size={14} />
            </button>
          </div>
        </div>
      </div>
    </PageWrapper>
  )
}
