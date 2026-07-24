import React, { useState } from 'react';
import { 
  ShieldCheck, Sparkles, Bell, Globe, UserCheck, Moon, Sun, Zap, Play, 
  Layers, FileText, MessageSquare, CheckSquare, Calendar, Award, FolderCheck, 
  Users, BarChart3, Radio, Search, Command, User, Settings, LogOut, ChevronDown
} from 'lucide-react';
import { UserRole, LanguageCode } from '../types';
import { TRANSLATIONS } from '../data/i18n';

interface HeaderNavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  userRole: UserRole;
  setUserRole: (role: UserRole) => void;
  language: LanguageCode;
  setLanguage: (lang: LanguageCode) => void;
  isDarkMode: boolean;
  setIsDarkMode: (dark: boolean) => void;
  unreadNotificationCount: number;
  onSimulateNotice: () => void;
  onOpenAnalyzer: () => void;
  onOpenCommandPalette: () => void;
}

export const HeaderNavbar: React.FC<HeaderNavbarProps> = ({
  activeTab,
  setActiveTab,
  userRole,
  setUserRole,
  language,
  setLanguage,
  isDarkMode,
  setIsDarkMode,
  unreadNotificationCount,
  onSimulateNotice,
  onOpenAnalyzer,
  onOpenCommandPalette,
}) => {
  const t = TRANSLATIONS[language] || TRANSLATIONS.en;
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-emerald-900/60 bg-[#041B13]/95 text-white backdrop-blur-xl shadow-xl shadow-black/40 font-sans">
      {/* 1. Top System Live Marquee / Status */}
      <div className="bg-gradient-to-r from-[#020F0A] via-[#04241A] to-[#020F0A] text-white text-[11px] py-1.5 px-4 font-mono border-b border-emerald-900/40">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-2">
          <div className="flex items-center space-x-2.5">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-[10px] font-mono font-bold tracking-wider">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
              SYSTEM LIVE
            </span>
            <span className="font-medium hidden md:inline text-emerald-100 text-[11px]">
              ComplyAI Autonomous Compliance Officer • Regulatory Engine Active
            </span>
          </div>

          <div className="flex items-center space-x-3">
            {/* Quick Simulate Gov Notice */}
            <button
              onClick={onSimulateNotice}
              className="px-2.5 py-0.5 rounded-md bg-emerald-600 hover:bg-emerald-500 text-white font-sans text-[10px] font-bold transition flex items-center space-x-1 cursor-pointer shadow-sm"
              title="Simulate CBIC Circular 208 Notice"
            >
              <Zap className="w-3 h-3 text-amber-300" />
              <span>Simulate Notice</span>
            </button>

            {/* Language Selector */}
            <div className="flex items-center space-x-1">
              <Globe className="w-3.5 h-3.5 text-emerald-300" />
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value as LanguageCode)}
                className="bg-[#031710] border border-emerald-700/80 text-white rounded-md px-2 py-0.5 text-[11px] focus:outline-none focus:ring-1 focus:ring-emerald-400 cursor-pointer font-sans"
              >
                <option value="en" className="bg-[#041B13] text-white font-sans">English</option>
                <option value="gu" className="bg-[#041B13] text-white font-sans">ગુજરાતી</option>
                <option value="hi" className="bg-[#041B13] text-white font-sans">हिंदी</option>
              </select>
            </div>

            {/* Role Selector */}
            <div className="flex items-center space-x-1">
              <UserCheck className="w-3.5 h-3.5 text-emerald-300" />
              <select
                value={userRole}
                onChange={(e) => setUserRole(e.target.value as UserRole)}
                className="bg-[#031710] border border-emerald-700/80 text-white rounded-md px-2 py-0.5 text-[11px] focus:outline-none focus:ring-1 focus:ring-emerald-400 cursor-pointer font-sans"
              >
                <option value="Business Owner" className="bg-[#041B13] text-white font-sans">{t.roleOwner}</option>
                <option value="Compliance Manager" className="bg-[#041B13] text-white font-sans">{t.roleManager}</option>
                <option value="Employee" className="bg-[#041B13] text-white font-sans">{t.roleEmployee}</option>
                <option value="Admin" className="bg-[#041B13] text-white font-sans">{t.roleAdmin}</option>
              </select>
            </div>

            {/* Dark / Light Mode Toggle */}
            <button
              onClick={() => setIsDarkMode(!isDarkMode)}
              className="p-1 hover:bg-white/15 rounded-lg transition text-amber-300 cursor-pointer flex items-center justify-center"
              title="Toggle Dark / Light Theme"
            >
              {isDarkMode ? <Sun className="w-3.5 h-3.5 text-amber-300" /> : <Moon className="w-3.5 h-3.5 text-emerald-200" />}
            </button>
          </div>
        </div>
      </div>

      {/* 2. Main Title Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-4">
          {/* Logo */}
          <div 
            onClick={() => setActiveTab('landing')}
            className="flex items-center space-x-3 cursor-pointer group flex-shrink-0"
          >
            <div className="relative">
              <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 opacity-70 blur-sm group-hover:opacity-100 transition duration-300"></div>
              <div className="relative p-2.5 bg-gradient-to-tr from-emerald-600 via-teal-600 to-emerald-700 text-white rounded-2xl shadow-lg shadow-emerald-500/30">
                <ShieldCheck className="w-6 h-6 text-white" />
              </div>
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="font-extrabold text-xl tracking-tight text-white">
                  ComplyAI
                </span>
                <span className="bg-emerald-500/20 text-white text-[10px] font-mono font-bold px-2 py-0.5 rounded-full border border-emerald-500/40">
                  Enterprise OS
                </span>
              </div>
              <p className="text-[10px] text-emerald-100 font-medium tracking-wide">AI Compliance Officer Platform</p>
            </div>
          </div>

          {/* Search Trigger Command Palette */}
          <div className="flex-1 max-w-md hidden md:block">
            <button
              onClick={onOpenCommandPalette}
              className="w-full flex items-center justify-between px-3 py-2 rounded-xl border border-emerald-800/80 bg-[#031710]/90 text-white hover:border-emerald-500 transition-all cursor-pointer text-xs font-sans"
            >
              <div className="flex items-center space-x-2">
                <Search className="w-4 h-4 text-emerald-400" />
                <span className="text-white">Search regulations, tasks, vault docs...</span>
              </div>
              <kbd className="px-1.5 py-0.5 text-[10px] font-mono rounded bg-emerald-950 border border-emerald-700 text-white">
                ⌘K
              </kbd>
            </button>
          </div>

          {/* Actions & Profile */}
          <div className="flex items-center space-x-3">
            {/* AI Assistant Quick Trigger */}
            <button
              onClick={() => setActiveTab('assistant')}
              className="px-3.5 py-2 rounded-xl bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-700 hover:from-emerald-500 hover:to-teal-500 text-white font-bold text-xs shadow-md shadow-emerald-600/30 transition flex items-center space-x-2 cursor-pointer"
            >
              <Sparkles className="w-4 h-4 text-amber-300" />
              <span className="hidden sm:inline text-white">AI Copilot</span>
            </button>

            {/* Notification Bell */}
            <button
              onClick={() => setActiveTab('notifications')}
              className="relative p-2.5 rounded-xl border border-emerald-800 hover:bg-emerald-900/40 transition text-white cursor-pointer"
            >
              <Bell className="w-4 h-4 text-white" />
              {unreadNotificationCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-rose-500 text-white text-[9px] font-mono font-bold flex items-center justify-center animate-pulse">
                  {unreadNotificationCount}
                </span>
              )}
            </button>

            {/* Profile Dropdown */}
            <div className="relative">
              <button
                onClick={() => setProfileMenuOpen(!profileMenuOpen)}
                className="flex items-center space-x-2 p-1.5 rounded-xl hover:bg-emerald-900/40 transition cursor-pointer"
              >
                <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-emerald-600 to-teal-600 text-white font-bold text-xs flex items-center justify-center shadow-sm">
                  MV
                </div>
                <ChevronDown className="w-3.5 h-3.5 text-white" />
              </button>

              {profileMenuOpen && (
                <div className="absolute right-0 top-12 w-56 rounded-2xl shadow-2xl border bg-[#041B13] border-emerald-800 p-2 space-y-1 z-50 text-xs animate-in fade-in zoom-in-95 duration-150 font-sans">
                  <div className="px-3 py-2 border-b border-emerald-800">
                    <p className="font-bold text-white">Marcus Vance</p>
                    <p className="text-[10px] text-emerald-200">marcus@acme.com</p>
                  </div>
                  <button
                    onClick={() => { setActiveTab('profile'); setProfileMenuOpen(false); }}
                    className="w-full flex items-center space-x-2 px-3 py-2 rounded-xl hover:bg-emerald-900/50 text-white transition cursor-pointer"
                  >
                    <User className="w-4 h-4 text-emerald-400" />
                    <span className="text-white">Profile & API Keys</span>
                  </button>
                  <button
                    onClick={() => { setActiveTab('admin'); setProfileMenuOpen(false); }}
                    className="w-full flex items-center space-x-2 px-3 py-2 rounded-xl hover:bg-emerald-900/50 text-white transition cursor-pointer"
                  >
                    <Settings className="w-4 h-4 text-cyan-400" />
                    <span className="text-white">Admin Controls</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
