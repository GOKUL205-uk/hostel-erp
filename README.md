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

## Tech Stack

- [React 19](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vitejs.dev/) for build tooling and dev server
- [Tailwind CSS v4](https://tailwindcss.com/) for styling
- [lucide-react](https://lucide.dev/) for icons
- [Motion](https://motion.dev/) for animations
- Google Gemini API for AI-assisted features

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or later recommended)

### Installation

1. Clone the repository and install dependencies:

   ```bash
   npm install
   ```

2. Copy the example environment file and add your credentials:

   ```bash
   cp .env.example .env.local
   ```

   Then set the following in `.env.local`:

   ```
   GEMINI_API_KEY=your_gemini_api_key
   ```

3. Start the development server:

   ```bash
   npm run dev
   ```

   The app will be available at `http://localhost:3000`.

### Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Build the app for production |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Type-check the project with `tsc` |
| `npm run clean` | Remove build artifacts |

## Project Structure

```
├── src/
│   ├── components/       # Dashboard and UI components (per role)
│   ├── context/          # Global app state (ERPContext)
│   ├── data/             # Seed data for local development
│   ├── types/            # Shared TypeScript types and interfaces
│   ├── App.tsx            # Root component and layout
│   ├── main.tsx           # App entry point
│   └── index.css          # Global styles
├── index.html
├── vite.config.ts
├── tsconfig.json
└── package.json
```

## License

This project is licensed under the Apache-2.0 License.
