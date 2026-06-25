import React, { useState, useEffect, useRef } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { Megaphone, Calendar, ArrowLeft, AlertCircle, ChevronDown, ChevronUp } from 'lucide-react'
import PageWrapper from '../components/PageWrapper'

const ANNOUNCEMENTS = [
  {
    id: 101,
    title: 'Cultural Fest Registration Open',
    desc: 'Annual cultural fest "Spectra 2026" registrations open. Last date: June 15, 2026.',
    date: 'June 08, 2026',
    speaker: 'Dean of Student Affairs',
    category: 'Events',
    details: 'Get ready for a week of extreme fun! Events range from music, photography, and dancing to high-stakes coding hackathons, debating, and creative arts. Open to all students. Registrations close June 15, 2026 at 11:59 PM. Contact cultural secretary for queries.'
  },
  {
    id: 102,
    title: 'Sports Day – June 25',
    desc: 'Annual sports day on June 25. All students must report to the ground by 8:00 AM.',
    date: 'June 07, 2026',
    speaker: 'Director of Physical Education',
    category: 'Sports',
    details: 'Join the annual college sports meet! Compete in 100m, 200m, 400m track events, relay races, football, volleyball, basketball, and table tennis. Wear your respective department sports tees. Matches start at 08:30 AM.'
  },
  {
    id: 103,
    title: 'Semester End Holidays Schedule',
    desc: 'Holidays officially start from July 10, 2026 after final exam completions.',
    date: 'June 05, 2026',
    speaker: 'Registrar Office',
    category: 'Academic',
    details: 'Semester end holidays are scheduled from July 10, 2026 to August 15, 2026. The college reopening dates and semester registrations schedule will be published in late July.'
  }
]

export default function StudentAnnouncements() {
  const location = useLocation()
  const navigate = useNavigate()
  const [expandedId, setExpandedId] = useState(null)
  const [highlightedId, setHighlightedId] = useState(null)
  const [notFound, setNotFound] = useState(false)
  const cardRefs = useRef({})

  useEffect(() => {
    if (location.state && location.state.highlightId) {
      const id = Number(location.state.highlightId)
      const found = ANNOUNCEMENTS.some(a => a.id === id)
      if (found) {
        setExpandedId(id)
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
      const el = cardRefs.current[highlightedId]
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' })
      }
    }
  }, [expandedId, highlightedId])

  return (
    <PageWrapper>
      <div className="flex items-center gap-3">
        <button onClick={() => navigate(-1)} className="p-2 bg-white border border-[#E2E8F0] hover:bg-slate-50 rounded-xl text-[#64748B] transition-colors">
          <ArrowLeft size={16} />
        </button>
        <div>
          <h1 className="text-2xl font-bold text-[#0F172A] tracking-tight flex items-center gap-2">
            <Megaphone className="text-[#22C55E]" size={24} /> Announcements & Events
          </h1>
          <p className="text-sm font-medium text-[#64748B] mt-0.5">Stay updated with university circulars, cultural activities, and sports events.</p>
        </div>
      </div>

      {notFound && (
        <div className="p-4 bg-rose-50 border border-rose-100 text-rose-700 rounded-2xl flex items-center gap-2.5 text-xs font-semibold animate-pulse">
          <AlertCircle size={16} className="shrink-0" />
          <span>The requested announcement is no longer available.</span>
        </div>
      )}

      <div className="space-y-4">
        {ANNOUNCEMENTS.map((a) => {
          const isExpanded = expandedId === a.id
          const isHighlighted = highlightedId === a.id
          return (
            <div
              key={a.id}
              ref={el => cardRefs.current[a.id] = el}
              className={`bg-white rounded-[20px] border p-5 shadow-[0_4px_12px_rgba(15,23,42,0.02)] transition-all ${
                isHighlighted ? 'flash-highlight-effect' : 'border-[#E2E8F0]'
              }`}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-100 flex items-center justify-center shrink-0">
                    <Megaphone size={18} className="text-[#22C55E]" />
                  </div>
                  <div>
                    <span className="text-[9px] font-bold uppercase px-2 py-0.5 rounded border bg-slate-50 text-slate-500 border-slate-100">{a.category}</span>
                    <h3 className="font-bold text-sm text-[#0F172A] mt-1.5">{a.title}</h3>
                    <p className="text-xs text-[#64748B] mt-0.5">{a.desc}</p>
                    <div className="flex items-center gap-3 mt-2 text-[10px] text-[#94A3B8] font-semibold">
                      <span>Posted by {a.speaker}</span>
                      <span>•</span>
                      <span>{a.date}</span>
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => setExpandedId(isExpanded ? null : a.id)}
                  className="p-2 hover:bg-slate-50 rounded-xl text-slate-400 hover:text-[#0F172A] transition-colors"
                >
                  {isExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                </button>
              </div>

              {isExpanded && (
                <div className="mt-4 pt-4 border-t border-slate-100 text-xs text-[#64748B] font-medium leading-relaxed">
                  {a.details}
                </div>
              )}
            </div>
          )
        })}
      </div>
    </PageWrapper>
  )
}
