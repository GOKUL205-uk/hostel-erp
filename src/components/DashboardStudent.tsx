/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useERP } from '../context/ERPContext';
import {
  User, Check, AlertTriangle, Key, Receipt, FileText, Send, Info, Calendar, MapPin, Building, ShieldCheck, HelpCircle, Eye, Megaphone
} from 'lucide-react';
import { ReceiptModal } from './ReceiptModal';

type StudentTab = 'ROOM_PROFILE' | 'LEAVES' | 'COMPLAINTS' | 'FEES' | 'NOTICES';

export const DashboardStudent: React.FC = () => {
  const {
    currentOrgId,
    currentUser,
    organizations,
    hostels,
    floors,
    rooms,
    beds,
    students,
    attendance,
    fees,
    complaints,
    leaves,
    notices,

    // Actions
    applyLeave,
    fileComplaint,
    payFee,
  } = useERP();

  const [activeTab, setActiveTab] = useState<StudentTab>('ROOM_PROFILE');

  // --- FORMS STATES ---
  // Leave Form
  const [leaveReason, setLeaveReason] = useState('');
  const [leaveStart, setLeaveStart] = useState('');
  const [leaveEnd, setLeaveEnd] = useState('');
  const [leaveType, setLeaveType] = useState<any>('HOME_SICK');

  // Complaint Form
  const [compTitle, setCompTitle] = useState('');
  const [compDesc, setCompDesc] = useState('');
  const [compCategory, setCompCategory] = useState<any>('PLUMBING');
  const [compSeverity, setCompSeverity] = useState<any>('MEDIUM');

  // Payment Sim State
  const [paymentFeeId, setPaymentFeeId] = useState<string | null>(null);
  const [paymentMethod, setPaymentMethod] = useState('UPI');

  // Receipt Modal State
  const [viewingReceiptFee, setViewingReceiptFee] = useState<any>(null);

  // Tenant Isolation details
  const organization = organizations.find(o => o.id === currentOrgId);
  const studentProfile = students.find(s => s.id === currentUser?.id);
  
  const orgNotices = notices.filter(
    n => n.organizationId === currentOrgId && (n.targetAudience === 'ALL' || n.targetAudience === 'STUDENTS')
  );

  // Student specific entities
  const studentRoom = rooms.find(r => r.id === studentProfile?.roomId);
  const studentHostel = hostels.find(h => h.id === studentProfile?.hostelId);
  const studentFloor = floors.find(f => f.id === studentProfile?.floorId);
  const studentBed = beds.find(b => b.id === studentProfile?.bedId);

  // Find roommates (other active students in the same room)
  const roommates = studentProfile?.roomId
    ? students.filter(s => s.roomId === studentProfile.roomId && s.id !== studentProfile.id)
    : [];

  const studentFees = fees.filter(f => f.studentId === currentUser?.id);
  const studentLeaves = leaves.filter(l => l.studentId === currentUser?.id);
  const studentComplaints = complaints.filter(c => c.studentId === currentUser?.id);
  const studentAttendance = attendance.filter(a => a.studentId === currentUser?.id);

  // Calculation for attendance percentage
  const totalDaysLog = studentAttendance.length;
  const daysPresent = studentAttendance.filter(a => a.status === 'PRESENT').length;
  const attendanceRate = totalDaysLog > 0 ? Math.round((daysPresent / totalDaysLog) * 100) : 100;

  // Submit handlers
  const handleLeaveSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!leaveReason || !leaveStart || !leaveEnd) return;
    applyLeave(leaveReason, leaveStart, leaveEnd, leaveType);
    setLeaveReason('');
    setLeaveStart('');
    setLeaveEnd('');
  };

  const handleComplaintSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!compTitle || !compDesc) return;
    fileComplaint(compTitle, compDesc, compCategory, compSeverity);
    setCompTitle('');
    setCompDesc('');
  };

  const handleProcessPayment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!paymentFeeId) return;
    payFee(paymentFeeId, paymentMethod);
    setPaymentFeeId(null);
  };

  return (
    <div className="space-y-6 animate-in fade-in-50 duration-300">
      
      {/* Student Welcome Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-slate-100 pb-5">
        <div>
          <span className="text-[10px] uppercase tracking-widest text-indigo-600 font-bold font-mono">
            Student Residential Portal
          </span>
          <h2 className="text-xl font-bold text-slate-800 tracking-tight mt-1">Welcome back, {studentProfile?.name}</h2>
          <p className="text-xs text-slate-500 font-medium">Academic Roll ID: {studentProfile?.rollNumber} • Tenant: {organization?.name}</p>
        </div>

        {/* Student Navigation tabs */}
        <div className="flex flex-wrap gap-1 bg-slate-100 p-1 rounded-xl self-start sm:self-center">
          {(['ROOM_PROFILE', 'LEAVES', 'COMPLAINTS', 'FEES', 'NOTICES'] as StudentTab[]).map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
                activeTab === tab
                  ? 'bg-white text-indigo-700 shadow-xs'
                  : 'text-slate-500 hover:text-slate-800 hover:bg-slate-50'
              }`}
            >
              {tab === 'ROOM_PROFILE' ? 'My Room & Profile' : tab === 'COMPLAINTS' ? 'Complaints Desk' : tab === 'FEES' ? 'Fees & Receipts' : tab.charAt(0) + tab.slice(1).toLowerCase()}
            </button>
          ))}
        </div>
      </div>

      {/* --- ROOM & PROFILE TAB --- */}
      {activeTab === 'ROOM_PROFILE' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Room details card */}
          <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-xs col-span-2 space-y-6">
            <div className="border-b border-slate-50 pb-3">
              <h3 className="font-bold text-slate-800 text-sm">Room Allocation Status</h3>
              <p className="text-[11px] text-slate-400">Current bed assignment coordinates registered by the facilities manager.</p>
            </div>

            {studentRoom ? (
              <div className="space-y-6 animate-in zoom-in-95">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 bg-slate-50 p-5 rounded-2xl border border-slate-100">
                  <div className="space-y-1">
                    <span className="text-[10px] uppercase tracking-wider font-semibold text-slate-400">Hostel Hall</span>
                    <span className="font-bold text-slate-800 text-sm block">{studentHostel?.name}</span>
                    <span className="text-[11px] text-slate-500 font-mono">{studentHostel?.location}</span>
                  </div>
                  
                  <div className="space-y-1">
                    <span className="text-[10px] uppercase tracking-wider font-semibold text-slate-400">Floor & Room</span>
                    <span className="font-bold text-slate-800 text-sm block">Room {studentRoom.number}</span>
                    <span className="text-[11px] text-slate-500 font-mono">{studentFloor?.name}</span>
                  </div>

                  <div className="space-y-1">
                    <span className="text-[10px] uppercase tracking-wider font-semibold text-slate-400">Bed Allocation</span>
                    <span className="font-black text-indigo-600 text-sm block">{studentBed?.number}</span>
                    <span className="text-[11px] text-slate-500 font-mono">Format: Single Slot</span>
                  </div>
                </div>

                {/* Roommates block */}
                <div className="space-y-3">
                  <h4 className="font-bold text-slate-700 text-xs uppercase tracking-wider">My Roommates</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {roommates.map(rm => (
                      <div key={rm.id} className="p-3 bg-white border border-slate-150 rounded-xl flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center font-bold text-slate-500 text-xs">
                          {rm.name.split(' ').map(n => n[0]).join('')}
                        </div>
                        <div>
                          <span className="font-bold text-slate-800 text-xs block">{rm.name}</span>
                          <span className="text-[10px] text-slate-400 block mt-0.5">{rm.rollNumber} • {rm.phone}</span>
                        </div>
                      </div>
                    ))}
                    {roommates.length === 0 && (
                      <p className="text-xs text-slate-400 italic">Single occupancy slot or no other roommates allocated to this room currently.</p>
                    )}
                  </div>
                </div>
              </div>
            ) : (
              <div className="py-12 text-center text-slate-400 text-xs">
                ⚠️ You are not currently allocated to any hostel room. Contact administration to assign space.
              </div>
            )}
          </div>

          {/* Personal statistics (Attendance Rate, Profile parameters) */}
          <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-xs space-y-5">
            <div className="border-b border-slate-50 pb-3">
              <h3 className="font-bold text-slate-800 text-sm">Personal Profile Summary</h3>
            </div>

            <div className="space-y-4 text-xs text-slate-700">
              <div className="space-y-1">
                <span className="text-[10px] font-bold text-slate-400 uppercase">Emergency Contact / Parent</span>
                <p className="font-semibold">{studentProfile?.parentName}</p>
                <p className="text-slate-500">{studentProfile?.parentPhone}</p>
              </div>

              <div className="space-y-1">
                <span className="text-[10px] font-bold text-slate-400 uppercase">Personal Contact</span>
                <p className="font-semibold">{studentProfile?.phone}</p>
                <p className="text-slate-500">{studentProfile?.email}</p>
              </div>

              {/* Attendance visualizer */}
              <div className="space-y-2 pt-2 border-t border-slate-50">
                <span className="text-[10px] font-bold text-slate-400 uppercase block">Attendance Compliance Rate</span>
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-slate-800">{attendanceRate}% Verified Present</span>
                  <span className="text-[10px] text-slate-400 font-mono">{totalDaysLog} days logged</span>
                </div>
                <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                  <div
                    className="bg-emerald-600 h-full rounded-full transition-all duration-300"
                    style={{ width: `${attendanceRate}%` }}
                  />
                </div>
              </div>
            </div>
          </div>

        </div>
      )}

      {/* --- LEAVE APPLICATIONS TAB --- */}
      {activeTab === 'LEAVES' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Apply Leave form */}
          <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-xs space-y-4">
            <h3 className="font-bold text-slate-800 text-xs uppercase tracking-wider border-b border-slate-50 pb-2">Apply for Leave gate</h3>
            
            <form onSubmit={handleLeaveSubmit} className="space-y-3">
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-500 uppercase">Type of Leave</label>
                <select
                  value={leaveType}
                  onChange={e => setLeaveType(e.target.value)}
                  className="w-full text-xs p-2 rounded border border-slate-200 bg-white"
                >
                  <option value="HOME_SICK">HOME SICK / VISIT HOME</option>
                  <option value="MEDICAL">MEDICAL TREATMENT</option>
                  <option value="ACADEMIC">ACADEMIC DUTY / INTERNSHIP</option>
                  <option value="VACATION">SEMESTER BREAK VACATION</option>
                  <option value="OTHER">OTHER REASONS</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-500 uppercase">From Date</label>
                  <input
                    type="date"
                    required
                    value={leaveStart}
                    onChange={e => setLeaveStart(e.target.value)}
                    className="w-full text-xs p-2 rounded border border-slate-200"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-500 uppercase">To Date</label>
                  <input
                    type="date"
                    required
                    value={leaveEnd}
                    onChange={e => setLeaveEnd(e.target.value)}
                    className="w-full text-xs p-2 rounded border border-slate-200"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-500 uppercase">Explanatory Reason</label>
                <textarea
                  required
                  placeholder="Explain exactly why you require this leave allocation to be signed off..."
                  value={leaveReason}
                  onChange={e => setLeaveReason(e.target.value)}
                  className="w-full text-xs p-2 rounded border border-slate-200"
                  rows={3}
                />
              </div>

              <button
                type="submit"
                className="w-full py-2 bg-indigo-600 text-white rounded text-xs font-bold hover:bg-indigo-700 transition"
              >
                Submit Leave Application
              </button>
            </form>
          </div>

          {/* Leaves status list with interactive Workflow sign-off steps */}
          <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-xs col-span-2 space-y-4">
            <h3 className="font-bold text-slate-800 text-xs uppercase tracking-wider border-b border-slate-50 pb-2">My Leave Requests & Workflow loop</h3>

            <div className="space-y-4">
              {studentLeaves.map(lv => {
                // Determine step status for loop visualizer
                const isRejected = lv.status.includes('REJECTED');
                const isWardenDone = lv.status === 'PENDING_ADMIN' || lv.status === 'APPROVED' || lv.status === 'REJECTED_BY_ADMIN';
                const isAdminDone = lv.status === 'APPROVED';

                return (
                  <div key={lv.id} className="p-4 bg-slate-50 border border-slate-100 rounded-xl space-y-3">
                    <div className="flex justify-between items-center text-xs">
                      <span className="font-bold text-slate-700">Type: {lv.type.replace('_', ' ')}</span>
                      <span className={`px-2 py-0.5 rounded font-mono font-bold text-[9px] uppercase ${
                        isRejected
                          ? 'bg-rose-50 text-rose-800 border border-rose-100'
                          : lv.status === 'APPROVED'
                          ? 'bg-emerald-50 text-emerald-800 border border-emerald-100'
                          : 'bg-amber-50 text-amber-800 border border-amber-100'
                      }`}>
                        {lv.status.replace('_', ' ')}
                      </span>
                    </div>

                    <p className="text-xs text-slate-600 bg-white p-2 rounded border border-slate-100">
                      <strong>Explanatory details:</strong> {lv.reason} <br />
                      <strong className="block mt-1 font-mono text-[10px]">Requested Duration: {lv.startDate} to {lv.endDate}</strong>
                    </p>

                    {/* Visual loop hierarchy: Student -> Warden -> Admin */}
                    <div className="space-y-1">
                      <span className="text-[9px] uppercase tracking-wider font-bold text-slate-400 block">Approval Workflow Steps</span>
                      
                      <div className="grid grid-cols-3 gap-2 text-center text-[10px] font-bold">
                        <div className="p-1.5 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded">
                          1. Student Submit <br />
                          <span className="text-[8px] font-normal font-mono">{lv.createdAt.split('T')[0]}</span>
                        </div>
                        
                        <div className={`p-1.5 rounded border ${
                          isRejected && lv.status.includes('WARDEN')
                            ? 'bg-rose-50 border-rose-200 text-rose-800'
                            : isWardenDone
                            ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                            : 'bg-slate-100 border-slate-200 text-slate-400'
                        }`}>
                          2. Warden Review <br />
                          <span className="text-[8px] font-normal font-mono">
                            {lv.wardenActionDate || (lv.status === 'PENDING_WARDEN' ? 'Reviewing...' : '-')}
                          </span>
                        </div>

                        <div className={`p-1.5 rounded border ${
                          isRejected && lv.status.includes('ADMIN')
                            ? 'bg-rose-50 border-rose-200 text-rose-800'
                            : isAdminDone
                            ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                            : 'bg-slate-100 border-slate-200 text-slate-400'
                        }`}>
                          3. Admin Sign-off <br />
                          <span className="text-[8px] font-normal font-mono">
                            {lv.adminActionDate || (lv.status === 'PENDING_ADMIN' ? 'Awaiting signoff...' : '-')}
                          </span>
                        </div>
                      </div>

                      {/* Display comments if any */}
                      {lv.wardenRemarks && (
                        <div className="text-[10px] text-slate-500 bg-white/50 p-2 rounded border mt-1">
                          <strong>Warden notes:</strong> {lv.wardenRemarks}
                        </div>
                      )}
                      {lv.adminRemarks && (
                        <div className="text-[10px] text-slate-500 bg-white/50 p-2 rounded border mt-1">
                          <strong>Admin remarks:</strong> {lv.adminRemarks}
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
              {studentLeaves.length === 0 && (
                <p className="text-xs text-slate-400 text-center py-8">You have not submitted any leave applications.</p>
              )}
            </div>
          </div>

        </div>
      )}

      {/* --- COMPLAINTS TAB --- */}
      {activeTab === 'COMPLAINTS' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* File Complaint Form */}
          <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-xs space-y-4">
            <h3 className="font-bold text-slate-800 text-xs uppercase tracking-wider border-b border-slate-50 pb-2">File Facilities Complaint</h3>
            
            <form onSubmit={handleComplaintSubmit} className="space-y-3">
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-500 uppercase">Complaint Category</label>
                <select
                  value={compCategory}
                  onChange={e => setCompCategory(e.target.value)}
                  className="w-full text-xs p-2 rounded border border-slate-200 bg-white"
                >
                  <option value="PLUMBING">PLUMBING / WATER LEAKAGE</option>
                  <option value="ELECTRICAL">ELECTRICAL FAILURES</option>
                  <option value="INTERNET">SLOW WI-FI / NETWORK DOWN</option>
                  <option value="CLEANLINESS">DORM / ROOM HYGIENE</option>
                  <option value="FOOD">HOSTEL MESS CATERING</option>
                  <option value="OTHER">OTHER COMPLAINT</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-500 uppercase">Severity Level</label>
                <select
                  value={compSeverity}
                  onChange={e => setCompSeverity(e.target.value)}
                  className="w-full text-xs p-2 rounded border border-slate-200 bg-white"
                >
                  <option value="LOW">LOW (CONVENIENCE ISSUE)</option>
                  <option value="MEDIUM">MEDIUM (AFFECTS COMFORT)</option>
                  <option value="HIGH">HIGH (SAFETY / EMERGENCY)</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-500 uppercase">Short Summary Title</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Shower dripping water non stop"
                  value={compTitle}
                  onChange={e => setCompTitle(e.target.value)}
                  className="w-full text-xs p-2 rounded border border-slate-200"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-500 uppercase">Detailed Description</label>
                <textarea
                  required
                  placeholder="Describe the problem, specifying the exact room location, floor, and when it started..."
                  value={compDesc}
                  onChange={e => setCompDesc(e.target.value)}
                  className="w-full text-xs p-2 rounded border border-slate-200"
                  rows={3}
                />
              </div>

              <button
                type="submit"
                className="w-full py-2 bg-indigo-600 text-white rounded text-xs font-bold hover:bg-indigo-700 transition"
              >
                File Complaint Report
              </button>
            </form>
          </div>

          {/* Complaints list */}
          <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-xs col-span-2 space-y-4">
            <h3 className="font-bold text-slate-800 text-xs uppercase tracking-wider border-b border-slate-50 pb-2">Facilities Complaint History</h3>

            <div className="space-y-3.5">
              {studentComplaints.map(comp => (
                <div key={comp.id} className="p-4 bg-slate-50 border border-slate-100 rounded-xl space-y-3">
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="font-bold text-slate-800 text-xs">{comp.title}</span>
                      <span className="text-[10px] text-slate-400 block mt-0.5 font-mono">Category: {comp.category} • Severity: {comp.severity}</span>
                    </div>
                    <span className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase ${
                      comp.status === 'RESOLVED'
                        ? 'bg-emerald-50 text-emerald-800 border border-emerald-100'
                        : 'bg-amber-50 text-amber-800 border border-amber-100 animate-pulse'
                    }`}>
                      {comp.status}
                    </span>
                  </div>

                  <p className="text-xs text-slate-600 bg-white p-2.5 rounded-lg border border-slate-100">{comp.description}</p>

                  {/* Warden remarks if available */}
                  {comp.wardenRemarks && (
                    <div className="p-2 bg-slate-100 text-[10px] text-slate-500 font-medium rounded">
                      <strong>Warden investigation logs:</strong> {comp.wardenRemarks}
                    </div>
                  )}

                  {/* Resolution comments if available */}
                  {comp.adminActionBy && (
                    <div className="p-2 bg-indigo-50 text-[10px] text-indigo-900 font-medium rounded">
                      <strong>Facilities resolution notes:</strong> {comp.adminRemarks} (Marked resolved on {comp.adminActionDate})
                    </div>
                  )}
                </div>
              ))}
              {studentComplaints.length === 0 && (
                <p className="text-xs text-slate-400 text-center py-8">No complaints filed by you.</p>
              )}
            </div>
          </div>

        </div>
      )}

      {/* --- FEES & RECEIPTS TAB --- */}
      {activeTab === 'FEES' && (
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-xs space-y-5 animate-in fade-in-30">
          <div className="border-b border-slate-50 pb-3">
            <h3 className="font-bold text-slate-800 text-sm">Account Ledger statements</h3>
            <p className="text-[11px] text-slate-400">View dues, perform instant online simulated payments, and retrieve official receipts.</p>
          </div>

          <div className="space-y-4">
            {studentFees.map(f => (
              <div key={f.id} className="p-4 border border-slate-150 rounded-xl bg-slate-50/50 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                  <h4 className="font-bold text-slate-800 text-xs">{f.title}</h4>
                  <span className="text-[10px] text-slate-400 block mt-0.5">Invoice ID: {f.id} • Due Date: {f.dueDate}</span>
                </div>
                
                <div className="flex items-center gap-4 w-full sm:w-auto justify-between sm:justify-end">
                  <span className="font-mono font-bold text-slate-800 text-sm">₹{f.amount}</span>
                  
                  {f.status === 'PAID' ? (
                    <button
                      onClick={() => setViewingReceiptFee(f)}
                      className="px-3.5 py-1.5 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 rounded-lg text-xs font-bold transition flex items-center gap-1"
                    >
                      <Receipt className="w-3.5 h-3.5" />
                      View Receipt
                    </button>
                  ) : (
                    <button
                      onClick={() => setPaymentFeeId(f.id)}
                      className="px-4 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-lg text-xs transition"
                    >
                      Pay Now
                    </button>
                  )}
                </div>
              </div>
            ))}
            {studentFees.length === 0 && (
              <p className="text-xs text-slate-400 text-center py-6">No fees issued to your profile account.</p>
            )}
          </div>

          {/* Payment Sim Modal Overlay */}
          {paymentFeeId && (
            <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center z-40 p-4">
              <div className="bg-white p-6 rounded-2xl max-w-sm w-full border border-slate-200 space-y-4">
                <div className="border-b border-slate-100 pb-2">
                  <h4 className="font-bold text-slate-800 text-sm">Online Gateway (Simulation)</h4>
                  <p className="text-[11px] text-slate-400">Select payment channel and trigger real-time transaction updates.</p>
                </div>

                <form onSubmit={handleProcessPayment} className="space-y-3">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-500 uppercase">Payment Method</label>
                    <select
                      value={paymentMethod}
                      onChange={e => setPaymentMethod(e.target.value)}
                      className="w-full text-xs p-2 rounded border border-slate-200 bg-white font-semibold"
                    >
                      <option value="UPI">UPI (GooglePay/PhonePe)</option>
                      <option value="CARD">CREDIT / DEBIT CARD</option>
                      <option value="NET_BANKING">NET BANKING INTERFACE</option>
                      <option value="CASH">CASH SUBMISSION AT DESK</option>
                    </select>
                  </div>

                  <p className="text-[10px] text-slate-500 font-medium">Paying this invoice updates accounting ledgers instantly, and registers custom printable receipts.</p>

                  <div className="flex gap-2 justify-end pt-2">
                    <button
                      type="button"
                      onClick={() => setPaymentFeeId(null)}
                      className="px-3.5 py-1.5 bg-slate-200 text-slate-700 rounded text-xs"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-4 py-1.5 bg-emerald-600 text-white font-bold rounded text-xs hover:bg-emerald-700"
                    >
                      Authorize Payment
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}

          {/* Receipt Modal Trigger */}
          {viewingReceiptFee && (
            <ReceiptModal
              fee={viewingReceiptFee}
              student={studentProfile!}
              organization={organization!}
              onClose={() => setViewingReceiptFee(null)}
            />
          )}

        </div>
      )}

      {/* --- NOTICE BOARD TAB --- */}
      {activeTab === 'NOTICES' && (
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-xs space-y-4 animate-in fade-in-30 max-w-2xl">
          <div className="border-b border-slate-50 pb-2">
            <h3 className="font-bold text-slate-800 text-sm">Official Advisories Notice Board</h3>
            <p className="text-xs text-slate-400 mt-0.5">Read broadcasts issued directly by the Organization Administrator.</p>
          </div>

          <div className="space-y-3.5">
            {orgNotices.map(n => (
              <div key={n.id} className={`p-4 rounded-xl border space-y-1.5 ${
                n.isImportant ? 'bg-amber-50/50 border-amber-200' : 'bg-slate-50 border-slate-100'
              }`}>
                <div className="flex items-center gap-2">
                  <span className={`font-bold text-slate-800 text-xs ${n.isImportant ? 'text-amber-800' : ''}`}>{n.title}</span>
                  {n.isImportant && (
                    <span className="px-1.5 py-0.2 bg-amber-200 text-amber-900 font-black text-[8px] rounded uppercase">
                      URGENT
                    </span>
                  )}
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">{n.content}</p>
                <span className="block text-[9px] text-slate-400 font-mono">Date Published: {n.createdAt.split('T')[0]}</span>
              </div>
            ))}
            {orgNotices.length === 0 && (
              <p className="text-xs text-slate-400 text-center py-6">No published notice board announcements active.</p>
            )}
          </div>
        </div>
      )}

    </div>
  );
};
