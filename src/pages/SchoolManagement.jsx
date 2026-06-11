import React, { useState } from 'react'
import { BookOpenCheck, Plus, SlidersHorizontal, BookOpen, Clock, Building2, Calendar } from 'lucide-react'
import PageWrapper from '../components/PageWrapper'
import { cn } from '../lib/utils'

const initialDepts = [
  { id: 1, name: 'Science & Physics Dept', head: 'Dr. Mehta', teachers: '18 Faculty', rooms: '3 Labs' },
  { id: 2, name: 'Mathematics Department', head: 'Prof. Nair', teachers: '12 Faculty', rooms: '2 Halls' },
  { id: 3, name: 'Computer Science Dept', head: 'Mr. Khan', teachers: '8 Faculty', rooms: '3 Computer Labs' },
]

export default function SchoolManagement() {
  const [activeGenTab, setActiveGenTab] = useState('dept')
  const [depts, setDepts] = useState(initialDepts)

  const handleCreateNew = () => {
    alert(`Add configuration item dialog triggered!`)
  }

  return (
    <PageWrapper>
      <div>
        <h1 className="text-2xl font-bold text-[#0F172A] tracking-tight">School Infrastructure Setup</h1>
        <p className="text-sm font-medium text-[#64748B] mt-0.5">Configure classes, departments, subject allocations, and academic years.</p>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-[#E2E8F0] pb-px">
        {[
          { id: 'dept', label: 'Departments', icon: Building2 },
          { id: 'class', label: 'Classes', icon: BookOpenCheck },
          { id: 'subject', label: 'Subjects', icon: BookOpen },
          { id: 'year', label: 'Academic Years', icon: Calendar },
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveGenTab(tab.id)}
            className={cn(
              'pb-3.5 px-6 font-bold text-xs capitalize border-b-2 transition-all mr-2 flex items-center gap-1.5',
              activeGenTab === tab.id ? 'border-[#22C55E] text-[#16A34A]' : 'border-transparent text-[#64748B]'
            )}
          >
            <tab.icon size={14} />
            {tab.label}
          </button>
        ))}
      </div>

      {/* Grid view */}
      <div className="space-y-6">
        <div className="flex justify-between items-center bg-white rounded-[20px] border border-[#E2E8F0] p-4 shadow-sm">
          <h3 className="text-xs font-bold text-[#0F172A] uppercase tracking-wider pl-2">
            Active {activeGenTab === 'dept' ? 'Departments' : activeGenTab === 'class' ? 'Classrooms' : activeGenTab === 'subject' ? 'Subjects Catalog' : 'Academic Cycles'}
          </h3>
          <button
            onClick={handleCreateNew}
            className="h-10 px-4 bg-[#22C55E] hover:bg-[#16A34A] text-white text-xs font-bold rounded-xl flex items-center gap-1.5 transition shadow-sm"
          >
            <Plus size={14} /> Add {activeGenTab}
          </button>
        </div>

        {activeGenTab === 'dept' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {depts.map(d => (
              <div key={d.id} className="bg-white rounded-[20px] border border-[#E2E8F0] p-6 shadow-sm flex flex-col justify-between h-40">
                <div>
                  <h3 className="text-sm font-bold text-[#0F172A]">{d.name}</h3>
                  <p className="text-[10px] text-[#64748B] font-bold mt-1 uppercase tracking-wide">HOD: {d.head}</p>
                </div>
                <div className="flex justify-between items-center mt-auto border-t border-slate-100 pt-3 text-[10px] font-semibold text-[#64748B]">
                  <span>{d.teachers}</span>
                  <span>{d.rooms}</span>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeGenTab !== 'dept' && (
          <div className="bg-white rounded-[20px] border border-[#E2E8F0] p-6 shadow-sm text-center text-xs text-[#64748B] py-12">
            <BookOpenCheck size={24} className="text-[#94A3B8] mx-auto mb-2" />
            <p className="font-bold">Infrastructure catalog items loaded. Click 'Add' to declare new allocations.</p>
          </div>
        )}
      </div>
    </PageWrapper>
  )
}
