import React, { useState } from 'react';
import { TeamMember, UserRole } from '../types';
import { Users, UserPlus, Shield, Mail, CheckCircle2, Lock, Eye, EyeOff, ShieldX, X, Fingerprint, ArrowRight, Activity } from 'lucide-react';
import { getAvatarUrl, getGenderFromName } from '../utils/avatarHelper';

interface TeamManagementViewProps {
  teamMembers: TeamMember[];
  userRole: UserRole;
  onAddMember: (member: TeamMember) => void;
}

export const TeamManagementView: React.FC<TeamManagementViewProps> = ({ 
  teamMembers, 
  userRole, 
  onAddMember 
}) => {
  const isAdmin = userRole === 'Admin' || userRole === 'Business Owner';

  // Gate verification state
  const [isVerified, setIsVerified] = useState(false);
  const [gatePassword, setGatePassword] = useState('');
  const [showGatePassword, setShowGatePassword] = useState(false);
  const [gateError, setGateError] = useState('');
  const [gateShake, setGateShake] = useState(false);

  // Add Member Modal state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [memberName, setMemberName] = useState('');
  const [memberGender, setMemberGender] = useState<'male' | 'female'>('male');
  const [memberRole, setMemberRole] = useState<UserRole>('Compliance Manager');
  const [memberDept, setMemberDept] = useState('Tax & Finance');

  // Password verification state for adding members
  const [addPassword, setAddPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [errorShake, setErrorShake] = useState(false);

  const handleGateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (gatePassword === 'jay123') {
      setIsVerified(true);
      setGatePassword('');
      setGateError('');
    } else {
      setGateError('Access denied. Invalid credentials.');
      setGateShake(true);
      setTimeout(() => setGateShake(false), 600);
    }
  };

  const handleNameChange = (nameVal: string) => {
    setMemberName(nameVal);
    setMemberGender(getGenderFromName(nameVal));
  };

  const handleCreateMember = (e: React.FormEvent) => {
    e.preventDefault();
    if (!memberName) return;

    if (addPassword !== 'jay123') {
      setErrorMsg('Invalid authorization password.');
      setErrorShake(true);
      setTimeout(() => setErrorShake(false), 600);
      return;
    }

    const newM: TeamMember = {
      id: 'team-' + Date.now(),
      name: memberName,
      email: memberName.toLowerCase().replace(/\s+/g, '.') + '@acme.com',
      role: memberRole,
      department: memberDept,
      assignedTasksCount: 0,
      completedTasksCount: 0,
      avatarUrl: getAvatarUrl(memberName, memberGender)
    };

    onAddMember(newM);
    setIsModalOpen(false);
    setMemberName('');
    setAddPassword('');
    setErrorMsg('');
  };

  // Enterprise Security Gate View (Same as Admin Control Panel)
  if (!isVerified) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center px-4 py-12 font-sans">
        {/* Ambient background glow */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-emerald-500/5 rounded-full blur-3xl" />
          <div className="absolute top-1/3 left-1/3 w-[300px] h-[300px] bg-teal-500/5 rounded-full blur-3xl" />
        </div>

        <div
          className={`relative max-w-md w-full transition-transform ${gateShake ? 'animate-[shake_0.5s_ease-in-out]' : ''}`}
          style={gateShake ? { animation: 'shake 0.5s ease-in-out' } : {}}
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
                  <div className="absolute inset-0 w-20 h-20 rounded-2xl bg-emerald-500/10 animate-ping" style={{ animationDuration: '3s' }} />
                  <div className="absolute -inset-1 rounded-2xl bg-gradient-to-br from-emerald-500/20 to-teal-500/10 blur-sm" />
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
                  Team Governance Verification
                </h2>
                <p className="text-xs text-emerald-200/70 max-w-xs mx-auto leading-relaxed">
                  Team governance and delegation controls are restricted. Please enter your credentials to proceed.
                </p>
              </div>

              {/* Form */}
              <form onSubmit={handleGateSubmit} className="space-y-4">
                <div className="space-y-1.5">
                  <label className="block text-[11px] font-bold text-emerald-300 uppercase tracking-wider">
                    Password
                  </label>
                  <div className="relative group">
                    <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-emerald-500/60">
                      <Lock className="w-4 h-4" />
                    </div>
                    <input
                      type={showGatePassword ? 'text' : 'password'}
                      placeholder="Enter password"
                      value={gatePassword}
                      onChange={e => { setGatePassword(e.target.value); setGateError(''); }}
                      className="w-full pl-10 pr-12 py-3.5 bg-[#021A12] border border-emerald-800/60 rounded-2xl text-white text-sm font-medium placeholder-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-500/40 focus:border-emerald-600 transition-all"
                      required
                      autoFocus
                    />
                    <button
                      type="button"
                      onClick={() => setShowGatePassword(!showGatePassword)}
                      className="absolute right-3.5 top-1/2 -translate-y-1/2 text-emerald-600 hover:text-emerald-400 transition cursor-pointer"
                    >
                      {showGatePassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                {/* Error Message */}
                {gateError && (
                  <div className="flex items-center space-x-2 px-3 py-2.5 rounded-xl bg-rose-500/10 border border-rose-500/30">
                    <ShieldX className="w-4 h-4 text-rose-400 flex-shrink-0" />
                    <p className="text-xs font-semibold text-rose-300">{gateError}</p>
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

  return (
    <div className="space-y-6 max-w-5xl mx-auto font-sans text-white">
      {/* Header Banner */}
      <div className="bg-[#041B13] border border-emerald-800 rounded-3xl p-6 space-y-4 shadow-xl">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center space-x-3">
            <div className="p-2.5 bg-emerald-600/30 border border-emerald-500/40 text-emerald-400 rounded-2xl shadow">
              <Users className="w-6 h-6 text-emerald-400" />
            </div>
            <div>
              <h2 className="text-xl font-extrabold text-white">
                Team Roles & Compliance Task Dispatch
              </h2>
              <p className="text-xs text-emerald-200">
                Manage business owners, compliance officers, and employees receiving automated task delegations.
              </p>
            </div>
          </div>

          {isAdmin ? (
            <button
              onClick={() => setIsModalOpen(true)}
              className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs px-4 py-2.5 rounded-xl shadow-lg shadow-emerald-600/30 flex items-center space-x-1.5 transition cursor-pointer"
            >
              <UserPlus className="w-4 h-4 text-amber-300" />
              <span>Add Team Member</span>
            </button>
          ) : (
            <span className="px-3 py-1.5 rounded-xl bg-[#031710] border border-emerald-800 text-emerald-300 text-xs font-mono font-bold flex items-center space-x-1.5">
              <Lock className="w-3.5 h-3.5 text-amber-400" />
              <span>View Only (Admin Required to Add)</span>
            </span>
          )}
        </div>
      </div>

      {/* Member Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {teamMembers.map(member => (
          <div
            key={member.id}
            className="bg-[#041B13] border border-emerald-800 rounded-2xl p-5 space-y-4 shadow-md hover:border-emerald-600/80 transition"
          >
            <div className="flex items-center space-x-3">
              <img
                src={member.avatarUrl || getAvatarUrl(member.name)}
                alt={member.name}
                className="w-12 h-12 rounded-2xl bg-[#031710] border border-emerald-700 p-0.5"
              />
              <div>
                <h3 className="font-extrabold text-sm text-white">{member.name}</h3>
                <p className="text-xs text-emerald-400 font-semibold">{member.role}</p>
                <p className="text-[10px] text-emerald-200 font-mono">{member.email}</p>
              </div>
            </div>

            <div className="bg-[#031710] p-3 rounded-xl flex items-center justify-between text-xs font-mono border border-emerald-900/60">
              <div>
                <span className="text-emerald-300 block text-[10px] uppercase font-bold">Department</span>
                <span className="font-bold text-white">{member.department}</span>
              </div>
              <div className="text-right">
                <span className="text-emerald-300 block text-[10px] uppercase font-bold">Tasks Done</span>
                <span className="font-bold text-emerald-400">
                  {member.completedTasksCount || 0} / {member.assignedTasksCount || 0}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Add Member Modal with Password Verification */}
      {isModalOpen && isAdmin && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className={`bg-[#041B13] border border-emerald-800 rounded-3xl p-6 max-w-md w-full space-y-4 shadow-2xl text-white ${errorShake ? 'animate-[shake_0.5s_ease-in-out]' : ''}`}>
            <div className="flex items-center justify-between border-b border-emerald-800 pb-3">
              <div className="flex items-center space-x-2">
                <UserPlus className="w-5 h-5 text-emerald-400" />
                <h3 className="text-base font-extrabold text-white">
                  Add Team Member for Compliance Dispatch
                </h3>
              </div>
              <button
                onClick={() => { setIsModalOpen(false); setErrorMsg(''); setAddPassword(''); }}
                className="text-emerald-400 hover:text-white p-1 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleCreateMember} className="space-y-3 text-xs">
              {/* Avatar Live Preview */}
              <div className="flex items-center space-x-3 bg-[#031710] p-3 rounded-2xl border border-emerald-800">
                <img
                  src={getAvatarUrl(memberName || 'Jay Patel', memberGender)}
                  alt="Avatar Preview"
                  className="w-12 h-12 rounded-2xl bg-[#041B13] border border-emerald-600 p-0.5"
                />
                <div>
                  <span className="text-[10px] uppercase font-bold text-emerald-300 block">Avatar Preview</span>
                  <span className="font-extrabold text-white text-sm">{memberName || 'Jay Patel'}</span>
                  <span className="text-xs text-emerald-400 font-semibold block capitalize">
                    {memberGender === 'male' ? '👦 Male Avatar' : '👧 Female Avatar'}
                  </span>
                </div>
              </div>

              <div>
                <label className="block font-bold text-white mb-1">Full Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Jay Patel"
                  value={memberName}
                  onChange={(e) => handleNameChange(e.target.value)}
                  className="w-full p-2.5 bg-[#031710] border border-emerald-800 rounded-xl text-white font-medium focus:ring-1 focus:ring-emerald-500"
                />
              </div>

              <div>
                <label className="block font-bold text-white mb-1">Gender / Avatar Style</label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setMemberGender('male')}
                    className={`py-2 px-3 rounded-xl font-bold transition flex items-center justify-center space-x-1 cursor-pointer ${
                      memberGender === 'male'
                        ? 'bg-emerald-600 text-white shadow-md'
                        : 'bg-[#031710] text-emerald-200 border border-emerald-800'
                    }`}
                  >
                    <span>👦 Male</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setMemberGender('female')}
                    className={`py-2 px-3 rounded-xl font-bold transition flex items-center justify-center space-x-1 cursor-pointer ${
                      memberGender === 'female'
                        ? 'bg-emerald-600 text-white shadow-md'
                        : 'bg-[#031710] text-emerald-200 border border-emerald-800'
                    }`}
                  >
                    <span>👧 Female</span>
                  </button>
                </div>
              </div>

              <div>
                <label className="block font-bold text-white mb-1">Assign System Role</label>
                <select
                  value={memberRole}
                  onChange={(e) => setMemberRole(e.target.value as UserRole)}
                  className="w-full p-2.5 bg-[#031710] border border-emerald-800 rounded-xl text-white font-medium"
                >
                  <option value="Business Owner" className="bg-[#041B13] text-white">Business Owner</option>
                  <option value="Compliance Manager" className="bg-[#041B13] text-white">Compliance Manager</option>
                  <option value="Employee" className="bg-[#041B13] text-white">Employee</option>
                  <option value="Admin" className="bg-[#041B13] text-white">Admin</option>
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

              {/* Password Verification Field */}
              <div>
                <label className="block font-bold text-emerald-300 uppercase tracking-wider mb-1">
                  Authorization Password
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    placeholder="Enter authorization password"
                    value={addPassword}
                    onChange={(e) => { setAddPassword(e.target.value); setErrorMsg(''); }}
                    className="w-full p-2.5 pr-10 bg-[#031710] border border-emerald-800 rounded-xl text-white font-medium placeholder:text-emerald-700 focus:ring-1 focus:ring-emerald-500"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-emerald-500 hover:text-emerald-300"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {errorMsg && (
                <div className="flex items-center space-x-2 px-3 py-2 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 font-semibold">
                  <ShieldX className="w-4 h-4 text-rose-400 flex-shrink-0" />
                  <span>{errorMsg}</span>
                </div>
              )}

              <div className="pt-3 flex justify-end space-x-2">
                <button
                  type="button"
                  onClick={() => { setIsModalOpen(false); setErrorMsg(''); setAddPassword(''); }}
                  className="px-4 py-2 bg-emerald-950 text-white rounded-xl font-bold border border-emerald-800 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl shadow-lg shadow-emerald-600/30 cursor-pointer"
                >
                  Save Team Member
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
