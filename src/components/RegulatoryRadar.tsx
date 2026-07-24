import React, { useState } from 'react';
import { PolicyNotice, RiskLevel, BusinessCategory } from '../types';
import {
  FileText,
  AlertTriangle,
  Clock,
  Sparkles,
  ArrowRight,
  ShieldAlert,
  Building2,
  CheckCircle2,
  DollarSign,
  Briefcase,
  Users,
  ChevronRight,
  Zap,
  PlusCircle,
  HelpCircle
} from 'lucide-react';

interface RegulatoryRadarProps {
  policies: PolicyNotice[];
  selectedPolicy: PolicyNotice | null;
  onSelectPolicy: (policy: PolicyNotice) => void;
  onOpenAnalyzer: () => void;
  onImportTasksToBoard: (policy: PolicyNotice) => void;
  onAskAdvisor: (policy: PolicyNotice) => void;
  demoMode: boolean;
}

export const RegulatoryRadar: React.FC<RegulatoryRadarProps> = ({
  policies,
  selectedPolicy,
  onSelectPolicy,
  onOpenAnalyzer,
  onImportTasksToBoard,
  onAskAdvisor,
  demoMode
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedRisk, setSelectedRisk] = useState<string>('All');

  const categories: string[] = ['All', 'HR & Labor', 'Tax & Accounting', 'Data Privacy & Security', 'OSHA & Workplace Safety'];
  const riskLevels: string[] = ['All', 'Critical', 'High', 'Moderate', 'Low'];

  const filteredPolicies = policies.filter(p => {
    const matchesCat = selectedCategory === 'All' || p.category === selectedCategory;
    const matchesRisk = selectedRisk === 'All' || p.riskLevel === selectedRisk;
    return matchesCat && matchesRisk;
  });

  const criticalCount = policies.filter(p => p.riskLevel === 'Critical' || p.riskLevel === 'High').length;
  const compliantCount = policies.filter(p => p.status === 'Compliant').length;
  const avgReadiness = Math.round((compliantCount / (policies.length || 1)) * 100);

  const getRiskBadge = (level: RiskLevel) => {
    switch (level) {
      case 'Critical':
        return <span className="bg-rose-500/10 text-rose-600 border border-rose-200 text-xs font-bold px-2.5 py-1 rounded-full flex items-center space-x-1"><AlertTriangle className="w-3.5 h-3.5 text-rose-500" /><span>Critical Risk</span></span>;
      case 'High':
        return <span className="bg-amber-500/10 text-amber-700 border border-amber-200 text-xs font-bold px-2.5 py-1 rounded-full flex items-center space-x-1"><ShieldAlert className="w-3.5 h-3.5 text-amber-500" /><span>High Impact</span></span>;
      case 'Moderate':
        return <span className="bg-blue-500/10 text-blue-700 border border-blue-200 text-xs font-bold px-2.5 py-1 rounded-full">Moderate Impact</span>;
      default:
        return <span className="bg-slate-100 text-slate-700 border border-slate-200 text-xs font-bold px-2.5 py-1 rounded-full">Low Risk</span>;
    }
  };

  const getDaysLeft = (effectiveDate: string) => {
    const eff = new Date(effectiveDate).getTime();
    const now = new Date().getTime();
    const diffDays = Math.ceil((eff - now) / (1000 * 3600 * 24));
    if (diffDays <= 0) return <span className="text-emerald-600 font-bold">In Effect</span>;
    return <span className="text-amber-600 font-bold">{diffDays} days left</span>;
  };

  return (
    <div className="space-y-8">
      {/* Demo Walkthrough Banner */}
      {demoMode && (
        <div className="bg-gradient-to-r from-amber-500/10 via-indigo-500/10 to-blue-500/10 border border-amber-200/80 rounded-2xl p-4 flex items-start space-x-3 text-slate-800 shadow-sm">
          <div className="p-2 bg-amber-500 text-white rounded-xl shadow">
            <Zap className="w-5 h-5" />
          </div>
          <div className="flex-1 text-xs sm:text-sm">
            <p className="font-bold text-amber-900">
              Compliance Workflow Step 1: AI Regulatory Document Radar
            </p>
            <p className="text-slate-600 mt-0.5">
              Select any pre-loaded government notice below or click <strong>"Analyze New Policy"</strong> to upload/paste custom policy text. Watch ComplyAI parse legal jargon, assess department impacts, and generate actionable task checklists automatically.
            </p>
          </div>
        </div>
      )}

      {/* Metric Cards Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm hover:shadow-md transition">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Monitored Policies</span>
            <div className="p-2 bg-indigo-50 text-indigo-600 rounded-xl">
              <FileText className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-2 flex items-baseline space-x-2">
            <span className="text-3xl font-extrabold text-slate-900">{policies.length}</span>
            <span className="text-xs text-slate-500">Government Updates</span>
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm hover:shadow-md transition">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">High Risk Alerts</span>
            <div className="p-2 bg-rose-50 text-rose-600 rounded-xl">
              <AlertTriangle className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-2 flex items-baseline space-x-2">
            <span className="text-3xl font-extrabold text-rose-600">{criticalCount}</span>
            <span className="text-xs text-rose-700 font-medium">Require Action</span>
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm hover:shadow-md transition">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Next Enforcement</span>
            <div className="p-2 bg-amber-50 text-amber-600 rounded-xl">
              <Clock className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-2 flex items-baseline space-x-2">
            <span className="text-2xl font-extrabold text-slate-900">Sept 1, 2026</span>
            <span className="text-xs text-amber-600 font-semibold">DOL FLSA Rule</span>
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm hover:shadow-md transition">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Compliance Readiness</span>
            <div className="p-2 bg-emerald-50 text-emerald-600 rounded-xl">
              <CheckCircle2 className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-2 flex items-baseline space-x-2">
            <span className="text-3xl font-extrabold text-emerald-600">{avgReadiness}%</span>
            <span className="text-xs text-emerald-700 font-medium">Verified Compliant</span>
          </div>
        </div>
      </div>

      {/* Quick Action Bar & Filter Pills */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-bold text-slate-500 uppercase mr-2">Category:</span>
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-slate-900 text-white shadow'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="flex items-center space-x-2 w-full md:w-auto justify-end">
          <button
            onClick={onOpenAnalyzer}
            className="w-full md:w-auto bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-xl text-xs font-bold shadow flex items-center justify-center space-x-2 transition cursor-pointer"
          >
            <PlusCircle className="w-4 h-4" />
            <span>Upload Custom Policy</span>
          </button>
        </div>
      </div>

      {/* Policy Notice Cards & Detail View Container */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Policy Feed List (5 Columns on desktop) */}
        <div className="lg:col-span-5 space-y-4">
          <h2 className="text-sm font-bold text-slate-900 uppercase tracking-wide flex items-center space-x-2">
            <FileText className="w-4 h-4 text-indigo-600" />
            <span>Active Government Notices ({filteredPolicies.length})</span>
          </h2>

          <div className="space-y-3 max-h-[800px] overflow-y-auto pr-1">
            {filteredPolicies.map(policy => {
              const isSelected = selectedPolicy?.id === policy.id;
              return (
                <div
                  key={policy.id}
                  onClick={() => onSelectPolicy(policy)}
                  className={`p-4 rounded-2xl border transition cursor-pointer relative ${
                    isSelected
                      ? 'bg-indigo-50/60 border-indigo-500 shadow-md ring-2 ring-indigo-500/20'
                      : 'bg-white border-slate-200/80 hover:border-indigo-300 hover:shadow-sm'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <span className="bg-slate-100 text-slate-700 text-[11px] font-bold px-2.5 py-0.5 rounded-md">
                      {policy.agency}
                    </span>
                    {getRiskBadge(policy.riskLevel)}
                  </div>

                  <h3 className="font-bold text-sm text-slate-900 mt-2 line-clamp-2 hover:text-indigo-600">
                    {policy.title}
                  </h3>

                  <p className="text-xs text-slate-600 mt-2 line-clamp-2">
                    {policy.summary}
                  </p>

                  <div className="mt-3 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                    <div className="flex items-center space-x-1">
                      <Clock className="w-3.5 h-3.5 text-slate-400" />
                      <span>Effective: {policy.effectiveDate}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      {getDaysLeft(policy.effectiveDate)}
                      <ChevronRight className={`w-4 h-4 transition ${isSelected ? 'text-indigo-600 translate-x-0.5' : 'text-slate-400'}`} />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Policy Detail Breakdown View (7 Columns on desktop) */}
        <div className="lg:col-span-7">
          {selectedPolicy ? (
            <div className="bg-white rounded-2xl border border-slate-200/90 shadow-md p-6 space-y-6">
              {/* Header Details */}
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center space-x-2">
                    <span className="bg-indigo-100 text-indigo-800 text-xs font-bold px-3 py-1 rounded-lg">
                      {selectedPolicy.category}
                    </span>
                    <span className="bg-slate-100 text-slate-700 text-xs font-semibold px-2.5 py-1 rounded-lg">
                      {selectedPolicy.jurisdiction}
                    </span>
                  </div>
                  {getRiskBadge(selectedPolicy.riskLevel)}
                </div>

                <h2 className="text-xl font-extrabold text-slate-900 mt-3 font-serif leading-tight">
                  {selectedPolicy.title}
                </h2>

                <div className="mt-2 flex flex-wrap items-center gap-4 text-xs text-slate-500">
                  <span>Issuing Body: <strong className="text-slate-800">{selectedPolicy.agency}</strong></span>
                  <span>Published: <strong className="text-slate-800">{selectedPolicy.publishedDate}</strong></span>
                  <span>Enforcement Date: <strong className="text-indigo-600 font-bold">{selectedPolicy.effectiveDate}</strong> ({getDaysLeft(selectedPolicy.effectiveDate)})</span>
                </div>
              </div>

              {/* Fines & Non-Compliance Warning Box */}
              {selectedPolicy.potentialFines && (
                <div className="bg-rose-50 border border-rose-200 rounded-xl p-3.5 flex items-start space-x-3 text-rose-900 text-xs">
                  <ShieldAlert className="w-5 h-5 text-rose-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="font-extrabold uppercase tracking-wide text-rose-700">Potential Non-Compliance Penalty: </span>
                    <span className="font-medium">{selectedPolicy.potentialFines}</span>
                  </div>
                </div>
              )}

              {/* Plain Language Explanation Box */}
              <div className="bg-gradient-to-r from-blue-50 to-indigo-50/60 border border-blue-200/80 rounded-xl p-4 space-y-2">
                <div className="flex items-center space-x-2 text-indigo-900">
                  <Sparkles className="w-4 h-4 text-indigo-600" />
                  <h4 className="font-bold text-xs uppercase tracking-wide">Plain-Language Summary for Business Owners</h4>
                </div>
                <p className="text-xs sm:text-sm text-slate-800 leading-relaxed font-medium">
                  {selectedPolicy.plainLanguageOverview}
                </p>
              </div>

              {/* What Changed (Before vs After) */}
              <div className="space-y-2">
                <h4 className="font-bold text-xs uppercase tracking-wider text-slate-500 flex items-center space-x-1.5">
                  <FileText className="w-4 h-4 text-slate-700" />
                  <span>Key Policy Shifts & Regulatory Delta</span>
                </h4>
                <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 text-xs sm:text-sm text-slate-700 whitespace-pre-line leading-relaxed font-mono">
                  {selectedPolicy.whatChangedText}
                </div>
              </div>

              {/* Departmental Impact Grid */}
              <div className="space-y-3">
                <h4 className="font-bold text-xs uppercase tracking-wider text-slate-500 flex items-center space-x-1.5">
                  <Building2 className="w-4 h-4 text-slate-700" />
                  <span>Department Impact Assessment</span>
                </h4>
                <div className="grid grid-cols-1 gap-3">
                  {selectedPolicy.impactByDept.map((dept, idx) => (
                    <div key={idx} className="bg-slate-50/80 border border-slate-200 p-3.5 rounded-xl space-y-1.5">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-xs text-slate-900 flex items-center space-x-2">
                          <Users className="w-3.5 h-3.5 text-indigo-600" />
                          <span>{dept.department}</span>
                        </span>
                        {getRiskBadge(dept.level)}
                      </div>
                      <p className="text-xs text-slate-700">{dept.summary}</p>
                      <div className="flex items-center justify-between pt-1 text-[11px] text-slate-500 border-t border-slate-200/60">
                        <span>Cost: <strong className="text-slate-800">{dept.financialImpact}</strong></span>
                        <span>Key Risk: <strong className="text-rose-700">{dept.keyRisk}</strong></span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* AI Auto-Generated Task Checklist */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="font-bold text-xs uppercase tracking-wider text-slate-500 flex items-center space-x-1.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    <span>AI-Generated Action Checklist ({selectedPolicy.tasks.length} Tasks)</span>
                  </h4>
                  <button
                    onClick={() => onImportTasksToBoard(selectedPolicy)}
                    className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold px-3 py-1.5 rounded-xl shadow flex items-center space-x-1.5 transition cursor-pointer"
                  >
                    <PlusCircle className="w-3.5 h-3.5" />
                    <span>Import Tasks to Board</span>
                  </button>
                </div>

                <div className="space-y-2">
                  {selectedPolicy.tasks.map((task, idx) => (
                    <div key={idx} className="bg-slate-50 border border-slate-200 p-3 rounded-xl flex items-start justify-between gap-3">
                      <div className="space-y-1">
                        <div className="flex items-center space-x-2">
                          <span className="font-bold text-xs text-slate-900">{task.title}</span>
                          <span className="bg-indigo-100 text-indigo-800 text-[10px] font-semibold px-2 py-0.5 rounded">
                            {task.assigneeRole}
                          </span>
                        </div>
                        <p className="text-xs text-slate-600">{task.description}</p>
                        <p className="text-[11px] text-slate-500 font-mono">
                          Audit Verification: <span className="text-slate-700 italic">{task.verificationStep}</span>
                        </p>
                      </div>
                      <div className="text-right flex-shrink-0">
                        <span className="text-[11px] font-bold text-slate-700 block">Due: {task.dueDate}</span>
                        <span className="text-[10px] text-indigo-600 font-semibold">{task.priority} Priority</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom Action Footer */}
              <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
                <button
                  onClick={() => onAskAdvisor(selectedPolicy)}
                  className="bg-indigo-50 text-indigo-700 hover:bg-indigo-100 border border-indigo-200 px-4 py-2 rounded-xl text-xs font-bold flex items-center space-x-2 transition cursor-pointer"
                >
                  <HelpCircle className="w-4 h-4 text-indigo-600" />
                  <span>Ask AI Advisor About This Notice</span>
                </button>

                <button
                  onClick={() => onImportTasksToBoard(selectedPolicy)}
                  className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2 rounded-xl text-xs font-bold shadow flex items-center space-x-2 transition cursor-pointer"
                >
                  <span>Sync to Compliance Workflow</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center text-slate-400 space-y-3">
              <FileText className="w-12 h-12 mx-auto text-slate-300" />
              <p className="font-medium text-sm text-slate-600">Select a government notice from the left to inspect the AI compliance breakdown.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
