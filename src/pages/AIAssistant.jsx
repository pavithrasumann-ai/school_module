import React, { useState } from 'react'
import { Sparkles, Send, Bot, User, HelpCircle, FileText, Plus, BookOpen, AlertTriangle } from 'lucide-react'
import PageWrapper from '../components/PageWrapper'
import { useApp } from '../context/AppContext'

// Mock Data
const studentSuggestions = [
  'Help me revise Physics Laws of Motion',
  'Generate 5 algebra practice questions',
  'How do I improve my Chemistry score?',
]

export default function AIAssistant() {
  const { userRole } = useApp()

  // Chatbot states
  const [messages, setMessages] = useState([
    { role: 'assistant', text: 'Hello! I am your SmartSchool AI Assistant. How can I help you today?' }
  ])
  const [input, setInput] = useState('')

  // Teacher generator states
  const [activeGenTab, setActiveGenTab] = useState('quiz')
  const [topic, setTopic] = useState('')
  const [diff, setDiff] = useState('Medium')
  const [output, setOutput] = useState('')

  const handleSendChat = (e) => {
    e.preventDefault()
    if (!input.trim()) return

    const newMsgs = [...messages, { role: 'user', text: input }]
    setMessages(newMsgs)
    setInput('')

    setTimeout(() => {
      setMessages([...newMsgs, {
        role: 'assistant',
        text: `Here is what I suggest for "${input}": Practice the key equations twice daily and review the recommended modules in your Progress tab.`
      }])
    }, 1000)
  }

  const handleSuggestionClick = (sug) => {
    const newMsgs = [...messages, { role: 'user', text: sug }]
    setMessages(newMsgs)
    setTimeout(() => {
      setMessages([...newMsgs, {
        role: 'assistant',
        text: `Regarding "${sug}": I recommend focusing on section 3.4 in your textbook. I have generated a micro-learning plan for you in the Progress center.`
      }])
    }, 1000)
  }

  const handleGenerateQuestions = (e) => {
    e.preventDefault()
    if (!topic) return
    setOutput(`Generated 5 ${diff} Questions on "${topic}":\n\n1. Define the fundamental principles of ${topic}.\n2. Explain how ${topic} applies to daily physical systems.\n3. Solve for the acceleration parameters of ${topic} under normal force.\n4. Draft a diagram representing the vectors in ${topic}.\n5. Contrast classical models with modern models of ${topic}.`)
  }

  const handleGenerateLessonPlan = (e) => {
    e.preventDefault()
    if (!topic) return
    setOutput(`AI Lesson Plan for "${topic}" (${diff}):\n\n- Objectives: Understand core principles of ${topic}.\n- Duration: 45 Minutes.\n- Introduction (10m): Video demonstration of ${topic}.\n- Core Concept (20m): Explain equations & laws.\n- Student Practice (10m): Micro-quiz & worksheet.\n- Wrap-up (5m): Q&A and next steps.`)
  }

  // 1. Render Student / Parent chat assistant
  const renderStudentView = () => (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 items-start">
      {/* Suggestions panel */}
      <div className="bg-white rounded-[20px] border border-[#E2E8F0] p-6 shadow-sm space-y-4">
        <h3 className="text-xs font-bold text-[#0F172A] uppercase tracking-wider flex items-center gap-1.5">
          <HelpCircle size={14} className="text-[#22C55E]" />
          Suggested prompts
        </h3>
        <div className="space-y-2">
          {studentSuggestions.map((sug, idx) => (
            <button
              key={idx}
              onClick={() => handleSuggestionClick(sug)}
              className="w-full text-left p-3 border border-[#E2E8F0] rounded-xl text-xs font-semibold text-[#64748B] hover:border-[#22C55E] hover:text-[#0F172A] hover:bg-slate-50 transition-all leading-normal"
            >
              {sug}
            </button>
          ))}
        </div>
      </div>

      {/* Chat interface */}
      <div className="lg:col-span-3 bg-white rounded-[20px] border border-[#E2E8F0] shadow-sm flex flex-col h-[520px] justify-between overflow-hidden">
        {/* Chat header */}
        <div className="p-4 border-b border-[#E2E8F0] flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-green-50 border border-green-150 text-[#16A34A] flex items-center justify-center">
            <Bot size={16} />
          </div>
          <div>
            <h3 className="text-xs font-bold text-[#0F172A]">AI Study Coach</h3>
            <p className="text-[9px] text-[#64748B] font-semibold mt-0.5">Online • Powered by SmartSchool LLM</p>
          </div>
        </div>

        {/* Chat messages */}
        <div className="flex-1 p-6 space-y-4 overflow-y-auto bg-slate-50/20">
          {messages.map((m, idx) => (
            <div
              key={idx}
              className={cn(
                "flex items-start gap-3 max-w-[80%]",
                m.role === 'user' ? 'ml-auto flex-row-reverse' : ''
              )}
            >
              <div className={cn(
                "w-7 h-7 rounded-full flex items-center justify-center shrink-0 text-xs font-bold",
                m.role === 'user' ? 'bg-[#22C55E] text-white' : 'bg-slate-100 text-[#64748B] border border-[#E2E8F0]'
              )}>
                {m.role === 'user' ? <User size={13} /> : <Bot size={13} />}
              </div>
              <div className={cn(
                "p-3 rounded-2xl text-xs font-semibold leading-relaxed shadow-sm",
                m.role === 'user' ? 'bg-[#22C55E] text-white rounded-tr-none' : 'bg-white border border-[#E2E8F0] text-[#0F172A] rounded-tl-none'
              )}>
                {m.text}
              </div>
            </div>
          ))}
        </div>

        {/* Chat form input */}
        <form onSubmit={handleSendChat} className="p-4 border-t border-[#E2E8F0] flex gap-2">
          <input
            type="text"
            value={input}
            onChange={e => setInput(e.target.value)}
            placeholder="Type your study question here..."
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
  )

  // 2. Render Teacher view
  const renderTeacherView = () => (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
      {/* Configuration column */}
      <div className="bg-white rounded-[20px] border border-[#E2E8F0] p-6 shadow-sm space-y-4">
        <div className="flex border-b border-[#E2E8F0] pb-px mb-2">
          <button
            onClick={() => { setActiveGenTab('quiz'); setOutput('') }}
            className={cn('flex-1 pb-3 text-xs font-bold border-b-2 transition-all', activeGenTab === 'quiz' ? 'border-[#22C55E] text-[#16A34A]' : 'border-transparent text-[#64748B]')}
          >
            Quiz Generator
          </button>
          <button
            onClick={() => { setActiveGenTab('lesson'); setOutput('') }}
            className={cn('flex-1 pb-3 text-xs font-bold border-b-2 transition-all', activeGenTab === 'lesson' ? 'border-[#22C55E] text-[#16A34A]' : 'border-transparent text-[#64748B]')}
          >
            Lesson Planer
          </button>
        </div>

        <form onSubmit={activeGenTab === 'quiz' ? handleGenerateQuestions : handleGenerateLessonPlan} className="space-y-4">
          <div className="space-y-1">
            <label className="text-[10px] font-bold text-[#64748B] uppercase tracking-wider">Topic / Chapter name</label>
            <input
              type="text" required value={topic} onChange={e => setTopic(e.target.value)}
              placeholder="e.g. Newton Laws of Motion"
              className="w-full h-11 bg-slate-55 bg-slate-50 border border-[#E2E8F0] rounded-xl px-4 text-xs font-semibold outline-none focus:border-[#22C55E] transition"
            />
          </div>

          <div className="space-y-1">
            <label className="text-[10px] font-bold text-[#64748B] uppercase tracking-wider">Target Level</label>
            <div className="flex gap-2">
              {['Easy', 'Medium', 'Hard'].map(d => (
                <button
                  key={d} type="button" onClick={() => setDiff(d)}
                  className={cn(
                    'flex-1 py-2 rounded-xl text-xs font-bold border transition-all',
                    diff === d
                      ? 'border-[#22C55E] bg-[#F0FDF4] text-[#16A34A]'
                      : 'border-[#E2E8F0] text-[#64748B] bg-transparent'
                  )}
                >
                  {d}
                </button>
              ))}
            </div>
          </div>

          <button type="submit" className="w-full h-11 bg-[#22C55E] hover:bg-[#16A34A] text-white rounded-xl font-bold flex items-center justify-center gap-1.5 transition text-xs">
            <Sparkles size={14} /> {activeGenTab === 'quiz' ? 'Generate Questions' : 'Generate Lesson Plan'}
          </button>
        </form>
      </div>

      {/* Generated output */}
      <div className="lg:col-span-2 bg-white rounded-[20px] border border-[#E2E8F0] p-6 shadow-sm min-h-[400px] flex flex-col">
        <h3 className="font-bold text-[#0F172A] text-sm mb-4 border-b border-slate-100 pb-3">AI Copilot Output</h3>
        {output ? (
          <div className="flex-1 bg-slate-50 border border-[#E2E8F0] rounded-2xl p-5 text-xs font-mono text-[#0F172A] whitespace-pre-line leading-relaxed">
            {output}
          </div>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center text-center text-[#64748B] p-6">
            <Sparkles size={24} className="text-[#8B5CF6] mb-2" />
            <p className="text-xs font-bold">Configure options and generate to see results.</p>
          </div>
        )}
      </div>
    </div>
  )

  // 3. Render Admin/Principal view
  const renderAdminView = () => (
    <div className="space-y-6">
      {/* Predictive Risk Model */}
      <div className="bg-white rounded-[20px] border border-[#E2E8F0] p-6 shadow-sm">
        <h3 className="font-bold text-[#0F172A] text-sm mb-4 flex items-center gap-2">
          <Bot size={16} className="text-[#8B5CF6]" />
          SmartSchool AI Predictive Insights & Risks Model
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-4 border border-[#E2E8F0] bg-slate-50/50 rounded-xl space-y-2">
            <div className="flex items-center justify-between text-xs font-bold">
              <span className="text-[#64748B]">Enrollment Prediction</span>
              <span className="text-[#22C55E]">+4.5% Next Term</span>
            </div>
            <p className="text-[10px] font-semibold text-[#64748B]">Forecast model shows positive trend due to new bus routes.</p>
          </div>

          <div className="p-4 border border-[#E2E8F0] bg-slate-50/50 rounded-xl space-y-2">
            <div className="flex items-center justify-between text-xs font-bold">
              <span className="text-[#64748B]">Critical Attendance Dropouts</span>
              <span className="text-[#EF4444] font-extrabold">4 Students at Risk</span>
            </div>
            <p className="text-[10px] font-semibold text-[#64748B]">Identified 4 student profiles with continuous absence anomalies.</p>
          </div>

          <div className="p-4 border border-[#E2E8F0] bg-slate-50/50 rounded-xl space-y-2">
            <div className="flex items-center justify-between text-xs font-bold">
              <span className="text-[#64748B]">Internal Exam Passing Pass%</span>
              <span className="text-[#3B82F6]">91.2% predicted pass rate</span>
            </div>
            <p className="text-[10px] font-semibold text-[#64748B]">Curriculum progression models indicate optimal grade levels.</p>
          </div>
        </div>
      </div>
    </div>
  )

  return (
    <PageWrapper>
      <div>
        <h1 className="text-2xl font-bold text-[#0F172A] tracking-tight">AI Assistant & Copilot</h1>
        <p className="text-sm font-medium text-[#64748B] mt-0.5">
          {userRole === 'teacher' ? 'AI generated lesson planning and micro quizzes.' : userRole === 'admin' || userRole === 'principal' ? 'Predictive analytics, operational forecast, and risk identification.' : 'Your personal study coach for recommendations and analytics.'}
        </p>
      </div>

      {userRole === 'student' || userRole === 'parent' ? renderStudentView() : null}
      {userRole === 'teacher' ? renderTeacherView() : null}
      {userRole === 'admin' || userRole === 'principal' ? renderAdminView() : null}
    </PageWrapper>
  )
}
