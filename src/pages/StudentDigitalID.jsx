import React from 'react'
import { motion } from 'framer-motion'
import { User, CreditCard, QrCode, Wifi, Download, Shield, Hash, Building, BookOpen, Calendar } from 'lucide-react'
import PageWrapper from '../components/PageWrapper'
import { student } from '../data/mockData'

export default function StudentDigitalID() {
  return (
    <PageWrapper>
      <div>
        <h1 className="text-2xl font-bold text-[#0F172A] tracking-tight">Digital Student ID</h1>
        <p className="text-sm font-medium text-[#64748B] mt-0.5">Your secure, digital identification card.</p>
      </div>

      <div className="max-w-lg mx-auto">
        {/* Front Card */}
        <motion.div initial={{ rotateY: -10, opacity: 0 }} animate={{ rotateY: 0, opacity: 1 }} transition={{ duration: 0.5 }}
          className="relative bg-gradient-to-br from-[#0F172A] via-[#1E293B] to-[#0F172A] rounded-3xl p-6 shadow-xl border border-slate-700/30 overflow-hidden">
          
          {/* Background pattern */}
          <div className="absolute inset-0 opacity-5">
            <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '20px 20px' }} />
          </div>

          {/* Header */}
          <div className="relative z-10 flex items-center justify-between mb-6">
            <div>
              <h3 className="text-xs font-bold text-white/50 uppercase tracking-widest">SmartSchool Academy</h3>
              <p className="text-[10px] text-white/30 mt-0.5">Accredited by NAAC • Est. 2005</p>
            </div>
            <div className="flex items-center gap-1.5 px-2.5 py-1 bg-[#22C55E]/15 rounded-lg border border-[#22C55E]/20">
              <div className="w-1.5 h-1.5 rounded-full bg-[#22C55E] animate-pulse" />
              <span className="text-[9px] font-bold text-[#22C55E] uppercase">Active</span>
            </div>
          </div>

          {/* Photo & Info */}
          <div className="relative z-10 flex items-start gap-5 mb-6">
            <div className="relative">
              <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150" alt="Student" className="w-24 h-28 rounded-2xl object-cover border-2 border-white/10" />
              <div className="absolute -bottom-2 -right-2 w-7 h-7 bg-[#22C55E] rounded-lg flex items-center justify-center shadow-lg"><Shield size={14} className="text-white" /></div>
            </div>
            <div className="space-y-2.5 pt-1">
              <div>
                <p className="text-white font-bold text-lg leading-tight">{student.name}</p>
                <p className="text-white/40 text-[11px] font-semibold mt-0.5">Student</p>
              </div>
              <div className="space-y-1.5">
                {[
                  { icon: Hash, value: '22AD056' },
                  { icon: Building, value: 'AI & Data Science' },
                  { icon: BookOpen, value: `${student.class}` },
                  { icon: Calendar, value: 'III Year • A Section' },
                ].map(({ icon: Icon, value }) => (
                  <div key={value} className="flex items-center gap-2">
                    <Icon size={12} className="text-white/30" />
                    <span className="text-xs text-white/70 font-medium">{value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* QR & RFID */}
          <div className="relative z-10 flex items-center justify-between pt-4 border-t border-white/5">
            <div className="flex flex-col items-center gap-1.5">
              <div className="w-20 h-20 bg-white rounded-xl p-1.5 flex items-center justify-center">
                <div className="w-full h-full bg-[#0F172A] rounded-lg flex items-center justify-center">
                  <QrCode size={44} className="text-white" />
                </div>
              </div>
              <span className="text-[9px] font-bold text-white/30 uppercase tracking-wider">Scan to verify</span>
            </div>
            <div className="text-right space-y-3">
              <div className="flex items-center gap-2 justify-end">
                <Wifi size={14} className="text-[#22C55E]" />
                <div>
                  <p className="text-[10px] font-bold text-white/40 uppercase">RFID Status</p>
                  <p className="text-xs font-bold text-[#22C55E]">Linked & Active</p>
                </div>
              </div>
              <div>
                <p className="text-[10px] font-bold text-white/40 uppercase">Blood Group</p>
                <p className="text-xs font-bold text-white/70">{student.bloodGroup}</p>
              </div>
              <div>
                <p className="text-[10px] font-bold text-white/40 uppercase">Valid Until</p>
                <p className="text-xs font-bold text-white/70">Aug 2027</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Actions */}
        <div className="grid grid-cols-2 gap-3 mt-6">
          <button onClick={() => alert('Downloading ID card as PDF...')} className="flex items-center justify-center gap-2 p-4 bg-[#22C55E] hover:bg-[#16A34A] text-white rounded-2xl text-sm font-bold transition-colors shadow-sm">
            <Download size={18} /> Download ID Card
          </button>
          <button className="flex items-center justify-center gap-2 p-4 bg-white border border-[#E2E8F0] hover:bg-slate-50 text-[#0F172A] rounded-2xl text-sm font-bold transition-colors shadow-sm">
            <CreditCard size={18} /> Request Physical ID
          </button>
        </div>

        {/* Details Grid */}
        <div className="mt-6 bg-white rounded-[20px] border border-[#E2E8F0] p-6 shadow-[0_4px_12px_rgba(15,23,42,0.02)]">
          <h3 className="font-bold text-sm text-[#0F172A] mb-4">Additional Information</h3>
          <div className="grid grid-cols-2 gap-x-8 gap-y-4 text-xs">
            {[
              ['Full Name', student.name],
              ['Register Number', '22AD056'],
              ['Department', 'AI & Data Science'],
              ['Year / Section', 'III Year / A'],
              ['Date of Birth', '15 Mar 2004'],
              ['Blood Group', student.bloodGroup],
              ['Email', 'aditi.sharma@smartschool.edu'],
              ['Phone', '+91 98765 43210'],
              ['Guardian', student.parentName],
              ['Address', '12, Anna Nagar, Chennai'],
              ['Admission Year', '2023'],
              ['RFID Tag ID', 'RF-22AD056-01'],
            ].map(([label, value]) => (
              <div key={label}>
                <p className="text-[10px] font-bold text-[#94A3B8] uppercase tracking-wider">{label}</p>
                <p className="font-bold text-[#0F172A] mt-0.5">{value}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </PageWrapper>
  )
}
