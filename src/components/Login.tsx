/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { useERP } from '../context/ERPContext';
import {
  Building2,
  Key,
  Mail,
  ShieldCheck,
  Eye,
  EyeOff,
  User,
  Sparkles,
  Info,
  MapPin,
  Activity,
  CheckCircle2,
  Zap,
  ArrowRight,
  Lock,
  Compass,
  Check
} from 'lucide-react';

interface ProjectProfile {
  id: string;
  name: string;
  code: string;
  image: string;
  gradient: string;
  accentColor: string;
  badgeBg: string;
  tagline: string;
  stats: { label: string; value: string }[];
  amenities: string[];
}

const PROJECT_PROFILES: ProjectProfile[] = [
  {
    id: 'org-oakridge',
    name: 'Oakridge Residential College',
    code: 'OAKRIDGE',
    image: 'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&q=80&w=1000',
    gradient: 'from-emerald-500 to-teal-600',
    accentColor: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
    badgeBg: 'bg-emerald-600',
    tagline: 'Classic campus community featuring premier shared dining halls and quiet study suites.',
    stats: [
      { label: 'Active Residents', value: '480 Students' },
      { label: 'Bed Capacity', value: '150 Premium' },
      { label: 'Levels', value: '5 Floors' }
    ],
    amenities: ['Premier Catering Board', 'Quiet Study Pods', 'Indoor Sports Courts', '24/7 Security Guarding']
  },
  {
    id: 'org-vertex',
    name: 'Vertex Academy Suites',
    code: 'VERTEX',
    image: 'https://images.unsplash.com/photo-1527891751199-7225231a68dd?auto=format&fit=crop&q=80&w=1000',
    gradient: 'from-cyan-500 to-indigo-600',
    accentColor: 'text-cyan-400 bg-cyan-500/10 border-cyan-500/20',
    badgeBg: 'bg-cyan-600',
    tagline: 'High-speed modern smart housing tailored for modern academic success and collaborative projects.',
    stats: [
      { label: 'Active Residents', value: '320 Students' },
      { label: 'Bed Capacity', value: '120 Smart' },
      { label: 'Levels', value: '4 Floors' }
    ],
    amenities: ['1 Gbps Fiber Wi-Fi 6', 'Modern Fitness Lounge', 'Smart Laundry Suites', 'Rooftop Study Terrace']
  }
];

export const Login: React.FC = () => {
  const { login, allUsers, organizations } = useERP();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // Tab state for the left visual showcase
  const [activeTab, setActiveTab] = useState<'org-oakridge' | 'org-vertex'>('org-oakridge');

  // For multi-profile matching emails
  const [selectedUserId, setSelectedUserId] = useState<string>('');
  
  const trimmedEmail = email.trim().toLowerCase();
  const matchingUsers = allUsers.filter(u => u.email.trim().toLowerCase() === trimmedEmail);
  const activeMatchingUsers = email.trim() ? matchingUsers : [];

  useEffect(() => {
    if (activeMatchingUsers.length > 0) {
      const exists = activeMatchingUsers.some(u => u.id === selectedUserId);
      if (!exists) {
        setSelectedUserId(activeMatchingUsers[0].id);
      }
    } else {
      setSelectedUserId('');
    }
  }, [email, activeMatchingUsers, selectedUserId, allUsers]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');
    if (!email || !password) {
      setErrorMessage('Please fill in all fields.');
      return;
    }

    setIsLoading(true);
    // Add small simulated latency for high-fidelity login experience
    setTimeout(() => {
      const result = login(email, password, selectedUserId || undefined);
      setIsLoading(false);
      if (!result.success) {
        setErrorMessage(result.message || 'Invalid credentials');
      }
    }, 450);
  };

  const currentProfile = PROJECT_PROFILES.find(p => p.id === activeTab) || PROJECT_PROFILES[0];

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 flex flex-col lg:flex-row select-none overflow-hidden">
      
      {/* LEFT COLUMN: INTERACTIVE PREMIUM DORM SHOWCASE & HOSTEL PICS */}
      <div className="lg:w-1/2 bg-slate-950 p-6 sm:p-12 flex flex-col justify-between relative overflow-hidden hidden lg:flex border-r border-slate-800">
        
        {/* Glow Effects */}
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-indigo-600/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-1/4 right-0 w-80 h-80 bg-purple-600/10 rounded-full blur-3xl pointer-events-none"></div>

        {/* Header */}
        <div className="relative z-10 flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-indigo-500 to-purple-600 text-white flex items-center justify-center font-black tracking-tighter text-xl shadow-lg">
            H
          </div>
          <div>
            <h1 className="text-sm font-bold uppercase tracking-wider text-slate-200">Hostel ERP</h1>
            <p className="text-[10px] text-slate-500 font-medium">Academic Accommodations & Billing Portal</p>
          </div>
        </div>

        {/* Dynamic Project Profiles Presentation */}
        <div className="relative z-10 my-auto py-8 space-y-8 max-w-xl">
          <div className="space-y-3">
            <div className="inline-flex gap-1.5 items-center px-3 py-1 bg-indigo-500/15 border border-indigo-500/20 rounded-full text-xs text-indigo-400 font-bold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Campus Portfolios</span>
            </div>
            <h2 className="text-3xl font-black tracking-tight text-white leading-tight">
              Aesthetic Accommodations,<br />
              <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                Simplified Management.
              </span>
            </h2>
            <p className="text-xs text-slate-400 leading-relaxed font-medium">
              Toggle between the pre-seeded hostel workspaces to view living spaces, student residential facilities, and test sandbox actions instantly.
            </p>
          </div>

          {/* Interactive Project Tabs */}
          <div className="flex bg-slate-900 p-1 rounded-2xl border border-slate-800/80">
            {PROJECT_PROFILES.map(profile => (
              <button
                key={profile.id}
                onClick={() => setActiveTab(profile.id as 'org-oakridge' | 'org-vertex')}
                className={`flex-1 py-3 text-xs font-bold rounded-xl transition-all cursor-pointer flex items-center justify-center gap-2 ${
                  activeTab === profile.id
                    ? `bg-gradient-to-r ${profile.gradient} text-white shadow-lg`
                    : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
                }`}
              >
                <Building2 className="w-4 h-4" />
                {profile.code} Campus
              </button>
            ))}
          </div>

          {/* Active Campus Photo Card & Features */}
          <div className="bg-slate-900/60 border border-slate-800/90 rounded-3xl p-5 space-y-5 shadow-2xl backdrop-blur-md">
            
            {/* Image Frame */}
            <div className="relative h-56 rounded-2xl overflow-hidden group">
              <img
                src={currentProfile.image}
                alt={currentProfile.name}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/95 via-slate-950/40 to-transparent"></div>
              
              <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
                <div>
                  <span className={`px-2 py-0.5 rounded text-[9px] font-black uppercase text-white shadow-sm ${currentProfile.badgeBg}`}>
                    {currentProfile.code} PORTFOLIO
                  </span>
                  <h3 className="text-sm font-bold text-white mt-1.5">{currentProfile.name}</h3>
                </div>
                <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-300">
                  <MapPin className="w-3.5 h-3.5 text-rose-500" />
                  <span>Main Quad</span>
                </div>
              </div>
            </div>

            {/* Tagline */}
            <p className="text-xs text-slate-300 italic font-medium leading-relaxed">
              "{currentProfile.tagline}"
            </p>

            {/* Stats Grid */}
            <div className="grid grid-cols-3 gap-3 bg-slate-950/70 p-3.5 rounded-2xl border border-slate-800/60">
              {currentProfile.stats.map((st, i) => (
                <div key={i} className="text-center space-y-0.5 border-r border-slate-800/60 last:border-0">
                  <span className="text-[9px] text-slate-500 font-bold uppercase tracking-wider block">{st.label}</span>
                  <span className="text-xs font-black text-white">{st.value}</span>
                </div>
              ))}
            </div>

            {/* Amenities Checklist */}
            <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-[11px] font-semibold text-slate-400">
              {currentProfile.amenities.map((amenity, i) => (
                <div key={i} className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-indigo-400 flex-shrink-0" />
                  <span className="truncate">{amenity}</span>
                </div>
              ))}
            </div>

          </div>
        </div>

        {/* Footer */}
        <div className="relative z-10 flex justify-between items-center text-[10px] text-slate-500 font-bold uppercase tracking-wider">
          <span>Enterprise Tenant Isolation v2.4</span>
          <span>© 2026 ERP INC</span>
        </div>
      </div>

      {/* RIGHT COLUMN: LOGIN PORTAL & SANDBOX */}
      <div className="flex-1 bg-slate-900 sm:bg-slate-950 lg:bg-slate-50 text-slate-800 p-6 sm:p-12 flex flex-col justify-center items-center overflow-y-auto">
        
        <div className="w-full max-w-md space-y-8 my-auto">
          
          {/* Mobile Header (Hidden on large screens) */}
          <div className="text-center space-y-3 lg:hidden">
            <div className="flex justify-center">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-indigo-500 to-purple-600 text-white flex items-center justify-center font-black tracking-tighter text-2xl shadow-lg">
                H
              </div>
            </div>
            <div>
              <h1 className="text-2xl font-black text-white tracking-tight">Hostel ERP Workspace</h1>
              <p className="text-xs text-slate-400 font-medium">Academic Accommodations & Billing Portal</p>
            </div>
            
            {/* Mobile Project selector buttons */}
            <div className="inline-flex bg-slate-900 p-1 rounded-xl border border-slate-800">
              {PROJECT_PROFILES.map(profile => (
                <button
                  key={profile.id}
                  onClick={() => setActiveTab(profile.id as 'org-oakridge' | 'org-vertex')}
                  className={`px-4 py-2 text-[11px] font-bold rounded-lg transition-all ${
                    activeTab === profile.id
                      ? `bg-gradient-to-r ${profile.gradient} text-white`
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {profile.code}
                </button>
              ))}
            </div>
          </div>

          {/* Core Login Card */}
          <div className="bg-slate-900 sm:bg-slate-900/40 lg:bg-white text-white lg:text-slate-800 p-6 sm:p-10 rounded-3xl border border-slate-800 lg:border-slate-100 shadow-2xl space-y-6">
            
            <div className="space-y-1">
              <h2 className="text-base font-extrabold tracking-tight uppercase text-indigo-400 lg:text-indigo-600 flex items-center gap-2">
                <Lock className="w-4 h-4" />
                <span>Secure Sign In</span>
              </h2>
              <p className="text-xs text-slate-400 lg:text-slate-500 font-medium">Access your isolated organization workspace</p>
            </div>

            {errorMessage && (
              <div className="p-3.5 bg-rose-500/10 lg:bg-rose-50 border border-rose-500/20 lg:border-rose-100 rounded-xl text-xs text-rose-400 lg:text-rose-800 font-semibold flex items-start gap-2.5 animate-in fade-in duration-200">
                <span className="font-bold">Error:</span>
                <span className="flex-1 leading-relaxed">{errorMessage}</span>
              </div>
            )}

            <form className="space-y-5" onSubmit={handleSubmit}>
              
              {/* Email Address Input */}
              <div className="space-y-1.5">
                <label htmlFor="email" className="text-xs font-bold text-slate-300 lg:text-slate-600 block">
                  Registered Email Address
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                    <Mail className="h-4 w-4 text-slate-500 lg:text-slate-400" />
                  </div>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@organization.edu"
                    className="pl-10 w-full text-xs px-3.5 py-3 rounded-xl border border-slate-800 lg:border-slate-200 bg-slate-950/30 lg:bg-white text-white lg:text-slate-800 focus:outline-indigo-600 font-medium transition"
                  />
                </div>
              </div>

              {/* Dynamic Workspace Multi-Match Dropdown */}
              {activeMatchingUsers.length > 1 && (
                <div className="space-y-2 p-4 bg-indigo-500/10 lg:bg-indigo-50 border border-indigo-500/20 lg:border-indigo-100 rounded-2xl animate-in fade-in slide-in-from-top-2 duration-200">
                  <label htmlFor="workspace" className="text-[10px] font-black text-indigo-400 lg:text-indigo-800 uppercase tracking-wide block">
                    Select Target Workspace
                  </label>
                  <select
                    id="workspace"
                    value={selectedUserId}
                    onChange={(e) => setSelectedUserId(e.target.value)}
                    className="w-full text-xs px-3 py-2.5 rounded-xl border border-indigo-500/30 lg:border-indigo-200 bg-slate-900 lg:bg-white text-white lg:text-slate-800 focus:outline-indigo-600 font-bold"
                  >
                    {activeMatchingUsers.map(u => {
                      const org = organizations.find(o => o.id === u.organizationId);
                      return (
                        <option key={u.id} value={u.id}>
                          {u.name} ({u.role}) — {org ? org.name : 'Super Admin Panel'}
                        </option>
                      );
                    })}
                  </select>
                  <p className="text-[9px] text-indigo-400 lg:text-indigo-500 font-medium leading-relaxed">
                    We found multiple accounts with this email. Select which workspace context you want to sign into.
                  </p>
                </div>
              )}

              {/* Password Input */}
              <div className="space-y-1.5">
                <label htmlFor="password" className="text-xs font-bold text-slate-300 lg:text-slate-600 block">
                  Security Password
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                    <Key className="h-4 w-4 text-slate-500 lg:text-slate-400" />
                  </div>
                  <input
                    id="password"
                    name="password"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="current-password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="pl-10 pr-10 w-full text-xs px-3.5 py-3 rounded-xl border border-slate-800 lg:border-slate-200 bg-slate-950/30 lg:bg-white text-white lg:text-slate-800 focus:outline-indigo-600 font-medium transition"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-500 hover:text-indigo-400 lg:hover:text-slate-600 transition cursor-pointer"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-3 px-4 rounded-xl shadow-lg text-xs font-bold text-white bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-600 hover:from-indigo-700 hover:to-purple-700 focus:outline-none transition duration-300 cursor-pointer flex items-center justify-center gap-2 transform active:scale-98"
              >
                {isLoading ? 'Verifying Credentials...' : 'Sign In To Workspace'}
                <ArrowRight className="w-4 h-4" />
              </button>

            </form>

            {/* Help / Footer Info */}
            <div className="pt-2 text-center border-t border-slate-800 lg:border-slate-100">
              <p className="text-[11px] text-slate-400 lg:text-slate-500 font-medium">
                Authorized personnel access only. All sessions are monitored and logged.
              </p>
            </div>

          </div>
        </div>
      </div>

    </div>
  );
};


