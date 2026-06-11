import React from 'react'
import { Award, CreditCard, ShieldCheck, Download, CheckCircle, GraduationCap } from 'lucide-react'
import PageWrapper from '../components/PageWrapper'
import { useApp } from '../context/AppContext'
import { useAuth } from '../context/AuthContext'
import { student } from '../data/mockData'

export default function DigitalID() {
  const { userRole } = useApp()
  const { user } = useAuth()

  const activeName = user?.name || student.name

  const getIDConfig = () => {
    switch (userRole) {
      case 'teacher':
        return {
          title: 'Faculty Identification Card',
          roleName: 'Faculty',
          regNo: 'EMP-43892',
          deptClass: 'Science Department',
          img: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=300',
          bgTheme: 'from-[#4f46e5] to-[#818cf8]',
        }
      case 'principal':
        return {
          title: 'Principal Authorization Card',
          roleName: 'Principal',
          regNo: 'PR-0001',
          deptClass: 'School Administration',
          img: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=300',
          bgTheme: 'from-[#0f172a] to-[#334155]',
        }
      case 'admin':
        return {
          title: 'System Admin Authorization Badge',
          roleName: 'Administrator',
          regNo: 'ADM-0921',
          deptClass: 'Core IT Infrastructure',
          img: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=300',
          bgTheme: 'from-[#1e293b] to-[#475569]',
        }
      case 'parent':
        return {
          title: 'Parent/Guardian Verification Card',
          roleName: 'Guardian',
          regNo: 'GRD-9031',
          deptClass: 'Guardian of Pavithra S',
          img: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=300',
          bgTheme: 'from-[#0d9488] to-[#14b8a6]',
        }
      default: // student
        return {
          title: 'Student Identification Card',
          roleName: 'Student',
          regNo: '22AD056',
          deptClass: 'Class 10A (Roll #23)',
          img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=300',
          bgTheme: 'from-[#22c55e] to-[#10b981]',
        }
    }
  }

  const id = getIDConfig()

  return (
    <PageWrapper>
      <div>
        <h1 className="text-2xl font-bold text-[#0F172A] tracking-tight">Digital ID Verification</h1>
        <p className="text-sm font-medium text-[#64748B] mt-0.5">Verification QR code & official credential credentials.</p>
      </div>

      <div className="flex flex-col items-center justify-center py-8">
        <div className="w-full max-w-[400px] bg-white border border-[#E2E8F0] rounded-[24px] overflow-hidden shadow-[0_12px_32px_rgba(15,23,42,0.06)]">
          {/* Header Banner */}
          <div className={`p-6 bg-gradient-to-r ${id.bgTheme} text-white flex justify-between items-start`}>
            <div className="space-y-1">
              <span className="text-[10px] font-black uppercase tracking-widest bg-white/20 px-2 py-0.5 rounded">
                SmartSchool ERP
              </span>
              <h3 className="text-sm font-bold tracking-tight mt-1">{id.title}</h3>
            </div>
            <GraduationCap size={24} className="opacity-80" />
          </div>

          {/* Details Body */}
          <div className="p-6 space-y-6 text-center">
            {/* Picture */}
            <div className="relative w-24 h-24 mx-auto">
              <img
                src={id.img}
                alt={activeName}
                className="w-24 h-24 rounded-full object-cover border-4 border-white shadow-md mx-auto"
              />
              <div className="absolute right-0 bottom-0 w-6 h-6 rounded-full bg-[#22C55E] border-2 border-white flex items-center justify-center text-white">
                <CheckCircle size={14} className="stroke-[3]" />
              </div>
            </div>

            {/* Typography */}
            <div>
              <h2 className="text-lg font-bold text-[#0F172A] leading-tight">{activeName}</h2>
              <p className="text-[10px] font-bold text-[#64748B] uppercase tracking-wider mt-1">{id.roleName} • {id.deptClass}</p>
            </div>

            {/* QR Code */}
            <div className="p-4 bg-slate-50 border border-[#E2E8F0] rounded-2xl max-w-[150px] mx-auto">
              <svg className="w-full h-auto" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                {/* Simulated minimal QR Code */}
                <rect x="10" y="10" width="25" height="25" fill="#0F172A" />
                <rect x="15" y="15" width="15" height="15" fill="#ffffff" />
                <rect x="18" y="18" width="9" height="9" fill="#0F172A" />
                
                <rect x="65" y="10" width="25" height="25" fill="#0F172A" />
                <rect x="70" y="15" width="15" height="15" fill="#ffffff" />
                <rect x="73" y="18" width="9" height="9" fill="#0F172A" />

                <rect x="10" y="65" width="25" height="25" fill="#0F172A" />
                <rect x="15" y="70" width="15" height="15" fill="#ffffff" />
                <rect x="18" y="73" width="9" height="9" fill="#0F172A" />

                {/* Random QR pixels */}
                <rect x="42" y="12" width="6" height="18" fill="#0F172A" />
                <rect x="52" y="24" width="8" height="6" fill="#0F172A" />
                <rect x="42" y="38" width="12" height="12" fill="#0F172A" />
                <rect x="22" y="44" width="8" height="8" fill="#0F172A" />
                <rect x="68" y="42" width="18" height="8" fill="#0F172A" />
                <rect x="72" y="68" width="12" height="12" fill="#0F172A" />
                <rect x="44" y="68" width="8" height="18" fill="#0F172A" />
                <rect x="58" y="74" width="6" height="10" fill="#0F172A" />
              </svg>
            </div>

            {/* Registration number */}
            <div className="text-[10px] font-bold text-[#64748B] uppercase tracking-wide">
              UID: <span className="font-mono font-black text-[#0F172A]">{id.regNo}</span>
            </div>

            {/* Print button */}
            <button
              onClick={() => alert('Dispatching to local printer queue...')}
              className="w-full py-2.5 text-xs font-bold text-[#64748B] hover:text-[#0F172A] border border-[#E2E8F0] hover:border-[#CBD5E1] rounded-xl bg-white hover:bg-slate-50 transition flex items-center justify-center gap-1.5"
            >
              <Download size={14} /> Print / Download PDF Pass
            </button>
          </div>
        </div>
      </div>
    </PageWrapper>
  )
}
