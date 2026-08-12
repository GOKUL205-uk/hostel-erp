# Hostel ERP

A multi-tenant Hostel Management ERP with role-based dashboards for Super Admins, Admins, Wardens, and Students. Built to handle hostel operations end-to-end — room and bed allocation, attendance, fee collection, leave approvals, and complaint tracking — while keeping each organization's data fully isolated.

## Features

- **Multi-tenant architecture** — each organization's hostels, rooms, students, and records are isolated by `organizationId`
- **Role-based dashboards**
  - **Super Admin** — manages organizations and platform-wide settings
  - **Admin** — manages hostels, floors, rooms, beds, students, and staff within an organization
  - **Warden** — handles day-to-day hostel operations (attendance, complaints, leave approvals)
  - **Student** — views room details, fee receipts, and submits leave/complaint requests
- **Room & bed management** — floor/room/bed hierarchy with capacity validation
- **Attendance tracking** — daily attendance logging
- **Leave approval workflow** — student leave requests with warden/admin approval
- **Complaint tracking** — log and resolve student complaints
- **Fee management** — automated receipt generation
