import React from 'react'
import { motion } from 'framer-motion'
import { MapPin, Phone, ShieldCheck, Clock, Bus, Navigation } from 'lucide-react'
import PageWrapper from '../components/PageWrapper'
import { buses, studentTimeline } from '../data/mockData'

export default function Transport() {
  return (
    <PageWrapper>
      <div>
        <h1 className="text-2xl font-extrabold text-slate-800 dark:text-white">Transportation Tracking</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">Real-time GPS status and logs of the school transit system</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Columns - Live status & Buses */}
        <div className="lg:col-span-2 space-y-6">
          {/* Live Map Mock */}
          <div className="relative bg-slate-900 rounded-3xl h-96 overflow-hidden border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-end p-6">
            {/* Grid pattern mock map */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-30" />
            
            {/* Mock roads */}
            <div className="absolute top-1/3 left-0 right-0 h-4 bg-slate-800 rotate-1" />
            <div className="absolute top-0 bottom-0 left-1/2 w-4 bg-slate-800 -rotate-2" />
            
            {/* Bus GPS pin */}
            <motion.div
              animate={{ 
                x: [0, 20, -10, 0],
                y: [0, -15, 10, 0]
              }}
              transition={{ repeat: Infinity, duration: 8, ease: "linear" }}
              className="absolute top-1/2 left-[48%] -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-1 z-10"
            >
              <div className="bg-indigo-600 text-white p-2.5 rounded-full shadow-lg border-2 border-white dark:border-slate-900 flex items-center justify-center animate-bounce">
                <Navigation size={18} className="rotate-45" />
              </div>
              <span className="bg-slate-950/90 text-white text-[10px] font-extrabold px-2 py-0.5 rounded shadow whitespace-nowrap border border-slate-800">Bus 12 - LIVE</span>
            </motion.div>

            {/* School location pin */}
            <div className="absolute top-12 left-1/4 flex flex-col items-center gap-1">
              <div className="bg-emerald-500 text-white p-2 rounded-full shadow-lg border border-white dark:border-slate-900">
                <MapPin size={16} />
              </div>
              <span className="bg-slate-950/90 text-white text-[9px] font-bold px-1.5 py-0.5 rounded whitespace-nowrap">School Gate</span>
            </div>

            {/* Map Controls */}
            <div className="absolute top-4 right-4 bg-slate-950/80 border border-slate-800 rounded-xl p-2 flex flex-col gap-1.5 backdrop-blur-md">
              <button className="w-8 h-8 rounded-lg bg-white/10 hover:bg-white/20 text-white flex items-center justify-center font-bold text-sm">+</button>
              <button className="w-8 h-8 rounded-lg bg-white/10 hover:bg-white/20 text-white flex items-center justify-center font-bold text-sm">-</button>
            </div>

            {/* Floating Live Card */}
            <div className="relative z-10 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md rounded-2xl p-4 shadow-xl border border-slate-200/50 dark:border-slate-800/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 w-full">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-indigo-50 dark:bg-indigo-500/10 rounded-xl">
                  <Bus size={22} className="text-indigo-600 dark:text-indigo-400" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-800 dark:text-white text-sm">Bus 12 - GPS Status</h3>
                  <p className="text-xs text-slate-500">Route A - North Sector</p>
                </div>
              </div>
              
              <div className="flex items-center gap-6 self-stretch justify-between sm:self-auto">
                <div>
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-wider">ETA</p>
                  <p className="font-extrabold text-indigo-600 text-sm">12 mins</p>
                </div>
                <div>
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-wider">Speed</p>
                  <p className="font-extrabold text-slate-800 dark:text-white text-sm">42 km/h</p>
                </div>
                <div className="px-3 py-1.5 bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 rounded-lg text-xs font-bold flex items-center gap-1">
                  <ShieldCheck size={12} /> ON ROUTE
                </div>
              </div>
            </div>
          </div>

          {/* Active Buses list */}
          <div className="space-y-4">
            <h2 className="text-base font-bold text-slate-700 dark:text-slate-300">Fleet Operations</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {buses.map((bus) => (
                <div key={bus.busNo} className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl p-5 shadow-sm hover:shadow-md transition-shadow">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-lg bg-indigo-50 dark:bg-indigo-500/10 flex items-center justify-center">
                        <Bus size={18} className="text-indigo-600 dark:text-indigo-400" />
                      </div>
                      <span className="font-bold text-slate-800 dark:text-white text-sm">{bus.busNo}</span>
                    </div>
                    <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 uppercase tracking-wide">
                      {bus.status}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-y-3 gap-x-4 mb-4 text-xs font-medium border-b border-slate-100 dark:border-slate-800/60 pb-4">
                    <div>
                      <p className="text-[10px] text-slate-400 uppercase tracking-wider">Driver</p>
                      <p className="text-slate-700 dark:text-slate-200 mt-0.5">{bus.driver}</p>
                    </div>
                    <div>
                      <p className="text-[10px] text-slate-400 uppercase tracking-wider">Students</p>
                      <p className="text-slate-700 dark:text-slate-200 mt-0.5">{bus.studentsCount} Active</p>
                    </div>
                    <div className="col-span-2">
                      <p className="text-[10px] text-slate-400 uppercase tracking-wider">Current Route</p>
                      <p className="text-slate-700 dark:text-slate-200 mt-0.5 truncate">{bus.route}</p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-xs">
                    <span className="flex items-center gap-1 text-slate-400"><Clock size={13} /> ETA: {bus.eta}</span>
                    <button className="flex items-center gap-1 text-indigo-600 hover:text-indigo-700 dark:text-indigo-400 dark:hover:text-indigo-300 font-bold">
                      <Phone size={13} /> Call Driver
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column - Timeline */}
        <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl p-6 shadow-sm flex flex-col gap-6">
          <div>
            <h2 className="font-bold text-slate-800 dark:text-white">Daily Transit Log</h2>
            <p className="text-xs text-slate-400 mt-0.5">Automated RFID scans for student boarding status</p>
          </div>

          <div className="relative border-l border-slate-100 dark:border-slate-800/60 pl-6 ml-3 space-y-6">
            {studentTimeline.map((step, idx) => (
              <div key={idx} className="relative">
                {/* Node badge */}
                <div className={`absolute -left-[35px] top-0.5 w-6 h-6 rounded-full flex items-center justify-center border-4 border-white dark:border-slate-900 text-[10px] ${
                  idx === 0 || idx === studentTimeline.length - 1 ? 'bg-indigo-600 text-white' : 'bg-slate-200 dark:bg-slate-800 text-slate-500'
                }`}>
                  <div className="w-1.5 h-1.5 rounded-full bg-current" />
                </div>
                <div>
                  <div className="flex justify-between items-start">
                    <p className="text-sm font-semibold text-slate-850 dark:text-slate-200 leading-none">{step.event}</p>
                    <span className="text-xs font-mono text-slate-400">{step.time}</span>
                  </div>
                  <p className="text-xs text-slate-500 mt-1 flex items-center gap-1"><MapPin size={10} /> {step.location}</p>
                  <span className="inline-block mt-2 text-[9px] font-black uppercase tracking-widest text-emerald-500 px-1.5 py-0.5 rounded bg-emerald-50 dark:bg-emerald-500/10">
                    {step.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </PageWrapper>
  )
}
