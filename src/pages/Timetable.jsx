import React from 'react'
import { Calendar, Clock, BookOpen, MapPin } from 'lucide-react'
import PageWrapper from '../components/PageWrapper'

const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday']
const timetable = {
  'Monday': [
    { time: '09:00 AM', subject: 'Physics', room: 'Hall B', teacher: 'Mr. Arun Kumar' },
    { time: '10:00 AM', subject: 'Mathematics', room: 'Hall A', teacher: 'Prof. Nair' },
    { time: '11:00 AM', subject: 'Chemistry Lab', room: 'Lab 1', teacher: 'Dr. Mehta' },
    { time: '12:30 PM', subject: 'English', room: 'Hall C', teacher: 'Mrs. Sen' },
    { time: '01:30 PM', subject: 'Computer Science', room: 'Lab 2', teacher: 'Mr. Khan' },
  ],
  'Tuesday': [
    { time: '09:00 AM', subject: 'Mathematics', room: 'Hall A', teacher: 'Prof. Nair' },
    { time: '10:00 AM', subject: 'English', room: 'Hall C', teacher: 'Mrs. Sen' },
    { time: '11:00 AM', subject: 'Physics', room: 'Hall B', teacher: 'Mr. Arun Kumar' },
    { time: '12:30 PM', subject: 'Computer Science', room: 'Lab 2', teacher: 'Mr. Khan' },
    { time: '01:30 PM', subject: 'Chemistry Lab', room: 'Lab 1', teacher: 'Dr. Mehta' },
  ],
  'Wednesday': [
    { time: '09:00 AM', subject: 'Chemistry Lab', room: 'Lab 1', teacher: 'Dr. Mehta' },
    { time: '10:00 AM', subject: 'Physics', room: 'Hall B', teacher: 'Mr. Arun Kumar' },
    { time: '11:00 AM', subject: 'Mathematics', room: 'Hall A', teacher: 'Prof. Nair' },
    { time: '12:30 PM', subject: 'English', room: 'Hall C', teacher: 'Mrs. Sen' },
    { time: '01:30 PM', subject: 'Computer Science', room: 'Lab 2', teacher: 'Mr. Khan' },
  ],
  'Thursday': [
    { time: '09:00 AM', subject: 'English', room: 'Hall C', teacher: 'Mrs. Sen' },
    { time: '10:00 AM', subject: 'Computer Science', room: 'Lab 2', teacher: 'Mr. Khan' },
    { time: '11:00 AM', subject: 'Chemistry Lab', room: 'Lab 1', teacher: 'Dr. Mehta' },
    { time: '12:30 PM', subject: 'Mathematics', room: 'Hall A', teacher: 'Prof. Nair' },
    { time: '01:30 PM', subject: 'Physics', room: 'Hall B', teacher: 'Mr. Arun Kumar' },
  ],
  'Friday': [
    { time: '09:00 AM', subject: 'Computer Science', room: 'Lab 2', teacher: 'Mr. Khan' },
    { time: '10:00 AM', subject: 'Mathematics', room: 'Hall A', teacher: 'Prof. Nair' },
    { time: '11:00 AM', subject: 'Physics', room: 'Hall B', teacher: 'Mr. Arun Kumar' },
    { time: '12:30 PM', subject: 'Chemistry Lab', room: 'Lab 1', teacher: 'Dr. Mehta' },
    { time: '01:30 PM', subject: 'English', room: 'Hall C', teacher: 'Mrs. Sen' },
  ],
}

export default function Timetable() {
  return (
    <PageWrapper>
      <div>
        <h1 className="text-2xl font-bold text-[#0F172A] tracking-tight">Academic Timetable</h1>
        <p className="text-sm font-medium text-[#64748B] mt-0.5">Weekly lecture schedule and class allocations.</p>
      </div>

      <div className="bg-white rounded-[20px] border border-[#E2E8F0] p-6 shadow-sm overflow-hidden space-y-6">
        <h2 className="text-sm font-bold text-[#0F172A] flex items-center gap-2">
          <Calendar size={16} className="text-[#64748B]" />
          Weekly Class Calendar Schedule (Grade 10A / Faculty)
        </h2>

        <div className="space-y-6">
          {days.map(day => (
            <div key={day} className="space-y-3">
              <h3 className="text-xs font-bold text-[#22C55E] uppercase tracking-wider">{day}</h3>
              <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                {timetable[day].map((period, i) => (
                  <div key={i} className="p-4 bg-slate-50/50 border border-[#E2E8F0] rounded-xl flex flex-col justify-between h-28 hover:bg-slate-50 transition-colors">
                    <div>
                      <div className="flex items-center gap-1 text-[9px] text-[#64748B] font-semibold uppercase">
                        <Clock size={10} />
                        {period.time}
                      </div>
                      <h4 className="text-xs font-bold text-[#0F172A] mt-1.5">{period.subject}</h4>
                    </div>
                    <div className="flex items-center justify-between mt-auto">
                      <span className="text-[10px] font-bold text-[#64748B] flex items-center gap-0.5">
                        <MapPin size={10} />
                        {period.room}
                      </span>
                      <span className="text-[9px] text-[#22C55E] font-bold">{period.teacher.split(' ')[1]}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </PageWrapper>
  )
}
