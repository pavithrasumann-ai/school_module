import React, { useState } from 'react'
import { Award, BookOpen, Save, FileText, CheckCircle2, ChevronRight, User } from 'lucide-react'
import PageWrapper from '../components/PageWrapper'
import { useApp } from '../context/AppContext'
import { student, subjectPerformance, students } from '../data/mockData'
import { cn } from '../lib/utils'

export default function AcademicReports() {
  const { userRole } = useApp()
  const isTeacher = userRole === 'teacher'
  
  // States for marks entry
  const [selectedSubject, setSelectedSubject] = useState('Mathematics')
  const [grades, setGrades] = useState(() => {
    return students.reduce((acc, s) => {
      acc[s.id] = s.rollNumber === '23' ? '92' : s.rollNumber === '15' ? '85' : '78'
      return acc
    }, {})
  })
  
  const handleGradeChange = (studentId, val) => {
    setGrades(prev => ({ ...prev, [studentId]: val }))
  }

  const handleSaveMarks = () => {
    alert(`Successfully saved grades for ${selectedSubject}!`)
  }

  return (
    <PageWrapper>
      <div>
        <h1 className="text-2xl font-bold text-[#0F172A] tracking-tight">
          {isTeacher ? 'Academic Marks Entry' : 'Academic Reports'}
        </h1>
        <p className="text-sm font-medium text-[#64748B] mt-0.5">
          {isTeacher 
            ? 'Publish internal marks and semester grades for students.' 
            : `Official academic record for ${student.name}.`
          }
        </p>
      </div>

      {isTeacher ? (
        /* ─── Teacher: Marks Entry UI ─── */
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 items-start">
          {/* Subject selector */}
          <nav className="lg:col-span-1 bg-white rounded-[20px] border border-[#E2E8F0] p-2 shadow-sm">
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#64748B] block px-3 py-2">Select Subject</span>
            {subjectPerformance.map(sp => (
              <button
                key={sp.subject}
                onClick={() => setSelectedSubject(sp.subject)}
                className={cn(
                  'w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-bold transition-all mb-0.5',
                  selectedSubject === sp.subject
                    ? 'bg-[#F0FDF4] text-[#16A34A]'
                    : 'text-[#64748B] hover:bg-slate-50 hover:text-[#0F172A]'
                )}
              >
                <div className="flex items-center gap-2.5">
                  <BookOpen size={15} />
                  {sp.subject}
                </div>
                <ChevronRight size={14} className={selectedSubject === sp.subject ? 'opacity-90' : 'opacity-0'} />
              </button>
            ))}
          </nav>

          {/* Marks Input Grid */}
          <div className="lg:col-span-3 bg-white rounded-[20px] border border-[#E2E8F0] p-6 shadow-sm space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-4">
              <div>
                <h2 className="font-bold text-[#0F172A] text-sm">Grading Panel</h2>
                <p className="text-xs text-[#64748B] mt-0.5">Class: Grade 10A • Subject: {selectedSubject}</p>
              </div>
              <button
                onClick={handleSaveMarks}
                className="flex items-center gap-1.5 px-4 py-2 bg-[#22C55E] hover:bg-[#16A34A] text-white font-bold text-xs rounded-xl shadow-sm self-start sm:self-auto"
              >
                <Save size={14} />
                Save Grades
              </button>
            </div>

            <div className="space-y-3">
              {students.map((s) => (
                <div key={s.id} className="flex items-center justify-between p-4 rounded-xl bg-slate-50/50 border border-[#E2E8F0]">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-green-50 flex items-center justify-center font-bold text-[#16A34A] text-xs">
                      {s.name.charAt(0)}
                    </div>
                    <div>
                      <p className="text-xs font-bold text-[#0F172A]">{s.name}</p>
                      <p className="text-[10px] text-[#64748B] font-semibold mt-0.5">Roll No: {s.rollNumber} • {s.class}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="text-xs font-bold text-[#64748B]">Score / 100</span>
                    <input
                      type="number"
                      max="100"
                      min="0"
                      value={grades[s.id] || ''}
                      onChange={(e) => handleGradeChange(s.id, e.target.value)}
                      className="w-16 h-10 rounded-xl border border-[#E2E8F0] text-center font-bold text-xs text-[#0F172A] outline-none focus:border-[#22C55E] bg-white"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        /* ─── Student / Parent: Academic Performance Report ─── */
        <div className="space-y-6">
          {/* Stats pills */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { label: 'Overall Grade', value: student.overallGrade, color: 'text-indigo-600 bg-indigo-50 border-indigo-150', icon: Award },
              { label: 'GPA Equivalent', value: student.gpa, color: 'text-[#16A34A] bg-green-50 border-green-150', icon: CheckCircle2 },
              { label: 'Class Rank', value: `#${student.classRank}`, color: 'text-[#F59E0B] bg-orange-50 border-orange-100', icon: User },
              { label: 'Subject Count', value: subjectPerformance.length, color: 'text-[#3B82F6] bg-blue-50 border-blue-100', icon: FileText },
            ].map(({ label, value, color, icon: Icon }) => (
              <div key={label} className="bg-white border border-[#E2E8F0] rounded-[20px] p-5 shadow-sm">
                <div className={cn('inline-flex p-2 rounded-xl mb-3 border', color)}>
                  <Icon size={16} />
                </div>
                <p className="text-xl font-bold text-[#0F172A] leading-none">{value}</p>
                <p className="text-[10px] font-bold text-[#64748B] mt-1.5 uppercase tracking-wider">{label}</p>
              </div>
            ))}
          </div>

          {/* Results grid */}
          <div className="bg-white rounded-[20px] border border-[#E2E8F0] p-6 shadow-sm space-y-6">
            <h2 className="text-sm font-bold text-[#0F172A]">Subject Grades Breakdown</h2>
            <div className="space-y-3">
              {subjectPerformance.map((item) => (
                <div key={item.subject} className="p-4 rounded-xl bg-slate-50/50 border border-[#E2E8F0] flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-green-50 border border-green-150 flex items-center justify-center text-[#16A34A] shrink-0">
                      <BookOpen size={16} />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-[#0F172A]">{item.subject}</p>
                      <p className="text-[10px] font-semibold text-[#64748B] mt-0.5 uppercase tracking-wide">Semester 1 Exam</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-6">
                    <div className="text-right">
                      <p className="text-sm font-bold text-[#0F172A]">{item.score}%</p>
                      <p className="text-[9px] text-[#64748B] font-bold mt-0.5">Marks Secured</p>
                    </div>
                    <div className="w-9 h-9 rounded-lg bg-[#F0FDF4] border border-green-150 flex items-center justify-center text-xs font-bold text-[#16A34A]">
                      {item.score >= 95 ? 'A+' : item.score >= 90 ? 'A' : item.score >= 80 ? 'B+' : 'B'}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </PageWrapper>
  )
}
