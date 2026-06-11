import React, { useState } from 'react'
import { MessageSquare, Send, User, CheckCheck } from 'lucide-react'
import PageWrapper from '../components/PageWrapper'
import { cn } from '../lib/utils'

const contacts = [
  { id: 1, name: 'Mr. Arun Kumar', role: 'Physics Teacher', avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=150', lastMsg: 'Yes, Pavithra completed the physics assignment.' },
  { id: 2, name: 'Dr. Mehta', role: 'Chemistry Teacher', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=150', lastMsg: 'Please remind her to bring the lab manual.' },
  { id: 3, name: 'Principal Sharma', role: 'School Principal', avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=150', lastMsg: 'The annual day plan is finalized.' },
]

export default function Communication() {
  const [activeContact, setActiveContact] = useState(contacts[0])
  const [messages, setMessages] = useState([
    { id: 1, sender: 'teacher', text: 'Hello Parthiban. I wanted to update you on Pavithra\'s physics lab performance. She has done outstandingly well in thermodynamics!', time: '10:30 AM' },
    { id: 2, sender: 'parent', text: 'Thank you Mr. Arun for the feedback! She does enjoy your lectures at home.', time: '10:32 AM' },
    { id: 3, sender: 'teacher', text: 'Great to hear! Yes, Pavithra completed the physics assignment.', time: '10:35 AM' },
  ])
  const [input, setInput] = useState('')

  const handleSendMessage = (e) => {
    e.preventDefault()
    if (!input.trim()) return

    const newMsg = {
      id: Date.now(),
      sender: 'parent',
      text: input,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    }

    setMessages([...messages, newMsg])
    setInput('')

    // Simulation response
    setTimeout(() => {
      setMessages(prev => [...prev, {
        id: Date.now() + 1,
        sender: 'teacher',
        text: `Got your message regarding "${input}". I will look into it and revert. Thanks!`,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      }])
    }, 1200)
  }

  return (
    <PageWrapper>
      <div>
        <h1 className="text-2xl font-bold text-[#0F172A] tracking-tight">Communication Portal</h1>
        <p className="text-sm font-medium text-[#64748B] mt-0.5">Secure, direct communications channel with faculty and administration.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 items-start h-[550px]">
        {/* Contact list */}
        <div className="bg-white rounded-[20px] border border-[#E2E8F0] p-4 shadow-sm h-full flex flex-col justify-between overflow-hidden">
          <div className="space-y-4">
            <h3 className="text-xs font-bold text-[#0F172A] uppercase tracking-wider px-2">Contacts</h3>
            <div className="space-y-1 overflow-y-auto">
              {contacts.map(con => (
                <button
                  key={con.id}
                  onClick={() => {
                    setActiveContact(con)
                    // Reset mock messages on contact switch
                    setMessages([
                      { id: 1, sender: 'teacher', text: `Hello, this is ${con.name}. How can I assist you today?`, time: '09:00 AM' }
                    ])
                  }}
                  className={cn(
                    "w-full flex items-start gap-3 p-2.5 rounded-xl text-left transition-all",
                    activeContact.id === con.id ? "bg-[#F0FDF4] text-[#16A34A]" : "hover:bg-slate-50 text-[#64748B]"
                  )}
                >
                  <img src={con.avatar} alt={con.name} className="w-8 h-8 rounded-full object-cover border border-[#E2E8F0]" />
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-[#0F172A] leading-tight truncate">{con.name}</p>
                    <p className="text-[9px] text-[#64748B] font-semibold uppercase tracking-wider mt-0.5">{con.role}</p>
                    <p className="text-[10px] text-[#64748B] mt-1.5 truncate leading-tight">{con.lastMsg}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Message pane */}
        <div className="lg:col-span-3 bg-white rounded-[20px] border border-[#E2E8F0] shadow-sm flex flex-col h-full justify-between overflow-hidden">
          {/* Header */}
          <div className="p-4 border-b border-[#E2E8F0] flex items-center gap-3">
            <img src={activeContact.avatar} alt={activeContact.name} className="w-8 h-8 rounded-full object-cover" />
            <div>
              <h3 className="text-xs font-bold text-[#0F172A]">{activeContact.name}</h3>
              <p className="text-[9px] text-[#64748B] font-bold uppercase tracking-wider mt-0.5">{activeContact.role} • Active Now</p>
            </div>
          </div>

          {/* Messages list */}
          <div className="flex-1 p-6 space-y-4 overflow-y-auto bg-slate-50/20">
            {messages.map(m => (
              <div
                key={m.id}
                className={cn(
                  "flex items-start gap-3 max-w-[75%]",
                  m.sender === 'parent' ? 'ml-auto flex-row-reverse' : ''
                )}
              >
                <div className="min-w-0">
                  <div className={cn(
                    "p-3 rounded-2xl text-xs font-semibold leading-relaxed shadow-sm",
                    m.sender === 'parent' ? 'bg-[#22C55E] text-white rounded-tr-none' : 'bg-white border border-[#E2E8F0] text-[#0F172A] rounded-tl-none'
                  )}>
                    {m.text}
                  </div>
                  <div className={cn("flex items-center gap-1 mt-1 text-[9px] text-[#94A3B8]", m.sender === 'parent' ? 'justify-end' : '')}>
                    <span>{m.time}</span>
                    {m.sender === 'parent' && <CheckCheck size={12} className="text-[#22C55E]" />}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Send Input form */}
          <form onSubmit={handleSendMessage} className="p-4 border-t border-[#E2E8F0] flex gap-2">
            <input
              type="text"
              value={input}
              onChange={e => setInput(e.target.value)}
              placeholder={`Send message to ${activeContact.name}...`}
              className="flex-1 h-11 px-4 bg-slate-50 border border-[#E2E8F0] rounded-xl text-xs font-semibold outline-none focus:border-[#22C55E] transition"
            />
            <button
              type="submit"
              className="w-11 h-11 bg-[#22C55E] hover:bg-[#16A34A] text-white rounded-xl flex items-center justify-center transition shadow-[0_2px_4px_rgba(34,197,94,0.1)]"
            >
              <Send size={15} />
            </button>
          </form>
        </div>
      </div>
    </PageWrapper>
  )
}
