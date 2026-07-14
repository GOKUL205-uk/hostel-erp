/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type RoleType = 'SUPER_ADMIN' | 'ADMIN' | 'WARDEN' | 'STUDENT';

export interface Organization {
  id: string; // Tenant Isolation ID
  name: string;
  code: string; // e.g. "OAKRIDGE", "MIT"
  address: string;
  status: 'ACTIVE' | 'INACTIVE';
  createdAt: string;
}

export interface User {
  id: string;
  organizationId: string | null; // null for Super Admin
  email: string;
  name: string;
  role: RoleType;
  status: 'ACTIVE' | 'INACTIVE';
  avatarUrl?: string;
}

export interface Permission {
  id: string;
  role: RoleType;
  module: string;
  action: 'CREATE' | 'READ' | 'UPDATE' | 'DELETE' | 'ALL';
}

export interface Hostel {
  id: string;
  organizationId: string; // Enforces tenant isolation
  name: string;
  type: 'BOYS' | 'GIRLS' | 'COED';
  location: string;
  status: 'ACTIVE' | 'INACTIVE';
}

export interface Floor {
  id: string;
  hostelId: string;
  organizationId: string; // Enforces tenant isolation
  number: number; // e.g., 0, 1, 2, 3
  name: string; // e.g., "Ground Floor", "First Floor"
}

export interface Room {
  id: string;
  floorId: string;
  hostelId: string;
  organizationId: string; // Enforces tenant isolation
  number: string; // e.g. "101", "302A"
  type: 'SINGLE' | 'DOUBLE' | 'TRIPLE' | 'QUAD' | 'DORM';
  capacity: number;
}

export interface Bed {
  id: string;
  roomId: string;
  organizationId: string; // Enforces tenant isolation
  number: string; // e.g. "Bed-1", "Bed-2"
  status: 'VACANT' | 'OCCUPIED' | 'MAINTENANCE';
  allocatedStudentId?: string; // Links to Student
}

export interface Student {
  id: string; // Links to User.id if they have a login
  organizationId: string; // Enforces tenant isolation
  name: string;
  email: string;
  rollNumber: string;
  phone: string;
  parentName: string;
  parentPhone: string;
  joinedDate: string;
  status: 'ACTIVE' | 'GRADUATED' | 'SUSPENDED';
  
  // Bed allocation details
  hostelId: string | null;
  floorId: string | null;
  roomId: string | null;
  bedId: string | null;
}

export interface Attendance {
  id: string;
  organizationId: string; // Enforces tenant isolation
  studentId: string;
  date: string; // YYYY-MM-DD
  status: 'PRESENT' | 'ABSENT' | 'LEAVE';
  recordedBy: string; // User ID (Warden or Admin)
  remarks?: string;
}

export interface Fee {
  id: string;
  organizationId: string; // Enforces tenant isolation
  studentId: string;
  title: string; // e.g. "Fall Semester Hostel Fee 2026"
  amount: number;
  dueDate: string;
  status: 'PAID' | 'UNPAID' | 'OVERDUE';
  paidDate?: string;
  paymentMethod?: string; // "CASH" | "CARD" | "UPI" | "NET_BANKING"
  receiptNumber?: string;
}

export interface Complaint {
  id: string;
  organizationId: string; // Enforces tenant isolation
  studentId: string;
  title: string;
  description: string;
  category: 'PLUMBING' | 'ELECTRICAL' | 'INTERNET' | 'CLEANLINESS' | 'FOOD' | 'OTHER';
  severity: 'LOW' | 'MEDIUM' | 'HIGH';
  status: 'PENDING' | 'RESOLVED' | 'REJECTED';
  createdAt: string;
  // Student -> Staff/Warden -> Admin workflow
  wardenActionBy?: string; // Warden User ID
  wardenActionDate?: string;
  wardenRemarks?: string;
  
  adminActionBy?: string; // Admin User ID
  adminActionDate?: string;
  adminRemarks?: string;
}

export interface Leave {
  id: string;
  organizationId: string; // Enforces tenant isolation
  studentId: string;
  reason: string;
  startDate: string;
  endDate: string;
  type: 'HOME_SICK' | 'MEDICAL' | 'ACADEMIC' | 'VACATION' | 'OTHER';
  status: 'PENDING_WARDEN' | 'PENDING_ADMIN' | 'APPROVED' | 'REJECTED_BY_WARDEN' | 'REJECTED_BY_ADMIN';
  createdAt: string;
  
  // Student -> Warden -> Admin approval loop
  wardenActionBy?: string;
  wardenActionDate?: string;
  wardenRemarks?: string;
  
  adminActionBy?: string;
  adminActionDate?: string;
  adminRemarks?: string;
}

export interface Notice {
  id: string;
  organizationId: string; // Enforces tenant isolation
  title: string;
  content: string;
  targetAudience: 'ALL' | 'STAFF' | 'STUDENTS';
  createdBy: string; // User ID
  createdAt: string;
  isImportant: boolean;
}
