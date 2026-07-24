import React, { useState } from 'react';
import { 
  AlertTriangle, DollarSign, ShieldAlert, Sparkles, Scale, CheckCircle2, 
  ArrowRight, FileText, RefreshCw, Zap, Lightbulb, ChevronRight
} from 'lucide-react';
import { PolicyNotice } from '../types';

interface AIRiskPenaltyEstimatorProps {
  policies: PolicyNotice[];
  onGenerateTasks: (policy: PolicyNotice) => void;
}

export const AIRiskPenaltyEstimator: React.FC<AIRiskPenaltyEstimatorProps> = ({
  policies,
  onGenerateTasks,
}) => {
  const [selectedPolicyId, setSelectedPolicyId] = useState<string>(policies[0]?.id || '');
  const [turnoverAmount, setTurnoverAmount] = useState<number>(25000000); // 2.5 Cr
  const [employeeCount, setEmployeeCount] = useState<number>(45);
  const [isPlainLanguage, setIsPlainLanguage] = useState(false);
  const [isCalculating, setIsCalculating] = useState(false);

  const activePolicy = policies.find(p => p.id === selectedPolicyId) || policies[0];

  const estimatedFine = Math.round((activePolicy?.impactScore || 85) * 5000 + (turnoverAmount * 0.001));
  const statutoryInterest = Math.round(estimatedFine * 0.18);

  const handleRecalculate = () => {
    setIsCalculating(true);
    setTimeout(() => setIsCalculating(false), 800);
  };

  return (
    <div className="space-y-6 font-sans text-white">
      {/* Header Banner */}
      <div className="p-6 rounded-3xl bg-gradient-to-r from-[#021A12] via-[#043525] to-[#021A12] text-white border border-emerald-800/80 shadow-xl relative overflow-hidden">
        <div className="absolute right-0 top-0 w-80 h-80 bg-rose-500/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="relative flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center space-x-2">
              <AlertTriangle className="w-6 h-6 text-rose-400 animate-pulse" />
              <h2 className="text-2xl font-extrabold tracking-tight text-white">AI Risk & Penalty Estimator</h2>
            </div>
            <p className="text-xs text-emerald-200">
              Predict statutory financial fines, non-compliance interest penalties, and legal risk ratings before government audits.
            </p>
          </div>
          <button
            onClick={() => setIsPlainLanguage(!isPlainLanguage)}
            className={`px-4 py-2 rounded-xl border text-xs font-bold transition flex items-center space-x-2 cursor-pointer ${
              isPlainLanguage 
                ? 'bg-amber-500 text-slate-950 border-amber-400 shadow-lg shadow-amber-500/30' 
                : 'bg-emerald-950 border-emerald-700 text-white hover:bg-emerald-900'
            }`}
          >
            <Lightbulb className="w-4 h-4 text-amber-300" />
            <span className="text-white font-bold">{isPlainLanguage ? 'Showing Simple Language' : 'AI Explain in Simple Language'}</span>
          </button>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Controls Column */}
        <div className="p-6 rounded-2xl glass-card space-y-4 bg-[#041B13] border border-emerald-800 text-white">
          <h3 className="text-sm font-bold flex items-center space-x-2 text-white">
            <Scale className="w-4 h-4 text-emerald-400" />
            <span className="text-white">Select Regulatory Notice</span>
          </h3>

          <div className="space-y-3 text-xs">
            <div>
              <label className="block text-[11px] font-bold text-white uppercase tracking-wider mb-1">Government Circular</label>
              <select
                value={selectedPolicyId}
                onChange={(e) => setSelectedPolicyId(e.target.value)}
                className="w-full p-2.5 rounded-xl border border-emerald-800 bg-[#031710] text-white font-medium"
              >
                {policies.map(p => (
                  <option key={p.id} value={p.id} className="bg-[#041B13] text-white">{p.agency}: {p.title}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-bold text-white uppercase tracking-wider mb-1">
                Annual Business Turnover: ₹{(turnoverAmount / 100000).toFixed(1)} Lakhs
              </label>
              <input
                type="range"
                min="5000000"
                max="500000000"
                step="5000000"
                value={turnoverAmount}
                onChange={(e) => { setTurnoverAmount(Number(e.target.value)); handleRecalculate(); }}
                className="w-full accent-emerald-500 cursor-pointer"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-white uppercase tracking-wider mb-1">
                Total Employee Count: {employeeCount} Staff
              </label>
              <input
                type="range"
                min="5"
                max="500"
                step="5"
                value={employeeCount}
                onChange={(e) => { setEmployeeCount(Number(e.target.value)); handleRecalculate(); }}
                className="w-full accent-emerald-500 cursor-pointer"
              />
            </div>

            <div className="p-3 rounded-xl bg-[#031710] border border-emerald-800 space-y-1">
              <p className="font-bold text-emerald-400">AI Risk Score: {activePolicy.impactScore || 88}/100</p>
              <p className="text-[11px] text-white">Calculated based on mandatory deadline strictness and statutory fine severity.</p>
            </div>
          </div>
        </div>

        {/* Financial Penalty Breakdown */}
        <div className="lg:col-span-2 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-5 rounded-2xl glass-card border-l-4 border-l-rose-500 bg-[#041B13] border border-emerald-800 space-y-2">
              <p className="text-xs text-white font-bold uppercase tracking-wider">Estimated Base Fine</p>
              <h3 className="text-3xl font-black text-rose-400">
                ₹{isCalculating ? '...' : estimatedFine.toLocaleString()}
              </h3>
              <p className="text-[11px] text-white">Max statutory fine under {activePolicy.category}</p>
            </div>

            <div className="p-5 rounded-2xl glass-card border-l-4 border-l-amber-500 bg-[#041B13] border border-emerald-800 space-y-2">
              <p className="text-xs text-white font-bold uppercase tracking-wider">Interest & Operational Cost</p>
              <h3 className="text-3xl font-black text-amber-400">
                ₹{isCalculating ? '...' : statutoryInterest.toLocaleString()}
              </h3>
              <p className="text-[11px] text-white">18% per annum statutory delayed compliance fee</p>
            </div>
          </div>

          {/* AI Risk Analysis Card */}
          <div className="p-6 rounded-2xl glass-card space-y-4 bg-[#041B13] border border-emerald-800">
            <div className="flex items-center justify-between">
              <h4 className="text-sm font-bold flex items-center space-x-2 text-white">
                <Sparkles className="w-4 h-4 text-emerald-400" />
                <span className="text-white">{isPlainLanguage ? 'Simple Summary for Non-Lawyers' : 'Detailed Statutory Risk Breakdown'}</span>
              </h4>
              <span className="px-2.5 py-0.5 rounded-full bg-rose-500/20 text-rose-300 text-xs font-mono font-bold border border-rose-500/30">
                {activePolicy.riskLevel} Risk
              </span>
            </div>

            {isPlainLanguage ? (
              <div className="p-4 rounded-xl bg-[#031710] border border-amber-800 text-white text-xs space-y-2">
                <p className="font-bold text-amber-400">Plain English Breakdown:</p>
                <p className="leading-relaxed text-white">{activePolicy.plainLanguageOverview}</p>
                <p className="font-semibold text-rose-400">Bottom Line: If you miss the effective deadline, your company will face ₹{estimatedFine.toLocaleString()} in fines and your buyers cannot claim tax credits.</p>
              </div>
            ) : (
              <div className="space-y-3 text-xs">
                <div className="p-3 rounded-xl bg-[#031710] border border-emerald-800">
                  <p className="font-bold text-white mb-1">Financial Consequence:</p>
                  <p className="text-white">{activePolicy.consequencesIfIgnored?.financialPenalty || activePolicy.potentialFines}</p>
                </div>
                <div className="p-3 rounded-xl bg-[#031710] border border-emerald-800">
                  <p className="font-bold text-white mb-1">Legal Risk & Operational Exposure:</p>
                  <p className="text-white">{activePolicy.consequencesIfIgnored?.legalRisk || 'High operational impact on buyer invoicing.'}</p>
                </div>
              </div>
            )}

            <div className="pt-2 flex justify-end">
              <button
                onClick={() => onGenerateTasks(activePolicy)}
                className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-lg shadow-emerald-600/30 transition flex items-center space-x-2 cursor-pointer"
              >
                <Zap className="w-4 h-4 text-amber-300" />
                <span className="text-white">Auto-Generate Action Plan & Assign Tasks</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
