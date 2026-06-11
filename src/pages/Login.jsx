import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Shield,
  ShieldCheck,
  GraduationCap,
  Users,
  UserCircle,
  Lock,
  Mail,
  ArrowRight,
  School,
  CheckCircle2,
  AlertCircle,
  Eye,
  EyeOff,
  UserCheck,
  Percent,
  Check
} from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { useApp } from '../context/AppContext'
import { cn } from '../lib/utils'

// ── Role Configuration ────────────────────────────────────────────────────────
const ROLES = [
  { id: 'admin',     label: 'Admin',         icon: Shield,        placeholder: 'admin@smartschool.edu',      labelName: 'Email or Username',            type: 'email' },
  { id: 'principal', label: 'Principal',     icon: ShieldCheck,   placeholder: 'principal@smartschool.edu',  labelName: 'Email or Username',            type: 'email' },
  { id: 'teacher',   label: 'Teacher',       icon: GraduationCap, placeholder: 'teacher@smartschool.edu',    labelName: 'Email or Faculty ID',          type: 'text'  },
  { id: 'student',   label: 'Student',       icon: Users,         placeholder: 'student@smartschool.edu',    labelName: 'Email or Register No.',        type: 'text',  helpText: 'Use "22AD85" for demo' },
  { id: 'parent',    label: 'Parent',        icon: UserCircle,    placeholder: 'parent@smartschool.edu',     labelName: 'Email or Mobile No.',          type: 'text'  },
]

export default function Login() {
  const { login } = useAuth()
  const { setUserRole } = useApp()
  const navigate = useNavigate()

  const [selectedRole, setSelectedRole] = useState('student')
  const [identifier, setIdentifier] = useState('')
  const [password, setPassword] = useState('')
  const [rememberMe, setRememberMe] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [toast, setToast] = useState(null)
  const [idFocused, setIdFocused] = useState(false)
  const [pwFocused, setPwFocused] = useState(false)

  const activeRoleConfig = ROLES.find(r => r.id === selectedRole) || ROLES[3]

  const triggerToast = (type, message) => {
    setToast({ type, message })
    setTimeout(() => setToast(null), 3000)
  }

  const handleLoginSubmit = (e) => {
    e.preventDefault()
    if (!identifier) {
      triggerToast('error', `Please enter your ${activeRoleConfig.labelName}`)
      return
    }
    if (!password) {
      triggerToast('error', 'Please enter your password')
      return
    }
    setIsLoading(true)

    // Simulate login request matching AuthContext mock function
    setTimeout(() => {
      try {
        const success = login(identifier, password, selectedRole)
        if (success) {
          setUserRole(selectedRole)
          triggerToast('success', 'Sign In Successful! Redirecting...')
          setTimeout(() => navigate('/'), 800)
        } else {
          triggerToast('error', 'Authentication failed. Please verify credentials.')
          setIsLoading(false)
        }
      } catch (err) {
        triggerToast('error', 'System error occurred. Please try again.')
        setIsLoading(false)
      }
    }, 1000)
  }

  const handleRoleChange = (roleId) => {
    setSelectedRole(roleId)
    setIdentifier('')
    setPassword('')
  }

  const idHasValue = identifier.length > 0
  const pwHasValue = password.length > 0

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex font-sans antialiased selection:bg-green-50 selection:text-green-800">
      
      {/* ── Toast Notifications ── */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: -40, x: '-50%' }}
            animate={{ opacity: 1, y: 0, x: '-50%' }}
            exit={{ opacity: 0, y: -40, x: '-50%' }}
            className={cn(
              "fixed top-6 left-1/2 z-50 px-5 py-3 rounded-xl shadow-lg font-semibold text-sm flex items-center gap-2",
              toast.type === 'success'
                ? 'bg-emerald-50 border border-emerald-200 text-emerald-700'
                : 'bg-red-50 border border-red-200 text-red-700'
            )}
          >
            {toast.type === 'success' ? <CheckCircle2 size={18} /> : <AlertCircle size={18} />}
            {toast.message}
          </motion.div>
        )}
      </AnimatePresence>

      {/* ════════════════════════════════════════════════════
          LEFT BRAND PANEL (55% width)
      ════════════════════════════════════════════════════ */}
      <div 
        className="hidden lg:flex w-[55%] flex-col justify-between p-12 shrink-0 relative overflow-hidden"
        style={{
          backgroundImage: `url(${import.meta.env.BASE_URL}school_campus.png)`,
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      >
        {/* Subtle Dark Overlay */}
        <div 
          className="absolute inset-0 z-0"
          style={{
            background: 'linear-gradient(90deg, rgba(15,23,42,0.55), rgba(15,23,42,0.15))'
          }}
        />

        {/* Brand Header */}
        <div className="flex items-center gap-3 relative z-10">
          <div className="w-9 h-9 bg-white rounded-xl flex items-center justify-center text-[#22C55E] shadow-sm">
            <School size={20} className="stroke-[2.5]" />
          </div>
          <span className="text-base font-extrabold text-white tracking-tight">
            SmartSchool ERP
          </span>
        </div>

        {/* Hero Section */}
        <div className="space-y-6 max-w-xl relative z-10 my-auto">
          <h1 className="text-5xl font-extrabold text-white leading-[1.2] tracking-tight">
            The next generation ERP for <span className="text-[#22C55E]">modern school</span> management.
          </h1>
          <p className="text-sm font-normal text-slate-200 leading-relaxed max-w-lg">
            A unified platform empowering students, faculty, administrators, and parents with real-time analytics, learning insights, transportation management, and seamless academic experiences.
          </p>
          
          {/* Minimal Platform stats */}
          <div className="grid grid-cols-3 gap-4 pt-6">
            
            {/* Students Card */}
            <div className="bg-white rounded-[20px] border border-[#E2E8F0] p-4 shadow-[0_4px_12px_rgba(15,23,42,0.04)] flex flex-col justify-between h-28">
              <div className="w-8 h-8 rounded-lg bg-green-50 flex items-center justify-center text-[#22C55E]">
                <Users size={16} />
              </div>
              <div>
                <p className="text-lg font-bold text-[#0F172A] leading-tight">2,500+</p>
                <p className="text-[10px] font-semibold text-[#64748B] mt-0.5 uppercase tracking-wider">Students</p>
              </div>
            </div>

            {/* Faculty Card */}
            <div className="bg-white rounded-[20px] border border-[#E2E8F0] p-4 shadow-[0_4px_12px_rgba(15,23,42,0.04)] flex flex-col justify-between h-28">
              <div className="w-8 h-8 rounded-lg bg-orange-50 flex items-center justify-center text-[#F97316]">
                <UserCheck size={16} />
              </div>
              <div>
                <p className="text-lg font-bold text-[#0F172A] leading-tight">180+</p>
                <p className="text-[10px] font-semibold text-[#64748B] mt-0.5 uppercase tracking-wider">Faculty Members</p>
              </div>
            </div>

            {/* Attendance Card */}
            <div className="bg-white rounded-[20px] border border-[#E2E8F0] p-4 shadow-[0_4px_12px_rgba(15,23,42,0.04)] flex flex-col justify-between h-28">
              <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center text-[#3B82F6]">
                <Percent size={16} />
              </div>
              <div>
                <p className="text-lg font-bold text-[#0F172A] leading-tight">98.6%</p>
                <p className="text-[10px] font-semibold text-[#64748B] mt-0.5 uppercase tracking-wider">Avg. Attendance</p>
              </div>
            </div>

          </div>
        </div>

        {/* Trust Indicator */}
        <div className="flex items-center gap-1.5 text-xs font-semibold text-white relative z-10">
          <div className="w-4 h-4 bg-[#22C55E] rounded-full flex items-center justify-center text-white shrink-0">
            <Check size={10} className="stroke-[3]" />
          </div>
          <span>Trusted by top educational institutions worldwide.</span>
        </div>
      </div>

      {/* ════════════════════════════════════════════════════
          RIGHT AUTHENTICATION PANEL (45% width)
      ════════════════════════════════════════════════════ */}
      <div className="w-full lg:w-[45%] flex flex-col justify-between items-center p-6 md:p-12 overflow-y-auto">
        <div className="hidden md:block h-6" />

        {/* Login Card */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="w-full max-w-[520px] bg-white rounded-[28px] p-12 border border-[#E2E8F0] shadow-[0_10px_30px_rgba(15,23,42,0.08)] flex flex-col my-auto"
        >
          {/* Centered Logo for Mobile */}
          <div className="flex justify-center mb-6 lg:hidden">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-[#F0FDF4] rounded-lg flex items-center justify-center text-[#22C55E] border border-green-200">
                <School size={16} />
              </div>
              <span className="text-sm font-extrabold text-[#0F172A]">SmartSchool ERP</span>
            </div>
          </div>

          {/* Welcome Section */}
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-[#0F172A] tracking-tight">
              Welcome Back! 👋
            </h2>
            <p className="text-xs text-[#64748B] mt-2 leading-relaxed">
              Sign in to manage classes, academics, attendance, and school operations.
            </p>
          </div>

          {/* Role Selection */}
          <div className="mb-6">
            <label className="block text-[10px] font-bold text-[#64748B] uppercase tracking-wider mb-2.5">
              Select your role
            </label>
            <div className="grid grid-cols-5 gap-2">
              {ROLES.map((role) => {
                const RoleIcon = role.icon
                const isActive = selectedRole === role.id
                return (
                  <button
                    key={role.id}
                    type="button"
                    onClick={() => handleRoleChange(role.id)}
                    className={cn(
                      "flex flex-col items-center gap-2 py-3 px-1 rounded-[14px] border transition-all duration-200 hover:-translate-y-0.5",
                      isActive
                        ? "border-[#22C55E] bg-[#F0FDF4] text-[#22C55E]"
                        : "border-[#E2E8F0] bg-white hover:border-[#CBD5E1] text-[#64748B]"
                    )}
                  >
                    <div className={cn(
                      "w-7 h-7 rounded-lg flex items-center justify-center transition-colors",
                      isActive ? "bg-green-100 text-[#22C55E]" : "bg-slate-50 text-[#94A3B8]"
                    )}>
                      <RoleIcon size={15} strokeWidth={2.2} />
                    </div>
                    <span className="text-[9px] font-semibold tracking-tight leading-none text-center">
                      {role.label}
                    </span>
                  </button>
                )
              })}
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleLoginSubmit} className="space-y-4">
            
            {/* Input with Floating Label and Envelope Icon */}
            <div className="relative">
              <div className="absolute left-4 top-1/2 -translate-y-1/2 text-[#94A3B8] pointer-events-none z-10">
                <Mail size={16} strokeWidth={2.2} />
              </div>
              <input
                type={activeRoleConfig.type}
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
                onFocus={() => setIdFocused(true)}
                onBlur={() => setIdFocused(false)}
                placeholder=" "
                className="peer w-full h-12 pl-11 pr-4 pt-4 pb-1 bg-white border border-[#E2E8F0] rounded-[14px] outline-none text-xs font-medium text-[#0F172A] transition-all
                focus:border-[#22C55E]"
              />
              <label className={cn(
                "absolute left-11 transition-all duration-200 pointer-events-none font-medium text-xs",
                (idFocused || idHasValue)
                  ? "top-1.5 text-[9px] text-[#22C55E] font-semibold"
                  : "top-1/2 -translate-y-1/2 text-[#94A3B8]"
              )}>
                Email or Register Number
              </label>
            </div>

            {/* Password Field with Floating Label, Lock Icon and Toggle */}
            <div className="relative">
              <div className="absolute left-4 top-1/2 -translate-y-1/2 text-[#94A3B8] pointer-events-none z-10">
                <Lock size={16} strokeWidth={2.2} />
              </div>
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onFocus={() => setPwFocused(true)}
                onBlur={() => setPwFocused(false)}
                placeholder=" "
                className="peer w-full h-12 pl-11 pr-11 pt-4 pb-1 bg-white border border-[#E2E8F0] rounded-[14px] outline-none text-xs font-medium text-[#0F172A] transition-all
                focus:border-[#22C55E]"
              />
              <label className={cn(
                "absolute left-11 transition-all duration-200 pointer-events-none font-medium text-xs",
                (pwFocused || pwHasValue)
                  ? "top-1.5 text-[9px] text-[#22C55E] font-semibold"
                  : "top-1/2 -translate-y-1/2 text-[#94A3B8]"
              )}>
                Password
              </label>
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-[#94A3B8] hover:text-[#64748B] transition-colors"
              >
                {showPassword ? <EyeOff size={16} strokeWidth={2.2} /> : <Eye size={16} strokeWidth={2.2} />}
              </button>
            </div>

            {/* Remember Me & Forgot Password */}
            <div className="flex items-center justify-between pt-1">
              <label className="flex items-center gap-2 cursor-pointer select-none group">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="sr-only peer"
                />
                <div className={cn(
                  "w-4 h-4 rounded border flex items-center justify-center transition-all",
                  rememberMe
                    ? "bg-[#22C55E] border-[#22C55E] text-white"
                    : "border-slate-300 bg-white group-hover:border-slate-400"
                )}>
                  {rememberMe && (
                    <svg className="w-2.5 h-2.5 stroke-[4.5]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                    </svg>
                  )}
                </div>
                <span className="text-xs font-medium text-[#64748B] select-none">Remember me</span>
              </label>
              <Link to="/forgot-password" className="text-xs font-semibold text-[#22C55E] hover:text-[#16A34A] transition-colors">
                Forgot Password?
              </Link>
            </div>

            {/* Sign In Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full h-14 bg-[#22C55E] hover:bg-[#16A34A] disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-[14px] font-bold text-sm flex items-center justify-center gap-1.5 transition-all border border-[#16A34A] mt-2 shadow-[0_2px_4px_rgba(34,197,94,0.1)]"
            >
              {isLoading ? (
                <span className="flex items-center gap-2">
                  <svg className="animate-spin h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                  Signing In...
                </span>
              ) : (
                <>Sign In &rarr;</>
              )}
            </button>
          </form>
          
          {/* Demo Credentials Section */}
          <div className="mt-5 p-3.5 bg-slate-50 border border-[#E2E8F0] rounded-xl flex items-center justify-center gap-2 text-[10px] font-normal text-[#64748B]">
            <Shield size={14} className="text-[#22C55E]" />
            <span>Use "22AD85" for demo</span>
          </div>

        </motion.div>

        {/* Footer */}
        <div className="mt-8 text-center space-y-2">
          <p className="text-[11px] font-normal text-[#94A3B8]">
            © 2026 SmartSchool ERP. All rights reserved.
          </p>
          <div className="flex items-center justify-center gap-3 text-[11px] font-normal text-[#94A3B8]">
            <a href="#" className="hover:text-[#64748B] transition-colors">Privacy Policy</a>
            <span className="text-slate-350">•</span>
            <a href="#" className="hover:text-[#64748B] transition-colors">Terms of Service</a>
            <span className="text-slate-350">•</span>
            <a href="#" className="hover:text-[#64748B] transition-colors">Support</a>
          </div>
        </div>
      </div>
    </div>
  )
}