/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useERP } from '../context/ERPContext';
import {
  Clipboard, Check, X, AlertCircle, Users, Eye, HelpCircle, UserCheck, Calendar, BookOpen, MapPin, Building2, Layers, Search
} from 'lucide-react';

type WardenSubTab = 'ATTENDANCE' | 'LEAVES' | 'COMPLAINTS' | 'ROOMS_HEATMAP';

export const DashboardWarden: React.FC = () => {
  const {
    currentOrgId,
    currentUser,
    hostels,
    rooms,
    beds,
    students,
    attendance,
    complaints,
    leaves,

    // Actions
    recordDailyAttendance,
    approveLeaveWarden,
    rejectLeaveWarden,
    recommendComplaintWarden,
  } = useERP();

  const [activeSubTab, setActiveSubTab] = useState<WardenSubTab>('ATTENDANCE');

  // Attendance Date
  const [attendanceDate, setAttendanceDate] = useState<string>(
    new Date().toISOString().split('T')[0]
  );

  // Buffer state for daily logging
  const [attendanceBuffer, setAttendanceBuffer] = useState<Record<string, { status: 'PRESENT' | 'ABSENT' | 'LEAVE'; remarks: string }>>({});

  // Workflow remarks buffer
  const [actionRemarks, setActionRemarks] = useState('');

  // Tenant Isolation filters
  const orgHostels = hostels.filter(h => h.organizationId === currentOrgId);
  const orgStudents = students.filter(s => s.organizationId === currentOrgId);
  const orgRooms = rooms.filter(r => r.organizationId === currentOrgId);
  const orgBeds = beds.filter(b => b.organizationId === currentOrgId);

  // Find students allocated to a room (only they need attendance logging!)
  const residentStudents = orgStudents.filter(s => s.roomId !== null);

  // Initialize buffer when resident list or date changes
  React.useEffect(() => {
    const initialBuffer: typeof attendanceBuffer = {};
    residentStudents.forEach(s => {
      // Check if attendance already recorded for this student on this day
      const existing = attendance.find(a => a.studentId === s.id && a.date === attendanceDate);
      initialBuffer[s.id] = {
        status: existing ? (existing.status as any) : 'PRESENT',
        remarks: existing?.remarks || '',
      };
    });
    setAttendanceBuffer(initialBuffer);
  }, [attendanceDate, students, attendance]);

  // Handle Attendance status toggle
  const handleToggleStatus = (studentId: string, status: 'PRESENT' | 'ABSENT' | 'LEAVE') => {
    setAttendanceBuffer(prev => ({
      ...prev,
      [studentId]: {
        ...prev[studentId],
        status,
      },
    }));
  };

  const handleRemarkChange = (studentId: string, remarks: string) => {
    setAttendanceBuffer(prev => ({
      ...prev,
      [studentId]: {
        ...prev[studentId],
        remarks,
      },
    }));
  };

  const handleSaveAttendance = () => {
    const records = Object.entries(attendanceBuffer).map(([studentId, data]: [string, any]) => ({
      studentId,
      status: data.status,
      remarks: data.remarks,
    }));
    recordDailyAttendance(attendanceDate, records);
  };

  return (
    <div className="space-y-6 animate-in fade-in-50 duration-300">
      
      {/* Warden Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-slate-100 pb-5">
        <div>
          <span className="text-[10px] uppercase tracking-widest text-indigo-600 font-bold font-mono">
            Staff / Warden Duty Panel
          </span>
          <h2 className="text-xl font-bold text-slate-800 tracking-tight mt-1">Hello, {currentUser?.name}</h2>
          <p className="text-xs text-slate-500 font-medium">Duty Location: Operational Modules (Full Access to Tenant Hostels)</p>
        </div>

        {/* Warden sub navigation */}
        <div className="flex flex-wrap gap-1 bg-slate-100 p-1 rounded-xl">
          {(['ATTENDANCE', 'LEAVES', 'COMPLAINTS', 'ROOMS_HEATMAP'] as WardenSubTab[]).map(tab => (
            <button
              key={tab}
              onClick={() => setActiveSubTab(tab)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
                activeSubTab === tab
                  ? 'bg-white text-indigo-700 shadow-xs'
                  : 'text-slate-500 hover:text-slate-800 hover:bg-slate-50'
              }`}
            >
              {tab === 'ROOMS_HEATMAP' ? 'Occupancy Heatmap' : tab.charAt(0) + tab.slice(1).toLowerCase()}
            </button>
          ))}
        </div>
      </div>

      {/* --- ATTENDANCE TRACKER TAB --- */}
      {activeSubTab === 'ATTENDANCE' && (
        <div className="space-y-5 animate-in fade-in-30">
          
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-slate-50 p-4 rounded-2xl border border-slate-100">
            <div>
              <h3 className="font-bold text-slate-800 text-sm">Daily Attendance Register</h3>
              <p className="text-[11px] text-slate-500 mt-0.5">Filter date, select status, and save daily logs. Overwrites duplicate checks automatically.</p>
            </div>
            
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-slate-400" />
              <input
                type="date"
                value={attendanceDate}
                onChange={e => setAttendanceDate(e.target.value)}
                className="text-xs font-semibold p-2 rounded-lg border border-slate-200 bg-white"
              />
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-100 shadow-xs overflow-hidden">
            <div className="overflow-x-auto text-xs">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-100 text-[10px] font-bold text-slate-400 uppercase">
                    <th className="p-4">Resident Student</th>
                    <th className="p-4">Assigned Room</th>
                    <th className="p-4 text-center">Status Toggle</th>
                    <th className="p-4">Optional Remarks</th>
                    <th className="p-4 text-right">Log Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {residentStudents.map(s => {
                    const studentRoom = orgRooms.find(r => r.id === s.roomId);
                    const studentHostel = orgHostels.find(h => h.id === s.hostelId);
                    
                    const buff = attendanceBuffer[s.id] || { status: 'PRESENT', remarks: '' };
                    
                    // Check if already stored in DB historically
                    const isAlreadySavedInDB = attendance.some(a => a.studentId === s.id && a.date === attendanceDate);

                    return (
                      <tr key={s.id} className="hover:bg-slate-50/40">
                        <td className="p-4">
                          <span className="font-bold text-slate-800 block">{s.name}</span>
                          <span className="text-[10px] text-slate-400 font-mono block">{s.rollNumber}</span>
                        </td>
                        <td className="p-4">
                          <span className="font-medium text-slate-700 block">{studentHostel?.name}</span>
                          <span className="text-[10px] text-indigo-600 font-bold block mt-0.5">Room {studentRoom?.number}</span>
                        </td>
                        <td className="p-4">
                          <div className="flex justify-center gap-1">
                            {(['PRESENT', 'ABSENT', 'LEAVE'] as const).map(st => (
                              <button
                                key={st}
                                onClick={() => handleToggleStatus(s.id, st)}
                                className={`px-2.5 py-1 rounded text-[10px] font-bold transition cursor-pointer ${
                                  buff.status === st
                                    ? st === 'PRESENT'
                                      ? 'bg-emerald-600 text-white font-black'
                                      : st === 'ABSENT'
                                      ? 'bg-rose-600 text-white font-black'
                                      : 'bg-indigo-600 text-white font-black'
                                    : 'bg-slate-100 text-slate-500 hover:bg-slate-200'
                                }`}
                              >
                                {st}
                              </button>
                            ))}
                          </div>
                        </td>
                        <td className="p-4">
                          <input
                            type="text"
                            placeholder="e.g. Tooth surgery medical..."
                            value={buff.remarks}
                            onChange={e => handleRemarkChange(s.id, e.target.value)}
                            className="w-full text-xs p-1.5 rounded border border-slate-200 bg-slate-50 focus:bg-white"
                          />
                        </td>
                        <td className="p-4 text-right">
                          {isAlreadySavedInDB ? (
                            <span className="text-[10px] text-emerald-600 font-bold bg-emerald-50 px-2 py-0.5 rounded">
                              ✓ Saved Log
                            </span>
                          ) : (
                            <span className="text-[10px] text-slate-400 italic">Unsaved Checks</span>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                  {residentStudents.length === 0 && (
                    <tr>
                      <td colSpan={5} className="text-center py-8 text-slate-400">
                        No students are currently allocated to any rooms inside this organization context.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            {residentStudents.length > 0 && (
              <div className="p-4 bg-slate-50 border-t border-slate-100 flex justify-end">
                <button
                  onClick={handleSaveAttendance}
                  className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl text-xs shadow-xs transition"
                >
                  Confirm & Commit Attendance Logs ({attendanceDate})
                </button>
              </div>
            )}
          </div>

        </div>
      )}

      {/* --- LEAVES WORKFLOW TAB --- */}
      {activeSubTab === 'LEAVES' && (
        <div className="space-y-4 animate-in fade-in-30 max-w-2xl">
          <div className="border-b border-slate-100 pb-2">
            <h3 className="font-bold text-slate-800 text-sm">Leave Applications Review (Tier-1 Warden Stage)</h3>
            <p className="text-xs text-slate-500">Review pending leaves, confirm with parents if required, and recommend/forward to Administrator for final sign-off.</p>
          </div>

          <div className="space-y-4">
            {leaves.filter(l => l.organizationId === currentOrgId && l.status === 'PENDING_WARDEN').map(lv => {
              const student = orgStudents.find(s => s.id === lv.studentId);
              return (
                <div key={lv.id} className="p-4 bg-white border border-slate-150 rounded-2xl space-y-4 shadow-xs">
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="font-bold text-slate-800 text-sm">{student?.name}</h4>
                      <span className="text-[10px] text-slate-400 font-mono mt-0.5 block">Roll: {student?.rollNumber} • Contact: {student?.phone}</span>
                    </div>
                    <span className="px-2 py-0.5 bg-amber-50 border border-amber-200 text-amber-800 rounded font-bold text-[10px]">
                      PENDING WARDEN REVIEW
                    </span>
                  </div>

                  <div className="p-3 bg-slate-50 rounded-xl text-xs text-slate-600 border border-slate-100">
                    <strong>Type:</strong> {lv.type} <br />
                    <strong>Timelines:</strong> {lv.startDate} to {lv.endDate} <br />
                    <strong className="block mt-1">Reason:</strong> {lv.reason}
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-slate-500 uppercase block">Warden Review Remarks</label>
                    <textarea
                      placeholder="e.g. Confirmed with father Thomas Vance via phone call. Highly recommended."
                      value={actionRemarks}
                      onChange={e => setActionRemarks(e.target.value)}
                      className="w-full text-xs p-2 rounded-lg border border-slate-200 bg-white"
                      rows={2}
                    />
                  </div>

                  <div className="flex gap-2 justify-end">
                    <button
                      onClick={() => {
                        rejectLeaveWarden(lv.id, actionRemarks);
                        setActionRemarks('');
                      }}
                      className="px-3.5 py-1.5 bg-rose-50 hover:bg-rose-100 text-rose-700 rounded-lg text-xs font-bold transition"
                    >
                      Reject Application
                    </button>
                    <button
                      onClick={() => {
                        approveLeaveWarden(lv.id, actionRemarks);
                        setActionRemarks('');
                      }}
                      className="px-4 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-xs font-bold transition flex items-center gap-1.5"
                    >
                      <Check className="w-3.5 h-3.5" />
                      Recommend & Forward to Admin
                    </button>
                  </div>
                </div>
              );
            })}

            {leaves.filter(l => l.organizationId === currentOrgId && l.status === 'PENDING_WARDEN').length === 0 && (
              <p className="text-xs text-slate-400 text-center py-8 bg-white border rounded-2xl">No leave applications require warden review.</p>
            )}
          </div>
        </div>
      )}

      {/* --- COMPLAINTS WORKSPACE TAB --- */}
      {activeSubTab === 'COMPLAINTS' && (
        <div className="space-y-4 animate-in fade-in-30 max-w-2xl">
          <div className="border-b border-slate-100 pb-2">
            <h3 className="font-bold text-slate-800 text-sm">Facilities complaints check-in</h3>
            <p className="text-xs text-slate-500">Provide Warden investigation logs or add operational recommendations to student complaints.</p>
          </div>

          <div className="space-y-4">
            {complaints.filter(c => c.organizationId === currentOrgId && c.status === 'PENDING').map(comp => {
              const student = orgStudents.find(s => s.id === comp.studentId);
              return (
                <div key={comp.id} className="p-4 bg-white border border-slate-150 rounded-2xl space-y-4 shadow-xs">
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="font-bold text-slate-800 text-sm">{comp.title}</h4>
                      <span className="text-[10px] text-slate-400 block mt-0.5">Filed by {student?.name} • Category: {comp.category}</span>
                    </div>
                    <span className={`px-2 py-0.5 rounded font-bold text-[9px] ${
                      comp.severity === 'HIGH' ? 'bg-rose-50 border border-rose-100 text-rose-700' : 'bg-slate-100 text-slate-600'
                    }`}>
                      {comp.severity} Severity
                    </span>
                  </div>

                  <p className="text-xs text-slate-600 bg-slate-50 p-3 rounded-lg border border-slate-100">{comp.description}</p>

                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-slate-500 uppercase block">Add Warden Investigation Notes</label>
                    <textarea
                      placeholder="e.g. Visited Room B-101. Verified the leakage. Contacted campus plumber to fix."
                      value={actionRemarks}
                      onChange={e => setActionRemarks(e.target.value)}
                      className="w-full text-xs p-2 rounded-lg border border-slate-200 bg-white"
                      rows={2}
                    />
                  </div>

                  <div className="flex justify-end">
                    <button
                      onClick={() => {
                        recommendComplaintWarden(comp.id, actionRemarks);
                        setActionRemarks('');
                      }}
                      className="px-4 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-xs font-bold transition"
                    >
                      Log Investigation & Alert Admin
                    </button>
                  </div>
                </div>
              );
            })}

            {complaints.filter(c => c.organizationId === currentOrgId && c.status === 'PENDING').length === 0 && (
              <p className="text-xs text-slate-400 text-center py-8 bg-white border rounded-2xl">No unresolved student complaints found.</p>
            )}
          </div>
        </div>
      )}

      {/* --- ROOMS HEATMAP TAB --- */}
      {activeSubTab === 'ROOMS_HEATMAP' && (
        <div className="space-y-5 animate-in fade-in-30">
          <div>
            <h3 className="font-bold text-slate-800 text-sm">Room Occupancy & Capacity Heatmap</h3>
            <p className="text-xs text-slate-500 mt-0.5">Visualize building structure, check room layouts, and spot unoccupied beds at a glance.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {orgRooms.map(r => {
              const roomBeds = orgBeds.filter(b => b.roomId === r.id);
              const occupied = roomBeds.filter(b => b.status === 'OCCUPIED').length;
              const isFull = occupied >= r.capacity;

              return (
                <div
                  key={r.id}
                  className={`p-4 rounded-2xl border transition-all ${
                    isFull
                      ? 'border-rose-150 bg-rose-50/10'
                      : occupied > 0
                      ? 'border-indigo-150 bg-indigo-50/10'
                      : 'border-emerald-150 bg-emerald-50/10'
                  }`}
                >
                  <div className="flex justify-between items-start border-b border-slate-100 pb-2">
                    <div>
                      <span className="font-black text-slate-800 text-sm block">Room {r.number}</span>
                      <span className="text-[10px] text-slate-400 block mt-0.5">Type: {r.type}</span>
                    </div>
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                      isFull ? 'bg-rose-100 text-rose-800' : occupied > 0 ? 'bg-indigo-100 text-indigo-800' : 'bg-emerald-100 text-emerald-800'
                    }`}>
                      {occupied} / {r.capacity} Beds Fill
                    </span>
                  </div>

                  {/* Bed grid */}
                  <div className="grid grid-cols-2 gap-2 pt-3">
                    {roomBeds.map(b => {
                      const student = orgStudents.find(s => s.id === b.allocatedStudentId);
                      return (
                        <div key={b.id} className="p-2 border border-slate-100 rounded bg-white text-[10px] space-y-1">
                          <span className="font-bold text-slate-700 block">{b.number}</span>
                          {student ? (
                            <span className="text-indigo-700 font-semibold truncate block" title={student.name}>
                              👤 {student.name}
                            </span>
                          ) : (
                            <span className="text-emerald-600 font-bold block">
                              🟢 Vacant
                            </span>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

    </div>
  );
};
