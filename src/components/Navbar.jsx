import React, { useState, useRef, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Bell, Search, Moon, Sun, Menu, ChevronDown, LogOut, Settings, User, ShieldAlert, CreditCard } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { useApp } from '../context/AppContext'
import { useAuth } from '../context/AuthContext'
import { student } from '../data/mockData'

export default function Navbar() {
  const { darkMode, setDarkMode, setSidebarOpen, notifications } = useApp()
  const { user, logout, triggerSOS } = useAuth()
  const unread = (notifications || []).filter(n => !n.read).length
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
        <div className="relative">
          <button
            onClick={() => navigate(user?.role === 'student' ? '/student/notifications' : '/notifications')}
            className="relative p-2 rounded-xl text-[#6B7280] hover:bg-slate-100 transition-colors"
          >
            <Bell size={20} />
            {unread > 0 && (
              <span className="absolute top-1 right-1 w-4 h-4 text-[10px] font-bold bg-rose-500 text-white rounded-full flex items-center justify-center ring-2 ring-white">
                {unread}
              </span>
            )}
          </button>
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

        {/* Profile Avatar Button */}
        <div className="relative" ref={profileRef}>
          <button
            onClick={() => setProfileOpen(!profileOpen)}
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
            <ChevronDown size={14} className="text-slate-400" />
          </button>

          <AnimatePresence>
            {profileOpen && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                transition={{ duration: 0.15 }}
                className="absolute right-0 mt-2 w-48 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl shadow-lg py-1.5 z-50"
              >
                <button
                  onClick={() => {
                    setProfileOpen(false)
                    navigate(user?.role === 'student' ? '/student/profile-settings' : '/settings')
                  }}
                  className="w-full px-4 py-2 text-left text-xs font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors flex items-center gap-2"
                >
                  <User size={14} /> My Profile
                </button>
                <button
                  onClick={() => {
                    setProfileOpen(false)
                    navigate(user?.role === 'student' ? '/student/profile-settings' : '/settings')
                  }}
                  className="w-full px-4 py-2 text-left text-xs font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors flex items-center gap-2"
                >
                  <Settings size={14} /> Settings
                </button>
                <button
                  onClick={() => {
                    setProfileOpen(false)
                    navigate(user?.role === 'student' ? '/student/digital-id' : '/id')
                  }}
                  className="w-full px-4 py-2 text-left text-xs font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors flex items-center gap-2"
                >
                  <CreditCard size={14} /> Digital ID Card
                </button>
                <div className="h-px bg-slate-100 dark:bg-slate-800 my-1" />
                <button
                  onClick={() => {
                    setProfileOpen(false)
                    logout()
                  }}
                  className="w-full px-4 py-2 text-left text-xs font-semibold text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/20 transition-colors flex items-center gap-2"
                >
                  <LogOut size={14} /> Sign Out
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </header>
  )
}
