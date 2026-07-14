/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useERP } from '../context/ERPContext';
import {
  Building2, Plus, Users, Receipt, FileText, Check, AlertTriangle, HelpCircle, Info, Trash2, Edit2, ShieldAlert, Key, Clipboard, Megaphone, CheckSquare, Search, Eye, MapPin, UserCheck, RefreshCw, Layers
} from 'lucide-react';
import { ReceiptModal } from './ReceiptModal';

type SubTab = 'OVERVIEW' | 'HOSTELS' | 'STUDENTS' | 'WORKFLOWS' | 'FINANCE' | 'NOTICES';

export const DashboardAdmin: React.FC = () => {
  const {
    currentOrgId,
    currentUser,
    allUsers,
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

    // Admin Actions
    addHostel,
    deleteHostel,
    addFloor,
    addRoom,
    deleteRoom,
    allocateStudentRoom,
    deallocateStudentRoom,
    addNotice,
    deleteNotice,
    addFee,
    addStudent,
    updateStudent,
    deleteStudent,

    // Admin workflows
    approveLeaveAdmin,
    rejectLeaveAdmin,
    resolveComplaintAdmin,
  } = useERP();

  const [activeTab, setActiveTab] = useState<SubTab>('OVERVIEW');

  // Fetch current organization detail
  const organization = organizations.find(o => o.id === currentOrgId);

  // --- STATE FOR HOSTELS TAB ---
  const [selectedHostelId, setSelectedHostelId] = useState<string>(hostels[0]?.id || '');
  const [selectedFloorId, setSelectedFloorId] = useState<string>('');
  
  // Create Hostel Form State
  const [newHostelName, setNewHostelName] = useState('');
  const [newHostelType, setNewHostelType] = useState<any>('COED');
  const [newHostelLoc, setNewHostelLoc] = useState('');
  const [showAddHostel, setShowAddHostel] = useState(false);

  // Create Floor State
  const [newFloorNumber, setNewFloorNumber] = useState<number>(0);
  const [newFloorName, setNewFloorName] = useState('');

  // Create Room State
  const [newRoomNumber, setNewRoomNumber] = useState('');
  const [newRoomType, setNewRoomType] = useState<any>('DOUBLE');
  const [newRoomCap, setNewRoomCap] = useState<number>(2);

  // Allocation Dialog State
  const [allocationStudentId, setAllocationStudentId] = useState('');
  const [allocationBedId, setAllocationBedId] = useState('');
  const [allocationError, setAllocationError] = useState('');

  // --- STATE FOR STUDENTS TAB ---
  const [studentSearch, setStudentSearch] = useState('');
  const [showAddStudentForm, setShowAddStudentForm] = useState(false);
  const [selectedStudentForView, setSelectedStudentForView] = useState<any>(null);
  
  // New Student Inputs
  const [studName, setStudName] = useState('');
  const [studEmail, setStudEmail] = useState('');
  const [studRoll, setStudRoll] = useState('');
  const [studPhone, setStudPhone] = useState('');
  const [studParent, setStudParent] = useState('');
  const [studParentPhone, setStudParentPhone] = useState('');
  const [studJoined, setStudJoined] = useState(new Date().toISOString().split('T')[0]);

  // --- STATE FOR FINANCE TAB ---
  const [feeStudentId, setFeeStudentId] = useState('');
  const [feeTitle, setFeeTitle] = useState('');
  const [feeAmount, setFeeAmount] = useState<number>(1000);
  const [feeDue, setFeeDue] = useState('');
  const [showAddFee, setShowAddFee] = useState(false);
  const [viewingReceiptFee, setViewingReceiptFee] = useState<any>(null);

  // --- STATE FOR WORKFLOWS ---
  const [workflowRemarks, setWorkflowRemarks] = useState('');

  // --- STATE FOR NOTICES ---
  const [noticeTitle, setNoticeTitle] = useState('');
  const [noticeContent, setNoticeContent] = useState('');
  const [noticeAudience, setNoticeAudience] = useState<any>('ALL');
  const [noticeImportant, setNoticeImportant] = useState(false);

  // Filter lists based on Tenant Isolation
  const orgHostels = hostels.filter(h => h.organizationId === currentOrgId);
  const orgStudents = students.filter(s => s.organizationId === currentOrgId);
  const orgRooms = rooms.filter(r => r.organizationId === currentOrgId);
  const orgBeds = beds.filter(b => b.organizationId === currentOrgId);
  const orgNotices = notices.filter(n => n.organizationId === currentOrgId);
  const orgComplaints = complaints.filter(c => c.organizationId === currentOrgId);
  const orgLeaves = leaves.filter(l => l.organizationId === currentOrgId);
  const orgFees = fees.filter(f => f.organizationId === currentOrgId);

  // Calculate stats
  const totalBedsCount = orgBeds.length;
  const occupiedBedsCount = orgBeds.filter(b => b.status === 'OCCUPIED').length;
  const occupancyRate = totalBedsCount > 0 ? Math.round((occupiedBedsCount / totalBedsCount) * 100) : 0;
  
  const pendingLeaves = orgLeaves.filter(l => l.status === 'PENDING_ADMIN' || l.status === 'PENDING_WARDEN');
  const pendingComplaints = orgComplaints.filter(c => c.status === 'PENDING');
  
  const totalOutstandingFees = orgFees.filter(f => f.status !== 'PAID').reduce((acc, f) => acc + f.amount, 0);

  // --- HANDLERS ---
  const handleAddHostelSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newHostelName || !newHostelLoc) return;
    addHostel(newHostelName, newHostelType, newHostelLoc);
    setNewHostelName('');
    setNewHostelLoc('');
    setShowAddHostel(false);
  };

  const handleAddFloorSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedHostelId) return;
    addFloor(selectedHostelId, newFloorNumber, newFloorName || `Floor ${newFloorNumber}`);
    setNewFloorName('');
    setNewFloorNumber(prev => prev + 1);
  };

  const handleAddRoomSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedFloorId || !selectedHostelId || !newRoomNumber) return;
    addRoom(selectedFloorId, selectedHostelId, newRoomNumber, newRoomType, newRoomCap);
    setNewRoomNumber('');
  };

  const handleAllocateRoom = (e: React.FormEvent) => {
    e.preventDefault();
    if (!allocationStudentId || !allocationBedId) return;
    const res = allocateStudentRoom(allocationStudentId, allocationBedId);
    if (res.success) {
      setAllocationStudentId('');
      setAllocationBedId('');
      setAllocationError('');
    } else {
      setAllocationError(res.error || 'Allocation error');
    }
  };

  const handleAddStudentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!studName || !studEmail || !studRoll || !studPhone) return;
    addStudent(studName, studEmail, studRoll, studPhone, studParent, studParentPhone, studJoined);
    
    // Clear Inputs
    setStudName('');
    setStudEmail('');
    setStudRoll('');
    setStudPhone('');
    setStudParent('');
    setStudParentPhone('');
    setShowAddStudentForm(false);
  };

  const handleAddFeeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!feeStudentId || !feeTitle || !feeAmount || !feeDue) return;
    addFee(feeStudentId, feeTitle, feeAmount, feeDue);
    setFeeTitle('');
    setFeeAmount(1000);
    setFeeDue('');
    setShowAddFee(false);
  };

  const handleNoticeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!noticeTitle || !noticeContent) return;
    addNotice(noticeTitle, noticeContent, noticeAudience, noticeImportant);
    setNoticeTitle('');
    setNoticeContent('');
  };

  // Pre-fill fields
  React.useEffect(() => {
    if (orgHostels.length > 0 && !selectedHostelId) {
      setSelectedHostelId(orgHostels[0].id);
    }
  }, [orgHostels, selectedHostelId]);

  return (
    <div className="space-y-6 animate-in fade-in-50 duration-300">
      
      {/* Admin header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-slate-100 pb-5">
        <div>
          <span className="text-[10px] uppercase tracking-widest text-indigo-600 font-bold font-mono">
            Tenant: {organization?.code} Admin Dashboard
          </span>
          <h2 className="text-xl font-bold text-slate-800 tracking-tight mt-1">{organization?.name}</h2>
          <p className="text-xs text-slate-500 font-medium">Headquarters: {organization?.address}</p>
        </div>
        
        {/* Navigation sub-tabs */}
        <div className="flex flex-wrap gap-1 bg-slate-100 p-1 rounded-xl self-start sm:self-center">
          {(['OVERVIEW', 'HOSTELS', 'STUDENTS', 'WORKFLOWS', 'FINANCE', 'NOTICES'] as SubTab[]).map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
                activeTab === tab
                  ? 'bg-white text-indigo-700 shadow-xs'
                  : 'text-slate-500 hover:text-slate-800 hover:bg-slate-50'
              }`}
            >
              {tab.charAt(0) + tab.slice(1).toLowerCase()}
            </button>
          ))}
        </div>
      </div>

      {/* --- OVERVIEW TAB --- */}
      {activeTab === 'OVERVIEW' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-5">
            <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-xs flex items-center gap-4">
              <div className="p-3 bg-indigo-50 text-indigo-600 rounded-xl">
                <Building2 className="w-5 h-5" />
              </div>
              <div>
                <span className="text-slate-400 text-[10px] font-bold uppercase tracking-wider block">Hostels Managed</span>
                <span className="text-xl font-bold text-slate-800">{orgHostels.length}</span>
              </div>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-xs flex items-center gap-4">
              <div className="p-3 bg-emerald-50 text-emerald-600 rounded-xl">
                <Users className="w-5 h-5" />
              </div>
              <div>
                <span className="text-slate-400 text-[10px] font-bold uppercase tracking-wider block">Occupancy Rate</span>
                <span className="text-xl font-bold text-slate-800">{occupancyRate}%</span>
                <span className="text-[10px] text-slate-400 block mt-0.5">{occupiedBedsCount} / {totalBedsCount} Beds</span>
              </div>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-xs flex items-center gap-4">
              <div className="p-3 bg-amber-50 text-amber-600 rounded-xl">
                <Clipboard className="w-5 h-5" />
              </div>
              <div>
                <span className="text-slate-400 text-[10px] font-bold uppercase tracking-wider block">Dues Outstanding</span>
                <span className="text-xl font-bold text-slate-800">₹{totalOutstandingFees.toLocaleString()}</span>
                <span className="text-[10px] text-slate-400 block mt-0.5">
                  {orgFees.filter(f => f.status !== 'PAID').length} unpaid invoices
                </span>
              </div>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-xs flex items-center gap-4">
              <div className="p-3 bg-rose-50 text-rose-600 rounded-xl">
                <CheckSquare className="w-5 h-5" />
              </div>
              <div>
                <span className="text-slate-400 text-[10px] font-bold uppercase tracking-wider block">Pending Tasks</span>
                <span className="text-xl font-bold text-slate-800">
                  {pendingLeaves.length + pendingComplaints.length}
                </span>
                <span className="text-[10px] text-slate-400 block mt-0.5">
                  {pendingLeaves.length} Leaves, {pendingComplaints.length} Complaints
                </span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            {/* Occupancy and Capacity visualization */}
            <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-xs col-span-2 space-y-4">
              <div className="flex justify-between items-center border-b border-slate-50 pb-3">
                <div>
                  <h3 className="font-bold text-slate-800 text-sm">Residential Bed Capacities</h3>
                  <p className="text-[11px] text-slate-400">Capacity validation before student assignment is automatically enforced.</p>
                </div>
              </div>

              {orgHostels.length === 0 ? (
                <div className="py-8 text-center text-slate-400 text-xs">
                  No hostels registered. Start by configuring Newton or Curie halls.
                </div>
              ) : (
                <div className="space-y-4">
                  {orgHostels.map(h => {
                    const hostelRooms = orgRooms.filter(r => r.hostelId === h.id);
                    const hostelBeds = orgBeds.filter(b => rooms.find(r => r.id === b.roomId)?.hostelId === h.id);
                    const occupiedHostelBeds = hostelBeds.filter(b => b.status === 'OCCUPIED').length;
                    const totalHostelBeds = hostelBeds.length;
                    const hRate = totalHostelBeds > 0 ? Math.round((occupiedHostelBeds / totalHostelBeds) * 100) : 0;

                    return (
                      <div key={h.id} className="p-4 bg-slate-50 border border-slate-100 rounded-xl space-y-2">
                        <div className="flex justify-between items-center text-xs">
                          <span className="font-bold text-slate-700 flex items-center gap-1.5">
                            <Building2 className="w-3.5 h-3.5 text-indigo-500" />
                            {h.name} ({h.type})
                          </span>
                          <span className="font-semibold text-slate-600">{hRate}% Occupied</span>
                        </div>
                        <div className="w-full bg-slate-200 h-2.5 rounded-full overflow-hidden">
                          <div
                            className="bg-indigo-600 h-full rounded-full transition-all duration-500"
                            style={{ width: `${hRate}%` }}
                          />
                        </div>
                        <div className="flex justify-between items-center text-[10px] text-slate-400">
                          <span>{hostelRooms.length} Active Rooms</span>
                          <span>{occupiedHostelBeds} / {totalHostelBeds} beds occupied</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Notice Board Preview */}
            <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-xs space-y-4">
              <div className="flex justify-between items-center border-b border-slate-50 pb-3">
                <h3 className="font-bold text-slate-800 text-sm">Notice Board Feed</h3>
                <span className="text-[10px] text-slate-400 font-bold">{orgNotices.length} published</span>
              </div>

              {orgNotices.length === 0 ? (
                <div className="py-8 text-center text-slate-400 text-xs">
                  No notifications published to residents.
                </div>
              ) : (
                <div className="space-y-3.5 max-h-[300px] overflow-y-auto pr-1">
                  {orgNotices.map(n => (
                    <div key={n.id} className={`p-3 rounded-xl border text-xs space-y-1.5 ${n.isImportant ? 'bg-amber-50/50 border-amber-200' : 'bg-slate-50/50 border-slate-100'}`}>
                      <div className="flex justify-between items-start gap-2">
                        <span className={`font-bold text-slate-800 ${n.isImportant ? 'text-amber-800' : ''}`}>{n.title}</span>
                        {n.isImportant && (
                          <span className="px-1.5 py-0.5 bg-amber-200 text-amber-900 font-black text-[8px] rounded-sm tracking-wider uppercase">
                            URGENT
                          </span>
                        )}
                      </div>
                      <p className="text-[11px] text-slate-600 leading-relaxed">{n.content}</p>
                      <span className="block text-[9px] text-slate-400 font-mono mt-2">Published {n.createdAt.split('T')[0]} for {n.targetAudience}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>

          </div>
        </div>
      )}

      {/* --- HOSTELS & ROOMS TAB --- */}
      {activeTab === 'HOSTELS' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Hostel Setup & Selector (Left Sidebar) */}
          <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-xs space-y-5">
            <div className="flex justify-between items-center border-b border-slate-50 pb-3">
              <h3 className="font-bold text-slate-800 text-sm">Hostel Buildings</h3>
              <button
                onClick={() => setShowAddHostel(!showAddHostel)}
                className="p-1 hover:bg-slate-100 rounded text-indigo-600 transition"
                title="Add Hostel"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>

            {/* Form to Register Hostel */}
            {showAddHostel && (
              <form onSubmit={handleAddHostelSubmit} className="p-4 bg-slate-50 border border-indigo-100 rounded-xl space-y-3">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-500 uppercase">Building Name</label>
                  <input
                    type="text"
                    required
                    value={newHostelName}
                    onChange={e => setNewHostelName(e.target.value)}
                    placeholder="e.g. Newton Hall"
                    className="w-full text-xs p-2 rounded border border-slate-200 bg-white"
                  />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-500 uppercase">Gender / Type</label>
                    <select
                      value={newHostelType}
                      onChange={e => setNewHostelType(e.target.value)}
                      className="w-full text-xs p-2 rounded border border-slate-200 bg-white"
                    >
                      <option value="BOYS">BOYS</option>
                      <option value="GIRLS">GIRLS</option>
                      <option value="COED">COED</option>
                    </select>
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-500 uppercase">Campus Location</label>
                    <input
                      type="text"
                      required
                      value={newHostelLoc}
                      onChange={e => setNewHostelLoc(e.target.value)}
                      placeholder="e.g. North Quad"
                      className="w-full text-xs p-2 rounded border border-slate-200 bg-white"
                    />
                  </div>
                </div>
                <button
                  type="submit"
                  className="w-full py-1.5 bg-indigo-600 text-white rounded text-xs font-bold hover:bg-indigo-700 transition"
                >
                  Create Hostel
                </button>
              </form>
            )}

            {/* Hostel Selector list */}
            <div className="space-y-2">
              {orgHostels.map(h => (
                <div
                  key={h.id}
                  onClick={() => {
                    setSelectedHostelId(h.id);
                    setSelectedFloorId('');
                  }}
                  className={`p-3.5 rounded-xl border transition cursor-pointer flex justify-between items-center ${
                    selectedHostelId === h.id
                      ? 'border-indigo-200 bg-indigo-50/50 text-indigo-900 font-semibold shadow-xs'
                      : 'border-slate-100 hover:bg-slate-50 text-slate-700'
                  }`}
                >
                  <div>
                    <span className="text-xs block">{h.name}</span>
                    <span className="text-[10px] text-slate-400 font-mono mt-0.5 block">{h.type} • {h.location}</span>
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      deleteHostel(h.id);
                    }}
                    className="p-1 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded transition"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
              {orgHostels.length === 0 && (
                <p className="text-xs text-slate-400 text-center py-6">No hostels recorded. Create one above.</p>
              )}
            </div>
          </div>

          {/* Floors & Rooms Management (Right Panel) */}
          <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-xs col-span-2 space-y-6">
            {selectedHostelId ? (
              <>
                {/* 1. Floor Registry Section */}
                <div className="space-y-3">
                  <div className="flex justify-between items-center border-b border-slate-50 pb-2">
                    <h3 className="font-bold text-slate-800 text-xs uppercase tracking-wider">Configure Floors</h3>
                    <span className="text-[10px] text-slate-400">Step 1: Onboard Floors inside this Hostel</span>
                  </div>

                  <form onSubmit={handleAddFloorSubmit} className="flex gap-2 items-end">
                    <div className="w-24 space-y-1">
                      <label className="text-[9px] font-bold text-slate-400 uppercase">Floor Number</label>
                      <input
                        type="number"
                        required
                        value={newFloorNumber}
                        onChange={e => setNewFloorNumber(parseInt(e.target.value) || 0)}
                        className="w-full text-xs p-1.5 rounded border border-slate-200"
                      />
                    </div>
                    <div className="flex-1 space-y-1">
                      <label className="text-[9px] font-bold text-slate-400 uppercase">Floor Name Descriptor</label>
                      <input
                        type="text"
                        required
                        value={newFloorName}
                        onChange={e => setNewFloorName(e.target.value)}
                        placeholder="e.g. Ground Floor, Wing B First Floor"
                        className="w-full text-xs p-1.5 rounded border border-slate-200"
                      />
                    </div>
                    <button
                      type="submit"
                      className="px-3 py-2 bg-indigo-600 text-white font-bold rounded-lg text-xs hover:bg-indigo-700 transition"
                    >
                      Add Floor
                    </button>
                  </form>

                  {/* Floor tags selector */}
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {floors.filter(f => f.hostelId === selectedHostelId).map(f => (
                      <button
                        key={f.id}
                        onClick={() => setSelectedFloorId(f.id)}
                        className={`px-3 py-1 rounded-lg text-xs font-semibold transition ${
                          selectedFloorId === f.id
                            ? 'bg-indigo-600 text-white font-bold'
                            : 'bg-slate-100 hover:bg-slate-200 text-slate-600'
                        }`}
                      >
                        {f.name} (Lvl {f.number})
                      </button>
                    ))}
                    {floors.filter(f => f.hostelId === selectedHostelId).length === 0 && (
                      <p className="text-[10px] text-slate-400">No floors added to this building yet.</p>
                    )}
                  </div>
                </div>

                {/* 2. Room Registry Section */}
                {selectedFloorId && (
                  <div className="space-y-4 pt-4 border-t border-slate-55">
                    <div className="flex justify-between items-center border-b border-slate-50 pb-2">
                      <h3 className="font-bold text-slate-800 text-xs uppercase tracking-wider">Configure Rooms on Floor</h3>
                      <span className="text-[10px] text-slate-400">Step 2: Add individual rooms and capacity limits</span>
                    </div>

                    <form onSubmit={handleAddRoomSubmit} className="grid grid-cols-2 md:grid-cols-4 gap-3 items-end">
                      <div className="space-y-1">
                        <label className="text-[9px] font-bold text-slate-400 uppercase">Room Number</label>
                        <input
                          type="text"
                          required
                          value={newRoomNumber}
                          onChange={e => setNewRoomNumber(e.target.value)}
                          placeholder="e.g. 101, 203B"
                          className="w-full text-xs p-1.5 rounded border border-slate-200"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[9px] font-bold text-slate-400 uppercase">Type</label>
                        <select
                          value={newRoomType}
                          onChange={e => {
                            setNewRoomType(e.target.value);
                            // Auto estimate capacity
                            const capMap: Record<string, number> = { SINGLE: 1, DOUBLE: 2, TRIPLE: 3, QUAD: 4, DORM: 8 };
                            setNewRoomCap(capMap[e.target.value] || 2);
                          }}
                          className="w-full text-xs p-1.5 rounded border border-slate-200"
                        >
                          <option value="SINGLE">SINGLE</option>
                          <option value="DOUBLE">DOUBLE</option>
                          <option value="TRIPLE">TRIPLE</option>
                          <option value="QUAD">QUAD</option>
                          <option value="DORM">DORM</option>
                        </select>
                      </div>
                      <div className="space-y-1">
                        <label className="text-[9px] font-bold text-slate-400 uppercase">Capacity (Beds)</label>
                        <input
                          type="number"
                          required
                          value={newRoomCap}
                          onChange={e => setNewRoomCap(parseInt(e.target.value) || 1)}
                          className="w-full text-xs p-1.5 rounded border border-slate-200"
                        />
                      </div>
                      <button
                        type="submit"
                        className="w-full py-1.5 bg-indigo-600 text-white font-bold rounded-lg text-xs hover:bg-indigo-700 transition"
                      >
                        Create Room
                      </button>
                    </form>

                    {/* Rooms List for Selected Floor */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2">
                      {rooms.filter(r => r.floorId === selectedFloorId).map(r => {
                        const roomBeds = orgBeds.filter(b => b.roomId === r.id);
                        const occupiedCount = roomBeds.filter(b => b.status === 'OCCUPIED').length;

                        return (
                          <div key={r.id} className="p-4 border border-slate-150 rounded-xl bg-slate-50/50 space-y-3">
                            <div className="flex justify-between items-start">
                              <div>
                                <span className="font-bold text-slate-800 text-xs">Room {r.number}</span>
                                <span className="text-[10px] text-slate-400 block mt-0.5">{r.type} • Capacity: {r.capacity} Beds</span>
                              </div>
                              <button
                                onClick={() => deleteRoom(r.id)}
                                className="p-1 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded transition"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>

                            {/* Beds layout inside this room */}
                            <div className="space-y-2">
                              <span className="text-[9px] uppercase tracking-wider font-bold text-slate-400 block">Bed Layout Slots</span>
                              <div className="grid grid-cols-2 gap-2">
                                {roomBeds.map(b => {
                                  const occupant = orgStudents.find(s => s.id === b.allocatedStudentId);
                                  return (
                                    <div
                                      key={b.id}
                                      className={`p-2 rounded-lg border text-[10px] flex flex-col justify-between min-h-[50px] ${
                                        b.status === 'OCCUPIED'
                                          ? 'border-indigo-100 bg-indigo-50/30'
                                          : 'border-dashed border-slate-250 bg-white'
                                      }`}
                                    >
                                      <div className="flex justify-between items-center font-mono">
                                        <span className="font-bold text-slate-700">{b.number}</span>
                                        <span className={`px-1.5 py-0.2 rounded text-[8px] font-bold ${
                                          b.status === 'OCCUPIED' ? 'bg-indigo-100 text-indigo-800' : 'bg-emerald-100 text-emerald-800'
                                        }`}>
                                          {b.status}
                                        </span>
                                      </div>
                                      {occupant ? (
                                        <div className="mt-1 flex justify-between items-center">
                                          <span className="font-semibold text-slate-800 truncate max-w-[80px]" title={occupant.name}>
                                            {occupant.name}
                                          </span>
                                          <button
                                            onClick={() => deallocateStudentRoom(occupant.id)}
                                            className="text-[9px] text-rose-600 font-bold hover:underline"
                                          >
                                            Checkout
                                          </button>
                                        </div>
                                      ) : (
                                        <button
                                          onClick={() => {
                                            setAllocationBedId(b.id);
                                            setAllocationError('');
                                          }}
                                          className="mt-1.5 text-[9px] bg-slate-100 text-slate-600 font-bold py-0.5 rounded text-center hover:bg-slate-200"
                                        >
                                          + Allocate
                                        </button>
                                      )}
                                    </div>
                                  );
                                })}
                              </div>
                            </div>
                          </div>
                        );
                      })}
                      {rooms.filter(r => r.floorId === selectedFloorId).length === 0 && (
                        <p className="col-span-2 text-xs text-slate-400 text-center py-6">No rooms registered on this level.</p>
                      )}
                    </div>
                  </div>
                )}

                {/* 3. Real-time Allocation Box overlay when bed is clicked */}
                {allocationBedId && (
                  <div className="p-4 bg-indigo-50/50 border border-indigo-100 rounded-xl space-y-3">
                    <h4 className="text-xs font-bold text-indigo-900">
                      Allocate Student to Bed Slot: {beds.find(b => b.id === allocationBedId)?.number} (Room {rooms.find(r => r.id === beds.find(b => b.id === allocationBedId)?.roomId)?.number})
                    </h4>
                    <form onSubmit={handleAllocateRoom} className="flex gap-2 items-end">
                      <div className="flex-1 space-y-1">
                        <label className="text-[9px] font-bold text-slate-500 uppercase">Select Unallocated Student</label>
                        <select
                          required
                          value={allocationStudentId}
                          onChange={e => setAllocationStudentId(e.target.value)}
                          className="w-full text-xs p-1.5 rounded border border-slate-200 bg-white"
                        >
                          <option value="">-- Choose Student --</option>
                          {orgStudents.filter(s => !s.roomId).map(s => (
                            <option key={s.id} value={s.id}>
                              {s.name} ({s.rollNumber})
                            </option>
                          ))}
                        </select>
                      </div>
                      <div className="flex gap-1.5">
                        <button
                          type="button"
                          onClick={() => setAllocationBedId('')}
                          className="px-3 py-1.5 bg-slate-200 text-slate-700 rounded text-xs hover:bg-slate-300"
                        >
                          Cancel
                        </button>
                        <button
                          type="submit"
                          className="px-4 py-1.5 bg-indigo-600 text-white rounded text-xs font-bold hover:bg-indigo-700"
                        >
                          Allocate Slot
                        </button>
                      </div>
                    </form>
                    {allocationError && (
                      <p className="text-[10px] text-rose-600 font-bold">{allocationError}</p>
                    )}
                  </div>
                )}
              </>
            ) : (
              <div className="text-center py-12 text-slate-400">
                Create a hostel in the left column to begin configuring residential spaces.
              </div>
            )}
          </div>

        </div>
      )}

      {/* --- STUDENTS DIRECTORY TAB --- */}
      {activeTab === 'STUDENTS' && (
        <div className="space-y-5 animate-in fade-in-30">
          
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            {/* Search */}
            <div className="relative w-full sm:w-80">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={studentSearch}
                onChange={e => setStudentSearch(e.target.value)}
                placeholder="Search by name, roll, email, or room..."
                className="w-full pl-9 pr-4 py-2 border border-slate-200 rounded-xl text-xs font-medium focus:outline-indigo-600 bg-white"
              />
            </div>

            <button
              onClick={() => setShowAddStudentForm(!showAddStudentForm)}
              className="px-4 py-2 bg-indigo-600 text-white rounded-xl text-xs font-bold hover:bg-indigo-700 transition flex items-center gap-1.5"
            >
              <Plus className="w-4 h-4" />
              Add Student Record
            </button>
          </div>

          {/* Add Student Overlay form */}
          {showAddStudentForm && (
            <form onSubmit={handleAddStudentSubmit} className="bg-slate-50 p-6 rounded-2xl border border-indigo-100 shadow-xs space-y-4">
              <div className="border-b border-indigo-100 pb-2 flex justify-between items-center">
                <h3 className="font-bold text-slate-800 text-xs uppercase tracking-wider">Register Student Profile & Activation</h3>
                <span className="text-[10px] text-slate-400">Generates instant system account activation</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-500 uppercase">Full Name</label>
                  <input type="text" required value={studName} onChange={e => setStudName(e.target.value)} placeholder="Marcus Vance" className="w-full text-xs p-2 rounded border border-slate-200 bg-white" />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-500 uppercase">Email Address (Login)</label>
                  <input type="email" required value={studEmail} onChange={e => setStudEmail(e.target.value)} placeholder="marcus@school.edu" className="w-full text-xs p-2 rounded border border-slate-200 bg-white" />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-500 uppercase">Academic Roll Number</label>
                  <input type="text" required value={studRoll} onChange={e => setStudRoll(e.target.value)} placeholder="CS-2024-041" className="w-full text-xs p-2 rounded border border-slate-200 bg-white" />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-500 uppercase">Student Phone Number</label>
                  <input type="tel" required value={studPhone} onChange={e => setStudPhone(e.target.value)} placeholder="+1 (555) 432-8761" className="w-full text-xs p-2 rounded border border-slate-200 bg-white" />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-500 uppercase">Emergency Contact Name</label>
                  <input type="text" value={studParent} onChange={e => setStudParent(e.target.value)} placeholder="Thomas Vance" className="w-full text-xs p-2 rounded border border-slate-200 bg-white" />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-500 uppercase">Emergency Contact Phone</label>
                  <input type="tel" value={studParentPhone} onChange={e => setStudParentPhone(e.target.value)} placeholder="+1 (555) 432-8700" className="w-full text-xs p-2 rounded border border-slate-200 bg-white" />
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button type="button" onClick={() => setShowAddStudentForm(false)} className="px-4 py-2 bg-slate-200 text-slate-700 rounded-lg text-xs hover:bg-slate-300">Cancel</button>
                <button type="submit" className="px-5 py-2 bg-indigo-600 text-white rounded-lg text-xs font-bold hover:bg-indigo-700">Save Student Record</button>
              </div>
            </form>
          )}

          {/* Directory Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {orgStudents.filter(s =>
              s.name.toLowerCase().includes(studentSearch.toLowerCase()) ||
              s.rollNumber.toLowerCase().includes(studentSearch.toLowerCase()) ||
              s.email.toLowerCase().includes(studentSearch.toLowerCase())
            ).map(s => {
              const allocatedRoom = rooms.find(r => r.id === s.roomId);
              const allocatedHostel = hostels.find(h => h.id === s.hostelId);

              return (
                <div key={s.id} className="bg-white p-5 rounded-2xl border border-slate-100 shadow-xs flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="font-bold text-slate-800 text-sm">{s.name}</h4>
                        <span className="text-[10px] text-slate-400 font-mono mt-0.5 block">{s.rollNumber}</span>
                      </div>
                      <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold ${
                        s.status === 'ACTIVE' ? 'bg-emerald-50 text-emerald-700 border border-emerald-100' : 'bg-rose-50 text-rose-700'
                      }`}>
                        {s.status}
                      </span>
                    </div>

                    <div className="text-xs text-slate-500 space-y-1">
                      <p className="truncate"><strong>Email:</strong> {s.email}</p>
                      <p><strong>Phone:</strong> {s.phone}</p>
                      <p><strong>Parent:</strong> {s.parentName} ({s.parentPhone})</p>
                    </div>

                    <div className="pt-2 border-t border-slate-50 text-xs">
                      {allocatedRoom ? (
                        <div className="p-2 bg-indigo-50/40 rounded-lg text-indigo-900 font-medium">
                          Resident: {allocatedHostel?.name} <br />
                          Room: <strong className="font-black">{allocatedRoom.number}</strong>
                        </div>
                      ) : (
                        <span className="text-amber-600 font-semibold block text-[10px] uppercase tracking-wider py-1.5">
                          ⚠️ No Room Allocated
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="flex gap-2 justify-end pt-2 border-t border-slate-50">
                    <button
                      onClick={() => {
                        setSelectedStudentForView(s);
                      }}
                      className="px-2.5 py-1.5 bg-slate-100 text-slate-600 rounded text-[11px] font-bold hover:bg-slate-200 transition"
                    >
                      View Overlay
                    </button>
                    <button
                      onClick={() => deleteStudent(s.id)}
                      className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded transition"
                      title="Purge student record"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Detailed Overlay Modal */}
          {selectedStudentForView && (
            <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center z-40 p-4">
              <div className="bg-white p-6 rounded-2xl max-w-lg w-full border border-slate-200 space-y-4">
                <div className="flex justify-between items-center border-b border-slate-100 pb-3">
                  <h3 className="font-bold text-slate-800 text-sm">Detailed Record Overlay: {selectedStudentForView.name}</h3>
                  <button onClick={() => setSelectedStudentForView(null)} className="text-slate-400 hover:text-slate-600">×</button>
                </div>

                <div className="space-y-3 text-xs">
                  <div className="grid grid-cols-2 gap-2 text-slate-600">
                    <div><strong>Joined Date:</strong> {selectedStudentForView.joinedDate}</div>
                    <div><strong>Roll ID:</strong> {selectedStudentForView.rollNumber}</div>
                    <div><strong>Phone:</strong> {selectedStudentForView.phone}</div>
                    <div><strong>Emergency Contact:</strong> {selectedStudentForView.parentName} ({selectedStudentForView.parentPhone})</div>
                  </div>

                  {/* Fee statement inside overlay */}
                  <div className="pt-3 border-t border-slate-100">
                    <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Historical Dues</span>
                    <div className="space-y-1.5 mt-1.5">
                      {orgFees.filter(f => f.studentId === selectedStudentForView.id).map(f => (
                        <div key={f.id} className="flex justify-between items-center p-2 rounded bg-slate-50 text-[11px]">
                          <div>
                            <span className="font-bold text-slate-700">{f.title}</span>
                            <span className="text-[9px] text-slate-400 block">Due {f.dueDate}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="font-mono font-bold text-slate-800">₹{f.amount}</span>
                            <span className={`px-1.5 py-0.2 rounded text-[8px] font-bold ${
                              f.status === 'PAID' ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'
                            }`}>
                              {f.status}
                            </span>
                          </div>
                        </div>
                      ))}
                      {orgFees.filter(f => f.studentId === selectedStudentForView.id).length === 0 && (
                        <span className="text-[11px] text-slate-400">No outstanding or historical dues.</span>
                      )}
                    </div>
                  </div>

                  {/* Attendance log in overlay */}
                  <div className="pt-3 border-t border-slate-100">
                    <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Attendance Register</span>
                    <div className="flex flex-wrap gap-1 mt-1.5">
                      {attendance.filter(a => a.studentId === selectedStudentForView.id).slice(-6).map(a => (
                        <span
                          key={a.id}
                          className={`px-2 py-0.5 rounded text-[9px] font-mono font-bold ${
                            a.status === 'PRESENT'
                              ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                              : a.status === 'ABSENT'
                              ? 'bg-rose-50 text-rose-700 border border-rose-200'
                              : 'bg-indigo-50 text-indigo-700 border border-indigo-200'
                          }`}
                        >
                          {a.date}: {a.status}
                        </span>
                      ))}
                      {attendance.filter(a => a.studentId === selectedStudentForView.id).length === 0 && (
                        <span className="text-[11px] text-slate-400">No attendance registered.</span>
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex justify-end pt-3">
                  <button onClick={() => setSelectedStudentForView(null)} className="px-4 py-2 bg-indigo-600 text-white font-bold rounded-lg text-xs">
                    Close Details
                  </button>
                </div>
              </div>
            </div>
          )}

        </div>
      )}

      {/* --- FINANCE TAB --- */}
      {activeTab === 'FINANCE' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-in fade-in-30">
          
          {/* Issue Fee Panel */}
          <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-xs space-y-4">
            <h3 className="font-bold text-slate-800 text-xs uppercase tracking-wider border-b border-slate-50 pb-2">Issue Residential Invoice</h3>
            
            <form onSubmit={handleAddFeeSubmit} className="space-y-3">
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-500 uppercase">Select Target Student</label>
                <select
                  required
                  value={feeStudentId}
                  onChange={e => setFeeStudentId(e.target.value)}
                  className="w-full text-xs p-2 rounded border border-slate-200 bg-white"
                >
                  <option value="">-- Choose Student --</option>
                  {orgStudents.map(s => (
                    <option key={s.id} value={s.id}>{s.name} ({s.rollNumber})</option>
                  ))}
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-500 uppercase">Particulars Description</label>
                <input
                  type="text"
                  required
                  value={feeTitle}
                  onChange={e => setFeeTitle(e.target.value)}
                  placeholder="e.g. Fall Term Residential Rent 2026"
                  className="w-full text-xs p-2 rounded border border-slate-200"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-500 uppercase">Amount (₹)</label>
                  <input
                    type="number"
                    required
                    value={feeAmount}
                    onChange={e => setFeeAmount(parseInt(e.target.value) || 0)}
                    className="w-full text-xs p-2 rounded border border-slate-200"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-500 uppercase">Due Date</label>
                  <input
                    type="date"
                    required
                    value={feeDue}
                    onChange={e => setFeeDue(e.target.value)}
                    className="w-full text-xs p-2 rounded border border-slate-200"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-2 bg-indigo-600 text-white rounded text-xs font-bold hover:bg-indigo-700 transition"
              >
                Issue Invoice & Bill Student
              </button>
            </form>
          </div>

          {/* Fee Invoices Database list */}
          <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-xs col-span-2 space-y-4">
            <h3 className="font-bold text-slate-800 text-xs uppercase tracking-wider border-b border-slate-50 pb-2">Financial Accounting Statements</h3>

            <div className="overflow-x-auto text-xs">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-100 text-[10px] font-bold text-slate-400 uppercase">
                    <th className="p-3">Student Name</th>
                    <th className="p-3">Description</th>
                    <th className="p-3">Amount</th>
                    <th className="p-3">Due Date</th>
                    <th className="p-3">Status</th>
                    <th className="p-3 text-right">Receipt</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {orgFees.map(f => {
                    const student = orgStudents.find(s => s.id === f.studentId);
                    return (
                      <tr key={f.id} className="hover:bg-slate-50/50">
                        <td className="p-3">
                          <span className="font-bold text-slate-800 block">{student?.name}</span>
                          <span className="text-[10px] text-slate-400 font-mono block">{student?.rollNumber}</span>
                        </td>
                        <td className="p-3 text-slate-600 font-medium">{f.title}</td>
                        <td className="p-3 font-mono font-bold text-slate-800">₹{f.amount}</td>
                        <td className="p-3 font-mono text-slate-500">{f.dueDate}</td>
                        <td className="p-3">
                          <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                            f.status === 'PAID'
                              ? 'bg-emerald-50 text-emerald-800 border border-emerald-100'
                              : f.status === 'OVERDUE'
                              ? 'bg-rose-50 text-rose-800 border border-rose-150 animate-pulse'
                              : 'bg-amber-50 text-amber-800 border border-amber-100'
                          }`}>
                            {f.status}
                          </span>
                        </td>
                        <td className="p-3 text-right">
                          {f.status === 'PAID' ? (
                            <button
                              onClick={() => setViewingReceiptFee(f)}
                              className="px-2 py-1 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 rounded text-[10px] font-bold transition flex items-center gap-1 ml-auto"
                            >
                              <Eye className="w-3 h-3" />
                              View
                            </button>
                          ) : (
                            <span className="text-[10px] text-slate-400 italic">Unpaid Invoice</span>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                  {orgFees.length === 0 && (
                    <tr>
                      <td colSpan={6} className="text-center py-8 text-slate-400">No invoices issued.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* Receipt Modal Trigger */}
          {viewingReceiptFee && (
            <ReceiptModal
              fee={viewingReceiptFee}
              student={orgStudents.find(s => s.id === viewingReceiptFee.studentId)!}
              organization={organization!}
              onClose={() => setViewingReceiptFee(null)}
            />
          )}

        </div>
      )}

      {/* --- WORKFLOWS TAB --- */}
      {activeTab === 'WORKFLOWS' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 animate-in fade-in-30">
          
          {/* Leaves Approval Workspace */}
          <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-xs space-y-4">
            <h3 className="font-bold text-slate-800 text-xs uppercase tracking-wider border-b border-slate-50 pb-2">Leave Approval Workflow loop</h3>
            
            <div className="space-y-4">
              {orgLeaves.map(lv => {
                const student = orgStudents.find(s => s.id === lv.studentId);
                const isPendingAdmin = lv.status === 'PENDING_ADMIN';

                return (
                  <div key={lv.id} className="p-4 bg-slate-50 border border-slate-150 rounded-xl space-y-3">
                    <div className="flex justify-between items-start">
                      <div>
                        <span className="font-bold text-slate-800 text-xs">{student?.name} ({student?.rollNumber})</span>
                        <span className="text-[10px] text-slate-400 block mt-0.5">Applied on {lv.createdAt.split('T')[0]} • Type: {lv.type}</span>
                      </div>
                      <span className={`px-2 py-0.5 rounded text-[10px] font-black uppercase tracking-wider ${
                        lv.status === 'APPROVED' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                      }`}>
                        {lv.status.replace('_', ' ')}
                      </span>
                    </div>

                    <div className="text-xs text-slate-600 bg-white p-2.5 rounded-lg border border-slate-100">
                      <strong>Reason for Leave:</strong> {lv.reason} <br />
                      <strong className="block mt-1 font-mono text-[11px]">Duration: {lv.startDate} to {lv.endDate}</strong>
                    </div>

                    {/* Warden Action details */}
                    {lv.wardenActionBy && (
                      <div className="p-2 bg-slate-100 rounded text-[10px] text-slate-500 font-medium">
                        <strong>Warden recommendation:</strong> {lv.wardenRemarks || 'None'} (Signoff date: {lv.wardenActionDate})
                      </div>
                    )}

                    {/* Action buttons if Pending Admin */}
                    {isPendingAdmin ? (
                      <div className="space-y-2 pt-2 border-t border-slate-100">
                        <textarea
                          placeholder="Provide final administrator comments..."
                          value={workflowRemarks}
                          onChange={e => setWorkflowRemarks(e.target.value)}
                          className="w-full text-xs p-2 rounded border border-slate-200 bg-white"
                          rows={2}
                        />
                        <div className="flex gap-2 justify-end">
                          <button
                            onClick={() => {
                              rejectLeaveAdmin(lv.id, workflowRemarks);
                              setWorkflowRemarks('');
                            }}
                            className="px-3 py-1.5 bg-rose-50 text-rose-700 font-bold hover:bg-rose-100 rounded text-xs"
                          >
                            Reject Application
                          </button>
                          <button
                            onClick={() => {
                              approveLeaveAdmin(lv.id, workflowRemarks);
                              setWorkflowRemarks('');
                            }}
                            className="px-4 py-1.5 bg-emerald-600 text-white font-bold hover:bg-emerald-700 rounded text-xs"
                          >
                            Approve Leave
                          </button>
                        </div>
                      </div>
                    ) : (
                      lv.adminActionBy && (
                        <div className="p-2 bg-indigo-50 text-indigo-900 rounded text-[10px] font-medium">
                          <strong>Admin Signoff:</strong> {lv.adminRemarks || 'Approved'} (Approved on {lv.adminActionDate})
                        </div>
                      )
                    )}
                  </div>
                );
              })}
              {orgLeaves.length === 0 && (
                <p className="text-xs text-slate-400 text-center py-6">No active leave applications found.</p>
              )}
            </div>
          </div>

          {/* Complaints resolution workspace */}
          <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-xs space-y-4">
            <h3 className="font-bold text-slate-800 text-xs uppercase tracking-wider border-b border-slate-50 pb-2">Facilities & Maintenance complaints tracking</h3>

            <div className="space-y-4">
              {orgComplaints.map(comp => {
                const student = orgStudents.find(s => s.id === comp.studentId);
                const isPending = comp.status === 'PENDING';

                return (
                  <div key={comp.id} className="p-4 bg-slate-50 border border-slate-150 rounded-xl space-y-3">
                    <div className="flex justify-between items-start">
                      <div>
                        <span className="font-bold text-slate-800 text-xs">{comp.title}</span>
                        <span className="text-[10px] text-slate-400 block mt-0.5">
                          Filed by {student?.name} • Category: {comp.category}
                        </span>
                      </div>
                      <span className={`px-2 py-0.5 rounded text-[10px] font-black uppercase tracking-wider ${
                        comp.status === 'RESOLVED' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                      }`}>
                        {comp.status}
                      </span>
                    </div>

                    <div className="text-xs text-slate-600 bg-white p-2.5 rounded-lg border border-slate-100">
                      <strong>Details:</strong> {comp.description} <br />
                      <strong className="block mt-1 font-mono text-[10px]">Severity Rating: {comp.severity}</strong>
                    </div>

                    {/* Action buttons */}
                    {isPending ? (
                      <div className="space-y-2 pt-2 border-t border-slate-100">
                        <textarea
                          placeholder="Provide maintenance solution logs / remarks..."
                          value={workflowRemarks}
                          onChange={e => setWorkflowRemarks(e.target.value)}
                          className="w-full text-xs p-2 rounded border border-slate-200 bg-white"
                          rows={2}
                        />
                        <div className="flex gap-2 justify-end">
                          <button
                            onClick={() => {
                              resolveComplaintAdmin(comp.id, workflowRemarks);
                              setWorkflowRemarks('');
                            }}
                            className="px-4 py-1.5 bg-emerald-600 text-white font-bold hover:bg-emerald-700 rounded text-xs"
                          >
                            Mark Action Completed / Resolved
                          </button>
                        </div>
                      </div>
                    ) : (
                      comp.adminActionBy && (
                        <div className="p-2 bg-indigo-50 text-indigo-900 rounded text-[10px] font-medium">
                          <strong>Admin Action:</strong> {comp.adminRemarks} (Completed on {comp.adminActionDate})
                        </div>
                      )
                    )}
                  </div>
                );
              })}
              {orgComplaints.length === 0 && (
                <p className="text-xs text-slate-400 text-center py-6">No facilities/maintenance complaints registered.</p>
              )}
            </div>
          </div>

        </div>
      )}

      {/* --- NOTICES BOARD TAB --- */}
      {activeTab === 'NOTICES' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-in fade-in-30">
          
          {/* Publish Notice form */}
          <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-xs space-y-4">
            <h3 className="font-bold text-slate-800 text-xs uppercase tracking-wider border-b border-slate-50 pb-2">Publish Notice board advisory</h3>
            
            <form onSubmit={handleNoticeSubmit} className="space-y-3">
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-500 uppercase">Advisory Title</label>
                <input
                  type="text"
                  required
                  value={noticeTitle}
                  onChange={e => setNoticeTitle(e.target.value)}
                  placeholder="e.g. Electrical shut down this Saturday"
                  className="w-full text-xs p-2 rounded border border-slate-200"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-500 uppercase">Notice Content details</label>
                <textarea
                  required
                  value={noticeContent}
                  onChange={e => setNoticeContent(e.target.value)}
                  placeholder="Specify absolute timelines, backup operations, and guidelines for residents..."
                  className="w-full text-xs p-2 rounded border border-slate-200"
                  rows={4}
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-500 uppercase">Target Audience</label>
                  <select
                    value={noticeAudience}
                    onChange={e => setNoticeAudience(e.target.value)}
                    className="w-full text-xs p-2 rounded border border-slate-200 bg-white"
                  >
                    <option value="ALL">ALL USERS</option>
                    <option value="STUDENTS">STUDENTS ONLY</option>
                    <option value="STAFF">WARDEN / STAFF</option>
                  </select>
                </div>
                <div className="space-y-1 flex items-center pt-5">
                  <label className="text-xs text-slate-700 font-bold flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={noticeImportant}
                      onChange={e => setNoticeImportant(e.target.checked)}
                      className="rounded border-slate-300 text-indigo-600"
                    />
                    Mark Urgent 🚨
                  </label>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-2 bg-indigo-600 text-white rounded text-xs font-bold hover:bg-indigo-700 transition"
              >
                Broadcast Notice Board Announcement
              </button>
            </form>
          </div>

          {/* Published notices management */}
          <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-xs col-span-2 space-y-4">
            <h3 className="font-bold text-slate-800 text-xs uppercase tracking-wider border-b border-slate-50 pb-2">Active broadcast advisories</h3>

            <div className="space-y-3.5">
              {orgNotices.map(n => (
                <div key={n.id} className="p-4 border border-slate-100 bg-slate-50/50 rounded-xl flex justify-between items-start gap-4">
                  <div className="space-y-1.5 flex-1">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-slate-800 text-xs">{n.title}</span>
                      {n.isImportant && (
                        <span className="px-1.5 py-0.2 bg-amber-100 text-amber-800 font-black text-[8px] rounded">
                          URGENT
                        </span>
                      )}
                      <span className="px-1.5 py-0.2 bg-slate-200 text-slate-700 rounded text-[8px] font-bold">
                        Target: {n.targetAudience}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed">{n.content}</p>
                    <span className="block text-[9px] text-slate-400 font-mono">Date Published: {n.createdAt.split('T')[0]}</span>
                  </div>
                  
                  <button
                    onClick={() => deleteNotice(n.id)}
                    className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded transition"
                    title="Remove broadcast"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
              {orgNotices.length === 0 && (
                <p className="text-xs text-slate-400 text-center py-8">No notices broadcasts cataloged.</p>
              )}
            </div>
          </div>

        </div>
      )}

    </div>
  );
};
