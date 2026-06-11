import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Save, Camera, Lock, Bell, Palette, ShieldCheck, ChevronRight } from 'lucide-react'
import PageWrapper from '../components/PageWrapper'
import { cn } from '../lib/utils'
import { useAuth } from '../context/AuthContext'
import { student } from '../data/mockData'

const TABS = [
  { id: 'profile',       label: 'Profile',       icon: Camera },
  { id: 'notifications', label: 'Notifications', icon: Bell },
  { id: 'security',      label: 'Security',      icon: Lock },
]

function Field({ label, type = 'text', defaultValue, disabled }) {
  return (
    <div className="space-y-1.5">
      <label className="text-[10px] font-bold text-[#64748B] uppercase tracking-wider">{label}</label>
      <input
        type={type}
        defaultValue={defaultValue}
        disabled={disabled}
        className={cn(
          'w-full h-11 rounded-xl px-4 text-xs font-semibold outline-none transition',
          disabled
            ? 'bg-slate-100 text-[#94A3B8] cursor-not-allowed'
            : 'bg-slate-50 text-[#0F172A] border border-[#E2E8F0] focus:border-[#22C55E]'
        )}
      />
    </div>
  )
}

export default function Settings() {
  const { user } = useAuth()
  const [activeTab, setActiveTab] = useState('profile')

  const activeName = user?.name || student.name
  const activeRole = user?.role || 'student'

  const getUserSubtitle = () => {
    switch (activeRole) {
      case 'student': return 'Class 10A · Roll #23'
      case 'teacher': return 'Science Faculty'
      case 'principal': return 'School Principal'
      case 'admin': return 'System Administrator'
      case 'parent': return 'Parent / Guardian'
      default: return 'Portal User'
    }
  }

  const handleSaveChanges = () => {
    alert('Changes saved successfully!')
  }

  return (
    <PageWrapper>
      <div>
        <h1 className="text-2xl font-bold text-[#0F172A] tracking-tight">Settings</h1>
        <p className="text-sm font-medium text-[#64748B] mt-0.5">Manage your account credentials, security and preferences.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 items-start">

        {/* Sidebar Nav */}
        <nav className="md:col-span-1 bg-white rounded-[20px] border border-[#E2E8F0] p-2 shadow-sm">
          {TABS.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setActiveTab(id)}
              className={cn(
                'w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-bold transition-all mb-0.5',
                activeTab === id
                  ? 'bg-[#F0FDF4] text-[#16A34A]'
                  : 'text-[#64748B] hover:bg-slate-50 hover:text-[#0F172A]'
              )}
            >
              <div className="flex items-center gap-3">
                <Icon size={16} className={activeTab === id ? 'text-[#16A34A]' : 'text-slate-400'} />
                {label}
              </div>
              <ChevronRight size={14} className={activeTab === id ? 'opacity-70' : 'opacity-0'} />
            </button>
          ))}
        </nav>

        {/* Content panel */}
        <div className="md:col-span-3 bg-white rounded-[20px] border border-[#E2E8F0] p-6 lg:p-8 shadow-sm">

          {activeTab === 'profile' && (
            <div className="space-y-6">
              <h2 className="text-sm font-bold text-[#0F172A] border-b border-slate-100 pb-3">Profile Details</h2>

              {/* Avatar upload */}
              <div className="flex items-center gap-5">
                <div className="relative">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-[#22C55E] to-green-300 flex items-center justify-center text-white font-extrabold text-2xl shadow-sm">
                    {activeName.charAt(0)}
                  </div>
                  <button className="absolute -bottom-1.5 -right-1.5 w-7 h-7 bg-white border border-[#E2E8F0] rounded-xl flex items-center justify-center text-[#22C55E] shadow hover:bg-green-50 transition-colors">
                    <Camera size={12} />
                  </button>
                </div>
                <div>
                  <p className="text-sm font-bold text-[#0F172A]">{activeName}</p>
                  <p className="text-xs text-[#64748B] mt-0.5">{getUserSubtitle()}</p>
                  <p className="text-[10px] text-[#22C55E] font-bold mt-1 cursor-pointer hover:underline">Upload photo</p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Field label="Full Name"          defaultValue={activeName} />
                <Field label="User ID"            defaultValue={activeRole === 'student' ? '22AD056' : 'U-09321'} disabled />
                <Field label="Email Address"      type="email"  defaultValue={user?.email || "user@smartschool.edu"} />
                <Field label="Contact Number"     type="tel"    defaultValue="+91 98765 43210" />
                <Field label="Role Subtitle"      defaultValue={getUserSubtitle()} disabled />
                <Field label="Blood Group"        defaultValue={student.bloodGroup} />
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-150">
                <button className="px-4 py-2 border border-[#E2E8F0] rounded-xl text-xs font-bold text-[#64748B] hover:bg-slate-50 transition-colors">
                  Discard
                </button>
                <button
                  onClick={handleSaveChanges}
                  className="flex items-center gap-1.5 px-4 py-2 bg-[#22C55E] hover:bg-[#16A34A] text-white rounded-xl text-xs font-bold transition-all shadow-[0_2px_4px_rgba(34,197,94,0.1)]"
                >
                  <Save size={14} />
                  Save Changes
                </button>
              </div>
            </div>
          )}

          {activeTab === 'notifications' && (
            <div className="space-y-4">
              <h2 className="text-sm font-bold text-[#0F172A] border-b border-slate-100 pb-3">Notification Settings</h2>
              {[
                { label: 'Academic Alerts',  desc: 'Instant updates regarding assignment uploads and deadlines', defaultChecked: true },
                { label: 'Exam Announcements', desc: 'Critical schedules, result announcements and hall tickets release', defaultChecked: true },
                { label: 'Attendance Reminders',desc: 'Warning reports if overall attendance falls below 85%', defaultChecked: false },
                { label: 'AI Copilot Suggestions', desc: 'Daily study tips and lesson recommendation insights from AI', defaultChecked: true },
              ].map(({ label, desc, defaultChecked }) => (
                <div key={label} className="flex items-start justify-between gap-4 py-3 border-b border-slate-100 last:border-0">
                  <div>
                    <p className="font-bold text-[#0F172A] text-xs">{label}</p>
                    <p className="text-[10px] text-[#64748B] mt-0.5">{desc}</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer shrink-0">
                    <input type="checkbox" defaultChecked={defaultChecked} className="sr-only peer" />
                    <div className="w-9 h-5 bg-slate-200 peer-checked:bg-[#22C55E] rounded-full transition-colors after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:after:translate-x-4" />
                  </label>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'security' && (
            <div className="space-y-6">
              <h2 className="text-sm font-bold text-[#0F172A] border-b border-slate-100 pb-3">Password & Security</h2>
              <div className="flex items-start gap-2.5 p-4 bg-green-50 border border-green-150 rounded-xl">
                <ShieldCheck size={16} className="text-[#16A34A] shrink-0 mt-0.5" />
                <p className="text-xs font-semibold text-[#16A34A]">Your account credentials are secured. Password was last changed 30 days ago.</p>
              </div>
              <div className="grid gap-4">
                <Field label="Current Password"  type="password" defaultValue="" />
                <Field label="New Password"       type="password" defaultValue="" />
                <Field label="Confirm Password"   type="password" defaultValue="" />
              </div>
              <div className="flex justify-end pt-2">
                <button
                  onClick={() => alert('Password updated successfully!')}
                  className="flex items-center gap-1.5 px-4 py-2 bg-[#22C55E] hover:bg-[#16A34A] text-white rounded-xl text-xs font-bold transition-all shadow-[0_2px_4px_rgba(34,197,94,0.1)]"
                >
                  <Lock size={14} />
                  Update Password
                </button>
              </div>
            </div>
          )}

        </div>
      </div>
    </PageWrapper>
  )
}
