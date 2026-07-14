/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Organization, User, Hostel, Floor, Room, Bed, Student, Attendance, Fee, Complaint, Leave, Notice } from '../types/erp';

export const SEED_ORGANIZATIONS: Organization[] = [
  {
    id: 'org-oakridge',
    name: 'Oakridge University Group',
    code: 'OAKRIDGE',
    address: '102 University Parkway, California',
    status: 'ACTIVE',
    createdAt: '2026-01-10T08:00:00Z',
  },
  {
    id: 'org-vertex',
    name: 'Vertex Institute of Technology',
    code: 'VERTEX',
    address: '75 Innovation Boulevard, Boston, MA',
    status: 'ACTIVE',
    createdAt: '2026-02-15T09:30:00Z',
  }
];

export const SEED_USERS: User[] = [
  // Super Admin
  {
    id: 'usr-superadmin',
    organizationId: null,
    email: 'gokuluk2022@gmail.com',
    name: 'Gokul (Super Admin)',
    role: 'SUPER_ADMIN',
    status: 'ACTIVE',
  },
  
  // Oakridge University Admins, Wardens, Students
  {
    id: 'usr-oak-admin',
    organizationId: 'org-oakridge',
    email: 'admin@oakridge.edu',
    name: 'Dr. Evelyn Carter',
    role: 'ADMIN',
    status: 'ACTIVE',
  },
  {
    id: 'usr-oak-warden-1',
    organizationId: 'org-oakridge',
    email: 'john.miller@oakridge.edu',
    name: 'John Miller (Warden - Boys)',
    role: 'WARDEN',
    status: 'ACTIVE',
  },
  {
    id: 'usr-oak-warden-2',
    organizationId: 'org-oakridge',
    email: 'sarah.connor@oakridge.edu',
    name: 'Sarah Connor (Warden - Girls)',
    role: 'WARDEN',
    status: 'ACTIVE',
  },
  {
    id: 'usr-oak-stud-1',
    organizationId: 'org-oakridge',
    email: 'student1@oakridge.edu',
    name: 'Marcus Vance',
    role: 'STUDENT',
    status: 'ACTIVE',
  },
  {
    id: 'usr-oak-stud-2',
    organizationId: 'org-oakridge',
    email: 'student2@oakridge.edu',
    name: 'Elena Rostova',
    role: 'STUDENT',
    status: 'ACTIVE',
  },
  {
    id: 'usr-oak-stud-3',
    organizationId: 'org-oakridge',
    email: 'student3@oakridge.edu',
    name: 'Lucas Graham',
    role: 'STUDENT',
    status: 'ACTIVE',
  },
  
  // Vertex Institute Users
  {
    id: 'usr-vtx-admin',
    organizationId: 'org-vertex',
    email: 'admin@vertex.edu',
    name: 'Prof. Arthur Pendelton',
    role: 'ADMIN',
    status: 'ACTIVE',
  },
  {
    id: 'usr-vtx-warden',
    organizationId: 'org-vertex',
    email: 'warden@vertex.edu',
    name: 'Robert Vance (Tech Warden)',
    role: 'WARDEN',
    status: 'ACTIVE',
  },
  {
    id: 'usr-vtx-stud-1',
    organizationId: 'org-vertex',
    email: 'student@vertex.edu',
    name: 'Zara Patel',
    role: 'STUDENT',
    status: 'ACTIVE',
  }
];

export const SEED_HOSTELS: Hostel[] = [
  // Oakridge
  {
    id: 'hst-oak-boys',
    organizationId: 'org-oakridge',
    name: 'Newton Hall (Boys Hostel)',
    type: 'BOYS',
    location: 'North Campus Quad',
    status: 'ACTIVE',
  },
  {
    id: 'hst-oak-girls',
    organizationId: 'org-oakridge',
    name: 'Curie Manor (Girls Hostel)',
    type: 'GIRLS',
    location: 'East Residential Area',
    status: 'ACTIVE',
  },
  
  // Vertex
  {
    id: 'hst-vtx-coed',
    organizationId: 'org-vertex',
    name: 'Turing Residences',
    type: 'COED',
    location: 'South Cyber Quad',
    status: 'ACTIVE',
  }
];

export const SEED_FLOORS: Floor[] = [
  // Oakridge Newton Hall (Boys)
  { id: 'flr-oak-boys-0', hostelId: 'hst-oak-boys', organizationId: 'org-oakridge', number: 0, name: 'Ground Floor' },
  { id: 'flr-oak-boys-1', hostelId: 'hst-oak-boys', organizationId: 'org-oakridge', number: 1, name: 'First Floor' },
  
  // Oakridge Curie Manor (Girls)
  { id: 'flr-oak-girls-0', hostelId: 'hst-oak-girls', organizationId: 'org-oakridge', number: 0, name: 'Ground Floor' },
  { id: 'flr-oak-girls-1', hostelId: 'hst-oak-girls', organizationId: 'org-oakridge', number: 1, name: 'First Floor' },

  // Vertex Turing Hall
  { id: 'flr-vtx-0', hostelId: 'hst-vtx-coed', organizationId: 'org-vertex', number: 0, name: 'Cyber Base (Ground)' },
  { id: 'flr-vtx-1', hostelId: 'hst-vtx-coed', organizationId: 'org-vertex', number: 1, name: 'Upper Deck' }
];

export const SEED_ROOMS: Room[] = [
  // Oakridge Newton Hall (Boys) Floor 0
  { id: 'rm-oak-b-01', floorId: 'flr-oak-boys-0', hostelId: 'hst-oak-boys', organizationId: 'org-oakridge', number: 'B-101', type: 'DOUBLE', capacity: 2 },
  { id: 'rm-oak-b-02', floorId: 'flr-oak-boys-0', hostelId: 'hst-oak-boys', organizationId: 'org-oakridge', number: 'B-102', type: 'SINGLE', capacity: 1 },
  // Oakridge Newton Hall (Boys) Floor 1
  { id: 'rm-oak-b-11', floorId: 'flr-oak-boys-1', hostelId: 'hst-oak-boys', organizationId: 'org-oakridge', number: 'B-201', type: 'DOUBLE', capacity: 2 },

  // Oakridge Curie Manor (Girls) Floor 0
  { id: 'rm-oak-g-01', floorId: 'flr-oak-girls-0', hostelId: 'hst-oak-girls', organizationId: 'org-oakridge', number: 'G-101', type: 'DOUBLE', capacity: 2 },
  { id: 'rm-oak-g-02', floorId: 'flr-oak-girls-0', hostelId: 'hst-oak-girls', organizationId: 'org-oakridge', number: 'G-102', type: 'SINGLE', capacity: 1 },

  // Vertex Turing Hall
  { id: 'rm-vtx-01', floorId: 'flr-vtx-0', hostelId: 'hst-vtx-coed', organizationId: 'org-vertex', number: 'T-101', type: 'DOUBLE', capacity: 2 }
];

export const SEED_BEDS: Bed[] = [
  // Oakridge Room B-101 (Double)
  { id: 'bed-oak-b-101-1', roomId: 'rm-oak-b-01', organizationId: 'org-oakridge', number: 'Bed A', status: 'OCCUPIED', allocatedStudentId: 'usr-oak-stud-1' },
  { id: 'bed-oak-b-101-2', roomId: 'rm-oak-b-01', organizationId: 'org-oakridge', number: 'Bed B', status: 'VACANT' },
  
  // Oakridge Room B-102 (Single)
  { id: 'bed-oak-b-102-1', roomId: 'rm-oak-b-02', organizationId: 'org-oakridge', number: 'Bed A', status: 'VACANT' },

  // Oakridge Room B-201 (Double)
  { id: 'bed-oak-b-201-1', roomId: 'rm-oak-b-11', organizationId: 'org-oakridge', number: 'Bed A', status: 'OCCUPIED', allocatedStudentId: 'usr-oak-stud-3' },
  { id: 'bed-oak-b-201-2', roomId: 'rm-oak-b-11', organizationId: 'org-oakridge', number: 'Bed B', status: 'VACANT' },

  // Oakridge Room G-101 (Double)
  { id: 'bed-oak-g-101-1', roomId: 'rm-oak-g-01', organizationId: 'org-oakridge', number: 'Bed A', status: 'OCCUPIED', allocatedStudentId: 'usr-oak-stud-2' },
  { id: 'bed-oak-g-101-2', roomId: 'rm-oak-g-01', organizationId: 'org-oakridge', number: 'Bed B', status: 'VACANT' },

  // Oakridge Room G-102 (Single)
  { id: 'bed-oak-g-102-1', roomId: 'rm-oak-g-02', organizationId: 'org-oakridge', number: 'Bed A', status: 'VACANT' },

  // Vertex Turing Room T-101
  { id: 'bed-vtx-101-1', roomId: 'rm-vtx-01', organizationId: 'org-vertex', number: 'Bed A', status: 'OCCUPIED', allocatedStudentId: 'usr-vtx-stud-1' },
  { id: 'bed-vtx-101-2', roomId: 'rm-vtx-01', organizationId: 'org-vertex', number: 'Bed B', status: 'VACANT' }
];

export const SEED_STUDENTS: Student[] = [
  // Oakridge Marcus Vance (Boys Newton Hall Ground Floor B-101 Bed A)
  {
    id: 'usr-oak-stud-1',
    organizationId: 'org-oakridge',
    name: 'Marcus Vance',
    email: 'student1@oakridge.edu',
    rollNumber: 'CS-2024-041',
    phone: '+1 (555) 432-8761',
    parentName: 'Thomas Vance',
    parentPhone: '+1 (555) 432-8700',
    joinedDate: '2025-08-15',
    status: 'ACTIVE',
    hostelId: 'hst-oak-boys',
    floorId: 'flr-oak-boys-0',
    roomId: 'rm-oak-b-01',
    bedId: 'bed-oak-b-101-1',
  },
  // Oakridge Elena Rostova (Girls Curie Manor Ground Floor G-101 Bed A)
  {
    id: 'usr-oak-stud-2',
    organizationId: 'org-oakridge',
    name: 'Elena Rostova',
    email: 'student2@oakridge.edu',
    rollNumber: 'BIO-2024-012',
    phone: '+1 (555) 987-1234',
    parentName: 'Dimitri Rostov',
    parentPhone: '+1 (555) 987-1100',
    joinedDate: '2025-08-18',
    status: 'ACTIVE',
    hostelId: 'hst-oak-girls',
    floorId: 'flr-oak-girls-0',
    roomId: 'rm-oak-g-01',
    bedId: 'bed-oak-g-101-1',
  },
  // Oakridge Lucas Graham (Boys Newton Hall First Floor B-201 Bed A)
  {
    id: 'usr-oak-stud-3',
    organizationId: 'org-oakridge',
    name: 'Lucas Graham',
    email: 'student3@oakridge.edu',
    rollNumber: 'ME-2024-089',
    phone: '+1 (555) 123-4567',
    parentName: 'Clara Graham',
    parentPhone: '+1 (555) 123-4500',
    joinedDate: '2025-09-01',
    status: 'ACTIVE',
    hostelId: 'hst-oak-boys',
    floorId: 'flr-oak-boys-1',
    roomId: 'rm-oak-b-11',
    bedId: 'bed-oak-b-201-1',
  },
  
  // Vertex Student
  {
    id: 'usr-vtx-stud-1',
    organizationId: 'org-vertex',
    name: 'Zara Patel',
    email: 'student@vertex.edu',
    rollNumber: 'V-SE-9081',
    phone: '+1 (617) 888-9999',
    parentName: 'Aarav Patel',
    parentPhone: '+1 (617) 888-0000',
    joinedDate: '2025-09-10',
    status: 'ACTIVE',
    hostelId: 'hst-vtx-coed',
    floorId: 'flr-vtx-0',
    roomId: 'rm-vtx-01',
    bedId: 'bed-vtx-101-1',
  }
];

export const SEED_ATTENDANCE: Attendance[] = [
  // Oakridge Marcus
  { id: 'att-1', organizationId: 'org-oakridge', studentId: 'usr-oak-stud-1', date: '2026-07-13', status: 'PRESENT', recordedBy: 'usr-oak-warden-1' },
  { id: 'att-2', organizationId: 'org-oakridge', studentId: 'usr-oak-stud-1', date: '2026-07-14', status: 'PRESENT', recordedBy: 'usr-oak-warden-1' },
  
  // Oakridge Elena
  { id: 'att-3', organizationId: 'org-oakridge', studentId: 'usr-oak-stud-2', date: '2026-07-13', status: 'PRESENT', recordedBy: 'usr-oak-warden-2' },
  { id: 'att-4', organizationId: 'org-oakridge', studentId: 'usr-oak-stud-2', date: '2026-07-14', status: 'PRESENT', recordedBy: 'usr-oak-warden-2' },

  // Oakridge Lucas
  { id: 'att-5', organizationId: 'org-oakridge', studentId: 'usr-oak-stud-3', date: '2026-07-13', status: 'ABSENT', recordedBy: 'usr-oak-warden-1', remarks: 'Unannounced absence' },
  { id: 'att-6', organizationId: 'org-oakridge', studentId: 'usr-oak-stud-3', date: '2026-07-14', status: 'PRESENT', recordedBy: 'usr-oak-warden-1' }
];

export const SEED_FEES: Fee[] = [
  // Oakridge Marcus
  { id: 'fee-1', organizationId: 'org-oakridge', studentId: 'usr-oak-stud-1', title: 'Fall Sem Room Allocation Rent', amount: 1200, dueDate: '2026-08-01', status: 'UNPAID' },
  { id: 'fee-2', organizationId: 'org-oakridge', studentId: 'usr-oak-stud-1', title: 'Security Deposit (Refundable)', amount: 300, dueDate: '2025-08-15', status: 'PAID', paidDate: '2025-08-14', paymentMethod: 'UPI', receiptNumber: 'REC-OAK-98104' },
  
  // Oakridge Elena
  { id: 'fee-3', organizationId: 'org-oakridge', studentId: 'usr-oak-stud-2', title: 'Fall Sem Room Allocation Rent', amount: 1500, dueDate: '2026-08-01', status: 'PAID', paidDate: '2026-07-10', paymentMethod: 'CARD', receiptNumber: 'REC-OAK-99214' },
  
  // Oakridge Lucas
  { id: 'fee-4', organizationId: 'org-oakridge', studentId: 'usr-oak-stud-3', title: 'Fall Sem Room Allocation Rent', amount: 1200, dueDate: '2026-08-01', status: 'OVERDUE' },

  // Vertex Zara
  { id: 'fee-5', organizationId: 'org-vertex', studentId: 'usr-vtx-stud-1', title: 'Standard Term Fee - Turing Hall', amount: 1800, dueDate: '2026-07-31', status: 'UNPAID' }
];

export const SEED_COMPLAINTS: Complaint[] = [
  // Oakridge Marcus Plumber complaint
  {
    id: 'comp-1',
    organizationId: 'org-oakridge',
    studentId: 'usr-oak-stud-1',
    title: 'Shower leaking in Bathroom B-101',
    description: 'The hot water shower has been dripping continuously since last night, causing water pooling on the floor.',
    category: 'PLUMBING',
    severity: 'MEDIUM',
    status: 'PENDING',
    createdAt: '2026-07-13T10:15:00Z',
  },
  // Oakridge Elena Internet complaint (Approved/Resolved)
  {
    id: 'comp-2',
    organizationId: 'org-oakridge',
    studentId: 'usr-oak-stud-2',
    title: 'Wi-Fi slow and disconnecting on Curie Manor Ground Floor',
    description: 'The router Curie_G_WiFi frequently drops connection every 15 minutes, which interrupts classes and research.',
    category: 'INTERNET',
    severity: 'HIGH',
    status: 'RESOLVED',
    createdAt: '2026-07-10T14:20:00Z',
    wardenActionBy: 'usr-oak-warden-2',
    wardenActionDate: '2026-07-11',
    wardenRemarks: 'Verified with IT helpdesk. Router rebooted and updated firmware.',
    adminActionBy: 'usr-oak-admin',
    adminActionDate: '2026-07-12',
    adminRemarks: 'Issue marked resolved. Backed by IT team report.'
  }
];

export const SEED_LEAVES: Leave[] = [
  // Oakridge Marcus Medical leave
  {
    id: 'lv-1',
    organizationId: 'org-oakridge',
    studentId: 'usr-oak-stud-1',
    reason: 'Dental wisdom tooth extraction surgery scheduled.',
    startDate: '2026-07-18',
    endDate: '2026-07-20',
    type: 'MEDICAL',
    status: 'PENDING_WARDEN',
    createdAt: '2026-07-13T09:00:00Z',
  },
  // Oakridge Elena Vacation Leave approved
  {
    id: 'lv-2',
    organizationId: 'org-oakridge',
    studentId: 'usr-oak-stud-2',
    reason: 'Family wedding weekend at home.',
    startDate: '2026-07-25',
    endDate: '2026-07-28',
    type: 'HOME_SICK',
    status: 'APPROVED',
    createdAt: '2026-07-10T11:45:00Z',
    wardenActionBy: 'usr-oak-warden-2',
    wardenActionDate: '2026-07-11',
    wardenRemarks: 'Recommended. Parent confirmed via phone call.',
    adminActionBy: 'usr-oak-admin',
    adminActionDate: '2026-07-12',
    adminRemarks: 'Approved for family visit. Ensure keys are returned to security on checkout.'
  }
];

export const SEED_NOTICES: Notice[] = [
  // Oakridge Global Notice
  {
    id: 'ntc-1',
    organizationId: 'org-oakridge',
    title: 'Hostel Maintenance Shutdown - Electrical Audit',
    content: 'Please be informed that Curie Manor and Newton Hall will undergo an annual safety electrical audit on Saturday, July 18th, between 10:00 AM and 2:00 PM. Power backups will operate on low capacity; kindly shut down your appliances.',
    targetAudience: 'ALL',
    createdBy: 'usr-oak-admin',
    createdAt: '2026-07-12T09:00:00Z',
    isImportant: true,
  },
  // Oakridge Warden Notice
  {
    id: 'ntc-2',
    organizationId: 'org-oakridge',
    title: 'Warden Meeting: Budget Allocations 2026',
    content: 'All wardens are requested to assemble in the main conference room on Wednesday, July 15th at 3:00 PM to discuss upcoming maintenance budget requests and student welfare programs.',
    targetAudience: 'STAFF',
    createdBy: 'usr-oak-admin',
    createdAt: '2026-07-13T15:30:00Z',
    isImportant: false,
  },
  
  // Vertex Notice
  {
    id: 'ntc-3',
    organizationId: 'org-vertex',
    title: 'Mandatory Fire Drill',
    content: 'Vertex Fire drills will be executed on Friday at 09:00 AM. Attendance is mandatory for all students in Turing Residence.',
    targetAudience: 'ALL',
    createdBy: 'usr-vtx-admin',
    createdAt: '2026-07-11T12:00:00Z',
    isImportant: true,
  }
];
