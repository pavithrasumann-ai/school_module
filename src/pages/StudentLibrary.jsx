import React, { useState, useEffect, useRef } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { BookOpen, Calendar, ArrowLeft, AlertCircle, Bookmark } from 'lucide-react'
import PageWrapper from '../components/PageWrapper'

const BORROWED_BOOKS = [
  {
    id: 201,
    title: 'Data Structures & Algorithms',
    author: 'Narasimha Karumanchi',
    accessionNo: 'L-9043',
    borrowDate: 'May 29, 2026',
    dueDate: 'June 12, 2026',
    status: 'Active',
    fine: '₹0',
    rack: 'Computer Science, Rack 4B'
  },
  {
    id: 202,
    title: 'Fundamentals of Database Systems',
    author: 'Elmasri & Navathe',
    accessionNo: 'L-8431',
    borrowDate: 'June 01, 2026',
    dueDate: 'June 15, 2026',
    status: 'Active',
    fine: '₹0',
    rack: 'Computer Science, Rack 3A'
  }
]

export default function StudentLibrary() {
  const location = useLocation()
  const navigate = useNavigate()
  const [highlightedId, setHighlightedId] = useState(null)
  const [notFound, setNotFound] = useState(false)
  const bookRefs = useRef({})

  useEffect(() => {
    if (location.state && location.state.highlightId) {
      const id = Number(location.state.highlightId)
      const found = BORROWED_BOOKS.some(b => b.id === id)
      if (found) {
        setHighlightedId(id)
        
        // Clear highlight class after 1.5s
        const timer = setTimeout(() => {
          setHighlightedId(null)
        }, 1500)
        return () => clearTimeout(timer)
      } else {
        setNotFound(true)
      }
    }
  }, [location.state])

  useEffect(() => {
    if (highlightedId) {
      const el = bookRefs.current[highlightedId]
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' })
      }
    }
  }, [highlightedId])

  return (
    <PageWrapper>
      <div className="flex items-center gap-3">
        <button onClick={() => navigate(-1)} className="p-2 bg-white border border-[#E2E8F0] hover:bg-slate-50 rounded-xl text-[#64748B] transition-colors">
          <ArrowLeft size={16} />
        </button>
        <div>
          <h1 className="text-2xl font-bold text-[#0F172A] tracking-tight flex items-center gap-2">
            <Bookmark className="text-[#22C55E]" size={24} /> Library Book Tracker
          </h1>
          <p className="text-sm font-medium text-[#64748B] mt-0.5">Track your borrowed textbooks, return deadlines, and accrued fines.</p>
        </div>
      </div>

      {notFound && (
        <div className="p-4 bg-rose-50 border border-rose-100 text-rose-700 rounded-2xl flex items-center gap-2.5 text-xs font-semibold animate-pulse">
          <AlertCircle size={16} className="shrink-0" />
          <span>The requested item is no longer available.</span>
        </div>
      )}

      <div>
        <h3 className="font-bold text-sm text-[#0F172A] mb-4">Currently Borrowed Books</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {BORROWED_BOOKS.map((b) => {
            const isHighlighted = highlightedId === b.id
            return (
              <div
                key={b.id}
                ref={el => bookRefs.current[b.id] = el}
                className={`bg-white rounded-[20px] border p-5 shadow-[0_4px_12px_rgba(15,23,42,0.02)] transition-all ${
                  isHighlighted ? 'flash-highlight-effect' : 'border-[#E2E8F0]'
                }`}
              >
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center shrink-0">
                    <BookOpen size={18} className="text-[#3B82F6]" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-bold text-sm text-[#0F172A] truncate">{b.title}</h3>
                    <p className="text-xs text-[#64748B] mt-0.5">{b.author} • Acc No: {b.accessionNo}</p>
                    
                    <div className="grid grid-cols-2 gap-2 mt-4 text-[11px] font-semibold text-[#64748B]">
                      <div>
                        <span className="text-[9px] font-bold text-[#94A3B8] uppercase tracking-wider block">Borrow Date</span>
                        <span className="text-[#0F172A] mt-0.5 block">{b.borrowDate}</span>
                      </div>
                      <div>
                        <span className="text-[9px] font-bold text-[#94A3B8] uppercase tracking-wider block">Due Date</span>
                        <span className="text-rose-650 mt-0.5 block">{b.dueDate}</span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between border-t border-slate-100 mt-4 pt-3.5 text-[10px] font-bold">
                      <span className="text-slate-400">Rack: {b.rack}</span>
                      <span className="px-2.5 py-0.5 bg-emerald-50 text-[#22C55E] rounded-md border border-emerald-100">Fine: {b.fine}</span>
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </PageWrapper>
  )
}
