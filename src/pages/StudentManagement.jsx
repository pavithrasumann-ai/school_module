import React, { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Search, SlidersHorizontal, BookOpen, Clock, Calendar,
  KeyRound, MapPin, User, ShieldAlert, Sparkles, Navigation, Phone,
  CheckCircle2, ArrowLeft, ArrowUpDown, ChevronRight, FileDown, Edit3, Trash2, Eye, UserX, UserCheck, ShieldCheck,
  Cpu, MonitorSmartphone, RadioTower, Zap, Cog, Building2, Globe, Briefcase
} from 'lucide-react'
import PageWrapper from '../components/PageWrapper'
import { DEPARTMENTS, YEARS, SECTIONS, MOCK_STUDENTS } from '../data/mockStudentData'
import { cn } from '../lib/utils'

const iconMap = {
  Cpu,
  MonitorSmartphone,
  RadioTower,
  Zap,
  Cog,
  Building2,
  Globe,
  Briefcase
}

export default function StudentManagement() {
  // Navigation State: 'dept' | 'year' | 'section' | 'table' | 'profile'
  const [level, setLevel] = useState('dept')
  
  // Selected Hierarchy state
  const [selectedDept, setSelectedDept] = useState(null)
  const [selectedYear, setSelectedYear] = useState(null)
  const [selectedSection, setSelectedSection] = useState(null)
  const [selectedStudent, setSelectedStudent] = useState(null)

  // Directory Table Filter/Search/Sort states
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('All')
  const [busFilter, setBusFilter] = useState('All')
  const [sortField, setSortField] = useState('name')
  const [sortOrder, setSortOrder] = useState('asc')
  const [currentPage, setCurrentPage] = useState(1)
  const itemsPerPage = 5

  // Modal State
  const [modalConfig, setModalConfig] = useState({ isOpen: false, type: '', student: null })
  const [toast, setToast] = useState(null)

  // Edit Form State
  const [isEditOpen, setIsEditOpen] = useState(false)
  const [editName, setEditName] = useState('')
  const [editPhone, setEditPhone] = useState('')
  const [editAddress, setEditAddress] = useState('')

  // Show toast notification
  const triggerToast = (msg, type = 'success') => {
    setToast({ msg, type })
    setTimeout(() => setToast(null), 3000)
  }

  // Handle Level Navigation
  const selectDept = (dept) => {
    setSelectedDept(dept)
    setLevel('year')
  }

  const selectYear = (year) => {
    setSelectedYear(year)
    setLevel('section')
  }

  const selectSection = (section) => {
    setSelectedSection(section)
    setLevel('table')
  }

  const selectStudent = (student) => {
    setSelectedStudent(student)
    setLevel('profile')
  }

  // Reset helper
  const navigateToLevel = (target) => {
    if (target === 'dept') {
      setSelectedDept(null)
      setSelectedYear(null)
      setSelectedSection(null)
      setSelectedStudent(null)
      setLevel('dept')
    } else if (target === 'year') {
      setSelectedYear(null)
      setSelectedSection(null)
      setSelectedStudent(null)
      setLevel('year')
    } else if (target === 'section') {
      setSelectedSection(null)
      setSelectedStudent(null)
      setLevel('section')
    } else if (target === 'table') {
      setSelectedStudent(null)
      setLevel('table')
    }
  }

  // Filter, Sort, Search students
  const filteredStudents = useMemo(() => {
    let list = MOCK_STUDENTS
    
    // Filter by hierarchy
    if (selectedDept) {
      list = list.filter(s => s.dept === selectedDept.name)
    }
    if (selectedYear) {
      list = list.filter(s => s.year === selectedYear.name)
    }
    if (selectedSection) {
      list = list.filter(s => s.section === selectedSection.name)
    }

    // Search query
    if (search) {
      const q = search.toLowerCase()
      list = list.filter(s => 
        s.name.toLowerCase().includes(q) ||
        s.regNumber.includes(q) ||
        s.rollNumber.includes(q)
      )
    }

    // Status Filter
    if (statusFilter !== 'All') {
      list = list.filter(s => s.status === statusFilter)
    }

    // Bus Filter
    if (busFilter !== 'All') {
      list = list.filter(s => s.busNo === busFilter)
    }

    // Sorting
    list.sort((a, b) => {
      let valA = a[sortField]
      let valB = b[sortField]

      if (sortField === 'attendance') {
        valA = Number(a.attendance)
        valB = Number(b.attendance)
      }

      if (valA < valB) return sortOrder === 'asc' ? -1 : 1
      if (valA > valB) return sortOrder === 'asc' ? 1 : -1
      return 0
    })

    return list
  }, [selectedDept, selectedYear, selectedSection, search, statusFilter, busFilter, sortField, sortOrder])

  // Pagination logic
  const paginatedStudents = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage
    return filteredStudents.slice(start, start + itemsPerPage)
  }, [filteredStudents, currentPage])

  const totalPages = Math.ceil(filteredStudents.length / itemsPerPage)

  const handleSort = (field) => {
    if (sortField === field) {
      setSortOrder(prev => prev === 'asc' ? 'desc' : 'asc')
    } else {
      setSortField(field)
      setSortOrder('asc')
    }
  }

  // Admin critical action triggers
  const triggerActionModal = (type, student) => {
    setModalConfig({ isOpen: true, type, student })
  }

  const executeAction = () => {
    const { type, student } = modalConfig
    setModalConfig({ isOpen: false, type: '', student: null })
    if (!student) return
    
    let updatedStudent = { ...student }
    if (type === 'deactivate') {
      updatedStudent.status = 'Inactive'
      triggerToast(`Account for ${student.name} deactivated successfully`, 'warning')
    } else if (type === 'activate') {
      updatedStudent.status = 'Active'
      triggerToast(`Account for ${student.name} activated successfully`)
    } else if (type === 'reset-pass') {
      triggerToast(`Password for ${student.name} reset successfully! Check guardian mail.`)
    } else if (type === 'assign-bus') {
      updatedStudent.busNo = 'Bus 08'
      triggerToast(`Assigned Bus 08 successfully for ${student.name}`)
    } else if (type === 'delete') {
      const idx = MOCK_STUDENTS.findIndex(s => s.regNumber === student.regNumber)
      if (idx !== -1) {
        MOCK_STUDENTS.splice(idx, 1)
      }
      triggerToast(`Deleted record for ${student.name} successfully`, 'warning')
      navigateToLevel('table')
      return
    }

    const idx = MOCK_STUDENTS.findIndex(s => s.regNumber === student.regNumber)
    if (idx !== -1) {
      MOCK_STUDENTS[idx] = updatedStudent
    }

    if (selectedStudent?.regNumber === student.regNumber) {
      setSelectedStudent(updatedStudent)
    }
  }

  // Mock PDF generator
  const downloadProfilePDF = (s) => {
    triggerToast(`PDF generation complete. Downloaded: profile_${s?.regNumber}.pdf`)
  }

  const openEditModal = (s) => {
    setEditName(s?.name || '')
    setEditPhone(s?.parentPhone || '')
    setEditAddress(s?.address || '')
    setIsEditOpen(true)
  }

  const saveEditForm = (e) => {
    e.preventDefault()
    setIsEditOpen(false)
    if (!selectedStudent) return

    const updatedStudent = {
      ...selectedStudent,
      name: editName,
      parentPhone: editPhone,
      address: editAddress
    }

    const idx = MOCK_STUDENTS.findIndex(s => s.regNumber === selectedStudent.regNumber)
    if (idx !== -1) {
      MOCK_STUDENTS[idx] = updatedStudent
    }

    setSelectedStudent(updatedStudent)
    triggerToast('Student profile details updated successfully')
  }

  return (
    <PageWrapper>
      {/* Light Green theme colors styles applied */}
      <div className="min-h-screen bg-[#F8FAF5] -m-4 sm:-m-6 lg:-m-8 p-4 sm:p-6 lg:p-8 text-[#111827]">
        
        {/* Toast Notification banner */}
        <AnimatePresence>
          {toast && (
            <motion.div
              initial={{ opacity: 0, y: -40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -40 }}
              className={cn(
                "fixed top-6 left-1/2 -translate-x-1/2 z-55 px-5 py-3 rounded-2xl shadow-xl font-bold text-xs flex items-center gap-2",
                toast.type === 'success' ? 'bg-[#DDF7C8] border border-[#9FE870] text-[#111827]' : 'bg-rose-100 border border-rose-300 text-rose-700'
              )}
            >
              <CheckCircle2 size={16} />
              {toast.msg}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Top Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <h1 className="text-2xl font-black text-[#111827] tracking-tight">Student Directory Dashboard</h1>
            <p className="text-xs text-[#6B7280] font-bold mt-0.5 uppercase tracking-widest">Command Center & Academics Hierarchy</p>
          </div>
        </div>

        {/* Breadcrumb Navigation bar */}
        <nav className="flex items-center gap-1.5 text-xs font-black text-[#6B7280] mb-8 bg-white p-3.5 rounded-2xl border border-slate-100 shadow-sm overflow-x-auto">
          <button onClick={() => navigateToLevel('dept')} className="hover:text-[#84CC16] transition">Departments</button>
          
          {selectedDept && (
            <>
              <ChevronRight size={13} className="text-slate-300 shrink-0" />
              <button onClick={() => navigateToLevel('year')} className="hover:text-[#84CC16] transition truncate max-w-[120px]">{selectedDept.name}</button>
            </>
          )}
          
          {selectedYear && (
            <>
              <ChevronRight size={13} className="text-slate-300 shrink-0" />
              <button onClick={() => navigateToLevel('section')} className="hover:text-[#84CC16] transition truncate">{selectedYear.name}</button>
            </>
          )}
          
          {selectedSection && (
            <>
              <ChevronRight size={13} className="text-slate-300 shrink-0" />
              <button onClick={() => navigateToLevel('table')} className="hover:text-[#84CC16] transition truncate">{selectedSection.name}</button>
            </>
          )}

          {selectedStudent && level === 'profile' && (
            <>
              <ChevronRight size={13} className="text-slate-300 shrink-0" />
              <span className="text-[#111827] font-extrabold truncate">{selectedStudent.name}</span>
            </>
          )}
        </nav>

        {/* ─── LEVEL 1: Department Selection ─── */}
        {level === 'dept' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {DEPARTMENTS.map(dept => {
              const IconComponent = iconMap[dept.icon] || Cpu
              return (
                <motion.button
                  whileHover={{ y: -4, scale: 1.01 }}
                  onClick={() => selectDept(dept)}
                  key={dept.id}
                  className="bg-white border border-[#DDF7C8] hover:border-[#9FE870] p-6 rounded-3xl text-left shadow-sm flex flex-col justify-between h-40 transition-all relative group overflow-hidden"
                >
                  <div className="absolute top-0 right-0 w-24 h-24 bg-[#DDF7C8] opacity-20 rounded-full translate-x-8 -translate-y-8 group-hover:scale-110 transition-transform" />
                  <div className="w-14 h-14 rounded-full bg-green-50 flex items-center justify-center transition-all duration-300 group-hover:scale-110 hover:scale-110 shrink-0">
                    <IconComponent className="w-8 h-8 text-green-600" />
                  </div>
                  <div>
                    <h3 className="font-extrabold text-[#111827] text-sm group-hover:text-[#84CC16] transition-colors leading-tight mb-2">{dept.name}</h3>
                    <span className="text-[11px] font-bold text-[#6B7280] bg-[#F8FAF5] px-2.5 py-1 rounded-lg border border-slate-100">{dept.count} Students</span>
                  </div>
                </motion.button>
              )
            })}
          </div>
        )}

        {/* ─── LEVEL 2: Year Selection ─── */}
        {level === 'year' && (
          <div className="space-y-6">
            <button onClick={() => navigateToLevel('dept')} className="flex items-center gap-1 text-xs font-bold text-[#6B7280] hover:text-[#111827] transition">
              <ArrowLeft size={14} /> Back to Departments
            </button>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {YEARS.map(year => (
                <motion.button
                  whileHover={{ y: -4 }}
                  onClick={() => selectYear(year)}
                  key={year.id}
                  className="bg-white border border-[#DDF7C8] hover:border-[#9FE870] p-6 rounded-3xl text-left shadow-sm flex flex-col justify-between h-36 transition-all group"
                >
                  <span className="text-xs font-black uppercase text-[#6B7280] tracking-widest">{selectedDept?.name}</span>
                  <div>
                    <h3 className="font-black text-[#111827] text-base mb-1.5">{year.name}</h3>
                    <span className="text-[10px] font-bold text-[#6B7280] bg-[#F8FAF5] px-2.5 py-1 rounded-lg border border-slate-100">{year.count} Active Students</span>
                  </div>
                </motion.button>
              ))}
            </div>
          </div>
        )}

        {/* ─── LEVEL 3: Section Selection ─── */}
        {level === 'section' && (
          <div className="space-y-6">
            <button onClick={() => navigateToLevel('year')} className="flex items-center gap-1 text-xs font-bold text-[#6B7280] hover:text-[#111827] transition">
              <ArrowLeft size={14} /> Back to Academic Year
            </button>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              {SECTIONS.map(sec => (
                <motion.button
                  whileHover={{ y: -4 }}
                  onClick={() => selectSection(sec)}
                  key={sec.id}
                  className="bg-white border border-[#DDF7C8] hover:border-[#9FE870] p-6 rounded-3xl text-left shadow-sm flex flex-col justify-between h-36 transition-all group"
                >
                  <span className="text-xs font-black uppercase text-[#6B7280] tracking-widest">{selectedDept?.name} · {selectedYear?.name}</span>
                  <div>
                    <h3 className="font-black text-[#111827] text-base mb-1.5">{sec.name}</h3>
                    <span className="text-[10px] font-bold text-[#6B7280] bg-[#F8FAF5] px-2.5 py-1 rounded-lg border border-slate-100">{sec.count} Enrolled</span>
                  </div>
                </motion.button>
              ))}
            </div>
          </div>
        )}

        {/* ─── LEVEL 4: Student Directory Table ─── */}
        {level === 'table' && (
          <div className="space-y-6">
            <button onClick={() => navigateToLevel('section')} className="flex items-center gap-1 text-xs font-bold text-[#6B7280] hover:text-[#111827] transition">
              <ArrowLeft size={14} /> Back to Sections
            </button>

            {/* Table Search & Filter Toolbar */}
            <div className="bg-white border border-[#DDF7C8] rounded-3xl p-5 shadow-sm space-y-4">
              <div className="flex flex-col md:flex-row gap-4 items-center w-full">
                <div className="relative flex-1 w-full">
                  <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                  <input
                    type="text"
                    placeholder="Search by student name, register number or roll..."
                    value={search}
                    onChange={(e) => { setSearch(e.target.value); setCurrentPage(1) }}
                    className="w-full h-11 pl-10 pr-4 bg-[#F8FAF5] border border-slate-200 dark:border-slate-800 rounded-xl outline-none focus:ring-2 focus:ring-[#9FE870]/30 transition text-sm text-[#111827]"
                  />
                </div>
                
                <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
                  <div className="flex items-center gap-1.5 text-xs text-[#6B7280] font-black uppercase">
                    <SlidersHorizontal size={14} /> Filters:
                  </div>
                  
                  {/* Status filter */}
                  <select
                    value={statusFilter}
                    onChange={(e) => { setStatusFilter(e.target.value); setCurrentPage(1) }}
                    className="h-10 text-xs font-bold bg-[#F8FAF5] border border-slate-200 rounded-xl px-3 outline-none"
                  >
                    <option value="All">All Statuses</option>
                    <option value="Present">Present</option>
                    <option value="Absent">Absent</option>
                    <option value="Active">Active</option>
                    <option value="Inactive">Inactive</option>
                  </select>

                  {/* Bus filter */}
                  <select
                    value={busFilter}
                    onChange={(e) => { setBusFilter(e.target.value); setCurrentPage(1) }}
                    className="h-10 text-xs font-bold bg-[#F8FAF5] border border-slate-200 rounded-xl px-3 outline-none"
                  >
                    <option value="All">All Buses</option>
                    <option value="Bus 12">Bus 12</option>
                    <option value="Bus 08">Bus 08</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Students Table */}
            <div className="bg-white border border-[#DDF7C8] rounded-3xl shadow-sm overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-[#DDF7C8] bg-[#F8FAF5]/60 text-xs font-extrabold text-[#6B7280] uppercase tracking-wider">
                      <th onClick={() => handleSort('rollNumber')} className="p-4 pl-6 cursor-pointer hover:bg-slate-100/30">
                        Roll <ArrowUpDown size={12} className="inline ml-1" />
                      </th>
                      <th onClick={() => handleSort('name')} className="p-4 cursor-pointer hover:bg-slate-100/30">
                        Student Name <ArrowUpDown size={12} className="inline ml-1" />
                      </th>
                      <th onClick={() => handleSort('regNumber')} className="p-4 cursor-pointer hover:bg-slate-100/30">
                        Register No <ArrowUpDown size={12} className="inline ml-1" />
                      </th>
                      <th className="p-4">Department</th>
                      <th className="p-4">Year & Sec</th>
                      <th onClick={() => handleSort('busNo')} className="p-4 cursor-pointer hover:bg-slate-100/30">
                        Bus <ArrowUpDown size={12} className="inline ml-1" />
                      </th>
                      <th onClick={() => handleSort('attendance')} className="p-4 cursor-pointer hover:bg-slate-100/30">
                        Attendance <ArrowUpDown size={12} className="inline ml-1" />
                      </th>
                      <th className="p-4">Status</th>
                      <th className="p-4 text-right pr-6">Profile</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-xs font-semibold text-[#111827]">
                    {paginatedStudents.map(s => (
                      <tr
                        key={s.regNumber}
                        onClick={() => selectStudent(s)}
                        className="hover:bg-[#F8FAF5]/40 transition-colors cursor-pointer"
                      >
                        <td className="p-4 pl-6 font-bold">{s.rollNumber}</td>
                        <td className="p-4">
                          <div className="flex items-center gap-2.5">
                            <div className="w-8 h-8 rounded-lg bg-[#DDF7C8] flex items-center justify-center font-extrabold text-[#84CC16]">
                              {s.name.charAt(0)}
                            </div>
                            <span className="font-extrabold">{s.name}</span>
                          </div>
                        </td>
                        <td className="p-4 font-mono text-slate-500">{s.regNumber}</td>
                        <td className="p-4 text-slate-500">{s.dept}</td>
                        <td className="p-4 text-slate-500">{s.year} • {s.section}</td>
                        <td className="p-4 font-mono font-bold text-slate-600">{s.busNo}</td>
                        <td className="p-4 font-extrabold">
                          <span className={cn(s.attendance >= 90 ? 'text-[#84CC16]' : s.attendance >= 75 ? 'text-amber-500' : 'text-rose-500')}>
                            {s.attendance}%
                          </span>
                        </td>
                        <td className="p-4">
                          <span className={cn(
                            'inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full font-bold text-[10px]',
                            s.status === 'Present' || s.status === 'Active' ? 'bg-[#DDF7C8] text-[#84CC16]' : 'bg-rose-50 text-rose-500'
                          )}>
                            <span className={cn('w-1 h-1 rounded-full', s.status === 'Present' || s.status === 'Active' ? 'bg-[#84CC16]' : 'bg-rose-500')} />
                            {s.status}
                          </span>
                        </td>
                        <td className="p-4 text-right pr-6" onClick={e => e.stopPropagation()}>
                          <button onClick={() => selectStudent(s)} className="p-2 bg-[#F8FAF5] hover:bg-[#DDF7C8] text-[#84CC16] rounded-xl transition-colors">
                            <Eye size={15} />
                          </button>
                        </td>
                      </tr>
                    ))}

                    {filteredStudents.length === 0 && (
                      <tr>
                        <td colSpan="9" className="p-8 text-center text-[#6B7280]">
                          No students matched your filters or query.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>

              {/* Pagination controls */}
              {totalPages > 1 && (
                <div className="p-4 bg-[#F8FAF5]/50 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-xs text-[#6B7280] font-bold">Showing {paginatedStudents.length} of {filteredStudents.length} entries</span>
                  <div className="flex gap-1">
                    <button
                      onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                      disabled={currentPage === 1}
                      className="px-3 py-1.5 bg-white border rounded-lg text-xs font-bold disabled:opacity-40"
                    >
                      Prev
                    </button>
                    <span className="px-3 py-1.5 text-xs font-black text-[#111827]">Page {currentPage} of {totalPages}</span>
                    <button
                      onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                      disabled={currentPage === totalPages}
                      className="px-3 py-1.5 bg-white border rounded-lg text-xs font-bold disabled:opacity-40"
                    >
                      Next
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* ─── LEVEL 5: Detailed Student Profile Page ─── */}
        {level === 'profile' && selectedStudent && (
          <div className="space-y-6">
            <button onClick={() => navigateToLevel('table')} className="flex items-center gap-1 text-xs font-bold text-[#6B7280] hover:text-[#111827] transition">
              <ArrowLeft size={14} /> Back to Directory Table
            </button>

            {/* Profile Overview Card */}
            <div className="bg-white border border-[#DDF7C8] rounded-3xl p-6 shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center gap-6 relative overflow-hidden">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-3xl bg-gradient-to-tr from-[#9FE870] to-[#84CC16] flex items-center justify-center text-white font-black text-2xl shadow-md">
                  {selectedStudent.name.charAt(0)}
                </div>
                <div>
                  <h2 className="text-lg font-black text-[#111827] leading-none">{selectedStudent.name}</h2>
                  <p className="text-xs text-[#6B7280] mt-1.5">Roll No: {selectedStudent.rollNumber} | Reg: {selectedStudent.regNumber}</p>
                  <p className="text-[10px] text-[#84CC16] font-bold mt-1 uppercase tracking-wider">{selectedStudent.dept} • {selectedStudent.year}</p>
                </div>
              </div>

              {/* ERP Administrator Actions Drawer Panel */}
              <div className="flex flex-wrap gap-2 w-full md:w-auto">
                <button onClick={() => openEditModal(selectedStudent)} className="flex items-center justify-center gap-1.5 px-3.5 py-2.5 bg-[#84CC16] hover:bg-[#84CC16]/95 text-white rounded-xl text-xs font-extrabold shadow-sm transition">
                  <Edit3 size={14} /> Edit Info
                </button>
                <button onClick={() => triggerActionModal('reset-pass', selectedStudent)} className="flex items-center justify-center gap-1.5 px-3.5 py-2.5 bg-white border border-[#DDF7C8] text-[#111827] hover:bg-[#F8FAF5] rounded-xl text-xs font-extrabold shadow-sm transition">
                  <KeyRound size={14} /> Reset Pass
                </button>
                <button onClick={() => downloadProfilePDF(selectedStudent)} className="flex items-center justify-center gap-1.5 px-3.5 py-2.5 bg-white border border-[#DDF7C8] text-[#111827] hover:bg-[#F8FAF5] rounded-xl text-xs font-extrabold shadow-sm transition">
                  <FileDown size={14} /> PDF Download
                </button>
                <button
                  onClick={() => triggerActionModal(selectedStudent.status === 'Active' ? 'deactivate' : 'activate', selectedStudent)}
                  className={cn(
                    "flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs font-extrabold shadow-sm transition text-white",
                    selectedStudent.status === 'Active' ? 'bg-rose-500 hover:bg-rose-600' : 'bg-[#84CC16]'
                  )}
                >
                  {selectedStudent.status === 'Active' ? <UserX size={14} /> : <UserCheck size={14} />}
                  {selectedStudent.status === 'Active' ? 'Deactivate' : 'Activate'}
                </button>
              </div>
            </div>

            {/* Profile Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              
              {/* Left column: Info panels */}
              <div className="lg:col-span-2 space-y-6">
                
                {/* Personal Information */}
                <div className="bg-white border border-[#DDF7C8] rounded-3xl p-6 shadow-sm space-y-5">
                  <h3 className="text-xs font-black uppercase text-[#6B7280] tracking-widest flex items-center gap-2 border-b border-slate-100 pb-3">
                    <User size={14} className="text-[#84CC16]" />
                    Personal Information Details
                  </h3>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-y-4 gap-x-6 text-xs">
                    <div>
                      <p className="text-[#6B7280] font-bold uppercase tracking-wider text-[9px] mb-0.5">Date of Birth</p>
                      <p className="font-extrabold text-[#111827]">{selectedStudent.dob}</p>
                    </div>
                    <div>
                      <p className="text-[#6B7280] font-bold uppercase tracking-wider text-[9px] mb-0.5">Gender</p>
                      <p className="font-extrabold text-[#111827]">{selectedStudent.gender}</p>
                    </div>
                    <div>
                      <p className="text-[#6B7280] font-bold uppercase tracking-wider text-[9px] mb-0.5">Blood Group</p>
                      <p className="font-extrabold text-[#111827]">{selectedStudent.bloodGroup}</p>
                    </div>
                    <div>
                      <p className="text-[#6B7280] font-bold uppercase tracking-wider text-[9px] mb-0.5">Parent / Guardian</p>
                      <p className="font-extrabold text-[#111827]">{selectedStudent.parentName}</p>
                    </div>
                    <div>
                      <p className="text-[#6B7280] font-bold uppercase tracking-wider text-[9px] mb-0.5">Parent Contact</p>
                      <p className="font-extrabold text-[#111827]">{selectedStudent.parentPhone}</p>
                    </div>
                    <div>
                      <p className="text-[#6B7280] font-bold uppercase tracking-wider text-[9px] mb-0.5">Email Address</p>
                      <p className="font-extrabold text-[#111827] truncate">{selectedStudent.email}</p>
                    </div>
                    <div className="col-span-2 md:col-span-3">
                      <p className="text-[#6B7280] font-bold uppercase tracking-wider text-[9px] mb-0.5">Residential Address</p>
                      <p className="font-extrabold text-[#111827]">{selectedStudent.address}</p>
                    </div>
                  </div>
                </div>

                {/* Academic Information */}
                <div className="bg-white border border-[#DDF7C8] rounded-3xl p-6 shadow-sm space-y-6">
                  <div className="flex justify-between items-center border-b border-slate-100 pb-3">
                    <h3 className="text-xs font-black uppercase text-[#6B7280] tracking-widest flex items-center gap-2">
                      <BookOpen size={14} className="text-[#84CC16]" />
                      Academic Records & Grades
                    </h3>
                    <span className="text-xs font-black text-[#84CC16]">CGPA Equivalent: {selectedStudent.cgpa}</span>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse text-xs font-semibold">
                      <thead>
                        <tr className="border-b border-[#DDF7C8] bg-[#F8FAF5]/50 font-bold text-[#6B7280] uppercase tracking-wider">
                          <th className="p-3">Subject Name</th>
                          <th className="p-3">Attendance</th>
                          <th className="p-3">Internal Marks</th>
                          <th className="p-3">Semester Marks</th>
                          <th className="p-3 text-right">Grade</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 text-[#111827]">
                        {selectedStudent.subjects.map(sub => (
                          <tr key={sub.name}>
                            <td className="p-3 font-bold">{sub.name}</td>
                            <td className="p-3">{sub.attendance}%</td>
                            <td className="p-3">{sub.internal}/50</td>
                            <td className="p-3">{sub.semester}/100</td>
                            <td className="p-3 text-right font-extrabold text-[#84CC16]">{sub.grade}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Transportation Information */}
                <div className="bg-white border border-[#DDF7C8] rounded-3xl p-6 shadow-sm space-y-5">
                  <div className="flex justify-between items-center border-b border-slate-100 pb-3">
                    <h3 className="text-xs font-black uppercase text-[#6B7280] tracking-widest flex items-center gap-2">
                      <Navigation size={14} className="text-[#84CC16]" />
                      Transportation Transit Logs
                    </h3>
                    <span className="px-2.5 py-0.5 rounded bg-[#DDF7C8] text-[#84CC16] font-bold text-[10px]">IN CAMPUS</span>
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-xs">
                    <div className="bg-[#F8FAF5] p-3 rounded-xl border border-slate-100">
                      <p className="text-[#6B7280] font-bold uppercase tracking-wider text-[8px] mb-0.5">Assigned Bus</p>
                      <p className="font-extrabold text-[#111827]">{selectedStudent.busNo}</p>
                    </div>
                    <div className="bg-[#F8FAF5] p-3 rounded-xl border border-slate-100">
                      <p className="text-[#6B7280] font-bold uppercase tracking-wider text-[8px] mb-0.5">Route Number</p>
                      <p className="font-extrabold text-[#111827]">Route 12A</p>
                    </div>
                    <div className="bg-[#F8FAF5] p-3 rounded-xl border border-slate-100">
                      <p className="text-[#6B7280] font-bold uppercase tracking-wider text-[8px] mb-0.5">Pickup Location</p>
                      <p className="font-extrabold text-[#111827] truncate">{selectedStudent.pickup}</p>
                    </div>
                    <div className="bg-[#F8FAF5] p-3 rounded-xl border border-slate-100">
                      <p className="text-[#6B7280] font-bold uppercase tracking-wider text-[8px] mb-0.5">Drop Location</p>
                      <p className="font-extrabold text-[#111827] truncate">{selectedStudent.drop}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right column: AI Analytics & Timeline */}
              <div className="space-y-6">
                
                {/* AI Analytics Section */}
                <div className="bg-white border border-[#DDF7C8] rounded-3xl p-6 shadow-sm space-y-6">
                  <h3 className="text-xs font-black uppercase text-[#6B7280] tracking-widest flex items-center gap-2 border-b border-slate-100 pb-3">
                    <Sparkles size={14} className="text-[#84CC16]" />
                    Smart School AI Analytics
                  </h3>
                  
                  {/* Growth & Placement */}
                  <div className="grid grid-cols-2 gap-4 text-xs font-semibold">
                    <div className="bg-[#F8FAF5] p-4 border border-[#DDF7C8] rounded-2xl text-center">
                      <p className="text-2xl font-black text-[#84CC16] leading-none">{selectedStudent.growthScore}%</p>
                      <p className="text-[10px] font-bold text-[#6B7280] mt-2 uppercase tracking-wide">Growth Score</p>
                    </div>
                    <div className="bg-[#F8FAF5] p-4 border border-[#DDF7C8] rounded-2xl text-center">
                      <p className="text-2xl font-black text-[#84CC16] leading-none">{selectedStudent.placementScore}%</p>
                      <p className="text-[10px] font-bold text-[#6B7280] mt-2 uppercase tracking-wide">Placement Readiness</p>
                    </div>
                  </div>

                  {/* Risks status */}
                  <div className="space-y-2 text-xs">
                    <p className="text-[9px] font-black text-slate-400 uppercase tracking-wider mb-2">Predictive Risk Analysis</p>
                    <div className="flex justify-between items-center pb-1.5 border-b border-slate-100">
                      <span className="text-slate-500 font-semibold">Attendance Risk</span>
                      <span className="font-extrabold text-amber-500">{selectedStudent.risks.attendance}</span>
                    </div>
                    <div className="flex justify-between items-center pb-1.5 border-b border-slate-100">
                      <span className="text-slate-500 font-semibold">Performance Risk</span>
                      <span className="font-extrabold text-[#84CC16]">{selectedStudent.risks.semester}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-slate-500 font-semibold">Assignment Risk</span>
                      <span className="font-extrabold text-rose-500">{selectedStudent.risks.assignment}</span>
                    </div>
                  </div>

                  {/* Smart Recommendations */}
                  <div className="p-4 bg-[#DDF7C8]/20 border border-[#DDF7C8] rounded-2xl text-xs">
                    <p className="font-black text-[#84CC16] uppercase tracking-widest text-[9px] mb-2">Weak Subject Recommendation</p>
                    <ul className="list-disc pl-4 space-y-1 text-slate-650 font-bold">
                      {selectedStudent.recommendations.map(rec => (
                        <li key={rec}>{rec}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Safety Timeline */}
                <div className="bg-white border border-[#DDF7C8] rounded-3xl p-6 shadow-sm space-y-5">
                  <h3 className="text-xs font-black uppercase text-[#6B7280] tracking-widest flex items-center gap-2 border-b border-slate-100 pb-3">
                    <Clock size={14} className="text-[#84CC16]" />
                    RFID Checkpoint Timeline
                  </h3>
                  <div className="relative border-l border-[#DDF7C8] pl-5 ml-2 space-y-5 text-xs">
                    {selectedStudent.timeline.map((step, idx) => (
                      <div key={idx} className="relative">
                        <div className="absolute -left-[27px] top-0.5 w-3.5 h-3.5 rounded-full bg-white border-2 border-[#84CC16]" />
                        <div className="flex justify-between items-center">
                          <span className="font-extrabold text-[#111827]">{step.event}</span>
                          <span className="font-mono text-slate-400 text-[10px]">{step.time}</span>
                        </div>
                        <p className="text-slate-400 mt-0.5 text-[10px] flex items-center gap-0.5"><MapPin size={9} /> {step.location}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ─── MODAL: Admin Critical Confirmation ─── */}
        <AnimatePresence>
          {modalConfig.isOpen && (
            <div className="fixed inset-0 bg-black/45 z-55 flex items-center justify-center p-4">
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                className="bg-white border border-[#DDF7C8] rounded-3xl p-6 w-full max-w-sm shadow-2xl relative text-center"
              >
                <div className="w-12 h-12 rounded-full bg-amber-50 text-amber-500 flex items-center justify-center mx-auto text-xl mb-4">
                  <ShieldAlert size={24} />
                </div>
                <h3 className="font-black text-[#111827] text-base mb-2">Critical Action Confirmation</h3>
                <p className="text-xs text-[#6B7280] leading-relaxed mb-6 font-semibold">
                  Are you absolutely sure you want to perform the **{modalConfig.type}** action on student record **{modalConfig.student?.name}**?
                </p>
                <div className="flex gap-2.5 justify-end">
                  <button
                    onClick={() => setModalConfig({ isOpen: false, type: '', student: null })}
                    className="px-4 py-2 border rounded-xl text-xs font-bold text-slate-500 hover:bg-slate-50"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={executeAction}
                    className="px-4 py-2 bg-[#84CC16] hover:bg-[#84CC16]/90 text-white font-extrabold text-xs rounded-xl shadow-sm"
                  >
                    Confirm Action
                  </button>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

        {/* ─── MODAL: Edit Student Details form ─── */}
        <AnimatePresence>
          {isEditOpen && selectedStudent && (
            <div className="fixed inset-0 bg-black/45 z-55 flex items-center justify-center p-4">
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                className="bg-white border border-[#DDF7C8] rounded-3xl p-6 w-full max-w-md shadow-2xl relative"
              >
                <button onClick={() => setIsEditOpen(false)} className="absolute top-4 right-4 p-1.5 rounded-xl text-slate-400 hover:bg-slate-50">
                  <X size={16} />
                </button>
                <h3 className="font-black text-[#111827] text-base mb-6">Edit Student Profile details</h3>
                
                <form onSubmit={saveEditForm} className="space-y-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Student Name</label>
                    <input
                      type="text" required value={editName} onChange={e => setEditName(e.target.value)}
                      className="w-full h-11 bg-[#F8FAF5] border border-slate-200 rounded-xl px-4 text-xs font-bold outline-none"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Guardian Contact</label>
                    <input
                      type="text" required value={editPhone} onChange={e => setEditPhone(e.target.value)}
                      className="w-full h-11 bg-[#F8FAF5] border border-slate-200 rounded-xl px-4 text-xs font-bold outline-none"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Residential Address</label>
                    <textarea
                      required value={editAddress} onChange={e => setEditAddress(e.target.value)} rows="3"
                      className="w-full bg-[#F8FAF5] border border-slate-200 rounded-xl p-4 text-xs font-bold outline-none"
                    />
                  </div>

                  <div className="flex gap-2.5 justify-end pt-4">
                    <button type="button" onClick={() => setIsEditOpen(false)} className="px-4 py-2 border rounded-xl text-xs font-bold text-slate-500">Cancel</button>
                    <button type="submit" className="px-5 py-2 bg-[#84CC16] text-white rounded-xl text-xs font-black shadow-sm">Save Changes</button>
                  </div>
                </form>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </PageWrapper>
  )
}
