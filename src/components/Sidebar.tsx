import React, { useState } from 'react';
import { 
  ShieldCheck, Layers, FileText, MessageSquare, CheckSquare, Zap, Radio, 
  Calendar, Bell, Award, FolderCheck, Users, BarChart3, ChevronLeft, 
  ChevronRight, Building2, Sparkles, AlertTriangle, Terminal, Settings, 
  Shield, CheckCircle2, SlidersHorizontal, Activity, ArrowUpRight
} from 'lucide-react';
import { UserRole, LanguageCode } from '../types';
import { TRANSLATIONS } from '../data/i18n';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  isDarkMode: boolean;
  isCollapsed: boolean;
  setIsCollapsed: (collapsed: boolean) => void;
  unreadCount: number;
  userRole: UserRole;
  language: LanguageCode;
  onOpenCommandPalette: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  setActiveTab,
  isDarkMode,
  isCollapsed,
  setIsCollapsed,
  unreadCount,
  userRole,
  language,
  onOpenCommandPalette,
}) => {
  const t = TRANSLATIONS[language] || TRANSLATIONS.en;
  const [activeWorkspace, setActiveWorkspace] = useState('Acme Enterprise');
  const [isWorkspaceMenuOpen, setIsWorkspaceMenuOpen] = useState(false);

  const workspaces = [
    { name: 'Acme Enterprise', plan: 'Enterprise Pro', icon: '🏢' },
    { name: 'TechGlobe Inc', plan: 'Pro Plan', icon: '⚡' },
    { name: 'FinServe Global', plan: 'Compliance Suite', icon: '🛡️' },
  ];

  const mainNavItems = [
    { id: 'landing', label: t.navOverview, icon: Sparkles, categoryKey: 'catGeneral' },
    { id: 'dashboard', label: t.navDashboard, icon: Layers, categoryKey: 'catGeneral', badge: 'Live' },
    { id: 'analyzer', label: t.navAnalyzer, icon: FileText, categoryKey: 'catAI' },
    { id: 'penalty-estimator', label: t.navPenalty, icon: AlertTriangle, categoryKey: 'catAI', badge: 'AI' },
    { id: 'assistant', label: t.navAssistant, icon: MessageSquare, categoryKey: 'catAI' },
    { id: 'checklist', label: t.navChecklist, icon: CheckSquare, categoryKey: 'catOps' },
    { id: 'automation', label: t.navAutomation, icon: Zap, categoryKey: 'catOps', badge: 'Auto' },
    { id: 'updates', label: t.navUpdates, icon: Radio, categoryKey: 'catOps' },
    { id: 'calendar', label: t.navCalendar, icon: Calendar, categoryKey: 'catOps' },
    { id: 'notifications', label: t.navNotifications, icon: Bell, categoryKey: 'catMonitoring', badge: unreadCount ? String(unreadCount) : undefined },
    { id: 'vault', label: t.navVault, icon: FolderCheck, categoryKey: 'catMonitoring' },
    { id: 'audit', label: t.navAudit, icon: Award, categoryKey: 'catReporting' },
    { id: 'analytics', label: t.navAnalytics, icon: BarChart3, categoryKey: 'catReporting' },
    { id: 'team', label: t.navTeam, icon: Users, categoryKey: 'catEnterprise' },
    { id: 'admin', label: t.navAdmin, icon: Shield, categoryKey: 'catEnterprise' },
    { id: 'profile', label: t.navProfile, icon: Settings, categoryKey: 'catEnterprise' },
  ];

  const categoryKeys = Array.from(new Set(mainNavItems.map(item => item.categoryKey)));

  return (
    <aside className={`fixed top-16 left-0 bottom-0 z-30 transition-all duration-300 flex flex-col border-r border-emerald-900/60 bg-[#041B13]/95 text-white backdrop-blur-xl print:hidden ${
      isCollapsed ? 'w-20' : 'w-64'
    }`}>
      {/* Workspace Switcher */}
      <div className="p-3 border-b border-emerald-900/60 relative">
        <button
          onClick={() => setIsWorkspaceMenuOpen(!isWorkspaceMenuOpen)}
          className="w-full flex items-center justify-between p-2 rounded-xl transition-all bg-[#031710] hover:bg-emerald-950/80 cursor-pointer text-white"
        >
          <div className="flex items-center space-x-3 overflow-hidden">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-emerald-600 to-teal-600 flex items-center justify-center text-white text-sm font-bold shadow-md shadow-emerald-500/20 flex-shrink-0">
              {workspaces.find(w => w.name === activeWorkspace)?.icon || '🏢'}
            </div>
            {!isCollapsed && (
              <div className="text-left truncate">
                <p className="text-xs font-bold truncate tracking-tight text-white">{activeWorkspace}</p>
                <p className="text-[10px] text-emerald-300 font-mono font-medium">
                  {workspaces.find(w => w.name === activeWorkspace)?.plan}
                </p>
              </div>
            )}
          </div>
          {!isCollapsed && <Building2 className="w-4 h-4 text-emerald-300 flex-shrink-0" />}
        </button>

        {/* Workspace Dropdown */}
        {isWorkspaceMenuOpen && !isCollapsed && (
          <div className="absolute top-16 left-3 right-3 z-50 rounded-xl p-2 shadow-2xl border bg-[#041B13] border-emerald-800 space-y-1 animate-in fade-in zoom-in-95 duration-150">
            <p className="px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-emerald-300">{t.switchWorkspace}</p>
            {workspaces.map(ws => (
              <button
                key={ws.name}
                onClick={() => {
                  setActiveWorkspace(ws.name);
                  setIsWorkspaceMenuOpen(false);
                }}
                className={`w-full flex items-center space-x-2.5 p-2 rounded-lg text-xs font-medium transition cursor-pointer text-white ${
                  activeWorkspace === ws.name 
                    ? 'bg-emerald-950 text-white border border-emerald-700/60' 
                    : 'hover:bg-emerald-900/50'
                }`}
              >
                <span>{ws.icon}</span>
                <div className="text-left flex-1 truncate">
                  <p className="font-semibold text-white">{ws.name}</p>
                  <p className="text-[10px] text-emerald-200">{ws.plan}</p>
                </div>
                {activeWorkspace === ws.name && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Quick Command Palette Button */}
      <div className="p-3">
        <button
          onClick={onOpenCommandPalette}
          className="w-full flex items-center justify-between p-2.5 rounded-xl border border-emerald-800/80 bg-[#031710] text-white hover:border-emerald-500 transition-all cursor-pointer text-xs font-medium"
        >
          <div className="flex items-center space-x-2">
            <Terminal className="w-4 h-4 text-emerald-400" />
            {!isCollapsed && <span className="text-white">{t.searchCommands}</span>}
          </div>
          {!isCollapsed && (
            <kbd className="px-1.5 py-0.5 text-[10px] font-mono rounded bg-emerald-950 border border-emerald-700 text-white">
              ⌘K
            </kbd>
          )}
        </button>
      </div>

      {/* Nav List */}
      <div className="flex-1 overflow-y-auto px-3 py-2 space-y-4 no-scrollbar">
        {categoryKeys.map(catKey => {
          const catTitle = (t as any)[catKey] || catKey;
          const catItems = mainNavItems.filter(item => item.categoryKey === catKey);
          return (
            <div key={catKey} className="space-y-1">
              {!isCollapsed && (
                <h4 className="px-2 text-[10px] font-bold uppercase tracking-wider text-emerald-300 mb-1">
                  {catTitle}
                </h4>
              )}
              {catItems.map(item => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => setActiveTab(item.id)}
                    className={`w-full flex items-center justify-between p-2.5 rounded-xl text-xs font-semibold transition-all group cursor-pointer ${
                      isActive
                        ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/40'
                        : 'text-white hover:bg-emerald-950/80'
                    }`}
                    title={isCollapsed ? item.label : undefined}
                  >
                    <div className="flex items-center space-x-3 overflow-hidden">
                      <Icon className={`w-4 h-4 flex-shrink-0 transition-transform duration-200 group-hover:scale-110 ${
                        isActive ? 'text-white' : 'text-emerald-400'
                      }`} />
                      {!isCollapsed && <span className="truncate text-white">{item.label}</span>}
                    </div>

                    {!isCollapsed && item.badge && (
                      <span className={`px-1.5 py-0.5 text-[10px] font-mono font-bold rounded-full ${
                        isActive
                          ? 'bg-white/20 text-white'
                          : item.badge === 'Live'
                            ? 'bg-emerald-500/20 text-white border border-emerald-400'
                            : 'bg-emerald-500/20 text-white'
                      }`}>
                        {item.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          );
        })}
      </div>

      {/* System Health / Collapse Footer */}
      <div className="p-3 border-t border-emerald-900/60 space-y-2">
        {!isCollapsed && (
          <div className="p-2.5 rounded-xl border border-emerald-800/80 bg-[#031710] text-[11px] font-mono space-y-1.5">
            <div className="flex items-center justify-between text-white">
              <span className="flex items-center gap-1.5 text-white">
                <Activity className="w-3 h-3 text-emerald-400 animate-pulse" />
                Compliance Engine
              </span>
              <span className="text-emerald-400 font-bold">99.98%</span>
            </div>
            <div className="w-full h-1.5 rounded-full bg-emerald-950 overflow-hidden">
              <div className="h-full bg-gradient-to-r from-emerald-500 to-teal-400 w-[99%]" />
            </div>
          </div>
        )}

        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="w-full flex items-center justify-center p-2 rounded-xl text-xs font-semibold border border-emerald-800/80 bg-[#031710] text-white hover:bg-emerald-900/60 transition cursor-pointer"
          title={isCollapsed ? t.expandSidebar : t.collapseSidebar}
        >
          {isCollapsed ? <ChevronRight className="w-4 h-4 text-white" /> : (
            <div className="flex items-center space-x-2">
              <ChevronLeft className="w-4 h-4 text-white" />
              <span className="text-white">{t.collapseSidebar}</span>
            </div>
          )}
        </button>
      </div>
    </aside>
  );
};
