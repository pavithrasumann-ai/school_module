import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { HelpCircle, ChevronDown, ChevronUp, Phone, Mail, MessageSquare, AlertCircle, Send, Check, ExternalLink } from 'lucide-react'
import PageWrapper from '../components/PageWrapper'

const FAQS = [
  { q: 'How do I check my attendance?', a: 'Navigate to the Attendance module from the sidebar. You can view overall, subject-wise, and monthly attendance trends. The Smart Bunk Advisor also helps you simulate scenarios.' },
  { q: 'How do I download my hall ticket?', a: 'Go to the Examinations module, click the "Hall Ticket" button on the top right of the exam schedule section, and then click "Download PDF".' },
  { q: 'How is the Growth Score calculated?', a: 'The AI Growth Score is computed from your attendance rate, assignment completion, internal marks, exam scores, and participation metrics. It\'s updated monthly.' },
  { q: 'How do I reset my password?', a: 'Go to Profile & Settings → Password tab. Enter your current password, then set a new one. You can also use the "Forgot Password" link on the login page.' },
  { q: 'How can I contact my class advisor?', a: 'Use the Contact Administration section below, or check the Academic Info in your profile for your assigned advisor\'s details.' },
  { q: 'What is the minimum attendance requirement?', a: 'The minimum required attendance is 75%. If your attendance drops below 85%, you\'ll receive a warning notification. The Smart Bunk Advisor helps you track safe margins.' },
  { q: 'How do I submit assignments online?', a: 'Navigate to the Assignments module, find the pending assignment, and click the "Submit" button. You can upload PDF, DOCX, or ZIP files up to 25MB.' },
]

const CONTACTS = [
  { name: 'Academic Office', phone: '+91 44 2000 1001', email: 'academic@smartschool.edu', hours: 'Mon–Fri, 9 AM – 5 PM' },
  { name: 'Student Affairs', phone: '+91 44 2000 1002', email: 'studentaffairs@smartschool.edu', hours: 'Mon–Fri, 9 AM – 4 PM' },
  { name: 'IT Help Desk', phone: '+91 44 2000 1003', email: 'ithelpdesk@smartschool.edu', hours: 'Mon–Sat, 8 AM – 6 PM' },
  { name: 'Hostel Warden', phone: '+91 44 2000 1004', email: 'hostel@smartschool.edu', hours: 'Mon–Sun, 7 AM – 10 PM' },
]

export default function StudentHelpSupport() {
  const [expandedFaq, setExpandedFaq] = useState(null)
  const [issueType, setIssueType] = useState('')
  const [issueDesc, setIssueDesc] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => { setSubmitted(false); setIssueType(''); setIssueDesc('') }, 3000)
  }

  return (
    <PageWrapper>
      <div>
        <h1 className="text-2xl font-bold text-[#0F172A] tracking-tight">Help & Support</h1>
        <p className="text-sm font-medium text-[#64748B] mt-0.5">Find answers, contact administration, or report issues.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* FAQs */}
        <div className="lg:col-span-2 bg-white rounded-[20px] border border-[#E2E8F0] p-6 shadow-[0_4px_12px_rgba(15,23,42,0.02)]">
          <h3 className="font-bold text-sm text-[#0F172A] flex items-center gap-1.5 mb-6"><HelpCircle size={16} className="text-[#3B82F6]" /> Frequently Asked Questions</h3>
          <div className="space-y-2">
            {FAQS.map((faq, idx) => (
              <div key={idx} className="border border-slate-100 rounded-2xl overflow-hidden">
                <button onClick={() => setExpandedFaq(expandedFaq === idx ? null : idx)}
                  className="w-full flex items-center justify-between p-4 text-left hover:bg-slate-50/50 transition-colors">
                  <span className="text-xs font-bold text-[#0F172A] pr-4">{faq.q}</span>
                  {expandedFaq === idx ? <ChevronUp size={16} className="text-[#64748B] shrink-0" /> : <ChevronDown size={16} className="text-[#64748B] shrink-0" />}
                </button>
                <AnimatePresence>
                  {expandedFaq === idx && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.2 }}>
                      <div className="px-4 pb-4 text-xs text-[#64748B] leading-relaxed border-t border-slate-100 pt-3">{faq.a}</div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>

        {/* Contact Administration */}
        <div className="bg-white rounded-[20px] border border-[#E2E8F0] p-6 shadow-[0_4px_12px_rgba(15,23,42,0.02)]">
          <h3 className="font-bold text-sm text-[#0F172A] flex items-center gap-1.5 mb-6"><Phone size={16} className="text-[#22C55E]" /> Contact Administration</h3>
          <div className="space-y-4">
            {CONTACTS.map((c, idx) => (
              <div key={idx} className="p-3 bg-slate-50 border border-slate-100 rounded-xl space-y-2">
                <p className="text-xs font-bold text-[#0F172A]">{c.name}</p>
                <div className="flex items-center gap-1.5 text-[10px] text-[#64748B]"><Phone size={10} /> {c.phone}</div>
                <div className="flex items-center gap-1.5 text-[10px] text-[#64748B]"><Mail size={10} /> {c.email}</div>
                <div className="text-[10px] text-[#94A3B8] font-semibold">{c.hours}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Report Issues / Support Request */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-[20px] border border-[#E2E8F0] p-6 shadow-[0_4px_12px_rgba(15,23,42,0.02)]">
          <h3 className="font-bold text-sm text-[#0F172A] flex items-center gap-1.5 mb-6"><AlertCircle size={16} className="text-[#F59E0B]" /> Report an Issue</h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="text-[10px] font-bold text-[#94A3B8] uppercase tracking-wider mb-2 block">Issue Type</label>
              <select value={issueType} onChange={(e) => setIssueType(e.target.value)} required
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-[#0F172A] focus:border-[#22C55E] focus:ring-2 focus:ring-[#22C55E]/10 outline-none appearance-none">
                <option value="">Select issue type...</option>
                <option value="login">Login / Authentication</option>
                <option value="attendance">Attendance Discrepancy</option>
                <option value="assignments">Assignment Submission</option>
                <option value="exam">Examination Issue</option>
                <option value="technical">Technical / App Bug</option>
                <option value="other">Other</option>
              </select>
            </div>
            <div>
              <label className="text-[10px] font-bold text-[#94A3B8] uppercase tracking-wider mb-2 block">Description</label>
              <textarea value={issueDesc} onChange={(e) => setIssueDesc(e.target.value)} required rows={4} placeholder="Describe the issue in detail..."
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-[#0F172A] placeholder:text-[#94A3B8] focus:border-[#22C55E] focus:ring-2 focus:ring-[#22C55E]/10 outline-none resize-none" />
            </div>
            <button type="submit" disabled={submitted}
              className="flex items-center gap-1.5 px-5 py-2.5 bg-[#22C55E] hover:bg-[#16A34A] disabled:bg-emerald-300 text-white rounded-xl text-xs font-bold transition-colors">
              {submitted ? <><Check size={14} /> Submitted!</> : <><Send size={14} /> Submit Report</>}
            </button>
          </form>
        </div>

        <div className="bg-white rounded-[20px] border border-[#E2E8F0] p-6 shadow-[0_4px_12px_rgba(15,23,42,0.02)]">
          <h3 className="font-bold text-sm text-[#0F172A] flex items-center gap-1.5 mb-6"><MessageSquare size={16} className="text-[#8B5CF6]" /> Support Request Form</h3>
          <form onSubmit={(e) => { e.preventDefault(); handleSubmit(e) }} className="space-y-4">
            <div>
              <label className="text-[10px] font-bold text-[#94A3B8] uppercase tracking-wider mb-2 block">Subject</label>
              <input type="text" placeholder="Brief subject of your request" required
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-[#0F172A] placeholder:text-[#94A3B8] focus:border-[#22C55E] focus:ring-2 focus:ring-[#22C55E]/10 outline-none" />
            </div>
            <div>
              <label className="text-[10px] font-bold text-[#94A3B8] uppercase tracking-wider mb-2 block">Category</label>
              <select required className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-[#0F172A] focus:border-[#22C55E] focus:ring-2 focus:ring-[#22C55E]/10 outline-none appearance-none">
                <option value="">Select category...</option>
                <option value="academic">Academic Support</option>
                <option value="technical">Technical Support</option>
                <option value="financial">Financial / Fee Query</option>
                <option value="general">General Inquiry</option>
              </select>
            </div>
            <div>
              <label className="text-[10px] font-bold text-[#94A3B8] uppercase tracking-wider mb-2 block">Message</label>
              <textarea rows={3} placeholder="Provide details about your support request..." required
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-[#0F172A] placeholder:text-[#94A3B8] focus:border-[#22C55E] focus:ring-2 focus:ring-[#22C55E]/10 outline-none resize-none" />
            </div>
            <button type="submit" className="flex items-center gap-1.5 px-5 py-2.5 bg-[#8B5CF6] hover:bg-[#7C3AED] text-white rounded-xl text-xs font-bold transition-colors">
              <Send size={14} /> Send Request
            </button>
          </form>
        </div>
      </div>

      {/* Quick Links */}
      <div className="bg-white rounded-[20px] border border-[#E2E8F0] p-6 shadow-[0_4px_12px_rgba(15,23,42,0.02)]">
        <h3 className="font-bold text-sm text-[#0F172A] mb-4">Quick Links</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {[
            { label: 'Student Handbook', icon: '📖' },
            { label: 'Academic Calendar', icon: '📅' },
            { label: 'Anti-Ragging Policy', icon: '🛡️' },
            { label: 'Grievance Redressal', icon: '📝' },
          ].map(link => (
            <button key={link.label} className="flex items-center gap-3 p-4 bg-slate-50 border border-slate-100 rounded-2xl hover:border-[#22C55E]/30 hover:bg-emerald-50/30 transition-all text-left group">
              <span className="text-lg">{link.icon}</span>
              <div>
                <p className="text-xs font-bold text-[#0F172A] group-hover:text-[#22C55E] transition-colors">{link.label}</p>
                <div className="flex items-center gap-1 mt-0.5 text-[10px] text-[#94A3B8]">View <ExternalLink size={8} /></div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </PageWrapper>
  )
}
