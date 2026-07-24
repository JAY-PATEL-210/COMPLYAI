import React, { useState, useEffect } from 'react';
import { 
  Shield, Users, Building2, SlidersHorizontal, Activity, Lock, Key, 
  CheckCircle2, AlertTriangle, Cpu, Database, RefreshCw, UserPlus, 
  Trash2, ShieldAlert, BarChart3, Clock, Zap, X, ShieldX, ArrowRight,
  Eye, EyeOff, Fingerprint
} from 'lucide-react';
import { UserRole, TeamMember } from '../types';
import { getAvatarUrl, getGenderFromName } from '../utils/avatarHelper';

interface AdminPanelProps {
  userRole: UserRole;
  teamMembers?: TeamMember[];
  onAddMember?: (newMember: TeamMember) => void;
  onSwitchRole?: (newRole: UserRole) => void;
}

export const AdminPanel: React.FC<AdminPanelProps> = ({ 
  userRole, 
  teamMembers = [], 
  onAddMember,
  onSwitchRole 
}) => {
  const isAdmin = userRole === 'Admin' || userRole === 'Business Owner';

  const [activeSubTab, setActiveSubTab] = useState<'users' | 'roles' | 'tokens' | 'logs'>('users');
  const [isInviteModalOpen, setIsInviteModalOpen] = useState(false);
  const [isVerified, setIsVerified] = useState(false);
  const [adminPassword, setAdminPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorShake, setErrorShake] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  // Form State for Adding Team Member
  const [memberName, setMemberName] = useState('');
  const [memberEmail, setMemberEmail] = useState('');
  const [memberDept, setMemberDept] = useState('Tax & Finance');
  const [memberRole, setMemberRole] = useState<UserRole>('Compliance Manager');

  const [logs] = useState([
    { id: 'log-1', timestamp: '2026-07-24 10:45:12', user: 'Marcus Vance', action: 'Uploaded Document', target: 'CBIC_Circular_208.pdf', ip: '192.168.1.104', status: 'Success' },
    { id: 'log-2', timestamp: '2026-07-24 09:30:00', user: 'System Auto-Engine', action: 'Ran Automated Workflow', target: 'Task Dispatch #408', ip: '10.0.0.1', status: 'Success' },
    { id: 'log-3', timestamp: '2026-07-24 08:15:44', user: 'Elena Rostova', action: 'Modified Task Status', target: 'ERP API Integration', ip: '192.168.1.112', status: 'Success' },
    { id: 'log-4', timestamp: '2026-07-23 18:20:00', user: 'Devon Wright', action: 'Generated API Key', target: 'Prod-Webhook-Key', ip: '192.168.1.101', status: 'Success' },
  ]);

  const [invitePassword, setInvitePassword] = useState('');
  const [invitePasswordError, setInvitePasswordError] = useState('');

  const handleInviteSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!memberName.trim()) return;

    if (invitePassword !== 'jay123') {
      setInvitePasswordError('Invalid authorization password.');
      return;
    }

    const email = memberEmail.trim() || `${memberName.toLowerCase().replace(/\s+/g, '.')}@acme.com`;
    const gender = getGenderFromName(memberName);

    const newM: TeamMember = {
      id: 'team-' + Date.now(),
      name: memberName,
      email,
      role: memberRole,
      department: memberDept,
      assignedTasksCount: 0,
      completedTasksCount: 0,
      avatarUrl: getAvatarUrl(memberName, gender)
    };

    if (onAddMember) {
      onAddMember(newM);
    }
    setIsInviteModalOpen(false);
    setMemberName('');
    setMemberEmail('');
    setInvitePassword('');
    setInvitePasswordError('');
  };
// Password verification for admins
if (isAdmin && !isVerified) {

  const handlePasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (adminPassword === 'jay123') {
      setIsVerified(true);
      setAdminPassword('');
      setErrorMsg('');
    } else {
      setErrorMsg('Access denied. Invalid credentials.');
      setErrorShake(true);
      setTimeout(() => setErrorShake(false), 600);
    }
  };

  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4 py-12">
      {/* Ambient background glow */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-emerald-500/5 rounded-full blur-3xl" />
        <div className="absolute top-1/3 left-1/3 w-[300px] h-[300px] bg-teal-500/5 rounded-full blur-3xl" />
      </div>

      <div
        className={`relative max-w-md w-full transition-transform ${errorShake ? 'animate-[shake_0.5s_ease-in-out]' : ''}`}
        style={errorShake ? { animation: 'shake 0.5s ease-in-out' } : {}}
      >
        {/* Card */}
        <div className="relative rounded-3xl border border-emerald-700/50 bg-gradient-to-b from-[#062B1E] via-[#041B13] to-[#031710] p-8 shadow-2xl shadow-emerald-900/30 overflow-hidden">
          {/* Top ambient glow inside card */}
          <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-80 h-40 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-16 right-0 w-60 h-40 bg-teal-500/5 rounded-full blur-3xl pointer-events-none" />

          <div className="relative space-y-6">
            {/* Shield Icon with pulse rings */}
            <div className="flex justify-center">
              <div className="relative">
                {/* Outer pulse ring */}
                <div className="absolute inset-0 w-20 h-20 rounded-2xl bg-emerald-500/10 animate-ping" style={{ animationDuration: '3s' }} />
                {/* Middle ring */}
                <div className="absolute -inset-1 rounded-2xl bg-gradient-to-br from-emerald-500/20 to-teal-500/10 blur-sm" />
                {/* Icon container */}
                <div className="relative w-20 h-20 rounded-2xl bg-gradient-to-br from-emerald-600/30 to-emerald-900/50 border border-emerald-500/40 flex items-center justify-center shadow-lg shadow-emerald-600/20">
                  <Fingerprint className="w-9 h-9 text-emerald-400" />
                </div>
              </div>
            </div>

            {/* Title & Description */}
            <div className="text-center space-y-2">
              <span className="inline-block px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-[10px] font-bold uppercase tracking-widest font-mono">
                Enterprise Security Gate
              </span>
              <h2 className="text-2xl font-black text-white tracking-tight">
                Admin Verification
              </h2>
              <p className="text-xs text-emerald-200/70 max-w-xs mx-auto leading-relaxed">
                This area is restricted to authorized administrators. Please enter your credentials to proceed.
              </p>
            </div>

            {/* Form */}
            <form onSubmit={handlePasswordSubmit} className="space-y-4">
              {/* Password Field */}
              <div className="space-y-1.5">
                <label className="block text-[11px] font-bold text-emerald-300 uppercase tracking-wider">
                  Admin Password
                </label>
                <div className="relative group">
                  <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-emerald-500/60">
                    <Lock className="w-4 h-4" />
                  </div>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Enter your admin password"
                    value={adminPassword}
                    onChange={e => { setAdminPassword(e.target.value); setErrorMsg(''); }}
                    className="w-full pl-10 pr-12 py-3.5 bg-[#021A12] border border-emerald-800/60 rounded-2xl text-white text-sm font-medium placeholder-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-500/40 focus:border-emerald-600 transition-all"
                    required
                    autoFocus
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-emerald-600 hover:text-emerald-400 transition cursor-pointer"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* Error Message */}
              {errorMsg && (
                <div className="flex items-center space-x-2 px-3 py-2.5 rounded-xl bg-rose-500/10 border border-rose-500/30">
                  <ShieldX className="w-4 h-4 text-rose-400 flex-shrink-0" />
                  <p className="text-xs font-semibold text-rose-300">{errorMsg}</p>
                </div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-emerald-600 to-emerald-500 hover:from-emerald-500 hover:to-emerald-400 text-white font-bold text-sm shadow-lg shadow-emerald-600/30 transition-all duration-200 flex items-center justify-center space-x-2 cursor-pointer group"
              >
                <Shield className="w-4 h-4 text-white group-hover:scale-110 transition-transform" />
                <span>Authenticate & Enter</span>
                <ArrowRight className="w-4 h-4 text-white/70 group-hover:translate-x-1 transition-transform" />
              </button>
            </form>

            {/* Footer info */}
            <div className="pt-2 border-t border-emerald-800/40">
              <div className="flex items-center justify-center space-x-4 text-[10px] text-emerald-600">
                <div className="flex items-center space-x-1">
                  <Lock className="w-3 h-3" />
                  <span>256-bit Encrypted</span>
                </div>
                <span>•</span>
                <div className="flex items-center space-x-1">
                  <Shield className="w-3 h-3" />
                  <span>Enterprise Grade</span>
                </div>
                <span>•</span>
                <div className="flex items-center space-x-1">
                  <Activity className="w-3 h-3" />
                  <span>Audit Logged</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Shake animation keyframe injected via style tag */}
      <style>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          10%, 30%, 50%, 70%, 90% { transform: translateX(-6px); }
          20%, 40%, 60%, 80% { transform: translateX(6px); }
        }
      `}</style>
    </div>
  );
}

// RESTRICTED ACCESS SCREEN FOR NON-ADMINS
if (!isAdmin) {
    return (
      <div className="max-w-3xl mx-auto py-12 px-4 font-sans text-center space-y-6">
        <div className="p-8 rounded-3xl glass-card border border-rose-500/30 space-y-5 shadow-2xl relative overflow-hidden bg-[#041B13]">
          <div className="w-16 h-16 rounded-2xl bg-rose-500/20 text-rose-400 flex items-center justify-center mx-auto border border-rose-500/30 shadow-lg">
            <ShieldX className="w-8 h-8 text-rose-400" />
          </div>

          <div className="space-y-2">
            <span className="px-3 py-1 rounded-full bg-rose-500/20 text-white font-mono text-xs font-bold uppercase tracking-wider border border-rose-500/30">
              ENTERPRISE SECURITY RESTRICTION
            </span>
            <h2 className="text-2xl font-black text-white">Admin Privileges Required</h2>
            <p className="text-xs text-white max-w-md mx-auto leading-relaxed">
              You are currently viewing ComplyAI as <strong className="text-emerald-400">{userRole}</strong>. Only authorized <strong>Admins</strong> or <strong>Business Owners</strong> can access system management, member invitations, and security audit logs.
            </p>
          </div>

          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
            {onSwitchRole && (
              <button
                onClick={() => onSwitchRole('Admin')}
                className="w-full sm:w-auto px-6 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-lg shadow-emerald-600/30 transition flex items-center justify-center space-x-2 cursor-pointer"
              >
                <Shield className="w-4 h-4 text-amber-300" />
                <span>Switch Role to Admin Mode</span>
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 font-sans text-white">
      {/* Header Banner */}
      <div className="p-6 rounded-3xl bg-gradient-to-r from-[#021A12] via-[#043525] to-[#021A12] text-white border border-emerald-800/80 shadow-xl relative overflow-hidden">
        <div className="absolute right-0 top-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="relative flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center space-x-2">
              <Shield className="w-6 h-6 text-emerald-400" />
              <h2 className="text-2xl font-extrabold tracking-tight text-white">Enterprise Admin Control Panel</h2>
            </div>
            <p className="text-xs text-emerald-200">
              Exclusive Admin Access: Manage organization members, role permissions, AI token quotas, and security audit trail logs.
            </p>
          </div>
          <div className="flex items-center space-x-3">
            <div className="px-3 py-1.5 rounded-xl bg-emerald-950 border border-emerald-700/80 text-white text-xs font-mono">
              Authorized: <span className="font-bold text-emerald-400">{userRole}</span>
            </div>
            <button 
              onClick={() => setIsInviteModalOpen(true)}
              className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition flex items-center space-x-2 shadow-lg shadow-emerald-600/30 cursor-pointer"
            >
              <UserPlus className="w-4 h-4 text-amber-300" />
              <span>Invite Team Member</span>
            </button>
          </div>
        </div>
      </div>

      {/* Sub Tabs */}
      <div className="flex border-b border-emerald-800/80 space-x-4">
        {[
          { id: 'users', label: 'Team & Users', icon: Users },
          { id: 'roles', label: 'Permissions & Roles', icon: Lock },
          { id: 'tokens', label: 'AI Usage & Quotas', icon: Cpu },
          { id: 'logs', label: 'Security Audit Logs', icon: Clock },
        ].map(tab => {
          const Icon = tab.icon;
          const isActive = activeSubTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveSubTab(tab.id as any)}
              className={`pb-3 px-1 text-xs font-bold flex items-center space-x-2 border-b-2 transition cursor-pointer ${
                isActive
                  ? 'border-emerald-500 text-emerald-400'
                  : 'border-transparent text-emerald-200 hover:text-white'
              }`}
            >
              <Icon className="w-4 h-4 text-emerald-400" />
              <span className="text-white">{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Tab 1: Users */}
      {activeSubTab === 'users' && (
        <div className="p-6 rounded-2xl glass-card space-y-4 bg-[#041B13] border border-emerald-800">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-white">Active Organization Members</h3>
            <span className="text-xs text-emerald-300 font-mono">Total Users: {teamMembers.length}</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-emerald-800/80 text-emerald-300 font-mono text-[11px]">
                  <th className="pb-3 font-semibold text-white">User</th>
                  <th className="pb-3 font-semibold text-white">Department</th>
                  <th className="pb-3 font-semibold text-white">Assigned Role</th>
                  <th className="pb-3 font-semibold text-white">Status</th>
                  <th className="pb-3 font-semibold text-right text-white">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-emerald-900/60">
                {teamMembers.map(u => (
                  <tr key={u.id} className="hover:bg-emerald-950/40 transition">
                    <td className="py-3.5">
                      <div className="flex items-center space-x-3">
                        <img src={u.avatarUrl} alt={u.name} className="w-8 h-8 rounded-lg border border-emerald-700 bg-emerald-950 p-0.5" />
                        <div>
                          <p className="font-bold text-white">{u.name}</p>
                          <p className="text-[10px] text-emerald-200">{u.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-3.5 text-white">{u.department}</td>
                    <td className="py-3.5">
                      {/* FIX: Dark Green Pill with Emerald Border & Pure White Text for High Contrast */}
                      <span className="px-3 py-1 rounded-xl bg-[#06241A] border border-emerald-600/80 text-white font-bold text-xs shadow-sm inline-block">
                        {u.role}
                      </span>
                    </td>
                    <td className="py-3.5">
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                        Active
                      </span>
                    </td>
                    <td className="py-3.5 text-right">
                      <button className="p-1.5 rounded-lg hover:bg-rose-500/20 text-rose-400 transition cursor-pointer">
                        <Trash2 className="w-4 h-4 text-rose-400" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Tab 2: AI Quotas */}
      {activeSubTab === 'tokens' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-5 rounded-2xl glass-card space-y-2 bg-[#041B13]">
            <p className="text-xs text-emerald-200 font-semibold">Monthly AI Token Consumption</p>
            <h3 className="text-2xl font-black text-white">1,420,500 / 5,000,000</h3>
            <div className="w-full h-2 rounded-full bg-emerald-950 overflow-hidden border border-emerald-800">
              <div className="h-full bg-gradient-to-r from-emerald-500 to-teal-400 w-[28%]" />
            </div>
            <p className="text-[11px] text-emerald-300 font-mono">28% of monthly allocation used</p>
          </div>

          <div className="p-5 rounded-2xl glass-card space-y-2 bg-[#041B13]">
            <p className="text-xs text-emerald-200 font-semibold">AI Models Active</p>
            <h3 className="text-2xl font-black text-emerald-400">Gemini 3.6 Flash</h3>
            <p className="text-[11px] text-white">Latency: 180ms • Rate Limit: 1,000 RPM</p>
          </div>

          <div className="p-5 rounded-2xl glass-card space-y-2 bg-[#041B13]">
            <p className="text-xs text-emerald-200 font-semibold">Estimated Monthly Cost</p>
            <h3 className="text-2xl font-black text-white">$450.00 / Mo</h3>
            <p className="text-[11px] text-emerald-400 font-semibold">100% compliant with enterprise quota</p>
          </div>
        </div>
      )}

      {/* Tab 3: Security Logs */}
      {activeSubTab === 'logs' && (
        <div className="p-6 rounded-2xl glass-card space-y-4 bg-[#041B13]">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-white">System Security & Access Trail</h3>
            <span className="text-xs text-emerald-300 font-mono">Real-time audit log stream</span>
          </div>

          <div className="space-y-2">
            {logs.map(log => (
              <div key={log.id} className="p-3 rounded-xl border border-emerald-800 bg-[#031710] flex items-center justify-between text-xs">
                <div className="flex items-center space-x-3">
                  <div className="p-2 rounded-lg bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  </div>
                  <div>
                    <p className="font-bold text-white">{log.action} — <span className="text-emerald-300 font-mono">{log.target}</span></p>
                    <p className="text-[10px] text-emerald-200">By {log.user} • IP: {log.ip}</p>
                  </div>
                </div>
                <span className="text-[10px] font-mono text-emerald-300">{log.timestamp}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 4: Roles */}
      {activeSubTab === 'roles' && (
        <div className="p-6 rounded-2xl glass-card space-y-4 bg-[#041B13]">
          <h3 className="text-sm font-bold text-white">Role-Based Access Control (RBAC) Matrix</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            {['Business Owner', 'Compliance Manager', 'Employee', 'Admin'].map(r => (
              <div key={r} className="p-4 rounded-xl border border-emerald-800 bg-[#031710] space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-emerald-400">{r}</span>
                  <span className="px-2 py-0.5 rounded bg-emerald-950 text-[10px] font-mono border border-emerald-700 text-white">System Role</span>
                </div>
                <p className="text-[11px] text-white">Full access to policy upload, task dispatch, report signoff, and administrative settings.</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Invite Member Modal */}
      {isInviteModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-[#041B13] border border-emerald-800 rounded-3xl p-6 max-w-md w-full space-y-4 shadow-2xl text-white">
            <div className="flex items-center justify-between border-b border-emerald-800 pb-3">
              <div className="flex items-center space-x-2">
                <UserPlus className="w-5 h-5 text-emerald-400" />
                <h3 className="text-base font-bold text-white">Admin Invite Team Member</h3>
              </div>
              <button 
                onClick={() => setIsInviteModalOpen(false)}
                className="p-1 rounded-lg text-white hover:bg-emerald-900/60 cursor-pointer"
              >
                <X className="w-4 h-4 text-white" />
              </button>
            </div>

            <form onSubmit={handleInviteSubmit} className="space-y-3 text-xs">
              <div>
                <label className="block font-bold text-white mb-1">Full Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Jay Patel"
                  value={memberName}
                  onChange={(e) => setMemberName(e.target.value)}
                  className="w-full p-2.5 bg-[#031710] border border-emerald-800 rounded-xl text-white font-medium focus:ring-1 focus:ring-emerald-500"
                />
              </div>

              <div>
                <label className="block font-bold text-white mb-1">Work Email</label>
                <input
                  type="email"
                  placeholder="jay.patel@acme.com"
                  value={memberEmail}
                  onChange={(e) => setMemberEmail(e.target.value)}
                  className="w-full p-2.5 bg-[#031710] border border-emerald-800 rounded-xl text-white font-medium focus:ring-1 focus:ring-emerald-500"
                />
              </div>

              <div>
                <label className="block font-bold text-white mb-1">Assign System Role</label>
                <select
                  value={memberRole}
                  onChange={(e) => setMemberRole(e.target.value as UserRole)}
                  className="w-full p-2.5 bg-[#031710] border border-emerald-800 rounded-xl text-white font-medium"
                >
                  <option value="Compliance Manager" className="bg-[#041B13] text-white">Compliance Manager</option>
                  <option value="Employee" className="bg-[#041B13] text-white">Employee</option>
                  <option value="Admin" className="bg-[#041B13] text-white">Admin</option>
                  <option value="Business Owner" className="bg-[#041B13] text-white">Business Owner</option>
                </select>
              </div>

              <div>
                <label className="block font-bold text-white mb-1">Department</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Tax & Accounting"
                  value={memberDept}
                  onChange={(e) => setMemberDept(e.target.value)}
                  className="w-full p-2.5 bg-[#031710] border border-emerald-800 rounded-xl text-white font-medium"
                />
              </div>

              <div>
                <label className="block font-bold text-emerald-300 uppercase tracking-wider mb-1">
                  Authorization Password
                </label>
                <input
                  type="password"
                  required
                  placeholder="Enter authorization password"
                  value={invitePassword}
                  onChange={(e) => { setInvitePassword(e.target.value); setInvitePasswordError(''); }}
                  className="w-full p-2.5 bg-[#031710] border border-emerald-800 rounded-xl text-white font-medium placeholder:text-emerald-700"
                />
              </div>

              {invitePasswordError && (
                <p className="text-xs font-semibold text-rose-400 bg-rose-500/10 p-2 rounded-lg border border-rose-500/30">
                  {invitePasswordError}
                </p>
              )}

              <div className="pt-3 flex justify-end space-x-2">
                <button
                  type="button"
                  onClick={() => { setIsInviteModalOpen(false); setInvitePasswordError(''); setInvitePassword(''); }}
                  className="px-4 py-2 bg-emerald-950 text-white rounded-xl font-bold border border-emerald-800 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl shadow cursor-pointer"
                >
                  Send Invitation
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
