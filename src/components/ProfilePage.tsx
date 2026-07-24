import React, { useState } from 'react';
import { 
  User, Building2, Shield, Key, CreditCard, Bell, Smartphone, 
  Check, Copy, Sparkles, Lock, Mail, ExternalLink, Globe, SmartphoneNfc,
  Eye, EyeOff, Fingerprint, ShieldX, ArrowRight, Activity
} from 'lucide-react';
import { UserRole } from '../types';

interface ProfilePageProps {
  userRole: UserRole;
  onShowToast: (type: 'info' | 'success' | 'alert', title: string, message: string) => void;
}

export const ProfilePage: React.FC<ProfilePageProps> = ({ userRole, onShowToast }) => {
  const [activeTab, setActiveTab] = useState<'profile' | 'security' | 'api' | 'billing' | 'notifications'>('profile');
  const [copiedKey, setCopiedKey] = useState(false);
  const [apiKey] = useState('cmp_live_9f8a37b12e4590c81a29d0e145b');

  // Password verification state
  const [isVerified, setIsVerified] = useState(false);
  const [verifyPassword, setVerifyPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorShake, setErrorShake] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const [notificationsState, setNotificationsState] = useState({
    emailAlerts: true,
    whatsappAlerts: true,
    smsAlerts: false,
    pushNotifications: true,
    weeklyDigest: true
  });

  const handleCopyKey = () => {
    navigator.clipboard.writeText(apiKey);
    setCopiedKey(true);
    onShowToast('success', 'API Key Copied', 'Enterprise API Key copied to clipboard.');
    setTimeout(() => setCopiedKey(false), 2000);
  };

  // Password verification gate
  if (!isVerified) {
    const handlePasswordSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      if (verifyPassword === 'jay123') {
        setIsVerified(true);
        setVerifyPassword('');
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
          className={`relative max-w-md w-full transition-transform`}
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
                  Profile & API Keys
                </h2>
                <p className="text-xs text-emerald-200/70 max-w-xs mx-auto leading-relaxed">
                  Your profile and API keys contain sensitive information. Please enter your credentials to proceed.
                </p>
              </div>

              {/* Form */}
              <form onSubmit={handlePasswordSubmit} className="space-y-4">
                <div className="space-y-1.5">
                  <label className="block text-[11px] font-bold text-emerald-300 uppercase tracking-wider">
                    Password
                  </label>
                  <div className="relative group">
                    <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-emerald-500/60">
                      <Lock className="w-4 h-4" />
                    </div>
                    <input
                      type={showPassword ? 'text' : 'password'}
                      placeholder="Enter your password"
                      value={verifyPassword}
                      onChange={e => { setVerifyPassword(e.target.value); setErrorMsg(''); }}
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
    <div className="space-y-6 font-sans text-white">
      {/* Profile Header Card */}
      <div className="p-6 rounded-3xl glass-card relative overflow-hidden flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-6 bg-[#041B13] border border-emerald-800">
        <div className="relative">
          <div className="w-20 h-20 rounded-2xl bg-gradient-to-tr from-emerald-600 via-teal-600 to-emerald-800 text-white flex items-center justify-center text-2xl font-black shadow-xl shadow-emerald-600/30">
            MV
          </div>
          <span className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-emerald-500 border-2 border-[#031710] flex items-center justify-center">
            <Check className="w-3 h-3 text-white" />
          </span>
        </div>

        <div className="flex-1 text-center sm:text-left space-y-1">
          <div className="flex flex-col sm:flex-row sm:items-center space-y-1 sm:space-y-0 sm:space-x-3">
            <h2 className="text-xl font-extrabold text-white">Marcus Vance</h2>
            <span className="px-3 py-1 rounded-full bg-[#06241A] border border-emerald-600/80 text-white text-xs font-mono font-bold">
              {userRole}
            </span>
          </div>
          <p className="text-xs text-white">Chief Officer • Acme Enterprise Ltd.</p>
          <p className="text-[11px] text-emerald-200 font-mono">marcus.vance@acme-corp.com • Member since Jan 2025</p>
        </div>

        <div className="flex items-center space-x-2">
          <span className="px-3 py-1 rounded-xl bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-xs font-mono font-bold">
            PRO SUBSCRIPTION
          </span>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-emerald-800 space-x-4">
        {[
          { id: 'profile', label: 'Company & Profile', icon: User },
          { id: 'security', label: 'Security & 2FA', icon: Shield },
          { id: 'api', label: 'API Keys & Webhooks', icon: Key },
          { id: 'billing', label: 'Billing & Plan', icon: CreditCard },
          { id: 'notifications', label: 'Notification Settings', icon: Bell },
        ].map(t => {
          const Icon = t.icon;
          const isActive = activeTab === t.id;
          return (
            <button
              key={t.id}
              onClick={() => setActiveTab(t.id as any)}
              className={`pb-3 px-1 text-xs font-bold flex items-center space-x-2 border-b-2 transition cursor-pointer ${
                isActive
                  ? 'border-emerald-500 text-emerald-400'
                  : 'border-transparent text-emerald-200 hover:text-white'
              }`}
            >
              <Icon className="w-4 h-4 text-emerald-400" />
              <span className="text-white">{t.label}</span>
            </button>
          );
        })}
      </div>

      {/* Tab 1: Profile & Company */}
      {activeTab === 'profile' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-6 rounded-2xl glass-card space-y-4 bg-[#041B13]">
            <h3 className="text-sm font-bold flex items-center space-x-2 text-white">
              <User className="w-4 h-4 text-emerald-400" />
              <span>Personal Information</span>
            </h3>

            <div className="space-y-3 text-xs">
              <div>
                <label className="block text-[11px] font-bold text-white uppercase tracking-wider mb-1">Full Name</label>
                <input 
                  type="text" 
                  defaultValue="Marcus Vance" 
                  className="w-full p-2.5 rounded-xl border border-emerald-800 bg-[#031710] text-white font-medium focus:ring-1 focus:ring-emerald-500"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-white uppercase tracking-wider mb-1">Email Address</label>
                <input 
                  type="email" 
                  defaultValue="marcus.vance@acme-corp.com" 
                  className="w-full p-2.5 rounded-xl border border-emerald-800 bg-[#031710] text-white font-medium focus:ring-1 focus:ring-emerald-500"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-white uppercase tracking-wider mb-1">Role Title</label>
                <input 
                  type="text" 
                  defaultValue="Chief Compliance Officer" 
                  className="w-full p-2.5 rounded-xl border border-emerald-800 bg-[#031710] text-white font-medium focus:ring-1 focus:ring-emerald-500"
                />
              </div>
              <button 
                onClick={() => onShowToast('success', 'Profile Saved', 'Personal information updated.')}
                className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold transition shadow-md shadow-emerald-600/30 cursor-pointer"
              >
                Save Profile Changes
              </button>
            </div>
          </div>

          <div className="p-6 rounded-2xl glass-card space-y-4 bg-[#041B13]">
            <h3 className="text-sm font-bold flex items-center space-x-2 text-white">
              <Building2 className="w-4 h-4 text-emerald-400" />
              <span>Company Workspace Details</span>
            </h3>

            <div className="space-y-3 text-xs">
              <div>
                <label className="block text-[11px] font-bold text-white uppercase tracking-wider mb-1">Company Name</label>
                <input 
                  type="text" 
                  defaultValue="Acme Enterprise Solutions Ltd." 
                  className="w-full p-2.5 rounded-xl border border-emerald-800 bg-[#031710] text-white font-medium focus:ring-1 focus:ring-emerald-500"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-white uppercase tracking-wider mb-1">Tax / GST Registration Number</label>
                <input 
                  type="text" 
                  defaultValue="GSTIN24AAACA1234F1Z9" 
                  className="w-full p-2.5 rounded-xl border border-emerald-800 bg-[#031710] text-white font-mono focus:ring-1 focus:ring-emerald-500"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-white uppercase tracking-wider mb-1">Primary Jurisdiction</label>
                <select className="w-full p-2.5 rounded-xl border border-emerald-800 bg-[#031710] text-white font-medium">
                  <option className="bg-[#041B13] text-white">India (Central & State Circulars)</option>
                  <option className="bg-[#041B13] text-white">USA (Federal & SEC Regulations)</option>
                  <option className="bg-[#041B13] text-white">EU (GDPR & Corporate Sustainability)</option>
                </select>
              </div>
              <button 
                onClick={() => onShowToast('success', 'Company Profile Saved', 'Workspace organization details updated.')}
                className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold transition shadow-md shadow-emerald-600/30 cursor-pointer"
              >
                Save Workspace Info
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: API Keys */}
      {activeTab === 'api' && (
        <div className="p-6 rounded-2xl glass-card space-y-4 bg-[#041B13]">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-bold text-white">Enterprise API Keys</h3>
              <p className="text-xs text-emerald-200">Use this secret key to integrate ComplyAI with your billing ERP or custom compliance webhooks.</p>
            </div>
            <button 
              onClick={() => onShowToast('info', 'New API Key', 'New production API key generated.')}
              className="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition cursor-pointer"
            >
              Generate New Key
            </button>
          </div>

          <div className="p-4 rounded-xl border border-emerald-800 bg-[#031710] flex items-center justify-between font-mono text-xs">
            <span className="text-white font-semibold">{apiKey}</span>
            <button
              onClick={handleCopyKey}
              className="px-3 py-1.5 rounded-lg bg-emerald-950 border border-emerald-700 text-white hover:bg-emerald-900 transition font-sans font-bold flex items-center space-x-1.5 cursor-pointer"
            >
              {copiedKey ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5 text-emerald-400" />}
              <span>{copiedKey ? 'Copied' : 'Copy Key'}</span>
            </button>
          </div>
        </div>
      )}

      {/* Tab 3: Billing & Subscription */}
      {activeTab === 'billing' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-5 rounded-2xl border border-emerald-500/50 bg-[#041B13] space-y-3 relative">
            <span className="absolute top-4 right-4 px-2 py-0.5 rounded-full bg-emerald-600 text-white text-[10px] font-bold uppercase">Current Plan</span>
            <h4 className="text-lg font-extrabold text-emerald-400">Enterprise Pro</h4>
            <p className="text-3xl font-black text-white">$499<span className="text-xs text-emerald-200 font-normal"> / month</span></p>
            <ul className="space-y-1.5 text-xs text-white">
              <li className="flex items-center space-x-2"><Check className="w-3.5 h-3.5 text-emerald-400" /><span>Unlimited AI Policy Analysis</span></li>
              <li className="flex items-center space-x-2"><Check className="w-3.5 h-3.5 text-emerald-400" /><span>5,000,000 AI Tokens / Mo</span></li>
              <li className="flex items-center space-x-2"><Check className="w-3.5 h-3.5 text-emerald-400" /><span>WhatsApp & SMS Alerts</span></li>
            </ul>
          </div>
        </div>
      )}

      {/* Tab 4: Notifications */}
      {activeTab === 'notifications' && (
        <div className="p-6 rounded-2xl glass-card space-y-4 text-xs bg-[#041B13]">
          <h3 className="text-sm font-bold text-white">Notification Channel Preferences</h3>
          
          <div className="space-y-3">
            {[
              { key: 'emailAlerts', title: 'Email Dispatch Notifications', desc: 'Receive instant email digests for new regulatory circulars.' },
              { key: 'whatsappAlerts', title: 'WhatsApp Statutory Alerts', desc: 'Send urgent critical risk notices directly to manager WhatsApp numbers.' },
              { key: 'smsAlerts', title: 'SMS Deadline Warnings', desc: 'Send SMS reminders 48 hours prior to statutory audit deadlines.' },
              { key: 'pushNotifications', title: 'Desktop & In-App Push Alerts', desc: 'Real-time browser notifications for task reassignments.' },
            ].map(item => (
              <div key={item.key} className="flex items-center justify-between p-3 rounded-xl border border-emerald-800 bg-[#031710]">
                <div>
                  <p className="font-bold text-white">{item.title}</p>
                  <p className="text-[11px] text-emerald-200">{item.desc}</p>
                </div>
                <input 
                  type="checkbox" 
                  checked={(notificationsState as any)[item.key]} 
                  onChange={() => {
                    setNotificationsState(prev => ({ ...prev, [item.key]: !(prev as any)[item.key] }));
                    onShowToast('info', 'Preferences Saved', `Updated ${item.title}`);
                  }}
                  className="w-4 h-4 accent-emerald-500 cursor-pointer"
                />
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
