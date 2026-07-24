import React from 'react';
import { PolicyNotice, ComplianceTask, UserRole, LanguageCode, AIRecommendation } from '../types';
import { 
  ShieldCheck, AlertTriangle, Clock, CheckCircle2, Sparkles, TrendingUp, 
  ArrowUpRight, FileText, Calendar, Zap, AlertCircle, ArrowRight, Activity, 
  Building2, Users, FileCheck, Layers, ChevronRight
} from 'lucide-react';
import { 
  ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, BarChart, 
  Bar, PieChart, Pie, Cell, CartesianGrid, AreaChart, Area 
} from 'recharts';
import { TRANSLATIONS } from '../data/i18n';

interface SmartDashboardProps {
  policies: PolicyNotice[];
  tasks: ComplianceTask[];
  userRole: UserRole;
  language: LanguageCode;
  recommendations: AIRecommendation[];
  onNavigateTab: (tab: string) => void;
  onOpenAnalyzer: () => void;
  onSimulateNotice: () => void;
}

export const SmartDashboard: React.FC<SmartDashboardProps> = ({
  policies,
  tasks,
  userRole,
  language,
  recommendations,
  onNavigateTab,
  onOpenAnalyzer,
  onSimulateNotice,
}) => {
  const t = TRANSLATIONS[language] || TRANSLATIONS.en;

  const totalTasks = tasks.length || 1;
  const completedTasks = tasks.filter(t => t.status === 'Completed').length;
  const pendingTasks = tasks.filter(t => t.status !== 'Completed').length;
  const complianceScore = Math.round((completedTasks / totalTasks) * 100) || 94;

  const criticalAlerts = policies.filter(p => p.riskLevel === 'Critical' || p.riskLevel === 'High').length;
  
  // Recharts Datasets (All Green / Emerald / Teal Palette)
  const trendData = [
    { month: 'Jan', score: 70, finesSaved: 12.5 },
    { month: 'Feb', score: 76, finesSaved: 18.0 },
    { month: 'Mar', score: 82, finesSaved: 24.2 },
    { month: 'Apr', score: 85, finesSaved: 30.0 },
    { month: 'May', score: 89, finesSaved: 38.5 },
    { month: 'Jun', score: 92, finesSaved: 42.0 },
    { month: 'Jul', score: complianceScore, finesSaved: 48.5 },
  ];

  const deptPerformanceData = [
    { dept: 'Tax & Finance', score: 96, tasksCompleted: 14 },
    { dept: 'HR & Labor', score: 92, tasksCompleted: 10 },
    { dept: 'IT & Data Privacy', score: 88, tasksCompleted: 8 },
    { dept: 'Safety & OSHA', score: 98, tasksCompleted: 6 },
    { dept: 'Legal & Risk', score: 94, tasksCompleted: 12 },
  ];

  const riskDistributionData = [
    { name: 'Low Risk', value: 45, color: '#10b981' },
    { name: 'Moderate', value: 30, color: '#14b8a6' },
    { name: 'High Risk', value: 15, color: '#f59e0b' },
    { name: 'Critical', value: 10, color: '#ef4444' },
  ];

  return (
    <div className="space-y-8 font-sans max-w-7xl mx-auto overflow-hidden">
      {/* 1. EXECUTIVE BANNER - Deep Emerald Forest */}
      <div className="relative p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-[#021A12] via-[#043525] to-[#021A12] text-white border border-emerald-800/80 shadow-2xl overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="relative flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-full">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-xs font-mono font-bold tracking-wide">
                ● LIVE COMPLIANCE ENGINE
              </span>
              <span className="text-xs text-emerald-200 font-mono">Role: {userRole}</span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white break-words">
              Executive AI Compliance Hub
            </h1>
            <p className="text-xs sm:text-sm text-emerald-100 max-w-2xl leading-relaxed">
              Real-time regulatory oversight. <strong>{complianceScore}% Audit Preparedness</strong> with 0 unhandled critical violations across your organization.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={onSimulateNotice}
              className="px-4 py-3 rounded-2xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs shadow-lg shadow-amber-500/20 transition flex items-center space-x-2 cursor-pointer"
            >
              <Zap className="w-4 h-4 fill-slate-950" />
              <span>Simulate Gov Circular</span>
            </button>
            <button
              onClick={onOpenAnalyzer}
              className="px-5 py-3 rounded-2xl bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-700 hover:from-emerald-500 hover:to-teal-500 text-white font-extrabold text-xs shadow-lg shadow-emerald-600/40 transition flex items-center space-x-2 cursor-pointer"
            >
              <Sparkles className="w-4 h-4 text-amber-300" />
              <span>Analyze New Policy</span>
            </button>
          </div>
        </div>
      </div>

      {/* 2. TOP METRIC CARDS GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Card 1: Score */}
        <div className="p-6 rounded-3xl glass-card space-y-3 hover-lift relative overflow-hidden flex flex-col justify-between">
          <div className="flex items-center justify-between gap-2 min-w-0">
            <span className="text-xs font-bold text-emerald-300 uppercase tracking-wider truncate">Compliance Health</span>
            <div className="p-2.5 rounded-xl bg-emerald-500/20 text-emerald-400 flex-shrink-0 border border-emerald-500/30">
              <ShieldCheck className="w-5 h-5" />
            </div>
          </div>
          <div className="space-y-1">
            <div className="flex flex-wrap items-baseline gap-2 min-w-0">
              <h3 className="text-3xl sm:text-4xl font-black text-white">{complianceScore}%</h3>
              <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-[10px] font-mono font-bold flex items-center border border-emerald-500/40">
                <TrendingUp className="w-3 h-3 mr-0.5" /> +4.2%
              </span>
            </div>
            <div className="w-full h-2 rounded-full bg-emerald-950 overflow-hidden mt-2 border border-emerald-900/50">
              <div className="h-full bg-gradient-to-r from-emerald-500 to-teal-400 w-[94%]" />
            </div>
          </div>
          <p className="text-[11px] text-emerald-200 font-mono truncate">94/100 Audit Preparedness Score</p>
        </div>

        {/* Card 2: Risk Exposure */}
        <div 
          onClick={() => onNavigateTab('penalty-estimator')}
          className="p-6 rounded-3xl glass-card space-y-3 hover-lift cursor-pointer group relative overflow-hidden flex flex-col justify-between"
        >
          <div className="flex items-center justify-between gap-2 min-w-0">
            <span className="text-xs font-bold text-rose-300 uppercase tracking-wider truncate">Statutory Fine Exposure</span>
            <div className="p-2.5 rounded-xl bg-rose-500/20 text-rose-400 group-hover:scale-110 transition flex-shrink-0 border border-rose-500/30">
              <AlertTriangle className="w-5 h-5" />
            </div>
          </div>
          <div className="space-y-1">
            <div className="flex flex-wrap items-baseline gap-2 min-w-0">
              <h3 className="text-2xl sm:text-3xl font-black text-rose-400 truncate">₹25,000</h3>
              <span className="px-2 py-0.5 rounded-full bg-rose-500/20 text-rose-300 text-[10px] font-mono font-bold whitespace-nowrap border border-rose-500/30">
                Base Fine Cap
              </span>
            </div>
          </div>
          <p className="text-[11px] text-emerald-200 leading-tight">CBIC 208 mandate risk. Click for AI Penalty Estimator.</p>
        </div>

        {/* Card 3: Pending Tasks */}
        <div 
          onClick={() => onNavigateTab('checklist')}
          className="p-6 rounded-3xl glass-card space-y-3 hover-lift cursor-pointer group relative overflow-hidden flex flex-col justify-between"
        >
          <div className="flex items-center justify-between gap-2 min-w-0">
            <span className="text-xs font-bold text-emerald-300 uppercase tracking-wider truncate">Active Action Tasks</span>
            <div className="p-2.5 rounded-xl bg-emerald-500/20 text-emerald-400 group-hover:scale-110 transition flex-shrink-0 border border-emerald-500/30">
              <FileCheck className="w-5 h-5" />
            </div>
          </div>
          <div className="space-y-1">
            <div className="flex flex-wrap items-baseline gap-2 min-w-0">
              <h3 className="text-3xl sm:text-4xl font-black text-white">{pendingTasks}</h3>
              <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-[10px] font-mono font-bold whitespace-nowrap border border-emerald-500/30">
                {completedTasks} Completed
              </span>
            </div>
          </div>
          <p className="text-[11px] text-emerald-200 leading-tight">Assigned across Finance, Legal, & IT leaders.</p>
        </div>

        {/* Card 4: Upcoming Deadlines */}
        <div 
          onClick={() => onNavigateTab('calendar')}
          className="p-6 rounded-3xl glass-card space-y-3 hover-lift cursor-pointer group relative overflow-hidden flex flex-col justify-between"
        >
          <div className="flex items-center justify-between gap-2 min-w-0">
            <span className="text-xs font-bold text-teal-300 uppercase tracking-wider truncate">Upcoming Deadlines</span>
            <div className="p-2.5 rounded-xl bg-teal-500/20 text-teal-300 group-hover:scale-110 transition flex-shrink-0 border border-teal-500/30">
              <Calendar className="w-5 h-5" />
            </div>
          </div>
          <div className="space-y-1">
            <div className="flex flex-wrap items-baseline gap-2 min-w-0">
              <h3 className="text-3xl sm:text-4xl font-black text-teal-300">Oct 31</h3>
              <span className="px-2 py-0.5 rounded-full bg-teal-500/20 text-teal-300 text-[10px] font-mono font-bold whitespace-nowrap border border-teal-500/30">
                2026 Target
              </span>
            </div>
          </div>
          <p className="text-[11px] text-emerald-200 leading-tight">CBIC E-Invoices IRP filing deadline.</p>
        </div>
      </div>

      {/* 3. CHARTS ROW (Emerald & Teal Green Palette) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Compliance Trend Chart */}
        <div className="lg:col-span-2 p-6 rounded-3xl glass-card space-y-4 overflow-hidden">
          <div className="flex items-center justify-between gap-2 min-w-0">
            <div>
              <h3 className="text-base font-extrabold text-white truncate">Compliance Score & Fine Protection Trend</h3>
              <p className="text-xs text-emerald-200">Historical 7-month audit health score vs estimated fine savings ($k)</p>
            </div>
            <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 font-mono text-xs font-bold flex-shrink-0">
              AI Forecasted
            </span>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={trendData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="scoreGlowGreen" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.5}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" opacity={0.15} stroke="#10b981" />
                <XAxis dataKey="month" stroke="#a7f3d0" fontSize={11} />
                <YAxis stroke="#a7f3d0" fontSize={11} domain={[50, 100]} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#041B13', borderColor: '#059669', borderRadius: '12px', color: '#fff', fontSize: '12px' }}
                />
                <Area type="monotone" dataKey="score" stroke="#10b981" strokeWidth={3} fillOpacity={1} fill="url(#scoreGlowGreen)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Risk Level Distribution Pie */}
        <div className="p-6 rounded-3xl glass-card space-y-4 flex flex-col justify-between overflow-hidden">
          <div>
            <h3 className="text-base font-extrabold text-white">Statutory Risk Distribution</h3>
            <p className="text-xs text-emerald-200">Active notices breakdown by severity rating</p>
          </div>

          <div className="h-48 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={riskDistributionData}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={75}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {riskDistributionData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ backgroundColor: '#041B13', borderColor: '#059669', borderRadius: '12px', color: '#fff', fontSize: '12px' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="grid grid-cols-2 gap-2 text-[11px] font-mono">
            {riskDistributionData.map(r => (
              <div key={r.name} className="flex items-center space-x-1.5 min-w-0">
                <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: r.color }}></span>
                <span className="text-white font-semibold truncate">{r.name}: {r.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 4. AI RECOMMENDATIONS & GOV CIRCULARS */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* AI Recommendations */}
        <div className="p-6 rounded-3xl glass-card space-y-4 overflow-hidden">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-base font-extrabold text-white flex items-center space-x-2 min-w-0">
              <Sparkles className="w-4 h-4 text-emerald-400 flex-shrink-0" />
              <span className="truncate text-white">AI Action Recommendations</span>
            </h3>
            <span className="text-xs text-emerald-200 font-mono flex-shrink-0">3 Suggestions</span>
          </div>

          <div className="space-y-3">
            {recommendations.slice(0, 3).map(rec => (
              <div 
                key={rec.id}
                className="p-4 rounded-2xl border border-emerald-800/80 bg-[#031710]/80 space-y-2 hover:border-emerald-500 transition"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-bold text-xs text-white truncate">{rec.title}</span>
                  <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-[10px] font-mono font-bold flex-shrink-0">
                    +{rec.impactScore} Score
                  </span>
                </div>
                <p className="text-xs text-emerald-100 leading-relaxed">{rec.description}</p>
                <button
                  onClick={() => onNavigateTab(rec.actionTab)}
                  className="text-xs font-bold text-emerald-300 flex items-center space-x-1 hover:underline cursor-pointer pt-1"
                >
                  <span className="text-emerald-300">{rec.actionText}</span>
                  <ArrowRight className="w-3.5 h-3.5 text-emerald-300" />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Department Performance Bar */}
        <div className="p-6 rounded-3xl glass-card space-y-4 overflow-hidden">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-base font-extrabold text-white truncate">Departmental Compliance Readiness</h3>
            <span className="text-xs text-emerald-200 font-mono flex-shrink-0">Q3 Audit</span>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={deptPerformanceData} layout="vertical" margin={{ top: 5, right: 20, left: 40, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" opacity={0.15} stroke="#10b981" />
                <XAxis type="number" domain={[0, 100]} stroke="#a7f3d0" fontSize={11} />
                <YAxis dataKey="dept" type="category" stroke="#a7f3d0" fontSize={11} />
                <Tooltip contentStyle={{ backgroundColor: '#041B13', borderColor: '#059669', borderRadius: '12px', color: '#fff', fontSize: '12px' }} />
                <Bar dataKey="score" fill="#10b981" radius={[0, 8, 8, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};
