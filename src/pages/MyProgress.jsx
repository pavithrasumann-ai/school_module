import React from 'react'
import { Award, BookOpen, Clock, Target, TrendingUp, Sparkles } from 'lucide-react'
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts'
import PageWrapper from '../components/PageWrapper'

const cgpaProgress = [
  { term: 'Term 1', gpa: 8.2 },
  { term: 'Term 2', gpa: 8.5 },
  { term: 'Term 3', gpa: 8.4 },
  { term: 'Finals', gpa: 8.7 },
]

const subjectGrades = [
  { subject: 'Mathematics', score: 95, color: 'bg-[#22C55E]' },
  { subject: 'Physics', score: 88, color: 'bg-[#F97316]' },
  { subject: 'Chemistry', score: 76, color: 'bg-[#EF4444]' },
  { subject: 'English', score: 92, color: 'bg-[#3B82F6]' },
  { subject: 'Computer Science', score: 90, color: 'bg-[#8B5CF6]' },
]

const achievements = [
  { id: 1, title: 'Perfect Attendance', icon: '🏆', desc: '100% attendance in May 2026', badgeBg: 'bg-amber-50 text-amber-500 border-amber-100' },
  { id: 2, title: 'Top Performer', icon: '⭐', desc: 'Scored A+ in Mathematics final term', badgeBg: 'bg-blue-50 text-blue-500 border-blue-100' },
  { id: 3, title: 'Streak Master', icon: '🔥', desc: 'Completed 12 consecutive study days', badgeBg: 'bg-rose-50 text-rose-500 border-rose-100' },
  { id: 4, title: 'AI Scholar', icon: '🤖', desc: 'Resolved 20+ study questions with AI Coach', badgeBg: 'bg-emerald-50 text-[#16A34A] border-green-150' },
]

export default function MyProgress() {
  return (
    <PageWrapper>
      <div>
        <h1 className="text-2xl font-bold text-[#0F172A] tracking-tight">My Progress</h1>
        <p className="text-sm font-medium text-[#64748B] mt-0.5">Track your overall academic GPA, achievements, and study patterns.</p>
      </div>

      {/* KPI Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Cumulative GPA', value: '8.7 / 10', detail: 'Rank #5 in Class 10A', icon: Award, color: 'text-indigo-650 bg-indigo-50 border-indigo-100' },
          { label: 'Badges Earned', value: '4 Badges', detail: 'Latest: Streak Master', icon: Sparkles, color: 'text-[#16A34A] bg-green-50 border-green-150' },
          { label: 'Target Goal', value: '92% Pass', detail: 'On track to achieve', icon: Target, color: 'text-[#F97316] bg-orange-50 border-orange-100' },
          { label: 'Total Study Hours', value: '42 Hours', detail: 'Recorded this month', icon: Clock, color: 'text-[#3B82F6] bg-blue-50 border-blue-100' },
        ].map(item => (
          <div key={item.label} className="bg-white rounded-2xl border border-[#E2E8F0] p-5 shadow-sm">
            <div className={`inline-flex p-2 rounded-xl border mb-3 ${item.color.split(' ')[1]} ${item.color.split(' ')[2]} ${item.color.split(' ')[0]}`}>
              <item.icon size={18} />
            </div>
            <p className="text-xl font-bold text-[#0F172A]">{item.value}</p>
            <p className="text-[10px] font-bold text-[#64748B] uppercase tracking-wider mt-0.5">{item.label}</p>
            <p className="text-[10px] font-semibold text-[#64748B] mt-2">{item.detail}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        {/* Subject wise progress */}
        <div className="lg:col-span-2 bg-white rounded-[20px] border border-[#E2E8F0] p-6 shadow-sm">
          <h3 className="text-sm font-bold text-[#0F172A] mb-4 flex items-center gap-1.5">
            <BookOpen size={16} className="text-[#64748B]" />
            Subject-wise Grade Progress
          </h3>
          <div className="space-y-4">
            {subjectGrades.map((p, i) => (
              <div key={i}>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs font-bold text-[#0F172A]">{p.subject}</span>
                  <span className="text-xs font-bold text-[#0F172A]">{p.score}%</span>
                </div>
                <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                  <div className={`h-full rounded-full ${p.color}`} style={{ width: `${p.score}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Achievements list */}
        <div className="bg-white rounded-[20px] border border-[#E2E8F0] p-6 shadow-sm space-y-4">
          <h3 className="text-sm font-bold text-[#0F172A] flex items-center gap-1.5">
            <Award size={16} className="text-[#16A34A]" />
            Earned Badges
          </h3>
          <div className="space-y-3">
            {achievements.map(ach => (
              <div key={ach.id} className="flex items-center gap-3 p-3 border border-[#E2E8F0] rounded-xl bg-slate-50/50">
                <div className={`w-9 h-9 rounded-lg border flex items-center justify-center text-lg ${ach.badgeBg}`}>
                  {ach.icon}
                </div>
                <div>
                  <h4 className="text-xs font-bold text-[#0F172A]">{ach.title}</h4>
                  <p className="text-[10px] text-[#64748B] font-medium mt-0.5">{ach.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Progress Chart */}
      <div className="bg-white rounded-[20px] border border-[#E2E8F0] p-6 shadow-sm">
        <h3 className="text-sm font-bold text-[#0F172A] mb-6">GPA Progression Chart</h3>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={cgpaProgress} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
              <defs>
                <linearGradient id="gpaColor" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#22C55E" stopOpacity={0.2}/>
                  <stop offset="95%" stopColor="#22C55E" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
              <XAxis dataKey="term" tick={{ fontSize: 10, fontWeight: 600, fill: '#64748B' }} axisLine={false} tickLine={false} />
              <YAxis domain={[7.5, 9.0]} tick={{ fontSize: 10, fontWeight: 600, fill: '#64748B' }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ background: '#ffffff', border: '1px solid #E2E8F0', borderRadius: 12, fontSize: 11 }} />
              <Area type="monotone" dataKey="gpa" stroke="#22C55E" strokeWidth={2.5} fillOpacity={1} fill="url(#gpaColor)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </PageWrapper>
  )
}
