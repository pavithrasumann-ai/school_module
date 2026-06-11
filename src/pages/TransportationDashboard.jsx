import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { MapContainer, TileLayer, Marker, Popup, Polyline } from 'react-leaflet'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import {
  Bus, UserCheck, ShieldAlert, Clock, Play, AlertCircle,
  TrendingUp, MapPin, ChevronRight, Phone, Navigation, RotateCcw
} from 'lucide-react'
import PageWrapper from '../components/PageWrapper'
import { buses, students } from '../data/mockData'
import { cn } from '../lib/utils'

// Leaflet styles reset for marker
const customMarkerIcon = new L.DivIcon({
  html: `<div class="bg-[#84CC16] text-white p-2 rounded-full shadow-lg border-2 border-white flex items-center justify-center animate-bounce w-8 h-8">
           <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-navigation rotate-45"><polygon points="3 11 22 2 13 21 11 13 3 11"/></svg>
         </div>`,
  className: 'custom-div-icon',
  iconSize: [32, 32],
  iconAnchor: [16, 32]
})

const stopMarkerIcon = new L.DivIcon({
  html: `<div class="bg-emerald-500 text-white p-1.5 rounded-full shadow border-2 border-white flex items-center justify-center w-6 h-6">
           <div class="w-1.5 h-1.5 rounded-full bg-white"></div>
         </div>`,
  className: 'custom-stop-icon',
  iconSize: [24, 24],
  iconAnchor: [12, 12]
})

const MAP_CENTER = [13.0827, 80.2707] // Chennai
const ROUTE_COORDS = [
  [13.0827, 80.2707],
  [13.0855, 80.2735],
  [13.0890, 80.2780],
  [13.0925, 80.2825],
]

const WORKFLOW_STEPS = [
  { id: 0, label: 'Student scans RFID/QR', desc: 'RFID check-in card scanned at stop' },
  { id: 1, label: 'Boarding recorded', desc: 'Database updated instantly' },
  { id: 2, label: 'Parent notified', desc: 'Push notification sent to guardian' },
  { id: 3, label: 'Driver dashboard updated', desc: 'Cockpit headcount synced' },
  { id: 4, label: 'Admin command dashboard updated', desc: 'Central tracking command synchronized' },
  { id: 5, label: 'Bus reaches school', desc: 'Geofence warning triggered at school main gate' },
  { id: 6, label: 'Parents notified', desc: 'Arrival confirmation SMS dispatched' },
  { id: 7, label: 'Classroom attendance marked', desc: 'Auto-present checklist sync' },
  { id: 8, label: 'School exit recorded', desc: 'Afternoon bell exit check' },
  { id: 9, label: 'Return trip initiated', desc: 'Evening RFID scans logged' },
  { id: 10, label: 'Student dropped safely', desc: 'Dropped off check at destination geofence' },
  { id: 11, label: 'Parent notified', desc: 'Safety log closure notification dispatched' },
]

export default function TransportationDashboard() {
  const [activeStep, setActiveStep] = useState(0)
  const [busFilter, setBusFilter] = useState('Bus 12')
  
  // Boarding simulation stats
  const [boardedCount, setBoardedCount] = useState(18)
  const [pendingCount, setPendingCount] = useState(2)
  const [droppedCount, setDroppedCount] = useState(0)

  const handleNextStep = () => {
    if (activeStep < WORKFLOW_STEPS.length - 1) {
      const next = activeStep + 1
      setActiveStep(next)
      
      // Update simulator counts dynamically
      if (next === 1) {
        setBoardedCount(prev => prev + 1)
        setPendingCount(prev => prev - 1)
      } else if (next === 10) {
        setBoardedCount(prev => prev - 1)
        setDroppedCount(prev => prev + 1)
      }
    }
  }

  const handleResetWorkflow = () => {
    setActiveStep(0)
    setBoardedCount(18)
    setPendingCount(2)
    setDroppedCount(0)
  }

  const activeBus = buses.find(b => b.busNo === busFilter) || buses[0]

  return (
    <PageWrapper>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-800 dark:text-white">Transportation Command</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">Manage school bus fleet operations and track real-time telemetry</p>
        </div>
      </div>

      {/* Fleet KPI Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {buses.map((bus) => (
          <button
            key={bus.busNo}
            onClick={() => setBusFilter(bus.busNo)}
            className={cn(
              'p-5 rounded-2xl border text-left transition-all flex flex-col justify-between h-32',
              busFilter === bus.busNo
                ? 'bg-[#84CC16] text-white border-transparent shadow-lg shadow-[#DDF7C8] dark:shadow-none'
                : 'bg-white dark:bg-slate-900 border-slate-100 dark:border-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-50'
            )}
          >
            <div className="flex items-center justify-between w-full">
              <span className="font-extrabold text-sm">{bus.busNo}</span>
              <div className={cn('p-1.5 rounded-lg text-xs font-bold uppercase', busFilter === bus.busNo ? 'bg-white/20' : 'bg-slate-50 dark:bg-slate-800')}>
                {bus.status}
              </div>
            </div>
            <div>
              <p className="text-xl font-black">{bus.studentsCount} Students</p>
              <p className={cn('text-[10px] mt-1 font-semibold', busFilter === bus.busNo ? 'text-indigo-200' : 'text-slate-400')}>
                Driver: {bus.driver} · Route A
              </p>
            </div>
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        {/* Map Panel (2/3) */}
        <div className="xl:col-span-2 space-y-6">
          <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl p-5 shadow-sm space-y-4">
            <div className="flex justify-between items-center flex-wrap gap-2">
              <h2 className="font-extrabold text-slate-850 dark:text-white text-base">Live GIS Fleet Telemetry</h2>
              <span className="text-xs font-bold text-slate-400">ETA: {activeBus.eta} | Route: {activeBus.route}</span>
            </div>

            {/* Leaflet Map container */}
            <div className="h-[400px] w-full rounded-2xl overflow-hidden border border-slate-100 dark:border-slate-800 relative z-10">
              <MapContainer center={MAP_CENTER} zoom={14} style={{ height: '100%', width: '100%' }}>
                <TileLayer
                  url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                  attribution='&copy; <a href="https://osm.org/copyright">OpenStreetMap</a> contributors'
                />
                
                {/* Route line */}
                <Polyline positions={ROUTE_COORDS} color="#84CC16" weight={5} opacity={0.7} />
                
                {/* Bus marker */}
                <Marker position={ROUTE_COORDS[1]} icon={customMarkerIcon}>
                  <Popup>
                    <div className="text-xs font-sans">
                      <p className="font-bold">{activeBus.busNo} Status</p>
                      <p className="mt-0.5">Driver: {activeBus.driver}</p>
                    </div>
                  </Popup>
                </Marker>

                {/* Stops markers */}
                {ROUTE_COORDS.map((stop, idx) => (
                  <Marker key={idx} position={stop} icon={stopMarkerIcon}>
                    <Popup>
                      <span className="text-xs font-bold font-sans">Stop #{idx + 1}</span>
                    </Popup>
                  </Marker>
                ))}
              </MapContainer>
            </div>
          </div>

          {/* Boarding Dashboard */}
          <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl p-6 shadow-sm space-y-6">
            <h2 className="font-bold text-slate-800 dark:text-white text-base">Boarding Headcount Dashboard</h2>
            <div className="grid grid-cols-3 gap-4 text-center">
              <div className="p-4 bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-100 dark:border-emerald-800 rounded-2xl">
                <p className="text-2xl font-black text-emerald-600 leading-none">{boardedCount}</p>
                <p className="text-[10px] font-bold text-slate-500 mt-2 uppercase tracking-wide">Boarded</p>
              </div>
              <div className="p-4 bg-amber-50 dark:bg-amber-500/10 border border-amber-100 dark:border-amber-800 rounded-2xl">
                <p className="text-2xl font-black text-amber-600 leading-none">{pendingCount}</p>
                <p className="text-[10px] font-bold text-slate-500 mt-2 uppercase tracking-wide">Pending</p>
              </div>
              <div className="p-4 bg-indigo-50 dark:bg-indigo-500/10 border border-indigo-100 dark:border-indigo-800 rounded-2xl">
                <p className="text-2xl font-black text-indigo-600 leading-none">{droppedCount}</p>
                <p className="text-[10px] font-bold text-slate-500 mt-2 uppercase tracking-wide">Dropped</p>
              </div>
            </div>

            <div className="space-y-2 text-xs">
              <p className="font-black text-slate-400 uppercase tracking-widest text-[9px] mb-2">Student Roster Statuses</p>
              {students.map(s => (
                <div key={s.id} className="flex justify-between items-center p-3 bg-slate-50/50 dark:bg-slate-800/10 rounded-xl border border-slate-100 dark:border-slate-800/50">
                  <span className="font-bold text-slate-700 dark:text-slate-350">{s.name}</span>
                  <span className="px-2 py-0.5 rounded bg-emerald-15/10 text-emerald-600 font-extrabold text-[10px]">
                    BOARDED
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Workflow Simulator Panel (1/3) */}
        <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl p-6 shadow-sm flex flex-col gap-6">
          <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-4">
            <div>
              <h2 className="font-extrabold text-slate-800 dark:text-white text-base">RFID Workflow Sim</h2>
              <p className="text-[10px] text-slate-400 mt-0.5 uppercase tracking-wider">Morning & Evening checkups</p>
            </div>
            <button onClick={handleResetWorkflow} className="p-2 bg-slate-50 hover:bg-slate-100 dark:bg-slate-850 dark:hover:bg-slate-800 rounded-xl text-slate-400" title="Reset Simulation">
              <RotateCcw size={16} />
            </button>
          </div>

          <div className="relative border-l border-slate-150 dark:border-slate-800/60 pl-5 ml-2 space-y-4 flex-1 text-xs">
            {WORKFLOW_STEPS.map((w) => (
              <div key={w.id} className="relative">
                <div className={cn(
                  'absolute -left-[27px] top-0.5 w-3.5 h-3.5 rounded-full border-2 border-white dark:border-slate-900 transition-colors',
                  activeStep === w.id ? 'bg-[#84CC16] animate-ping' :
                  activeStep > w.id ? 'bg-[#84CC16]' : 'bg-slate-200 dark:bg-slate-800'
                )} />
                <div className="absolute -left-[27px] top-0.5 w-3.5 h-3.5 rounded-full border-2 border-white dark:border-slate-900 bg-current transition-colors" style={{ color: activeStep >= w.id ? '#84CC16' : '#cbd5e1' }} />
                <div>
                  <p className={cn('font-bold leading-none', activeStep === w.id ? 'text-[#84CC16]' : 'text-slate-700 dark:text-slate-300')}>
                    {w.label}
                  </p>
                  <p className="text-[10px] text-slate-400 mt-1">{w.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <button
            onClick={handleNextStep}
            disabled={activeStep === WORKFLOW_STEPS.length - 1}
            className="w-full h-11 bg-[#84CC16] hover:bg-[#65A30D] disabled:opacity-40 disabled:cursor-not-allowed text-white rounded-xl font-bold flex items-center justify-center gap-1.5 transition"
          >
            <Play size={14} /> Simulate Next Step
          </button>
        </div>
      </div>
    </PageWrapper>
  )
}
