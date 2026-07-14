/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { ERPProvider, useERP } from './context/ERPContext';
import { DashboardSuperAdmin } from './components/DashboardSuperAdmin';
import { DashboardAdmin } from './components/DashboardAdmin';
import { DashboardWarden } from './components/DashboardWarden';
import { DashboardStudent } from './components/DashboardStudent';
import { Login } from './components/Login';
import {
  Building2,
  Users,
  ShieldCheck,
  RefreshCw,
  LogOut,
  ChevronDown,
  Sparkles,
  Key
} from 'lucide-react';

function ERPLayout() {
  const {
    currentOrgId,
    currentUser,
    allUsers,
    organizations,
    switchTenant,
    switchUser,
    resetDatabase,
    logout,
  } = useERP();

  // If not logged in, render the login page
  if (!currentUser) {
    return <Login />;
  }

  // Find organization of active user
  const activeOrg = organizations.find(o => o.id === currentOrgId);

  // Group users by Org for switching controls
  const superAdminUser = allUsers.find(u => u.role === 'SUPER_ADMIN');
  
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans selection:bg-indigo-100 selection:text-indigo-900">
      
      {/* 1. INTERACTIVE SYSTEM-HUB CONTROL BAR (Simulated OAuth, Login & Tenant Switches) */}
      <div className="bg-slate-900 text-white border-b border-slate-800 px-6 py-3.5 flex flex-col md:flex-row items-center justify-between gap-4 select-none relative z-30 print:hidden">
        <div className="flex items-center gap-2.5">
          <div className="p-1.5 bg-indigo-600 rounded-lg text-white">
            <Building2 className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[10px] font-bold tracking-widest text-indigo-400 block uppercase">Multi-Tenant Simulator</span>
            <span className="text-sm font-bold tracking-tight text-white flex items-center gap-1.5">
              Hostel ERP Gateway
              <span className="px-1.5 py-0.2 bg-emerald-500/20 text-emerald-400 font-bold font-mono text-[9px] rounded uppercase">
                Isolated DB
              </span>
            </span>
          </div>
        </div>

        {/* Dynamic Simulator Options */}
        <div className="flex flex-wrap items-center gap-3 w-full md:w-auto justify-end">
          
          {/* Tenant switch dropdown */}
          <div className="flex items-center gap-1 bg-slate-800 px-3 py-1.5 rounded-xl border border-slate-700">
            <span className="text-[9px] font-bold text-slate-400 uppercase mr-1">Workspace Tenant:</span>
            <select
              value={currentOrgId || 'super'}
              onChange={e => {
                const val = e.target.value;
                if (val === 'super') {
                  switchTenant(null);
                } else {
                  switchTenant(val);
                }
              }}
              className="bg-transparent text-xs font-bold text-slate-100 focus:outline-none border-none cursor-pointer pr-1"
            >
              <option value="super" className="bg-slate-900 text-slate-100 font-bold">
                {superAdminUser?.name || 'Gokul (Super Admin)'} (Super Admin View)
              </option>
              {organizations.map(org => (
                <option key={org.id} value={org.id} className="bg-slate-900 text-slate-100 font-bold">
                  {org.name} ({org.code})
                </option>
              ))}
            </select>
          </div>

          {/* User/Role login switcher */}
          <div className="flex items-center gap-1 bg-slate-800 px-3 py-1.5 rounded-xl border border-slate-700">
            <span className="text-[9px] font-bold text-slate-400 uppercase mr-1">Active Account:</span>
            <select
              value={currentUser?.id || ''}
              onChange={e => switchUser(e.target.value)}
              className="bg-transparent text-xs font-bold text-slate-100 focus:outline-none border-none cursor-pointer pr-1"
            >
              {/* Show only users belonging to active tenant context */}
              {currentOrgId === null ? (
                superAdminUser && <option value={superAdminUser.id} className="bg-slate-900 text-slate-100 font-bold">{superAdminUser.name} ({superAdminUser.role})</option>
              ) : (
                allUsers.filter(u => u.organizationId === currentOrgId).map(u => (
                  <option key={u.id} value={u.id} className="bg-slate-900 text-slate-100 font-semibold">
                    {u.name} ({u.role})
                  </option>
                ))
              )}
            </select>
          </div>

          {/* Seed Reset button */}
          <button
            onClick={resetDatabase}
            className="p-2 bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white rounded-xl transition cursor-pointer border border-slate-700 flex items-center justify-center"
            title="Reset Database to original seeding"
          >
            <RefreshCw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* 2. MAIN HEADER (Elegant human labels, no telemetry) */}
      <header className="bg-white border-b border-slate-100 px-6 sm:px-12 py-5 flex items-center justify-between select-none relative z-20 print:hidden">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-indigo-50 flex items-center justify-center font-black text-indigo-700 tracking-tight text-lg shadow-xs">
            H
          </div>
          <div>
            <h1 className="text-md font-bold text-slate-800 tracking-tight">Hostel ERP Workspace</h1>
            <p className="text-[10px] text-slate-400 font-medium">Enterprise Resource Planning System for Academic Accommodations</p>
          </div>
        </div>

        {/* Active Account Identity badge */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-3 bg-slate-50 border border-slate-100 px-4 py-2 rounded-xl">
            <div className="w-8 h-8 rounded-full bg-indigo-100 text-indigo-800 flex items-center justify-center font-bold text-xs">
              {currentUser?.name.split(' ').map(n => n[0]).join('')}
            </div>
            <div className="hidden sm:block">
              <span className="text-xs font-bold text-slate-800 block">{currentUser?.name}</span>
              <span className="text-[10px] uppercase font-bold text-slate-400 block tracking-wider mt-0.5">
                Role: {currentUser?.role}
              </span>
            </div>
          </div>
          
          <button
            onClick={logout}
            className="p-2.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 border border-slate-100 bg-white rounded-xl transition cursor-pointer"
            title="Secure Sign Out"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </header>
      
      {/* Simulation Helper Banner */}
      {currentOrgId !== null && (
        <div className="bg-indigo-50 border-y border-indigo-100 px-6 py-3 flex flex-col sm:flex-row items-center justify-between gap-4 select-none print:hidden">
          <div className="flex items-center gap-2.5 text-indigo-800 text-xs font-semibold">
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
            </span>
            <span>
              Simulating <strong className="text-indigo-950 font-bold">"{activeOrg?.name || 'Switched Context'}"</strong> workspace context. All menus, dashboards, and student/fee records are isolated to this tenant.
            </span>
          </div>
          <button
            onClick={() => switchTenant(null)}
            className="px-3.5 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-[11px] rounded-lg transition cursor-pointer"
          >
            Return to Super Admin Panel &rarr;
          </button>
        </div>
      )}

      {/* 3. DYNAMIC DASHBOARD CONTAINER */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-6 sm:p-12">
        {currentUser?.role === 'SUPER_ADMIN' && <DashboardSuperAdmin />}
        {currentUser?.role === 'ADMIN' && <DashboardAdmin />}
        {currentUser?.role === 'WARDEN' && <DashboardWarden />}
        {currentUser?.role === 'STUDENT' && <DashboardStudent />}
      </main>

      {/* 4. FOOTER */}
      <footer className="bg-white border-t border-slate-100 py-6 text-center text-xs text-slate-400 print:hidden">
        <p>© 2026 Hostel ERP Inc. All rights reserved. Built with Enterprise multi-tenant isolation schemas.</p>
      </footer>

    </div>
  );
}

export default function App() {
  return (
    <ERPProvider>
      <ERPLayout />
    </ERPProvider>
  );
}
