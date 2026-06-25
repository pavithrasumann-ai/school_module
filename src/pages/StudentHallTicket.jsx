import React from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft, Download, Award, ShieldCheck, CheckCircle2 } from 'lucide-react'
import PageWrapper from '../components/PageWrapper'
import { student } from '../data/mockData'

const SCHEDULE = [
  { subject: 'Data Structures', date: '20 Jun 2026', time: '09:00 AM - 12:00 PM', venue: 'Hall A', session: 'FN' },
  { subject: 'Database Management Systems', date: '23 Jun 2026', time: '09:00 AM - 12:00 PM', venue: 'Hall B', session: 'FN' },
  { subject: 'Artificial Intelligence Lab', date: '26 Jun 2026', time: '09:00 AM - 12:00 PM', venue: 'Lab 1', session: 'FN' },
  { subject: 'Probability & Statistics', date: '29 Jun 2026', time: '09:00 AM - 12:00 PM', venue: 'Hall C', session: 'FN' },
  { subject: 'Software Engineering', date: '02 Jul 2026', time: '09:00 AM - 12:00 PM', venue: 'Lab 2', session: 'FN' },
]

export default function StudentHallTicket() {
  const navigate = useNavigate()

  return (
    <PageWrapper>
      {/* Header */}
      <div className="flex items-center gap-3">
        <button onClick={() => navigate(-1)} className="p-2 bg-white border border-[#E2E8F0] hover:bg-slate-50 rounded-xl text-[#64748B] transition-colors">
          <ArrowLeft size={16} />
        </button>
        <div>
          <h1 className="text-2xl font-bold text-[#0F172A] tracking-tight">Hall Ticket</h1>
          <p className="text-sm font-medium text-[#64748B] mt-0.5">Official final examination entry ticket and scheduling guidelines.</p>
        </div>
      </div>

      {/* Main card */}
      <div className="bg-white rounded-[24px] border border-[#E2E8F0] shadow-[0_8px_32px_rgba(15,23,42,0.04)] p-6 md:p-8 space-y-8">
        
        {/* Top Info */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 border-b border-slate-100 pb-8">
          <div className="flex flex-col md:flex-row items-center gap-6 text-center md:text-left">
            <img 
              src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150" 
              alt="Student" 
              className="w-24 h-24 rounded-2xl object-cover border-2 border-emerald-500/20 ring-4 ring-emerald-500/5 shadow-md shrink-0" 
            />
            <div>
              <span className="px-2.5 py-0.5 bg-emerald-50 text-[#22C55E] rounded-md border border-emerald-100 text-[10px] font-bold uppercase tracking-wider">Eligible for Exams</span>
              <h2 className="text-xl font-bold text-[#0F172A] mt-2">{student.name}</h2>
              <p className="text-xs font-semibold text-[#64748B] mt-0.5">{student.class} • Roll No: {student.rollNumber}</p>
            </div>
          </div>

          <button 
            onClick={() => alert('Downloading Hall Ticket PDF...')} 
            className="flex items-center gap-2 px-5 py-2.5 bg-[#22C55E] hover:bg-[#16A34A] text-white rounded-xl text-xs font-bold transition-colors shadow-md shadow-emerald-500/10 shrink-0"
          >
            <Download size={14} /> Download Hall Ticket (PDF)
          </button>
        </div>

        {/* Credentials Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 bg-slate-50 border border-slate-100 p-5 rounded-2xl">
          {[
            ['Register No.', '22AD056'],
            ['Department', 'AI & Data Science'],
            ['Academic Year', '2025-26'],
            ['Blood Group', student.bloodGroup],
          ].map(([l, v]) => (
            <div key={l}>
              <p className="text-[10px] font-bold text-[#94A3B8] uppercase tracking-wider">{l}</p>
              <p className="font-bold text-xs text-[#0F172A] mt-1">{v}</p>
            </div>
          ))}
        </div>

        {/* Exams Table */}
        <div className="space-y-4">
          <h3 className="font-bold text-sm text-[#0F172A] flex items-center gap-1.5"><ShieldCheck size={16} className="text-[#22C55E]" /> Exam Paper List & Verification</h3>
          <div className="overflow-x-auto rounded-2xl border border-[#E2E8F0]">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-100 text-[10px] font-bold text-[#94A3B8] uppercase tracking-wider">
                  <th className="py-3 px-4">Subject</th>
                  <th className="py-3 px-4">Date</th>
                  <th className="py-3 px-4">Time Slot</th>
                  <th className="py-3 px-4">Venue</th>
                  <th className="py-3 px-4 text-center">Session</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs font-semibold">
                {SCHEDULE.map((s, i) => (
                  <tr key={i} className="hover:bg-slate-50/30 transition-colors">
                    <td className="py-4 px-4 font-bold text-[#0F172A]">{s.subject}</td>
                    <td className="py-4 px-4 text-[#64748B]">{s.date}</td>
                    <td className="py-4 px-4 text-[#0F172A] font-mono text-[11px]">{s.time}</td>
                    <td className="py-4 px-4 text-[#64748B]">{s.venue}</td>
                    <td className="py-4 px-4 text-center">
                      <span className="px-2.5 py-0.5 rounded bg-blue-50 text-[#3B82F6] text-[10px] font-bold border border-blue-100">{s.session}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Guidelines */}
        <div className="border-t border-slate-100 pt-6">
          <h3 className="font-bold text-sm text-[#0F172A] mb-3">Important Candidate Instructions</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-[#64748B] font-medium leading-relaxed">
            <div className="flex items-start gap-2">
              <CheckCircle2 size={14} className="text-[#22C55E] shrink-0 mt-0.5" />
              <span>Candidates must report to the exam hall 30 minutes before the commencement of examination.</span>
            </div>
            <div className="flex items-start gap-2">
              <CheckCircle2 size={14} className="text-[#22C55E] shrink-0 mt-0.5" />
              <span>A printed copy of this Hall Ticket and the University Digital ID Card are mandatory for entry.</span>
            </div>
            <div className="flex items-start gap-2">
              <CheckCircle2 size={14} className="text-[#22C55E] shrink-0 mt-0.5" />
              <span>Calculators and mathematical tools are allowed only if explicitly printed on the question paper.</span>
            </div>
            <div className="flex items-start gap-2">
              <CheckCircle2 size={14} className="text-[#22C55E] shrink-0 mt-0.5" />
              <span>Smartphones, smartwatches, and all other electronic communication devices are strictly prohibited.</span>
            </div>
          </div>
        </div>

      </div>
    </PageWrapper>
  )
}
