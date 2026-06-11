import React, { useState } from 'react'
import { Users, Search, SlidersHorizontal, Trash2, Edit3, KeyRound, UserCheck, UserX, ShieldAlert } from 'lucide-react'
import PageWrapper from '../components/PageWrapper'
import { cn } from '../lib/utils'

const initialUsers = {
  student: [
    { id: 'S001', name: 'Pavithra S', email: 'student@smartschool.edu', detail: 'Class 10A (Roll 23)', status: 'Active' },
    { id: 'S002', name: 'Sudharsanan P.', email: 'student2@smartschool.edu', detail: 'Class III AI&DS', status: 'Active' },
    { id: 'S003', name: 'Arun Kumar', email: 'student3@smartschool.edu', detail: 'Class II CSE', status: 'Active' },
  ],
  teacher: [
    { id: 'T001', name: 'Mr. Arun Kumar', email: 'teacher@smartschool.edu', detail: 'Physics Faculty', status: 'Active' },
    { id: 'T002', name: 'Dr. Mehta', email: 'mehta@smartschool.edu', detail: 'Chemistry Faculty', status: 'Active' },
  ],
  principal: [
    { id: 'P001', name: 'Principal Sharma', email: 'principal@smartschool.edu', detail: 'School Administration Head', status: 'Active' },
  ],
  parent: [
    { id: 'PA01', name: 'Parthiban (Guardian)', email: 'parent@smartschool.edu', detail: 'Guardian of Pavithra S', status: 'Active' },
  ],
}

export default function UserManagement() {
  const [activeTab, setActiveTab] = useState('student')
  const [users, setUsers] = useState(initialUsers)
  const [search, setSearch] = useState('')

  const handleAction = (id, action) => {
    alert(`Action "${action}" triggered on user profile ID: ${id} successfully!`)
  }

  const filteredList = users[activeTab].filter(u => 
    u.name.toLowerCase().includes(search.toLowerCase()) || 
    u.email.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <PageWrapper>
      <div>
        <h1 className="text-2xl font-bold text-[#0F172A] tracking-tight">User Account Management</h1>
        <p className="text-sm font-medium text-[#64748B] mt-0.5">Manage access, status, credentials, and profile mapping registers.</p>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-[#E2E8F0] pb-px">
        {['student', 'teacher', 'principal', 'parent'].map(tab => (
          <button
            key={tab}
            onClick={() => { setActiveTab(tab); setSearch('') }}
            className={cn(
              'pb-3.5 px-6 font-bold text-xs capitalize border-b-2 transition-all mr-2',
              activeTab === tab ? 'border-[#22C55E] text-[#16A34A]' : 'border-transparent text-[#64748B]'
            )}
          >
            {tab} Accounts
          </button>
        ))}
      </div>

      {/* Filter toolbar */}
      <div className="bg-white rounded-[20px] border border-[#E2E8F0] p-4 shadow-sm flex items-center justify-between gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={15} />
          <input
            type="text"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder={`Search ${activeTab} accounts...`}
            className="w-full h-10 pl-9 pr-4 bg-slate-50 border border-[#E2E8F0] rounded-xl text-xs font-semibold outline-none focus:border-[#22C55E]"
          />
        </div>
        <button className="h-10 px-4 bg-white border border-[#E2E8F0] hover:border-[#CBD5E1] rounded-xl text-xs font-bold text-[#64748B] flex items-center gap-1.5 transition">
          <SlidersHorizontal size={14} /> Filter
        </button>
      </div>

      {/* Table */}
      <div className="bg-white rounded-[20px] border border-[#E2E8F0] shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs font-semibold">
            <thead>
              <tr className="border-b border-[#E2E8F0] bg-slate-50/50 text-[#64748B] uppercase tracking-wider">
                <th className="p-4 pl-6">Name</th>
                <th className="p-4">Email</th>
                <th className="p-4">Reference Detail</th>
                <th className="p-4">Status</th>
                <th className="p-4 text-right pr-6">Administrative Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-[#0F172A]">
              {filteredList.map(u => (
                <tr key={u.id} className="hover:bg-slate-50/40">
                  <td className="p-4 pl-6">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-lg bg-green-50 flex items-center justify-center font-bold text-[#16A34A] text-xs">
                        {u.name.charAt(0)}
                      </div>
                      <span className="font-bold">{u.name}</span>
                    </div>
                  </td>
                  <td className="p-4 font-mono text-slate-500">{u.email}</td>
                  <td className="p-4 text-[#64748B]">{u.detail}</td>
                  <td className="p-4">
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full font-bold text-[9px] bg-green-50 border border-green-150 text-[#16A34A]">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#16A34A]" />
                      {u.status}
                    </span>
                  </td>
                  <td className="p-4 text-right pr-6 space-x-1" onClick={e => e.stopPropagation()}>
                    <button
                      onClick={() => handleAction(u.id, 'edit')}
                      className="p-2 bg-slate-50 border border-[#E2E8F0] hover:border-[#CBD5E1] rounded-xl text-slate-500 hover:text-[#0F172A] transition"
                      title="Edit User"
                    >
                      <Edit3 size={12} />
                    </button>
                    <button
                      onClick={() => handleAction(u.id, 'reset')}
                      className="p-2 bg-slate-50 border border-[#E2E8F0] hover:border-[#CBD5E1] rounded-xl text-slate-500 hover:text-[#0F172A] transition"
                      title="Reset Password"
                    >
                      <KeyRound size={12} />
                    </button>
                    <button
                      onClick={() => handleAction(u.id, 'toggle-status')}
                      className="p-2 bg-slate-50 border border-[#E2E8F0] hover:border-[#CBD5E1] rounded-xl text-rose-500 hover:bg-rose-50 transition"
                      title="Toggle Access"
                    >
                      <UserX size={12} />
                    </button>
                  </td>
                </tr>
              ))}
              {filteredList.length === 0 && (
                <tr>
                  <td colSpan="5" className="p-8 text-center text-[#64748B]">
                    No accounts found matching search queries.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </PageWrapper>
  )
}
