import React from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import {
  Home, Clock, BookOpen, Calendar, Sparkles, CreditCard, BarChart3, Bell, Settings, X,
  GraduationCap, Users, ShieldCheck, Shield, Truck, FileText, MessageCircle, ArrowRight,
  UserCheck, ClipboardCheck, BookOpenCheck, Settings2, BarChart2, HelpCircle
} from 'lucide-react'
import { useApp } from '../context/AppContext'
import { useAuth } from '../context/AuthContext'

const MENU_CONFIG = {
  student: [
    { to: '/student/dashboard',        label: 'Dashboard',         icon: Home },
    { to: '/student/attendance',       label: 'Attendance',        icon: Clock },
    { to: '/student/assignments',      label: 'Assignments',       icon: BookOpen },
    { to: '/student/examinations',     label: 'Examinations',      icon: Calendar },
    { to: '/student/ai-insights',      label: 'AI Insights',       icon: Sparkles },
    { to: '/student/digital-id',       label: 'Digital ID',        icon: CreditCard },
    { to: '/student/notifications',    label: 'Notifications',     icon: Bell },
    { to: '/student/profile-settings', label: 'Settings',          icon: Settings },
    { to: '/student/help-support',     label: 'Help & Support',    icon: HelpCircle },
  ],
  teacher: [
    { to: '/',             label: 'Dashboard',            icon: Home },
    { to: '/attendance',   label: 'Attendance Management', icon: Clock },
    { to: '/assignments',  label: 'Assignments',          icon: BookOpen },
    { to: '/examinations', label: 'Examinations',         icon: Calendar },
    { to: '/students',     label: 'Students',             icon: Users },
    { to: '/timetable',    label: 'Timetable',            icon: Calendar },
    { to: '/ai',           label: 'AI Assistant',         icon: Sparkles },
    { to: '/notifications',label: 'Notifications',        icon: Bell },
    { to: '/settings',     label: 'Settings',             icon: Settings },
  ],
  principal: [
    { to: '/',                   label: 'Dashboard',           icon: ShieldCheck },
    { to: '/staff',              label: 'Staff Management',     icon: Users },
    { to: '/academic-monitoring',label: 'Academic Monitoring', icon: BarChart2 },
    { to: '/students',           label: 'Student Management',  icon: GraduationCap },
    { to: '/reports',            label: 'Reports',             icon: FileText },
    { to: '/ai',                 label: 'AI Insights',         icon: Sparkles },
    { to: '/notifications',      label: 'Notifications',       icon: Bell },
    { to: '/settings',           label: 'Settings',            icon: Settings },
  ],
  admin: [
    { to: '/',             label: 'Dashboard',               icon: Shield },
    { to: '/users',        label: 'User Management',         icon: Users },
    { to: '/school-mgmt',  label: 'School Management',       icon: BookOpenCheck },
    { to: '/transport',    label: 'Transportation Mgmt',     icon: Truck },
    { to: '/fees',         label: 'Fee Management',          icon: CreditCard },
    { to: '/attendance',   label: 'Attendance Analytics',    icon: Clock },
    { to: '/reports',      label: 'Reports & Analytics',     icon: FileText },
    { to: '/settings',     label: 'System Settings',         icon: Settings2 },
    { to: '/ai',           label: 'AI Insights',             icon: Sparkles },
  ],
  parent: [
    { to: '/',             label: 'Dashboard',               icon: Home },
    { to: '/attendance',   label: 'Child Attendance',        icon: Clock },
    { to: '/assignments',  label: 'Assignments Status',      icon: BookOpen },
    { to: '/examinations', label: 'Examinations',            icon: Calendar },
    { to: '/transport',    label: 'Transportation Tracking', icon: Truck },
    { to: '/notifications',label: 'Notifications',           icon: Bell },
    { to: '/reports',      label: 'Academic Overview',       icon: FileText },
    { to: '/settings',     label: 'Settings',                icon: Settings },
  ],
}

export default function Sidebar() {
  const { userRole, sidebarOpen, setSidebarOpen, sidebarCollapsed, setSidebarCollapsed } = useApp()
  const { user } = useAuth()
  const navigate = useNavigate()
  const items = MENU_CONFIG[userRole] || MENU_CONFIG.student

  const getBottomWidgetInfo = () => {
    switch (userRole) {
      case 'student':
        return { title: 'Need study help?', desc: 'Ask your AI Assistant anything', btn: 'Ask Now', link: '/student/ai-insights' }
      case 'teacher':
        return { title: 'AI Lesson Planer', desc: 'Generate class questions in seconds', btn: 'Create', link: '/ai' }
      case 'principal':
        return { title: 'Risk Indicators', desc: 'Predictive dropouts & anomalies', btn: 'View Risks', link: '/ai' }
      case 'admin':
        return { title: 'System Health', desc: 'Database connections & nodes normal', btn: 'Health Check', link: '/' }
      case 'parent':
        return { title: 'Progress Report', desc: 'Personalized AI tips for child', btn: 'View Tips', link: '/ai' }
      default:
        return { title: 'Need help?', desc: 'Check our support manuals', btn: 'Manuals', link: '/settings' }
    }
  }

  const widget = getBottomWidgetInfo()

  const SidebarContent = () => (
    <div className="flex flex-col h-full bg-white">
      {/* ── Logo ── */}
      <div className={`flex items-center ${sidebarCollapsed ? 'justify-center' : 'justify-between'} mb-6 px-2`}>
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-9 h-9 bg-[#F0FDF4] rounded-xl flex items-center justify-center text-[#22C55E] shrink-0 border border-green-200">
            <GraduationCap size={20} className="stroke-[2.5]" />
          </div>
          {!sidebarCollapsed && (
            <span className="text-sm font-bold text-[#0F172A] tracking-tight leading-none">
              Smart<span className="text-[#22C55E]">School</span>
            </span>
          )}
        </div>
        {/* Mobile close */}
        <button
          onClick={() => setSidebarOpen(false)}
          className="md:hidden p-1 rounded-lg text-slate-400 hover:text-slate-600 transition-colors"
        >
          <X size={18} />
        </button>
      </div>

      {/* ── Nav items ── */}
      <nav className="flex-1 space-y-1 overflow-y-auto scrollbar-hide">
        {items.map((it, idx) => (
          <NavLink
            key={it.to + idx}
            to={it.to}
            end={it.to === '/'}
            onClick={() => setSidebarOpen(false)}
            title={sidebarCollapsed ? it.label : undefined}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-2.5 transition-all duration-200
              ${sidebarCollapsed ? 'justify-center' : ''}
              ${isActive
                ? 'bg-[#F0FDF4] text-[#16A34A] font-bold border-l-4 border-[#22C55E] rounded-r-xl rounded-l-none'
                : 'text-[#64748B] hover:bg-slate-50 hover:text-[#0F172A] border-l-4 border-transparent'
              }`
            }
          >
            <it.icon size={18} className="shrink-0" />
            {!sidebarCollapsed && <span className="text-sm font-semibold">{it.label}</span>}
          </NavLink>
        ))}
      </nav>

      {/* ── AI Bottom Widget (expanded only) ── */}
      {!sidebarCollapsed && userRole !== 'parent' && (
        <div className="mt-4 bg-[#F8FAFC] border border-[#E2E8F0] rounded-2xl p-4 relative overflow-hidden shrink-0">
          <p className="text-xs font-bold text-[#0F172A]">{widget.title}</p>
          <p className="text-[10px] text-[#64748B] mt-0.5 leading-snug">{widget.desc}</p>
          
          <div className="flex items-center justify-between mt-3">
            <button
              onClick={() => { navigate(widget.link); setSidebarOpen(false) }}
              className="px-3 py-1.5 bg-[#22C55E] hover:bg-[#16A34A] text-white text-[10px] font-bold rounded-lg transition-colors flex items-center gap-1 shadow-sm"
            >
              {widget.btn} <ArrowRight size={10} strokeWidth={2.5} />
            </button>
            <div className="absolute right-1 -bottom-2 w-14 h-14 opacity-40">
              <svg viewBox="0 0 100 100" className="w-full h-full">
                <circle cx="50" cy="55" r="26" fill="#E0F2FE" stroke="#38BDF8" strokeWidth="2" />
                <rect x="34" y="44" width="32" height="18" rx="4" fill="#0F172A" />
                <circle cx="44" cy="53" r="2.5" fill="#22C55E" />
                <circle cx="56" cy="53" r="2.5" fill="#22C55E" />
                <line x1="50" y1="29" x2="50" y2="18" stroke="#38BDF8" strokeWidth="3" />
                <circle cx="50" cy="15" r="3.5" fill="#22C55E" />
              </svg>
            </div>
          </div>
        </div>
      )}

      {/* ── Collapse toggle (desktop) ── */}
      <button
        onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
        className="hidden md:flex items-center justify-center w-full mt-4 py-2.5 rounded-xl text-[#64748B] hover:text-[#0F172A] hover:bg-slate-50 transition-all text-xs font-semibold gap-1 shrink-0"
      >
        {sidebarCollapsed ? (
          <ArrowRight size={15} />
        ) : (
          <span className="flex items-center gap-1">Collapse Menu</span>
        )}
      </button>
    </div>
  )

  return (
    <>
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/20 z-40 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Mobile drawer */}
      <aside className={`
        fixed inset-y-0 left-0 z-50 w-64 bg-white border-r border-[#E2E8F0]
        flex flex-col p-4 transition-transform duration-300 ease-in-out
        md:hidden
        ${sidebarOpen ? 'translate-x-0 shadow-xl' : '-translate-x-full'}
      `}>
        <SidebarContent />
      </aside>

      {/* Desktop fixed sidebar */}
      <aside className={`
        hidden md:flex flex-col fixed inset-y-0 left-0 z-30
        bg-white border-r border-[#E2E8F0]
        p-4 transition-all duration-300 ease-in-out
        ${sidebarCollapsed ? 'w-20' : 'w-64'}
      `}>
        <SidebarContent />
      </aside>
    </>
  )
}
