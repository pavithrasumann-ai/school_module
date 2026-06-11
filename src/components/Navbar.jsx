import React, { useState, useRef, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Bell, Search, Moon, Sun, Menu, ChevronDown, LogOut, Settings, User, ShieldAlert } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { useApp } from '../context/AppContext'
import { useAuth } from '../context/AuthContext'
import { student, notifications } from '../data/mockData'

const unread = notifications.filter(n => !n.read).length

export default function Navbar() {
  const { darkMode, setDarkMode, setSidebarOpen } = useApp()
  const { user, logout, triggerSOS } = useAuth()
  const [profileOpen, setProfileOpen] = useState(false)
  const [notifOpen, setNotifOpen] = useState(false)
  const profileRef = useRef(null)
  const notifRef = useRef(null)
  const navigate = useNavigate()

  // Close dropdowns on outside click
  useEffect(() => {
    function handleClick(e) {
      if (profileRef.current && !profileRef.current.contains(e.target)) setProfileOpen(false)
      if (notifRef.current && !notifRef.current.contains(e.target)) setNotifOpen(false)
    }
    document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [])

  return (
    <header className="sticky top-0 z-30 h-16 flex items-center gap-4 px-4 sm:px-6 lg:px-8 bg-white/90 backdrop-blur-xl border-b border-[#E5E7EB]">

      {/* Mobile menu button */}
      <button
        onClick={() => setSidebarOpen(true)}
        className="p-2 rounded-lg text-[#6B7280] hover:bg-slate-100 md:hidden transition-colors"
      >
        <Menu size={20} />
      </button>

      {/* Search */}
      <div className="flex-1 max-w-md hidden sm:block">
        <label className="relative flex items-center">
          <Search className="absolute left-3 text-slate-400 pointer-events-none" size={16} />
          <input
            type="search"
            placeholder="Search anything..."
            className="w-full h-10 bg-[#F8FAFC] border border-[#E5E7EB] rounded-xl pl-9 pr-4 text-sm text-[#111827] placeholder-slate-400 outline-none focus:ring-2 focus:ring-[#22C55E]/25 focus:border-[#22C55E] transition"
          />
        </label>
      </div>

      <div className="flex items-center gap-1 ml-auto">

        {/* Notification Bell */}
        <div className="relative" ref={notifRef}>
          <button
            onClick={() => { setNotifOpen(!notifOpen); setProfileOpen(false) }}
            className="relative p-2 rounded-xl text-[#6B7280] hover:bg-slate-100 transition-colors"
          >
            <Bell size={20} />
            {unread > 0 && (
              <span className="absolute top-1 right-1 w-4 h-4 text-[10px] font-bold bg-rose-500 text-white rounded-full flex items-center justify-center ring-2 ring-white">
                {unread}
              </span>
            )}
          </button>

          <AnimatePresence>
            {notifOpen && (
              <motion.div
                initial={{ opacity: 0, y: 8, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 8, scale: 0.96 }}
                transition={{ duration: 0.15 }}
                className="absolute right-0 top-12 w-80 bg-white rounded-2xl border border-[#E5E7EB] shadow-xl overflow-hidden"
              >
                <div className="flex items-center justify-between px-4 py-3 border-b border-[#E5E7EB]">
                  <span className="font-bold text-sm text-[#111827]">Notifications</span>
                  <span className="text-xs font-semibold text-[#22C55E]">{unread} new</span>
                </div>
                <div className="max-h-72 overflow-y-auto scrollbar-hide">
                  {notifications.map(n => (
                    <div key={n.id} className={`px-4 py-3 border-b border-[#E5E7EB] last:border-0 cursor-pointer hover:bg-slate-50 transition-colors ${!n.read ? 'bg-green-50/50' : ''}`}>
                      <div className="flex items-center gap-2">
                        {!n.read && <span className="w-1.5 h-1.5 rounded-full bg-[#22C55E] shrink-0" />}
                        <p className="text-sm font-semibold text-[#111827] truncate">{n.title}</p>
                      </div>
                      <p className="text-xs text-[#6B7280] mt-0.5 pl-3.5">{n.description}</p>
                      <p className="text-[10px] text-slate-400 mt-1 pl-3.5 uppercase tracking-wide font-bold">{n.time}</p>
                    </div>
                  ))}
                </div>
                <div className="px-4 py-3 bg-slate-50">
                  <button className="text-xs font-bold text-[#22C55E] hover:underline w-full text-center">View all notifications</button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Dark mode */}
        <button
          onClick={() => setDarkMode(!darkMode)}
          className="p-2 rounded-xl text-[#6B7280] hover:bg-slate-100 transition-colors"
          aria-label="Toggle theme"
        >
          {darkMode ? <Sun size={20} /> : <Moon size={20} />}
        </button>

        {/* Divider */}
        <div className="w-px h-6 bg-[#E5E7EB] mx-1" />

        {/* Profile Dropdown */}
        <div className="relative" ref={profileRef}>
          <button
            onClick={() => { setProfileOpen(!profileOpen); setNotifOpen(false) }}
            className="flex items-center gap-2.5 pl-1 pr-2 py-1 rounded-xl hover:bg-slate-50 transition-colors"
          >
            <img
              src={user?.role === 'teacher' 
                ? "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=150"
                : user?.role === 'principal'
                ? "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=150"
                : user?.role === 'admin'
                ? "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=150"
                : user?.role === 'parent'
                ? "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=150"
                : "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150"
              }
              alt={user?.name || student.name}
              className="w-8 h-8 rounded-full object-cover shrink-0"
            />
            <div className="hidden sm:block text-left">
              <p className="text-xs font-bold text-[#0F172A] leading-none">{user?.name || student.name}</p>
              <p className="text-[9px] text-[#64748B] font-semibold mt-1 uppercase tracking-wider">
                {user?.role === 'student' ? 'Class 10A' : user?.role === 'teacher' ? 'Science Faculty' : user?.role === 'principal' ? 'Principal' : user?.role === 'admin' ? 'System Admin' : 'Parent / Guardian'}
              </p>
            </div>
            <ChevronDown size={14} className={`text-slate-400 transition-transform ${profileOpen ? 'rotate-180' : ''}`} />
          </button>

          <AnimatePresence>
            {profileOpen && (
              <motion.div
                initial={{ opacity: 0, y: 8, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 8, scale: 0.96 }}
                transition={{ duration: 0.15 }}
                className="absolute right-0 top-12 w-52 bg-white rounded-2xl border border-[#E2E8F0] shadow-xl overflow-hidden py-2"
              >
                <div className="px-4 pt-2 pb-3 border-b border-[#E2E8F0]">
                  <p className="font-bold text-[#0F172A] text-sm">{user?.name || student.name}</p>
                  <p className="text-[10px] text-[#64748B] mt-0.5 font-mono uppercase font-bold">{user?.role || 'student'}</p>
                </div>
                {[
                  { icon: User, label: 'My Profile', action: () => navigate('/settings') },
                  { icon: Settings, label: 'Settings', action: () => navigate('/settings') },
                ].map(({ icon: Icon, label, action }) => (
                  <button
                    key={label}
                    onClick={() => { action(); setProfileOpen(false) }}
                    className="flex w-full items-center gap-3 px-4 py-2.5 text-sm font-semibold text-[#64748B] hover:bg-slate-50 hover:text-[#0F172A] transition-colors"
                  >
                    <Icon size={16} className="text-slate-400" />
                    {label}
                  </button>
                ))}
                <div className="border-t border-[#E2E8F0] mt-1 pt-1">
                  <button
                    onClick={() => { logout(); navigate('/login'); setProfileOpen(false) }}
                    className="flex w-full items-center gap-3 px-4 py-2.5 text-sm font-semibold text-red-500 hover:bg-red-50 transition-colors"
                  >
                    <LogOut size={16} />
                    Sign Out
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </header>
  )
}
