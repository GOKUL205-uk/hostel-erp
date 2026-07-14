/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useERP } from '../context/ERPContext';
import { Building2, Plus, ShieldAlert, ShieldCheck, Globe, Trash2, CheckCircle, Search, Mail, MapPin, Copy, Check } from 'lucide-react';

export const DashboardSuperAdmin: React.FC = () => {
  const {
    organizations,
    allUsers,
    students,
    hostels,
    addOrganization,
    updateOrganization,
    deleteOrganization,
  } = useERP();

  // Search/Filters
  const [searchQuery, setSearchQuery] = useState('');
  
  // Custom Delete Confirm State
  const [deleteConfirmOrgId, setDeleteConfirmOrgId] = useState<string | null>(null);
  
  // State for newly onboarded credentials Success Modal
  const [createdCredentials, setCreatedCredentials] = useState<{
    orgName: string;
    orgCode: string;
    adminEmail: string;
    adminPassword: string;
  } | null>(null);

  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPassword, setCopiedPassword] = useState(false);

  // Registration Form State
  const [showAddForm, setShowAddForm] = useState(false);
  const [orgName, setOrgName] = useState('');
  const [orgCode, setOrgCode] = useState('');
  const [orgAddress, setOrgAddress] = useState('');
  const [adminName, setAdminName] = useState('');
  const [adminEmail, setAdminEmail] = useState('');

  // Submit
  const handleCreateOrg = (e: React.FormEvent) => {
    e.preventDefault();
    if (!orgName || !orgCode || !orgAddress) return;
    
    const finalEmail = adminEmail && adminEmail.trim() ? adminEmail.trim() : `admin@${orgCode.toLowerCase().trim()}.edu`;
    const finalPassword = finalEmail.split('@')[0];

    addOrganization(orgName, orgCode, orgAddress, adminName, adminEmail);
    
    // Set credentials for Success Modal
    setCreatedCredentials({
      orgName,
      orgCode: orgCode.toUpperCase().trim(),
      adminEmail: finalEmail,
      adminPassword: finalPassword,
    });

    // Reset Form
    setOrgName('');
    setOrgCode('');
    setOrgAddress('');
    setAdminName('');
    setAdminEmail('');
    setShowAddForm(false);
  };

  const filteredOrgs = organizations.filter(org => 
    org.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    org.code.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6 animate-in fade-in-50 duration-300">
      
      {/* Title block */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-slate-800 tracking-tight">Super Administration Panel</h2>
          <p className="text-sm text-slate-500 mt-1">Global multi-tenant system registry, health metrics, and tenant allocations.</p>
        </div>
        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="px-4 py-2 bg-indigo-600 text-white font-medium rounded-xl text-xs hover:bg-indigo-700 transition flex items-center gap-2 cursor-pointer shadow-sm"
        >
          <Plus className="w-4 h-4" />
          Onboard New Organization
        </button>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-5">
        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-xs flex items-center gap-4">
          <div className="p-3 bg-indigo-50 text-indigo-600 rounded-xl">
            <Building2 className="w-6 h-6" />
          </div>
          <div>
            <span className="text-slate-400 text-xs font-semibold uppercase tracking-wider block">Total Tenants</span>
            <span className="text-2xl font-bold text-slate-800">{organizations.length}</span>
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-xs flex items-center gap-4">
          <div className="p-3 bg-emerald-50 text-emerald-600 rounded-xl">
            <CheckCircle className="w-6 h-6" />
          </div>
          <div>
            <span className="text-slate-400 text-xs font-semibold uppercase tracking-wider block">Active Orgs</span>
            <span className="text-2xl font-bold text-slate-800">
              {organizations.filter(o => o.status === 'ACTIVE').length}
            </span>
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-xs flex items-center gap-4">
          <div className="p-3 bg-cyan-50 text-cyan-600 rounded-xl">
            <Globe className="w-6 h-6" />
          </div>
          <div>
            <span className="text-slate-400 text-xs font-semibold uppercase tracking-wider block">Total Hostels</span>
            <span className="text-2xl font-bold text-slate-800">{hostels.length}</span>
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-xs flex items-center gap-4">
          <div className="p-3 bg-amber-50 text-amber-600 rounded-xl">
            <ShieldAlert className="w-6 h-6" />
          </div>
          <div>
            <span className="text-slate-400 text-xs font-semibold uppercase tracking-wider block">System Accounts</span>
            <span className="text-2xl font-bold text-slate-800">{allUsers.length}</span>
          </div>
        </div>
      </div>

      {/* Expandable Form to Register a new Organization */}
      {showAddForm && (
        <form onSubmit={handleCreateOrg} className="bg-white p-6 rounded-2xl border border-slate-150 shadow-md space-y-4 animate-in slide-in-from-top-4 duration-200">
          <div className="flex justify-between items-center border-b border-slate-100 pb-3">
            <h3 className="font-bold text-slate-800 text-sm flex items-center gap-2">
              <Building2 className="w-4.5 h-4.5 text-indigo-600" />
              Onboard Organization Registration
            </h3>
            <button
              type="button"
              onClick={() => setShowAddForm(false)}
              className="text-slate-400 hover:text-slate-600 text-sm"
            >
              Cancel
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-600 block">Organization/University Name</label>
              <input
                type="text"
                required
                value={orgName}
                onChange={e => setOrgName(e.target.value)}
                placeholder="e.g. Stanford Academic Residency"
                className="w-full text-xs px-3.5 py-2.5 rounded-lg border border-slate-200 focus:outline-indigo-600 font-medium"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-600 block">Unique Tenant Code (Abbreviation)</label>
              <input
                type="text"
                required
                maxLength={10}
                value={orgCode}
                onChange={e => setOrgCode(e.target.value)}
                placeholder="e.g. STANFORD, MIT"
                className="w-full text-xs px-3.5 py-2.5 rounded-lg border border-slate-200 focus:outline-indigo-600 font-mono"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-600 block">Headquarters / Physical Address</label>
              <input
                type="text"
                required
                value={orgAddress}
                onChange={e => setOrgAddress(e.target.value)}
                placeholder="e.g. 102 Stanford Dr, California"
                className="w-full text-xs px-3.5 py-2.5 rounded-lg border border-slate-200 focus:outline-indigo-600 font-medium"
              />
            </div>
          </div>

          {/* Administrator Setup Details */}
          <div className="pt-3 border-t border-slate-100 space-y-3">
            <h4 className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Default Administrator Credentials</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-600 block">Administrator Name (Optional)</label>
                <input
                  type="text"
                  value={adminName}
                  onChange={e => setAdminName(e.target.value)}
                  placeholder="e.g. Dr. Arthur Pendelton (Defaults to Admin - [Org Name])"
                  className="w-full text-xs px-3.5 py-2.5 rounded-lg border border-slate-200 focus:outline-indigo-600 font-medium"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-600 block">Administrator Email (Optional)</label>
                <input
                  type="email"
                  value={adminEmail}
                  onChange={e => setAdminEmail(e.target.value)}
                  placeholder="e.g. admin@vertex.edu (Defaults to admin@[code].edu)"
                  className="w-full text-xs px-3.5 py-2.5 rounded-lg border border-slate-200 focus:outline-indigo-600 font-medium"
                />
                <span className="text-[10px] text-slate-400 block font-medium mt-0.5">
                  Password will be set automatically to the prefix of the email (before the @ symbol).
                </span>
              </div>
            </div>
          </div>

          <div className="flex justify-end pt-2">
            <button
              type="submit"
              className="px-5 py-2 bg-indigo-600 text-white rounded-lg text-xs font-bold hover:bg-indigo-700 transition"
            >
              Complete Provisioning Process
            </button>
          </div>
        </form>
      )}

      {/* Organizations Registry Table */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="p-5 border-b border-slate-50 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-slate-50/50">
          <div>
            <h3 className="font-bold text-slate-800 text-sm">Tenant Isolation Database Registry</h3>
            <p className="text-[11px] text-slate-500 mt-0.5">Strict database schemas isolate custom roles, assets, and accounting per tenant.</p>
          </div>
          
          {/* Search Box */}
          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="Filter by name or code..."
              className="w-full pl-9 pr-4 py-1.5 border border-slate-200 rounded-lg text-xs font-medium focus:outline-indigo-600 bg-white"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-100 text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                <th className="px-6 py-4">Organization & Code</th>
                <th className="px-6 py-4">Physical Address</th>
                <th className="px-6 py-4">Administrative Users</th>
                <th className="px-6 py-4">Hostel / Resident Metrics</th>
                <th className="px-6 py-4 text-center">Tenant Status</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs text-slate-700">
              {filteredOrgs.map(org => {
                const orgAdmins = allUsers.filter(u => u.organizationId === org.id);
                const orgStudents = students.filter(s => s.organizationId === org.id);
                const orgHostels = hostels.filter(h => h.organizationId === org.id);

                return (
                  <tr key={org.id} className="hover:bg-slate-50/50 transition duration-150">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-700 flex items-center justify-center font-bold text-xs tracking-wider">
                          {org.code}
                        </div>
                        <div>
                          <span className="font-bold text-slate-800 block">{org.name}</span>
                          <span className="text-[10px] text-slate-400 font-mono mt-0.5 block">ID: {org.id}</span>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-1.5 text-slate-500">
                        <MapPin className="w-3.5 h-3.5 text-slate-400" />
                        <span>{org.address}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="space-y-1">
                        <span className="font-medium text-slate-800 block">
                          {orgAdmins.length} registered accounts
                        </span>
                        <div className="flex gap-1">
                          {orgAdmins.map(adm => (
                            <span
                              key={adm.id}
                              className="px-2 py-0.5 bg-slate-100 border border-slate-200 rounded text-[9px] font-mono text-slate-600"
                              title={`${adm.name} (${adm.email})`}
                            >
                              {adm.role}
                            </span>
                          ))}
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 font-medium text-slate-800">
                      <div className="space-y-1">
                        <span className="block">{orgHostels.length} hostels provisioned</span>
                        <span className="text-[10px] text-slate-500 block">{orgStudents.length} residential student profiles</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <button
                        onClick={() => updateOrganization(org.id, { status: org.status === 'ACTIVE' ? 'INACTIVE' : 'ACTIVE' })}
                        className={`inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-bold border transition-colors cursor-pointer ${
                          org.status === 'ACTIVE'
                            ? 'bg-emerald-50 border-emerald-200 text-emerald-800 hover:bg-emerald-100'
                            : 'bg-rose-50 border-rose-200 text-rose-800 hover:bg-rose-100'
                        }`}
                      >
                        {org.status}
                      </button>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex justify-end items-center gap-3">
                        <span className="text-[10px] text-slate-400 italic hidden md:inline">Self-Managed Tenant</span>
                        <button
                          onClick={() => setDeleteConfirmOrgId(org.id)}
                          className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg border border-slate-150 transition cursor-pointer"
                          title={`Delete ${org.name}`}
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
              {filteredOrgs.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center text-slate-400">
                    No registered organizations matching the search queries.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Custom Deletion Confirmation Modal */}
      {deleteConfirmOrgId && (() => {
        const orgToDelete = organizations.find(o => o.id === deleteConfirmOrgId);
        if (!orgToDelete) return null;
        return (
          <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-white rounded-3xl max-w-md w-full border border-slate-100 shadow-2xl p-6 space-y-6 animate-in fade-in zoom-in-95 duration-200">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center">
                  <ShieldAlert className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-800">Delete Organization?</h3>
                  <p className="text-[11px] text-slate-400 font-medium">Critical system-wide database deletion</p>
                </div>
              </div>

              <div className="space-y-2 text-xs text-slate-600 leading-relaxed font-medium bg-slate-50 p-4 rounded-2xl border border-slate-150/70">
                <p>
                  Are you absolutely sure you want to delete <strong className="text-slate-800">"{orgToDelete.name}"</strong>?
                </p>
                <p className="text-rose-700 font-semibold">
                  This action is irreversible and will permanently delete all associated hostels, floors, rooms, student resident profiles, and outstanding financial invoices/fees.
                </p>
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  onClick={() => setDeleteConfirmOrgId(null)}
                  className="flex-1 py-2 rounded-xl text-xs font-bold text-slate-600 bg-slate-100 hover:bg-slate-200 transition cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  onClick={() => {
                    deleteOrganization(deleteConfirmOrgId);
                    setDeleteConfirmOrgId(null);
                  }}
                  className="flex-1 py-2 rounded-xl text-xs font-bold text-white bg-rose-600 hover:bg-rose-700 transition cursor-pointer"
                >
                  Delete Permanently
                </button>
              </div>
            </div>
          </div>
        );
      })()}

      {/* Newly Created Organization Credentials Modal */}
      {createdCredentials && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full border border-slate-100 shadow-2xl p-6 space-y-6 animate-in fade-in zoom-in-95 duration-200">
            <div className="flex items-center gap-3 border-b border-slate-50 pb-4">
              <div className="w-10 h-10 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-800">Onboarding Provisioned!</h3>
                <p className="text-[11px] text-emerald-600 font-bold uppercase tracking-wider">{createdCredentials.orgCode} Registered</p>
              </div>
            </div>

            <div className="space-y-4">
              <p className="text-xs text-slate-500 leading-relaxed">
                The organization <strong className="text-slate-800">"{createdCredentials.orgName}"</strong> has been successfully provisioned. Below are the default administrator credentials created for this tenant:
              </p>

              {/* Copyable Email Field */}
              <div className="space-y-1.5">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wide block">Admin Email Address</span>
                <div className="flex items-center gap-2 bg-slate-50 border border-slate-150 p-2.5 rounded-xl">
                  <span className="text-xs font-mono font-bold text-slate-700 flex-1 select-all overflow-x-auto whitespace-nowrap">
                    {createdCredentials.adminEmail}
                  </span>
                  <button
                    onClick={() => {
                      navigator.clipboard.writeText(createdCredentials.adminEmail);
                      setCopiedEmail(true);
                      setTimeout(() => setCopiedEmail(false), 2000);
                    }}
                    className="p-1.5 bg-white border border-slate-200 hover:bg-slate-50 rounded-lg text-slate-500 transition cursor-pointer"
                    title="Copy Email Address"
                  >
                    {copiedEmail ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </div>

              {/* Copyable Password Field */}
              <div className="space-y-1.5">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wide block">Default Password</span>
                <div className="flex items-center gap-2 bg-slate-50 border border-slate-150 p-2.5 rounded-xl">
                  <span className="text-xs font-mono font-black text-slate-700 flex-1 select-all overflow-x-auto whitespace-nowrap">
                    {createdCredentials.adminPassword}
                  </span>
                  <button
                    onClick={() => {
                      navigator.clipboard.writeText(createdCredentials.adminPassword);
                      setCopiedPassword(true);
                      setTimeout(() => setCopiedPassword(false), 2000);
                    }}
                    className="p-1.5 bg-white border border-slate-200 hover:bg-slate-50 rounded-lg text-slate-500 transition cursor-pointer"
                    title="Copy Password"
                  >
                    {copiedPassword ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </div>

              <div className="p-3.5 bg-indigo-50 border border-indigo-100 rounded-2xl space-y-1.5">
                <span className="text-[10px] font-bold text-indigo-700 uppercase tracking-wider block">Important Sign In Notice</span>
                <p className="text-[11px] text-indigo-800 leading-relaxed font-medium">
                  The password is automatically matched to the prefix of your email address (before the @ symbol). If you registered with your personal email, you will see a Workspace selector on sign-in.
                </p>
              </div>
            </div>

            <div className="pt-2">
              <button
                onClick={() => setCreatedCredentials(null)}
                className="w-full py-2.5 rounded-xl text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 transition cursor-pointer"
              >
                Got it, Continue
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
