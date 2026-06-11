import React from 'react'
import { CreditCard, DollarSign, Download, CheckCircle2, AlertTriangle, FileText, Send, User } from 'lucide-react'
import PageWrapper from '../components/PageWrapper'
import { useApp } from '../context/AppContext'

const parentInvoices = [
  { id: 'INV-9021', type: 'Tuition Fee (Term 1)', amount: '$850.00', status: 'Paid', date: '10 May 2026', method: 'Stripe Pay' },
  { id: 'INV-9054', type: 'Bus Transportation (May)', amount: '$150.00', status: 'Paid', date: '04 May 2026', method: 'Google Pay' },
  { id: 'INV-9076', type: 'Science Lab Deposit', amount: '$200.00', status: 'Paid', date: '28 Apr 2026', method: 'Stripe Pay' },
]

const adminLedger = [
  { student: 'Pavithra S', id: 'S002', type: 'Tuition Fee', amount: '$850.00', status: 'Paid', date: '10 May', method: 'Stripe' },
  { student: 'Sudharsanan P.', id: 'S001', type: 'Tuition Fee', amount: '$850.00', status: 'Pending', date: 'Awaiting', method: 'None' },
  { student: 'Arun Kumar', id: 'S003', type: 'Tuition Fee', amount: '$850.00', status: 'Paid', date: '08 May', method: 'Netbanking' },
  { student: 'Jane Cooper', id: 'S004', type: 'Tuition Fee', amount: '$850.00', status: 'Paid', date: '12 May', method: 'Card' },
]

export default function FeeManagement() {
  const { userRole } = useApp()

  const handleDownloadReceipt = (id) => {
    alert(`Downloading PDF Invoice receipt for ${id}...`)
  }

  // 1. Render Parent view
  const renderParentView = () => (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
      {/* Invoices list */}
      <div className="lg:col-span-2 bg-white rounded-[20px] border border-[#E2E8F0] p-6 shadow-sm space-y-4">
        <h3 className="text-sm font-bold text-[#0F172A] flex items-center gap-1.5">
          <FileText size={16} className="text-[#64748B]" />
          Invoice & Payment History
        </h3>
        <div className="space-y-3">
          {parentInvoices.map(inv => (
            <div key={inv.id} className="p-4 border border-[#E2E8F0] rounded-xl bg-slate-50/50 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-xs font-bold text-[#0F172A]">{inv.type}</p>
                <p className="text-[10px] text-[#64748B] font-semibold mt-1 uppercase tracking-wide">
                  ID: {inv.id} • Method: {inv.method}
                </p>
              </div>
              <div className="flex items-center justify-between sm:justify-start gap-4">
                <span className="text-xs font-bold text-[#0F172A]">{inv.amount}</span>
                <span className="px-2 py-0.5 rounded-full text-[10px] bg-green-50 border border-green-150 text-[#16A34A] font-bold">
                  {inv.status}
                </span>
                <button
                  onClick={() => handleDownloadReceipt(inv.id)}
                  className="p-1.5 bg-white border border-[#E2E8F0] hover:border-[#CBD5E1] rounded-lg text-slate-400 hover:text-slate-600 transition"
                  title="Download Receipt"
                >
                  <Download size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Payment Information Card */}
      <div className="bg-white rounded-[20px] border border-[#E2E8F0] p-6 shadow-sm space-y-4 text-center">
        <div className="w-12 h-12 rounded-full bg-green-50 text-[#16A34A] flex items-center justify-center mx-auto border border-green-100">
          <CheckCircle2 size={20} />
        </div>
        <div>
          <h3 className="text-xs font-bold text-[#0F172A]">All Dues Settled</h3>
          <p className="text-[10px] text-[#64748B] mt-1">No pending payments found for Term 1 academic cycle.</p>
        </div>
        <div className="p-4 bg-slate-50 border border-[#E2E8F0] rounded-xl text-left text-[10px] font-semibold text-[#64748B] space-y-1">
          <p><span className="font-bold text-[#0F172A]">Term:</span> Academic Cycle 2026-27</p>
          <p><span className="font-bold text-[#0F172A]">Last Bill:</span> Tuition Fee ($850.00)</p>
          <p><span className="font-bold text-[#0F172A]">Paid Date:</span> 10 May 2026</p>
        </div>
      </div>
    </div>
  )

  // 2. Render Admin view
  const renderAdminView = () => (
    <div className="space-y-6">
      {/* Metrics Row */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { label: 'Total Collection', value: '$240,500', note: 'Term 1 Tuition Cycle', color: 'text-indigo-650 bg-indigo-50 border-indigo-150' },
          { label: 'Total Outstanding', value: '$18,200', note: '12 Students pending', color: 'text-[#EF4444] bg-red-50 border-red-200' },
          { label: 'Collection Rate', value: '92.9%', note: '+1.4% from yesterday', color: 'text-[#16A34A] bg-green-50 border-green-150' },
          { label: 'Invoices Issued', value: '1,842 Bills', note: 'Auto-recurring enabled', color: 'text-[#3B82F6] bg-blue-50 border-blue-100' },
        ].map(card => (
          <div key={card.label} className="bg-white rounded-[20px] border border-[#E2E8F0] p-5 shadow-sm">
            <p className="text-2xl font-bold text-[#0F172A]">{card.value}</p>
            <p className="text-[10px] font-bold text-[#64748B] uppercase tracking-wider mt-1">{card.label}</p>
            <p className="text-[10px] font-semibold text-[#64748B] mt-3">{card.note}</p>
          </div>
        ))}
      </div>

      {/* Ledger Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        {/* Billing Table */}
        <div className="lg:col-span-2 bg-white rounded-[20px] border border-[#E2E8F0] shadow-sm overflow-hidden">
          <div className="p-4 border-b border-[#E2E8F0]">
            <h3 className="text-xs font-bold text-[#0F172A] uppercase tracking-wider">Payments Ledger</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs font-semibold">
              <thead>
                <tr className="border-b border-[#E2E8F0] bg-slate-50/50 text-[#64748B] uppercase tracking-wider">
                  <th className="p-3 pl-4">Student</th>
                  <th className="p-3">Bill Item</th>
                  <th className="p-3">Amount</th>
                  <th className="p-3">Method</th>
                  <th className="p-3">Status</th>
                  <th className="p-3 text-right pr-4">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-[#0F172A]">
                {adminLedger.map((led, idx) => (
                  <tr key={idx} className="hover:bg-slate-50/40">
                    <td className="p-3 pl-4">
                      <div className="flex items-center gap-2">
                        <div className="w-6 h-6 rounded-lg bg-green-50 flex items-center justify-center font-bold text-[#16A34A] text-[10px]">
                          {led.student.charAt(0)}
                        </div>
                        <span className="font-bold">{led.student}</span>
                      </div>
                    </td>
                    <td className="p-3 text-[#64748B]">{led.type}</td>
                    <td className="p-3 font-bold">{led.amount}</td>
                    <td className="p-3 text-[#64748B]">{led.method}</td>
                    <td className="p-3">
                      <span className={cn(
                        "px-2 py-0.5 rounded-full text-[9px] font-bold border",
                        led.status === 'Paid' ? 'bg-green-50 border-green-150 text-[#16A34A]' : 'bg-red-50 border-red-200 text-[#EF4444]'
                      )}>
                        {led.status}
                      </span>
                    </td>
                    <td className="p-3 text-right pr-4">
                      <button
                        onClick={() => handleDownloadReceipt(led.id || 'INV-00')}
                        className="p-1 border border-[#E2E8F0] hover:border-[#CBD5E1] rounded-lg transition"
                        title="Action Invoice"
                      >
                        <FileText size={12} className="text-[#64748B]" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Generate Invoice utility */}
        <div className="bg-white rounded-[20px] border border-[#E2E8F0] p-6 shadow-sm space-y-4">
          <h3 className="font-bold text-[#0F172A] text-sm">Issue Dynamic Bill</h3>
          <div className="space-y-3">
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-[#64748B] uppercase tracking-wider">Fee Category</label>
              <select className="w-full h-10 bg-slate-50 border border-[#E2E8F0] rounded-xl px-3 text-xs font-semibold outline-none">
                <option>Tuition Fee (Term 2)</option>
                <option>Bus Transportation</option>
                <option>Sports Uniform Deposit</option>
              </select>
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-[#64748B] uppercase tracking-wider">Billing Target</label>
              <select className="w-full h-10 bg-slate-50 border border-[#E2E8F0] rounded-xl px-3 text-xs font-semibold outline-none">
                <option>All Enrolled Students</option>
                <option>Grade 10A Only</option>
                <option>Bus 12 Commuters Only</option>
              </select>
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-[#64748B] uppercase tracking-wider">Amount ($)</label>
              <input
                type="text" placeholder="e.g. 150.00"
                className="w-full h-10 bg-slate-50 border border-[#E2E8F0] rounded-xl px-4 text-xs font-semibold outline-none"
              />
            </div>
            <button
              onClick={() => alert('Dispatched invoice bills to selected parent gateways!')}
              className="w-full h-10 bg-[#22C55E] hover:bg-[#16A34A] text-white rounded-xl font-bold flex items-center justify-center gap-1.5 transition text-xs shadow-sm"
            >
              <Send size={13} /> Dispatch Invoices
            </button>
          </div>
        </div>
      </div>
    </div>
  )

  return (
    <PageWrapper>
      <div>
        <h1 className="text-2xl font-bold text-[#0F172A] tracking-tight">Fee Management</h1>
        <p className="text-sm font-medium text-[#64748B] mt-0.5">
          {userRole === 'admin' ? 'Monitor school-wide collections, revenue ledgers, and billing configurations.' : 'View invoices, payment dates, and download receipts for your child.'}
        </p>
      </div>

      {userRole === 'parent' || userRole === 'student' ? renderParentView() : null}
      {userRole === 'admin' ? renderAdminView() : null}
    </PageWrapper>
  )
}
