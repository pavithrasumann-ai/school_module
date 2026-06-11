import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Calendar, CreditCard, Award, FileText, CheckCircle2, ChevronRight, Download } from 'lucide-react'
import PageWrapper from '../components/PageWrapper'
import { useApp } from '../context/AppContext'

// Mock Data
const examSchedule = [
  { id: 1, subject: 'Mathematics', date: '20 Jun 2026', time: '09:30 AM', duration: '3 Hours', type: 'Internal', portion: 'Chapters 1 to 5' },
  { id: 2, subject: 'Physics', date: '25 Jun 2026', time: '09:30 AM', duration: '3 Hours', type: 'Internal', portion: 'Thermodynamics & Optics' },
  { id: 3, subject: 'Chemistry', date: '27 Jun 2026', time: '09:30 AM', duration: '3 Hours', type: 'Internal', portion: 'Organic & Inorganic Chemistry' },
]

const recentResults = [
  { subject: 'Mathematics', score: '95/100', grade: 'A+', status: 'Passed', remark: 'Excellent performance' },
  { subject: 'Physics', score: '88/100', grade: 'A', status: 'Passed', remark: 'Good analytical skills' },
  { subject: 'Chemistry', score: '76/100', grade: 'B', status: 'Passed', remark: 'Need improvement in organic portion' },
  { subject: 'English', score: '92/100', grade: 'A+', status: 'Passed', remark: 'Flawless writing skills' },
  { subject: 'Computer Sci.', score: '90/100', grade: 'A+', status: 'Passed', remark: 'Strong logical concepts' },
]

export default function Examinations() {
  const { userRole } = useApp()

  // Teacher states
  const [selectedClass, setSelectedClass] = useState('Class 10A')
  const [selectedSubject, setSelectedSubject] = useState('Physics')
  const [marks, setMarks] = useState({
    'S001': '92',
    'S002': '85',
    'S003': '78',
  })

  const handlePublishResults = () => {
    alert('Results compiled and notifications dispatched to parent accounts successfully!')
  }

  // 1. Render Student / Parent view
  const renderStudentView = () => (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
      {/* Exam Schedule */}
      <div className="lg:col-span-2 space-y-6">
        <div className="bg-white rounded-[20px] border border-[#E2E8F0] p-6 shadow-sm">
          <h2 className="text-sm font-bold text-[#0F172A] mb-4 flex items-center gap-2">
            <Calendar size={16} className="text-[#3B82F6]" />
            Upcoming Examination Schedule
          </h2>
          <div className="space-y-4">
            {examSchedule.map(ex => (
              <div key={ex.id} className="p-4 border border-[#E2E8F0] rounded-xl bg-slate-50/50 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <h3 className="text-xs font-bold text-[#0F172A]">{ex.subject}</h3>
                  <p className="text-[10px] text-[#64748B] font-semibold mt-1 uppercase tracking-wide">
                    {ex.type} • {ex.portion}
                  </p>
                </div>
                <div className="flex items-center gap-4 text-xs font-bold text-[#64748B]">
                  <span>Date: {ex.date}</span>
                  <span>Time: {ex.time}</span>
                  <span className="bg-blue-50 border border-blue-100 text-[#3B82F6] px-2 py-0.5 rounded text-[10px]">{ex.duration}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Results */}
        <div className="bg-white rounded-[20px] border border-[#E2E8F0] p-6 shadow-sm">
          <h2 className="text-sm font-bold text-[#0F172A] mb-4 flex items-center gap-2">
            <Award size={16} className="text-[#22C55E]" />
            Recent Term Results Scorecard
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs font-semibold">
              <thead>
                <tr className="border-b border-[#E2E8F0] bg-slate-50/50 font-bold text-[#64748B] uppercase tracking-wider">
                  <th className="p-3">Subject</th>
                  <th className="p-3">Score</th>
                  <th className="p-3">Grade</th>
                  <th className="p-3">Status</th>
                  <th className="p-3 text-right">Remarks</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-[#0F172A]">
                {recentResults.map(res => (
                  <tr key={res.subject}>
                    <td className="p-3 font-bold">{res.subject}</td>
                    <td className="p-3 font-bold">{res.score}</td>
                    <td className="p-3 text-[#16A34A] font-extrabold">{res.grade}</td>
                    <td className="p-3">
                      <span className="px-2 py-0.5 rounded-full text-[10px] bg-green-50 border border-green-150 text-[#16A34A] font-bold">{res.status}</span>
                    </td>
                    <td className="p-3 text-right text-[#64748B]">{res.remark}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Hall Ticket Card */}
      <div className="space-y-6">
        <div className="bg-white rounded-[20px] border border-[#E2E8F0] p-6 shadow-sm text-center space-y-4">
          <div className="w-12 h-12 rounded-full bg-blue-50 border border-blue-100 text-[#3B82F6] flex items-center justify-center mx-auto">
            <CreditCard size={20} />
          </div>
          <div>
            <h3 className="text-xs font-bold text-[#0F172A]">Digital Exam Hall Ticket</h3>
            <p className="text-[10px] text-[#64748B] mt-1">Ready for download & physical print verification.</p>
          </div>
          <div className="p-4 bg-slate-50 border border-[#E2E8F0] rounded-xl text-left text-[10px] font-semibold text-[#64748B] space-y-1.5">
            <p><span className="font-bold text-[#0F172A]">Register No:</span> 22AD056</p>
            <p><span className="font-bold text-[#0F172A]">Student Name:</span> Pavithra S</p>
            <p><span className="font-bold text-[#0F172A]">Class:</span> Grade 10A</p>
            <p><span className="font-bold text-[#0F172A]">Exam Center:</span> Smart School Block B</p>
          </div>
          <button
            onClick={() => alert('Downloading Hall Ticket PDF...')}
            className="w-full h-10 bg-[#22C55E] hover:bg-[#16A34A] text-white rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition shadow-[0_2px_4px_rgba(34,197,94,0.1)]"
          >
            <Download size={14} /> Download PDF
          </button>
        </div>
      </div>
    </div>
  )

  // 2. Render Teacher view
  const renderTeacherView = () => (
    <div className="bg-white rounded-[20px] border border-[#E2E8F0] p-6 shadow-sm space-y-6">
      <div className="flex justify-between items-center flex-wrap gap-4 border-b border-[#E2E8F0] pb-4">
        <div>
          <h3 className="font-bold text-[#0F172A] text-sm">Internal Marks Posting</h3>
          <p className="text-[10px] text-[#64748B] mt-0.5">Post scores directly into student registers.</p>
        </div>
        <div className="flex gap-3">
          <select
            value={selectedClass} onChange={e => setSelectedClass(e.target.value)}
            className="h-10 text-xs font-bold bg-slate-50 border border-[#E2E8F0] rounded-xl px-3 outline-none"
          >
            <option>Class 10A</option>
            <option>Class 11B</option>
            <option>Class 12A</option>
          </select>
          <select
            value={selectedSubject} onChange={e => setSelectedSubject(e.target.value)}
            className="h-10 text-xs font-bold bg-slate-50 border border-[#E2E8F0] rounded-xl px-3 outline-none"
          >
            <option>Physics</option>
            <option>Mathematics</option>
            <option>Chemistry</option>
          </select>
          <button
            onClick={handlePublishResults}
            className="h-10 px-4 bg-[#22C55E] text-white text-xs font-bold rounded-xl hover:bg-[#16A34A] transition-colors"
          >
            Publish Scorecard
          </button>
        </div>
      </div>

      <div className="space-y-3">
        {[
          { id: 'S001', name: 'Sudharsanan P.', roll: '23' },
          { id: 'S002', name: 'Pavithra', roll: '15' },
          { id: 'S003', name: 'Arun Kumar', roll: '05' },
        ].map(st => (
          <div key={st.id} className="flex items-center justify-between p-4 border border-[#E2E8F0] rounded-xl bg-slate-50/50">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-green-50 flex items-center justify-center font-bold text-[#16A34A]">
                {st.name.charAt(0)}
              </div>
              <div>
                <p className="text-xs font-bold text-[#0F172A] leading-none">{st.name}</p>
                <p className="text-[10px] text-[#64748B] mt-1">Roll No: {st.roll}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-xs font-bold text-[#64748B]">Score / 100</span>
              <input
                type="number"
                value={marks[st.id] || ''}
                onChange={e => setMarks({ ...marks, [st.id]: e.target.value })}
                className="w-16 h-10 border border-[#E2E8F0] rounded-xl text-center text-xs font-bold outline-none focus:border-[#22C55E] bg-white"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  )

  // 3. Render Admin/Principal view
  const renderAdminView = () => (
    <div className="space-y-6">
      <div className="bg-white rounded-[20px] border border-[#E2E8F0] p-6 shadow-sm">
        <h3 className="font-bold text-[#0F172A] text-sm mb-4">School-wide Examination Statistics</h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="p-5 bg-slate-50 border border-[#E2E8F0] rounded-xl text-center">
            <p className="text-2xl font-bold text-[#0F172A]">89%</p>
            <p className="text-xs font-semibold text-[#64748B] mt-2">Overall Passing Rate</p>
          </div>
          <div className="p-5 bg-slate-50 border border-[#E2E8F0] rounded-xl text-center">
            <p className="text-2xl font-bold text-[#22C55E]">96.4%</p>
            <p className="text-xs font-semibold text-[#64748B] mt-2">Highest Score (Maths)</p>
          </div>
          <div className="p-5 bg-slate-50 border border-[#E2E8F0] rounded-xl text-center">
            <p className="text-2xl font-bold text-[#EF4444]">74.5%</p>
            <p className="text-xs font-semibold text-[#64748B] mt-2">Lowest Score (Chemistry)</p>
          </div>
          <div className="p-5 bg-slate-50 border border-[#E2E8F0] rounded-xl text-center">
            <p className="text-2xl font-bold text-[#3B82F6]">18 Students</p>
            <p className="text-xs font-semibold text-[#64748B] mt-2">Top Performers (&gt;95%)</p>
          </div>
        </div>
      </div>
    </div>
  )

  return (
    <PageWrapper>
      <div>
        <h1 className="text-2xl font-bold text-[#0F172A] tracking-tight">Examinations</h1>
        <p className="text-sm font-medium text-[#64748B] mt-0.5">
          {userRole === 'teacher' ? 'Upload and publish internal/semester examinations marks.' : userRole === 'admin' || userRole === 'principal' ? 'Overview of academic progress and passing statistics.' : 'View your exam schedule, hall tickets, and results.'}
        </p>
      </div>

      {userRole === 'student' || userRole === 'parent' ? renderStudentView() : null}
      {userRole === 'teacher' ? renderTeacherView() : null}
      {userRole === 'admin' || userRole === 'principal' ? renderAdminView() : null}
    </PageWrapper>
  )
}
