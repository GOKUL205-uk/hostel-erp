/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import {
  Organization,
  User,
  Hostel,
  Floor,
  Room,
  Bed,
  Student,
  Attendance,
  Fee,
  Complaint,
  Leave,
  Notice,
  RoleType,
} from '../types/erp';
import {
  SEED_ORGANIZATIONS,
  SEED_USERS,
  SEED_HOSTELS,
  SEED_FLOORS,
  SEED_ROOMS,
  SEED_BEDS,
  SEED_STUDENTS,
  SEED_ATTENDANCE,
  SEED_FEES,
  SEED_COMPLAINTS,
  SEED_LEAVES,
  SEED_NOTICES,
} from '../data/seedData';

interface ERPContextType {
  // Current session/simulation state
  currentOrgId: string | null; // null means Super Admin view
  currentUser: User | null;
  allUsers: User[];
  organizations: Organization[];
  hostels: Hostel[];
  floors: Floor[];
  rooms: Room[];
  beds: Bed[];
  students: Student[];
  attendance: Attendance[];
  fees: Fee[];
  complaints: Complaint[];
  leaves: Leave[];
  notices: Notice[];

  // Tenant / Role context changers
  switchTenant: (orgId: string | null) => void;
  switchUser: (userId: string) => void;
  resetDatabase: () => void;
  login: (email: string, password: string, userId?: string) => { success: boolean; message?: string };
  logout: () => void;

  // Global triggers
  addToast: (message: string, type: 'success' | 'error' | 'info') => void;

  // Actions - Super Admin
  addOrganization: (name: string, code: string, address: string, adminName?: string, adminEmail?: string) => void;
  updateOrganization: (id: string, updates: Partial<Organization>) => void;
  deleteOrganization: (id: string) => void;

  // Actions - Admin
  addHostel: (name: string, type: Hostel['type'], location: string) => void;
  deleteHostel: (id: string) => void;
  addFloor: (hostelId: string, number: number, name: string) => void;
  addRoom: (floorId: string, hostelId: string, number: string, type: Room['type'], capacity: number) => void;
  deleteRoom: (id: string) => void;
  allocateStudentRoom: (studentId: string, bedId: string) => { success: boolean; error?: string };
  deallocateStudentRoom: (studentId: string) => void;
  addNotice: (title: string, content: string, targetAudience: Notice['targetAudience'], isImportant: boolean) => void;
  deleteNotice: (id: string) => void;
  addFee: (studentId: string, title: string, amount: number, dueDate: string) => void;
  addStudent: (name: string, email: string, rollNumber: string, phone: string, parentName: string, parentPhone: string, joinedDate: string) => void;
  updateStudent: (studentId: string, updates: Partial<Student>) => void;
  deleteStudent: (studentId: string) => void;

  // Actions - Warden / Staff
  recordDailyAttendance: (date: string, records: Array<{ studentId: string; status: Attendance['status']; remarks?: string }>) => void;
  approveLeaveWarden: (leaveId: string, remarks: string) => void;
  rejectLeaveWarden: (leaveId: string, remarks: string) => void;
  recommendComplaintWarden: (complaintId: string, remarks: string) => void;

  // Actions - Student
  applyLeave: (reason: string, startDate: string, endDate: string, type: Leave['type']) => void;
  fileComplaint: (title: string, description: string, category: Complaint['category'], severity: Complaint['severity']) => void;
  payFee: (feeId: string, paymentMethod: string) => void;

  // Approval Workflows
  approveLeaveAdmin: (leaveId: string, remarks: string) => void;
  rejectLeaveAdmin: (leaveId: string, remarks: string) => void;
  resolveComplaintAdmin: (complaintId: string, remarks: string) => void;
}

export interface ToastMessage {
  id: string;
  message: string;
  type: 'success' | 'error' | 'info';
}

const ERPContext = createContext<ERPContextType | undefined>(undefined);

export const ERPProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  // Toast notifications state
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  // Core databases
  const [organizations, setOrganizations] = useState<Organization[]>([]);
  const [allUsers, setAllUsers] = useState<User[]>([]);
  const [hostels, setHostels] = useState<Hostel[]>([]);
  const [floors, setFloors] = useState<Floor[]>([]);
  const [rooms, setRooms] = useState<Room[]>([]);
  const [beds, setBeds] = useState<Bed[]>([]);
  const [students, setStudents] = useState<Student[]>([]);
  const [attendance, setAttendance] = useState<Attendance[]>([]);
  const [fees, setFees] = useState<Fee[]>([]);
  const [complaints, setComplaints] = useState<Complaint[]>([]);
  const [leaves, setLeaves] = useState<Leave[]>([]);
  const [notices, setNotices] = useState<Notice[]>([]);

  // Simulation controls
  const [currentOrgId, setCurrentOrgId] = useState<string | null>(null);
  const [currentUser, setCurrentUser] = useState<User | null>(null);

  // Initialize and load from local storage
  useEffect(() => {
    const loadData = <T,>(key: string, seed: T): T => {
      const stored = localStorage.getItem(`hostel_erp_${key}`);
      if (stored) {
        try {
          return JSON.parse(stored) as T;
        } catch {
          return seed;
        }
      }
      return seed;
    };

    const loadedOrgs = loadData('organizations', SEED_ORGANIZATIONS);
    let loadedUsers = loadData('users', SEED_USERS);
    
    // Dynamic upgrade of SUPER_ADMIN credentials inside existing localStorage
    let userUpdated = false;
    loadedUsers = loadedUsers.map(u => {
      if (u.role === 'SUPER_ADMIN' && (u.email !== 'gokuluk2022@gmail.com' || u.name !== 'Gokul (Super Admin)')) {
        userUpdated = true;
        return {
          ...u,
          email: 'gokuluk2022@gmail.com',
          name: 'Gokul (Super Admin)',
        };
      }
      return u;
    });

    if (userUpdated) {
      localStorage.setItem('hostel_erp_users', JSON.stringify(loadedUsers));
    }

    const loadedHostels = loadData('hostels', SEED_HOSTELS);
    const loadedFloors = loadData('floors', SEED_FLOORS);
    const loadedRooms = loadData('rooms', SEED_ROOMS);
    const loadedBeds = loadData('beds', SEED_BEDS);
    const loadedStudents = loadData('students', SEED_STUDENTS);
    const loadedAttendance = loadData('attendance', SEED_ATTENDANCE);
    const loadedFees = loadData('fees', SEED_FEES);
    const loadedComplaints = loadData('complaints', SEED_COMPLAINTS);
    const loadedLeaves = loadData('leaves', SEED_LEAVES);
    const loadedNotices = loadData('notices', SEED_NOTICES);

    setOrganizations(loadedOrgs);
    setAllUsers(loadedUsers);
    setHostels(loadedHostels);
    setFloors(loadedFloors);
    setRooms(loadedRooms);
    setBeds(loadedBeds);
    setStudents(loadedStudents);
    setAttendance(loadedAttendance);
    setFees(loadedFees);
    setComplaints(loadedComplaints);
    setLeaves(loadedLeaves);
    setNotices(loadedNotices);

    // Check if there is an active session
    const sessionUserId = localStorage.getItem('hostel_erp_session_user_id');
    const defaultUser = sessionUserId ? (loadedUsers.find(u => u.id === sessionUserId) || null) : null;
    setCurrentUser(defaultUser);
    setCurrentOrgId(defaultUser ? defaultUser.organizationId : null);
  }, []);

  // Sync state to local storage helper
  const syncToStorage = (key: string, data: any) => {
    localStorage.setItem(`hostel_erp_${key}`, JSON.stringify(data));
  };

  const addToast = (message: string, type: 'success' | 'error' | 'info') => {
    const id = Date.now().toString();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 4000);
  };

  const resetDatabase = () => {
    localStorage.clear();
    setOrganizations(SEED_ORGANIZATIONS);
    setAllUsers(SEED_USERS);
    setHostels(SEED_HOSTELS);
    setFloors(SEED_FLOORS);
    setRooms(SEED_ROOMS);
    setBeds(SEED_BEDS);
    setStudents(SEED_STUDENTS);
    setAttendance(SEED_ATTENDANCE);
    setFees(SEED_FEES);
    setComplaints(SEED_COMPLAINTS);
    setLeaves(SEED_LEAVES);
    setNotices(SEED_NOTICES);

    const defaultUser = SEED_USERS.find(u => u.id === 'usr-oak-admin') || SEED_USERS[0];
    setCurrentUser(defaultUser);
    setCurrentOrgId(defaultUser.organizationId);
    
    addToast('Database has been reset to original high-fidelity seed data!', 'success');
  };

  const switchTenant = (orgId: string | null) => {
    setCurrentOrgId(orgId);
    if (orgId === null) {
      // Find a super admin
      const superUser = allUsers.find(u => u.role === 'SUPER_ADMIN');
      if (superUser) {
        setCurrentUser(superUser);
        localStorage.setItem('hostel_erp_session_user_id', superUser.id);
      }
    } else {
      // Find first user of this org
      const orgUser = allUsers.find(u => u.organizationId === orgId);
      if (orgUser) {
        setCurrentUser(orgUser);
        localStorage.setItem('hostel_erp_session_user_id', orgUser.id);
      }
    }
    addToast(`Switched workspace context`, 'info');
  };

  const switchUser = (userId: string) => {
    const user = allUsers.find(u => u.id === userId);
    if (user) {
      setCurrentUser(user);
      setCurrentOrgId(user.organizationId);
      localStorage.setItem('hostel_erp_session_user_id', user.id);
      addToast(`Logged in as ${user.name} (${user.role})`, 'success');
    }
  };

  const login = (email: string, password: string, userId?: string): { success: boolean; message?: string } => {
    const trimmedEmail = email.trim().toLowerCase();
    let user: User | undefined;
    
    if (userId) {
      user = allUsers.find(u => u.id === userId);
    } else {
      user = allUsers.find(u => u.email.trim().toLowerCase() === trimmedEmail);
    }

    if (!user) {
      return { success: false, message: 'No registered user found with this email.' };
    }

    // Determine the expected password (the email prefix before the @ symbol)
    const expectedPassword = user.email.split('@')[0];
    if (password !== expectedPassword) {
      return { success: false, message: 'Incorrect password. Password is the portion of your email before the @ symbol.' };
    }

    setCurrentUser(user);
    setCurrentOrgId(user.organizationId);
    localStorage.setItem('hostel_erp_session_user_id', user.id);
    addToast(`Welcome back, ${user.name}!`, 'success');
    return { success: true };
  };

  const logout = () => {
    setCurrentUser(null);
    setCurrentOrgId(null);
    localStorage.removeItem('hostel_erp_session_user_id');
    addToast('Logged out successfully.', 'info');
  };

  // --- ACTIONS: SUPER ADMIN ---
  const addOrganization = (name: string, code: string, address: string, adminName?: string, adminEmail?: string) => {
    const newOrg: Organization = {
      id: `org-${Date.now()}`,
      name,
      code: code.toUpperCase().trim(),
      address,
      status: 'ACTIVE',
      createdAt: new Date().toISOString(),
    };
    
    // Auto-create or use custom Admin for this org
    const finalAdminEmail = adminEmail && adminEmail.trim() ? adminEmail.trim() : `admin@${code.toLowerCase()}.edu`;
    const finalAdminName = adminName && adminName.trim() ? adminName.trim() : `Admin - ${name}`;

    const newAdminUser: User = {
      id: `usr-admin-${Date.now()}`,
      organizationId: newOrg.id,
      email: finalAdminEmail,
      name: finalAdminName,
      role: 'ADMIN',
      status: 'ACTIVE',
    };

    setOrganizations(prevOrgs => {
      const updatedOrgs = [...prevOrgs, newOrg];
      syncToStorage('organizations', updatedOrgs);
      return updatedOrgs;
    });

    setAllUsers(prevUsers => {
      const updatedUsers = [...prevUsers, newAdminUser];
      syncToStorage('users', updatedUsers);
      return updatedUsers;
    });

    addToast(`Organization "${name}" successfully registered. Administrator "${finalAdminName}" created. Password is: "${finalAdminEmail.split('@')[0]}".`, 'success');
  };

  const updateOrganization = (id: string, updates: Partial<Organization>) => {
    const updated = organizations.map(org => org.id === id ? { ...org, ...updates } : org);
    setOrganizations(updated);
    syncToStorage('organizations', updated);
    addToast(`Organization details updated`, 'success');
  };

  const deleteOrganization = (id: string) => {
    // Prevent deleting default org completely if that's the current context
    if (currentOrgId === id) {
      setCurrentOrgId(null);
    }

    const updatedOrgs = organizations.filter(o => o.id !== id);
    const updatedUsers = allUsers.filter(u => u.organizationId !== id);
    const updatedHostels = hostels.filter(h => h.organizationId !== id);
    const updatedFloors = floors.filter(f => f.organizationId !== id);
    const updatedRooms = rooms.filter(r => r.organizationId !== id);
    const updatedBeds = beds.filter(b => b.organizationId !== id);
    const updatedStudents = students.filter(s => s.organizationId !== id);
    const updatedAttendance = attendance.filter(a => a.organizationId !== id);
    const updatedFees = fees.filter(f => f.organizationId !== id);
    const updatedComplaints = complaints.filter(c => c.organizationId !== id);
    const updatedLeaves = leaves.filter(l => l.organizationId !== id);
    const updatedNotices = notices.filter(n => n.organizationId !== id);

    setOrganizations(updatedOrgs);
    setAllUsers(updatedUsers);
    setHostels(updatedHostels);
    setFloors(updatedFloors);
    setRooms(updatedRooms);
    setBeds(updatedBeds);
    setStudents(updatedStudents);
    setAttendance(updatedAttendance);
    setFees(updatedFees);
    setComplaints(updatedComplaints);
    setLeaves(updatedLeaves);
    setNotices(updatedNotices);

    syncToStorage('organizations', updatedOrgs);
    syncToStorage('users', updatedUsers);
    syncToStorage('hostels', updatedHostels);
    syncToStorage('floors', updatedFloors);
    syncToStorage('rooms', updatedRooms);
    syncToStorage('beds', updatedBeds);
    syncToStorage('students', updatedStudents);
    syncToStorage('attendance', updatedAttendance);
    syncToStorage('fees', updatedFees);
    syncToStorage('complaints', updatedComplaints);
    syncToStorage('leaves', updatedLeaves);
    syncToStorage('notices', updatedNotices);

    addToast(`Organization deleted with all associated hostels, residents, and records.`, 'success');
  };

  // --- ACTIONS: ADMIN ---
  const addHostel = (name: string, type: Hostel['type'], location: string) => {
    if (!currentOrgId) return;
    const newHostel: Hostel = {
      id: `hst-${Date.now()}`,
      organizationId: currentOrgId,
      name,
      type,
      location,
      status: 'ACTIVE',
    };
    const updated = [...hostels, newHostel];
    setHostels(updated);
    syncToStorage('hostels', updated);
    addToast(`Hostel "${name}" added successfully`, 'success');
  };

  const deleteHostel = (id: string) => {
    // Cascade warning: Check if students reside in it
    const activeStudents = students.filter(s => s.hostelId === id);
    if (activeStudents.length > 0) {
      addToast(`Cannot delete hostel. There are ${activeStudents.length} active students allocated to it.`, 'error');
      return;
    }
    const updated = hostels.filter(h => h.id !== id);
    setHostels(updated);
    syncToStorage('hostels', updated);
    addToast('Hostel removed successfully', 'success');
  };

  const addFloor = (hostelId: string, number: number, name: string) => {
    if (!currentOrgId) return;
    const newFloor: Floor = {
      id: `flr-${Date.now()}`,
      hostelId,
      organizationId: currentOrgId,
      number,
      name,
    };
    const updated = [...floors, newFloor];
    setFloors(updated);
    syncToStorage('floors', updated);
    addToast(`Floor "${name}" registered`, 'success');
  };

  const addRoom = (floorId: string, hostelId: string, number: string, type: Room['type'], capacity: number) => {
    if (!currentOrgId) return;
    const newRoom: Room = {
      id: `rm-${Date.now()}`,
      floorId,
      hostelId,
      organizationId: currentOrgId,
      number,
      type,
      capacity,
    };

    // Auto-create Beds for this room
    const newBeds: Bed[] = Array.from({ length: capacity }).map((_, i) => ({
      id: `bed-${Date.now()}-${i}`,
      roomId: newRoom.id,
      organizationId: currentOrgId,
      number: `Bed ${String.fromCharCode(65 + i)}`, // Bed A, Bed B, etc
      status: 'VACANT',
    }));

    const updatedRooms = [...rooms, newRoom];
    const updatedBeds = [...beds, ...newBeds];

    setRooms(updatedRooms);
    setBeds(updatedBeds);
    syncToStorage('rooms', updatedRooms);
    syncToStorage('beds', updatedBeds);
    addToast(`Room ${number} added with ${capacity} automatically provisioned bed slots`, 'success');
  };

  const deleteRoom = (id: string) => {
    const occupied = beds.filter(b => b.roomId === id && b.status === 'OCCUPIED');
    if (occupied.length > 0) {
      addToast(`Cannot delete room. ${occupied.length} beds are currently occupied.`, 'error');
      return;
    }
    const updatedRooms = rooms.filter(r => r.id !== id);
    const updatedBeds = beds.filter(b => b.roomId !== id);
    setRooms(updatedRooms);
    setBeds(updatedBeds);
    syncToStorage('rooms', updatedRooms);
    syncToStorage('beds', updatedBeds);
    addToast('Room and associated bed records deleted', 'success');
  };

  const allocateStudentRoom = (studentId: string, bedId: string): { success: boolean; error?: string } => {
    if (!currentOrgId) return { success: false, error: 'No active organization' };
    
    const student = students.find(s => s.id === studentId);
    if (!student) return { success: false, error: 'Student not found' };

    const targetBed = beds.find(b => b.id === bedId);
    if (!targetBed) return { success: false, error: 'Target bed slot not found' };
    if (targetBed.status !== 'VACANT') return { success: false, error: 'Selected bed slot is already occupied' };

    const targetRoom = rooms.find(r => r.id === targetBed.roomId);
    if (!targetRoom) return { success: false, error: 'Room not found for selected bed' };

    // Find other beds in the same room to validate capacity
    const roomBeds = beds.filter(b => b.roomId === targetRoom.id);
    const occupiedBedsCount = roomBeds.filter(b => b.status === 'OCCUPIED').length;
    if (occupiedBedsCount >= targetRoom.capacity) {
      return { success: false, error: `Critical validation: Room capacity of ${targetRoom.capacity} has already been reached.` };
    }

    // Deallocate previous bed if exists
    let modifiedBeds = beds.map(b => {
      if (b.allocatedStudentId === studentId) {
        return { ...b, status: 'VACANT' as const, allocatedStudentId: undefined };
      }
      return b;
    });

    // Allocate new bed
    modifiedBeds = modifiedBeds.map(b => {
      if (b.id === bedId) {
        return { ...b, status: 'OCCUPIED' as const, allocatedStudentId: studentId };
      }
      return b;
    });

    // Update student's room coordinates
    const updatedStudents = students.map(s => {
      if (s.id === studentId) {
        return {
          ...s,
          hostelId: targetRoom.hostelId,
          floorId: targetRoom.floorId,
          roomId: targetRoom.id,
          bedId: targetBed.id,
        };
      }
      return s;
    });

    setBeds(modifiedBeds);
    setStudents(updatedStudents);
    syncToStorage('beds', modifiedBeds);
    syncToStorage('students', updatedStudents);

    addToast(`Successfully allocated ${student.name} to Room ${targetRoom.number} (${targetBed.number})`, 'success');
    return { success: true };
  };

  const deallocateStudentRoom = (studentId: string) => {
    const student = students.find(s => s.id === studentId);
    if (!student) return;

    const modifiedBeds = beds.map(b => {
      if (b.allocatedStudentId === studentId) {
        return { ...b, status: 'VACANT' as const, allocatedStudentId: undefined };
      }
      return b;
    });

    const updatedStudents = students.map(s => {
      if (s.id === studentId) {
        return {
          ...s,
          hostelId: null,
          floorId: null,
          roomId: null,
          bedId: null,
        };
      }
      return s;
    });

    setBeds(modifiedBeds);
    setStudents(updatedStudents);
    syncToStorage('beds', modifiedBeds);
    syncToStorage('students', updatedStudents);

    addToast(`Successfully checked out ${student.name} from room allocation`, 'success');
  };

  const addNotice = (title: string, content: string, targetAudience: Notice['targetAudience'], isImportant: boolean) => {
    if (!currentOrgId || !currentUser) return;
    const newNotice: Notice = {
      id: `ntc-${Date.now()}`,
      organizationId: currentOrgId,
      title,
      content,
      targetAudience,
      createdBy: currentUser.id,
      createdAt: new Date().toISOString(),
      isImportant,
    };
    const updated = [newNotice, ...notices];
    setNotices(updated);
    syncToStorage('notices', updated);
    addToast('New notice published', 'success');
  };

  const deleteNotice = (id: string) => {
    const updated = notices.filter(n => n.id !== id);
    setNotices(updated);
    syncToStorage('notices', updated);
    addToast('Notice removed', 'success');
  };

  const addFee = (studentId: string, title: string, amount: number, dueDate: string) => {
    if (!currentOrgId) return;
    const newFee: Fee = {
      id: `fee-${Date.now()}`,
      organizationId: currentOrgId,
      studentId,
      title,
      amount,
      dueDate,
      status: 'UNPAID',
    };
    const updated = [...fees, newFee];
    setFees(updated);
    syncToStorage('fees', updated);
    addToast(`Fee invoice of $${amount} created for student`, 'success');
  };

  const addStudent = (name: string, email: string, rollNumber: string, phone: string, parentName: string, parentPhone: string, joinedDate: string) => {
    if (!currentOrgId) return;
    
    // 1. Create Login User for this Student
    const studentUserId = `usr-stud-${Date.now()}`;
    const newStudentUser: User = {
      id: studentUserId,
      organizationId: currentOrgId,
      email,
      name,
      role: 'STUDENT',
      status: 'ACTIVE',
    };

    // 2. Create Student Profile
    const newStudent: Student = {
      id: studentUserId,
      organizationId: currentOrgId,
      name,
      email,
      rollNumber,
      phone,
      parentName,
      parentPhone,
      joinedDate,
      status: 'ACTIVE',
      hostelId: null,
      floorId: null,
      roomId: null,
      bedId: null,
    };

    const updatedUsers = [...allUsers, newStudentUser];
    const updatedStudents = [...students, newStudent];

    setAllUsers(updatedUsers);
    setStudents(updatedStudents);
    syncToStorage('users', updatedUsers);
    syncToStorage('students', updatedStudents);

    // Create a default welcome fee dues as seed
    addFee(studentUserId, 'Admission & Security Hostel Deposit', 250, new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]);

    addToast(`Student profile for "${name}" registered successfully. User account activated.`, 'success');
  };

  const updateStudent = (studentId: string, updates: Partial<Student>) => {
    const updated = students.map(s => s.id === studentId ? { ...s, ...updates } : s);
    setStudents(updated);
    syncToStorage('students', updated);
    addToast(`Student profile updated`, 'success');
  };

  const deleteStudent = (studentId: string) => {
    // 1. Make sure they are not occupying a bed
    const student = students.find(s => s.id === studentId);
    if (student && student.bedId) {
      deallocateStudentRoom(studentId);
    }
    const updatedStudents = students.filter(s => s.id !== studentId);
    const updatedUsers = allUsers.filter(u => u.id !== studentId);
    
    setStudents(updatedStudents);
    setAllUsers(updatedUsers);
    syncToStorage('students', updatedStudents);
    syncToStorage('users', updatedUsers);
    addToast('Student records and system login purged', 'success');
  };

  // --- ACTIONS: STAFF / WARDEN ---
  const recordDailyAttendance = (date: string, records: Array<{ studentId: string; status: Attendance['status']; remarks?: string }>) => {
    if (!currentOrgId || !currentUser) return;

    // Filter out existing attendance records for these students on this specific day to avoid duplicates
    const studentIdsToLog = records.map(r => r.studentId);
    const filteredAttendance = attendance.filter(
      a => !(a.date === date && studentIdsToLog.includes(a.studentId))
    );

    const newRecords: Attendance[] = records.map((rec, i) => ({
      id: `att-${Date.now()}-${i}`,
      organizationId: currentOrgId,
      studentId: rec.studentId,
      date,
      status: rec.status,
      recordedBy: currentUser.id,
      remarks: rec.remarks,
    }));

    const updated = [...filteredAttendance, ...newRecords];
    setAttendance(updated);
    syncToStorage('attendance', updated);
    addToast(`Attendance for ${date} has been recorded. Verified ${records.length} students.`, 'success');
  };

  const approveLeaveWarden = (leaveId: string, remarks: string) => {
    if (!currentUser) return;
    const updated = leaves.map(lv => {
      if (lv.id === leaveId) {
        return {
          ...lv,
          status: 'PENDING_ADMIN' as const, // Forwards to Admin for final approval
          wardenActionBy: currentUser.id,
          wardenActionDate: new Date().toISOString().split('T')[0],
          wardenRemarks: remarks,
        };
      }
      return lv;
    });
    setLeaves(updated);
    syncToStorage('leaves', updated);
    addToast('Leave recommended and routed to Organization Admin for final approval', 'success');
  };

  const rejectLeaveWarden = (leaveId: string, remarks: string) => {
    if (!currentUser) return;
    const updated = leaves.map(lv => {
      if (lv.id === leaveId) {
        return {
          ...lv,
          status: 'REJECTED_BY_WARDEN' as const,
          wardenActionBy: currentUser.id,
          wardenActionDate: new Date().toISOString().split('T')[0],
          wardenRemarks: remarks,
        };
      }
      return lv;
    });
    setLeaves(updated);
    syncToStorage('leaves', updated);
    addToast('Leave application rejected by Warden', 'success');
  };

  const recommendComplaintWarden = (complaintId: string, remarks: string) => {
    if (!currentUser) return;
    const updated = complaints.map(c => {
      if (c.id === complaintId) {
        return {
          ...c,
          wardenActionBy: currentUser.id,
          wardenActionDate: new Date().toISOString().split('T')[0],
          wardenRemarks: remarks,
          // Wardens can flag high severity straight to Admin, or solve and leave pending Admin verification
        };
      }
      return c;
    });
    setComplaints(updated);
    syncToStorage('complaints', updated);
    addToast('Complaint noted. Forwarded report to administrator', 'success');
  };

  // --- ACTIONS: STUDENT ---
  const applyLeave = (reason: string, startDate: string, endDate: string, type: Leave['type']) => {
    if (!currentOrgId || !currentUser) return;
    const newLeave: Leave = {
      id: `lv-${Date.now()}`,
      organizationId: currentOrgId,
      studentId: currentUser.id,
      reason,
      startDate,
      endDate,
      type,
      status: 'PENDING_WARDEN', // Initiates the loop
      createdAt: new Date().toISOString(),
    };
    const updated = [newLeave, ...leaves];
    setLeaves(updated);
    syncToStorage('leaves', updated);
    addToast('Leave request submitted to warden desk', 'success');
  };

  const fileComplaint = (title: string, description: string, category: Complaint['category'], severity: Complaint['severity']) => {
    if (!currentOrgId || !currentUser) return;
    const newComplaint: Complaint = {
      id: `comp-${Date.now()}`,
      organizationId: currentOrgId,
      studentId: currentUser.id,
      title,
      description,
      category,
      severity,
      status: 'PENDING',
      createdAt: new Date().toISOString(),
    };
    const updated = [newComplaint, ...complaints];
    setComplaints(updated);
    syncToStorage('complaints', updated);
    addToast('Complaint registered with Facilities team', 'success');
  };

  const payFee = (feeId: string, paymentMethod: string) => {
    const updated = fees.map(f => {
      if (f.id === feeId) {
        return {
          ...f,
          status: 'PAID' as const,
          paidDate: new Date().toISOString().split('T')[0],
          paymentMethod,
          receiptNumber: `REC-${currentOrgId ? currentOrgId.split('-')[1].toUpperCase() : 'ERP'}-${Math.floor(100000 + Math.random() * 900000)}`,
        };
      }
      return f;
    });
    setFees(updated);
    syncToStorage('fees', updated);
    addToast('Payment processed. Receipt generated successfully!', 'success');
  };

  // --- ACTIONS: ADMIN WORKFLOWS ---
  const approveLeaveAdmin = (leaveId: string, remarks: string) => {
    if (!currentUser) return;
    const updated = leaves.map(lv => {
      if (lv.id === leaveId) {
        return {
          ...lv,
          status: 'APPROVED' as const,
          adminActionBy: currentUser.id,
          adminActionDate: new Date().toISOString().split('T')[0],
          adminRemarks: remarks,
        };
      }
      return lv;
    });
    setLeaves(updated);
    syncToStorage('leaves', updated);
    addToast('Leave request fully approved', 'success');
  };

  const rejectLeaveAdmin = (leaveId: string, remarks: string) => {
    if (!currentUser) return;
    const updated = leaves.map(lv => {
      if (lv.id === leaveId) {
        return {
          ...lv,
          status: 'REJECTED_BY_ADMIN' as const,
          adminActionBy: currentUser.id,
          adminActionDate: new Date().toISOString().split('T')[0],
          adminRemarks: remarks,
        };
      }
      return lv;
    });
    setLeaves(updated);
    syncToStorage('leaves', updated);
    addToast('Leave application rejected by Administrator', 'success');
  };

  const resolveComplaintAdmin = (complaintId: string, remarks: string) => {
    if (!currentUser) return;
    const updated = complaints.map(c => {
      if (c.id === complaintId) {
        return {
          ...c,
          status: 'RESOLVED' as const,
          adminActionBy: currentUser.id,
          adminActionDate: new Date().toISOString().split('T')[0],
          adminRemarks: remarks,
        };
      }
      return c;
    });
    setComplaints(updated);
    syncToStorage('complaints', updated);
    addToast('Complaint marked resolved by Admin', 'success');
  };

  return (
    <ERPContext.Provider
      value={{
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

        switchTenant,
        switchUser,
        resetDatabase,
        login,
        logout,
        addToast,

        // Super Admin
        addOrganization,
        updateOrganization,
        deleteOrganization,

        // Admin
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

        // Warden
        recordDailyAttendance,
        approveLeaveWarden,
        rejectLeaveWarden,
        recommendComplaintWarden,

        // Student
        applyLeave,
        fileComplaint,
        payFee,

        // Admin Workflows
        approveLeaveAdmin,
        rejectLeaveAdmin,
        resolveComplaintAdmin,
      }}
    >
      {children}

      {/* Persistent Beautiful Toast Stack */}
      <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-2 max-w-sm w-full">
        {toasts.map(t => (
          <div
            key={t.id}
            className={`p-4 rounded-xl shadow-lg border text-sm font-medium flex items-center justify-between transition-all duration-300 transform translate-y-0 opacity-100 ${
              t.type === 'success'
                ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                : t.type === 'error'
                ? 'bg-rose-50 border-rose-200 text-rose-800'
                : 'bg-indigo-50 border-indigo-200 text-indigo-800'
            }`}
          >
            <span>{t.message}</span>
            <button
              onClick={() => setToasts(prev => prev.filter(toast => toast.id !== t.id))}
              className="ml-3 text-slate-400 hover:text-slate-600 focus:outline-none"
            >
              &times;
            </button>
          </div>
        ))}
      </div>
    </ERPContext.Provider>
  );
};

export const useERP = () => {
  const context = useContext(ERPContext);
  if (context === undefined) {
    throw new Error('useERP must be used within an ERPProvider');
  }
  return context;
};
