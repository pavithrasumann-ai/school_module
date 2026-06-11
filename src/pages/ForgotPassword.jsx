import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Mail, ArrowLeft, Send, School } from 'lucide-react'

export default function ForgotPassword() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => {
      navigate('/reset-password')
    }, 2500)
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center p-4 font-sans">
      <motion.div
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4 }}
        className="w-full max-w-md bg-white rounded-[28px] shadow-[0_10px_30px_rgba(15,23,42,0.08)] border border-[#E2E8F0] p-10 text-center"
      >
        {/* Logo */}
        <div className="flex justify-center mb-6">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 bg-white rounded-xl flex items-center justify-center text-[#22C55E] border border-[#E2E8F0] shadow-sm">
              <School size={18} className="stroke-[2.5]" />
            </div>
            <span className="text-sm font-extrabold text-[#0F172A] tracking-tight">
              SmartSchool ERP
            </span>
          </div>
        </div>

        <Link to="/login" className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#22C55E] hover:text-[#16A34A] mb-6 transition-colors">
          <ArrowLeft size={14} /> Back to Sign In
        </Link>
        
        <h2 className="text-2xl font-bold text-[#0F172A] tracking-tight mb-2">Forgot Password?</h2>
        <p className="text-[#64748B] text-xs mb-6 font-normal leading-relaxed">
          Enter your email address and we'll send you a link to reset your account credentials.
        </p>

        {submitted ? (
          <div className="space-y-4 py-4">
            <div className="w-14 h-14 bg-[#F0FDF4] border border-green-200 rounded-2xl flex items-center justify-center mx-auto text-2xl font-bold text-[#22C55E]">✓</div>
            <p className="font-bold text-[#22C55E]">Recovery Email Sent!</p>
            <p className="text-xs text-[#94A3B8] font-normal">Redirecting you to the Reset Password interface...</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5 text-left">
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-[#94A3B8]" size={16} />
              <input
                type="email"
                placeholder="Enter registered email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full h-12 pl-11 pr-4 bg-white border border-[#E2E8F0] rounded-[14px] outline-none text-xs font-medium text-[#0F172A] transition-all focus:border-[#22C55E]"
              />
            </div>

            <button type="submit" className="w-full h-14 bg-[#22C55E] hover:bg-[#16A34A] text-white rounded-[14px] font-bold text-sm flex items-center justify-center gap-2 transition-all border border-[#16A34A] shadow-[0_2px_4px_rgba(34,197,94,0.1)]">
              Send Instructions
              <Send size={16} />
            </button>
          </form>
        )}
      </motion.div>
    </div>
  )
}
