import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { User, Lock, Bell, Palette, Save, Eye, EyeOff, Check, Mail, Phone, MapPin, Calendar, Building, BookOpen } from 'lucide-react'
import PageWrapper from '../components/PageWrapper'
import { student } from '../data/mockData'

const TABS = ['Personal Info', 'Academic Info', 'Password', 'Notifications', 'Theme']

const initialPersonalInfo = {
  name: student.name,
  email: 'aditi.sharma@smartschool.edu',
  phone: '+91 98765 43210',
  dob: '15 Mar 2004',
  bloodGroup: student.bloodGroup,
  address: '12, Anna Nagar, Chennai – 600040',
  guardianName: student.parentName,
  guardianPhone: '+91 98765 43211',
}

export default function StudentProfileSettings() {
  const [personalInfo, setPersonalInfo] = useState(initialPersonalInfo)
  const [showApprovalModal, setShowApprovalModal] = useState(false)
  const [activeTab, setActiveTab] = useState('Personal Info')
  const [showPassword, setShowPassword] = useState(false)
  const [notifPrefs, setNotifPrefs] = useState({
    assignments: true, exams: true, attendance: true, announcements: true, email: false, sms: true, push: true,
  })
  const [theme, setTheme] = useState('light')
  const [saved, setSaved] = useState(false)

  const handleSave = () => {
    const isChanged = Object.keys(initialPersonalInfo).some(
      key => personalInfo[key] !== initialPersonalInfo[key]
    )
    if (isChanged) {
      setShowApprovalModal(true)
    } else {
      setSaved(true)
      setTimeout(() => setSaved(false), 2000)
    }
  }

  const toggleNotif = (key) => setNotifPrefs(prev => ({ ...prev, [key]: !prev[key] }))

  return (
    <PageWrapper>
      <div>
        <h1 className="text-2xl font-bold text-[#0F172A] tracking-tight">Profile & Settings</h1>
        <p className="text-sm font-medium text-[#64748B] mt-0.5">Manage your personal information, preferences, and security.</p>
      </div>

      {/* Profile Header */}
      <div className="bg-white rounded-[20px] border border-[#E2E8F0] p-6 shadow-[0_4px_12px_rgba(15,23,42,0.02)]">
        <div className="flex items-center gap-5">
          <div className="relative">
            <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150" alt="Profile" className="w-20 h-20 rounded-2xl object-cover border-2 border-[#E2E8F0]" />
            <button className="absolute -bottom-1 -right-1 w-7 h-7 bg-[#22C55E] hover:bg-[#16A34A] rounded-lg flex items-center justify-center text-white transition-colors shadow-sm">
              <User size={12} />
            </button>
          </div>
          <div>
            <h2 className="font-bold text-lg text-[#0F172A]">{student.name}</h2>
            <p className="text-xs font-semibold text-[#64748B] mt-0.5">Register No: 22AD056 • AI & Data Science • III Year A</p>
            <div className="flex items-center gap-1.5 mt-2">
              <div className="w-2 h-2 rounded-full bg-[#22C55E]" />
              <span className="text-[10px] font-bold text-[#22C55E]">Profile Verified</span>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-xl overflow-x-auto">
        {TABS.map(t => (
          <button key={t} onClick={() => setActiveTab(t)}
            className={`px-5 py-2 rounded-lg text-xs font-bold whitespace-nowrap transition-all ${activeTab === t ? 'bg-white text-[#16A34A] shadow-sm' : 'text-[#64748B] hover:text-[#0F172A]'}`}>
            {t}
          </button>
        ))}
      </div>

      {/* Content */}
      <motion.div key={activeTab} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        {activeTab === 'Personal Info' && (
          <div className="bg-white rounded-[20px] border border-[#E2E8F0] p-6 shadow-[0_4px_12px_rgba(15,23,42,0.02)]">
            <h3 className="font-bold text-sm text-[#0F172A] mb-6">Personal Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {[
                { key: 'name', label: 'Full Name', value: personalInfo.name, icon: User },
                { key: 'email', label: 'Email Address', value: personalInfo.email, icon: Mail },
                { key: 'phone', label: 'Phone Number', value: personalInfo.phone, icon: Phone },
                { key: 'dob', label: 'Date of Birth', value: personalInfo.dob, icon: Calendar },
                { key: 'bloodGroup', label: 'Blood Group', value: personalInfo.bloodGroup, icon: User },
                { key: 'address', label: 'Address', value: personalInfo.address, icon: MapPin },
                { key: 'guardianName', label: 'Guardian Name', value: personalInfo.guardianName, icon: User },
                { key: 'guardianPhone', label: 'Guardian Phone', value: personalInfo.guardianPhone, icon: Phone },
              ].map(({ key, label, value, icon: Icon }) => (
                <div key={label}>
                  <label className="text-[10px] font-bold text-[#94A3B8] uppercase tracking-wider flex items-center gap-1.5 mb-2"><Icon size={12} /> {label}</label>
                  <input
                    type="text"
                    value={value}
                    onChange={(e) => setPersonalInfo(prev => ({ ...prev, [key]: e.target.value }))}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-[#0F172A] focus:border-[#22C55E] focus:ring-2 focus:ring-[#22C55E]/10 outline-none transition-all"
                  />
                </div>
              ))}
            </div>
            <div className="flex justify-end mt-6">
              <button onClick={handleSave} className="flex items-center gap-1.5 px-5 py-2.5 bg-[#22C55E] hover:bg-[#16A34A] text-white rounded-xl text-xs font-bold transition-colors">
                {saved ? <><Check size={14} /> Saved!</> : <><Save size={14} /> Save Changes</>}
              </button>
            </div>
          </div>
        )}

        {activeTab === 'Academic Info' && (
          <div className="bg-white rounded-[20px] border border-[#E2E8F0] p-6 shadow-[0_4px_12px_rgba(15,23,42,0.02)]">
            <h3 className="font-bold text-sm text-[#0F172A] mb-6">Academic Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-5">
              {[
                { label: 'Register Number', value: '22AD056', icon: User },
                { label: 'Department', value: 'AI & Data Science', icon: Building },
                { label: 'Year', value: 'III Year', icon: Calendar },
                { label: 'Section', value: 'A', icon: BookOpen },
                { label: 'Batch', value: '2023 – 2027', icon: Calendar },
                { label: 'CGPA', value: '9.2', icon: BookOpen },
                { label: 'Advisor', value: 'Dr. Ramesh Kumar', icon: User },
                { label: 'Admission Type', value: 'Counselling – Merit', icon: User },
              ].map(({ label, value, icon: Icon }) => (
                <div key={label} className="flex items-start gap-3 p-3 bg-slate-50 border border-slate-100 rounded-xl">
                  <div className="p-2 bg-white rounded-lg border border-slate-200"><Icon size={14} className="text-[#64748B]" /></div>
                  <div>
                    <p className="text-[10px] font-bold text-[#94A3B8] uppercase tracking-wider">{label}</p>
                    <p className="text-sm font-bold text-[#0F172A] mt-0.5">{value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'Password' && (
          <div className="bg-white rounded-[20px] border border-[#E2E8F0] p-6 shadow-[0_4px_12px_rgba(15,23,42,0.02)] max-w-md">
            <h3 className="font-bold text-sm text-[#0F172A] mb-6 flex items-center gap-1.5"><Lock size={16} className="text-[#64748B]" /> Change Password</h3>
            <div className="space-y-4">
              {['Current Password', 'New Password', 'Confirm New Password'].map(label => (
                <div key={label}>
                  <label className="text-[10px] font-bold text-[#94A3B8] uppercase tracking-wider mb-2 block">{label}</label>
                  <div className="relative">
                    <input type={showPassword ? 'text' : 'password'} placeholder="••••••••" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-[#0F172A] focus:border-[#22C55E] focus:ring-2 focus:ring-[#22C55E]/10 outline-none transition-all pr-10" />
                    <button onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-[#94A3B8] hover:text-[#64748B]">
                      {showPassword ? <EyeOff size={14} /> : <Eye size={14} />}
                    </button>
                  </div>
                </div>
              ))}
            </div>
            <button onClick={handleSave} className="mt-6 flex items-center gap-1.5 px-5 py-2.5 bg-[#22C55E] hover:bg-[#16A34A] text-white rounded-xl text-xs font-bold transition-colors">
              {saved ? <><Check size={14} /> Updated!</> : <><Lock size={14} /> Update Password</>}
            </button>
          </div>
        )}

        {activeTab === 'Notifications' && (
          <div className="bg-white rounded-[20px] border border-[#E2E8F0] p-6 shadow-[0_4px_12px_rgba(15,23,42,0.02)]">
            <h3 className="font-bold text-sm text-[#0F172A] mb-6 flex items-center gap-1.5"><Bell size={16} className="text-[#64748B]" /> Notification Preferences</h3>
            <div className="space-y-6">
              <div>
                <p className="text-xs font-bold text-[#64748B] mb-3 uppercase tracking-wider">Categories</p>
                {[
                  { key: 'assignments', label: 'Assignment Alerts', desc: 'Get notified about new, due, and graded assignments' },
                  { key: 'exams', label: 'Examination Updates', desc: 'Schedule changes, hall tickets, and results' },
                  { key: 'attendance', label: 'Attendance Warnings', desc: 'Alerts when attendance drops below threshold' },
                  { key: 'announcements', label: 'College Announcements', desc: 'General announcements and events' },
                ].map(({ key, label, desc }) => (
                  <div key={key} className="flex items-center justify-between py-3 border-b border-slate-100 last:border-0">
                    <div><p className="text-xs font-bold text-[#0F172A]">{label}</p><p className="text-[10px] text-[#64748B] mt-0.5">{desc}</p></div>
                    <button onClick={() => toggleNotif(key)} className={`w-10 h-5.5 rounded-full p-0.5 transition-colors ${notifPrefs[key] ? 'bg-[#22C55E]' : 'bg-slate-200'}`}>
                      <div className={`w-4.5 h-4.5 rounded-full bg-white shadow-sm transition-transform ${notifPrefs[key] ? 'translate-x-4.5' : 'translate-x-0'}`} style={{ width: 18, height: 18, transform: notifPrefs[key] ? 'translateX(18px)' : 'translateX(0)' }} />
                    </button>
                  </div>
                ))}
              </div>
              <div>
                <p className="text-xs font-bold text-[#64748B] mb-3 uppercase tracking-wider">Delivery Method</p>
                {[
                  { key: 'email', label: 'Email Notifications' },
                  { key: 'sms', label: 'SMS Notifications' },
                  { key: 'push', label: 'Push Notifications' },
                ].map(({ key, label }) => (
                  <div key={key} className="flex items-center justify-between py-3 border-b border-slate-100 last:border-0">
                    <p className="text-xs font-bold text-[#0F172A]">{label}</p>
                    <button onClick={() => toggleNotif(key)} className={`w-10 rounded-full p-0.5 transition-colors ${notifPrefs[key] ? 'bg-[#22C55E]' : 'bg-slate-200'}`} style={{ height: 22 }}>
                      <div className="rounded-full bg-white shadow-sm" style={{ width: 18, height: 18, transform: notifPrefs[key] ? 'translateX(18px)' : 'translateX(0)', transition: 'transform 0.15s' }} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'Theme' && (
          <div className="bg-white rounded-[20px] border border-[#E2E8F0] p-6 shadow-[0_4px_12px_rgba(15,23,42,0.02)] max-w-md">
            <h3 className="font-bold text-sm text-[#0F172A] mb-6 flex items-center gap-1.5"><Palette size={16} className="text-[#8B5CF6]" /> Theme Selection</h3>
            <div className="space-y-3">
              {[
                { id: 'light', label: 'Light Mode', desc: 'Clean white background', preview: 'bg-white border-[#E2E8F0]' },
                { id: 'dark', label: 'Dark Mode', desc: 'Dark slate background', preview: 'bg-[#0F172A] border-slate-700' },
                { id: 'system', label: 'System Default', desc: 'Follows OS preference', preview: 'bg-gradient-to-r from-white to-[#0F172A] border-slate-300' },
              ].map(t => (
                <button key={t.id} onClick={() => setTheme(t.id)}
                  className={`w-full flex items-center gap-4 p-4 rounded-2xl border transition-all text-left ${theme === t.id ? 'border-[#22C55E] bg-emerald-50/30' : 'border-[#E2E8F0] hover:border-slate-300'}`}>
                  <div className={`w-10 h-10 rounded-xl border-2 ${t.preview}`} />
                  <div>
                    <p className="text-xs font-bold text-[#0F172A]">{t.label}</p>
                    <p className="text-[10px] text-[#64748B]">{t.desc}</p>
                  </div>
                  {theme === t.id && <Check size={16} className="text-[#22C55E] ml-auto" />}
                </button>
              ))}
            </div>
          </div>
        )}
      </motion.div>

      <AnimatePresence>
        {showApprovalModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowApprovalModal(false)}
              className="absolute inset-0 bg-slate-950/60 backdrop-blur-md"
            />

            {/* Modal Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
              className="relative z-10 w-full max-w-md bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl rounded-2xl p-6 text-[#0F172A] dark:text-white"
            >
              <h3 className="font-sans text-base font-bold text-[#0F172A] dark:text-white mb-2">
                Request Submitted
              </h3>
              <p className="text-xs text-[#64748B] dark:text-slate-400 leading-relaxed mb-6">
                Your profile update request has been sent to the facilitator for approval. Your information will be updated after the request is approved.
              </p>
              <div className="flex justify-end gap-3">
                <button
                  onClick={() => setShowApprovalModal(false)}
                  className="px-4 py-2 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-xs font-semibold rounded-xl text-[#64748B] dark:text-slate-400 transition-colors"
                >
                  Close
                </button>
                <button
                  onClick={() => setShowApprovalModal(false)}
                  className="px-4 py-2 bg-[#22C55E] hover:bg-[#16A34A] text-white text-xs font-bold rounded-xl transition-colors shadow-sm"
                >
                  OK
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </PageWrapper>
  )
}
