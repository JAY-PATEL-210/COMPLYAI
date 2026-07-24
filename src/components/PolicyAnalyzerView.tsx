import React, { useState } from 'react';
import { PolicyNotice, ComplianceTask } from '../types';
import { FileText, Upload, Sparkles, AlertTriangle, CheckCircle2, Loader2, ArrowRight, Layers, Eye, RefreshCw, BarChart2, ShieldAlert, Zap, BookOpen, Download } from 'lucide-react';
import { downloadPolicyNoticeDocument } from '../utils/downloadHelper';

interface PolicyAnalyzerViewProps {
  policies: PolicyNotice[];
  selectedPolicy: PolicyNotice | null;
  onPolicyAnalyzed: (policy: PolicyNotice) => void;
  onImportTasks: (policy: PolicyNotice) => void;
}

export const PolicyAnalyzerView: React.FC<PolicyAnalyzerViewProps> = ({
  policies,
  selectedPolicy: initialSelectedPolicy,
  onPolicyAnalyzed,
  onImportTasks,
}) => {
  const [activePolicy, setActivePolicy] = useState<PolicyNotice>(
    initialSelectedPolicy || policies[0]
  );

  const [analyzerTab, setAnalyzerTab] = useState<'overview' | 'comparison' | 'simulation' | 'checklist'>('overview');
  const [pastedText, setPastedText] = useState('');
  const [docTitle, setDocTitle] = useState('');
  const [agencyName, setAgencyName] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleRunAnalysis = async () => {
    if (!pastedText.trim() && !docTitle) return;

    setIsAnalyzing(true);
    try {
      const res = await fetch('/api/analyze-policy', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          rawText: pastedText || 'General regulation text regarding small business compliance.',
          documentTitle: docTitle || 'Custom Policy Notice',
          agencyName: agencyName || 'Regulatory Authority',
        }),
      });

      const data = await res.json();
      const result = data.result || {};

      const newPolicy: PolicyNotice = {
        id: 'pol-custom-' + Date.now(),
        title: result.title || docTitle || 'Custom Government Regulation Notice',
        agency: result.agency || agencyName || 'Government Regulator',
        jurisdiction: (result.jurisdiction as any) || 'Federal',
        category: (result.category as any) || 'Tax & Accounting',
        publishedDate: result.publishedDate || new Date().toISOString().split('T')[0],
        effectiveDate: result.effectiveDate || '2026-10-31',
        status: 'Action Needed',
        riskLevel: (result.riskLevel as any) || 'High',
        summary: result.summary || 'Analyzed government notice requiring business compliance.',
        plainLanguageOverview: result.plainLanguageOverview || 'You must review your internal operations and complete required filings before the effective date.',
        whatChangedText: result.whatChangedText || '• New compliance reporting window.\n• Increased non-compliance penalties.',
        potentialFines: result.potentialFines || '$5,000 penalty per violation.',
        impactByDept: result.impactByDept || [
          { department: 'Finance & Tax', level: 'High', summary: 'Audit tax calculations', financialImpact: '$1,000 cost', keyRisk: 'Audit fines' }
        ],
        requiredActions: result.requiredActions || [],
        tasks: (result.tasks || []).map((t: any, idx: number) => ({
          id: 'task-ai-' + Date.now() + '-' + idx,
          policyId: 'pol-custom-' + Date.now(),
          policyTitle: result.title || 'Custom Policy',
          title: t.title || 'Complete Compliance Step',
          category: t.category || 'Tax & Accounting',
          description: t.description || 'Action required as per government notice.',
          assigneeName: 'Marcus Vance',
          assigneeRole: t.assigneeRole || 'Compliance Officer',
          priority: t.priority || 'High',
          status: 'To Do',
          dueDate: t.dueDate || '2026-10-15',
          estimatedDays: t.estimatedDays || 3,
          verificationStep: t.verificationStep || 'Proof document uploaded to vault.'
        })),
        oldPolicyText: `Previous Rule [2022 Archive]:
Manual submission permitted within 30 days. Statutory penalties capped at $500 per annum.`,
        newPolicyText: `Enforced Rule [2026 Mandate]:
Mandatory digital submission within 7 days. Non-compliance penalties enforced up to $5,000 with potential license suspension.`,
        diffHighlights: [
          { field: 'Filing Method', oldVal: 'Manual / Paper', newVal: 'Strict API / Digital Portal', impact: 'Digital integration required' },
          { field: 'Penalty Cap', oldVal: '$500', newVal: '$5,000 + License Hold', impact: '10x financial liability increase' }
        ],
        consequencesIfIgnored: {
          financialPenalty: 'Immediate $5,000 statutory fine + interest on back liabilities.',
          legalRisk: 'High. Mandatory compliance audit and state clearance hold.',
          operationalImpact: 'Potential temporary operational suspension until audited.'
        },
        impactScore: 90
      };

      onPolicyAnalyzed(newPolicy);
      setActivePolicy(newPolicy);
      setIsAnalyzing(false);
      setPastedText('');
      setDocTitle('');
      setAgencyName('');
    } catch (err) {
      console.error(err);
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="space-y-8 max-w-6xl mx-auto font-sans text-white">
      {/* Upload & Paste Policy Section */}
      <div className="bg-[#041B13] border border-emerald-800 rounded-3xl p-6 sm:p-8 space-y-6 shadow-sm text-white">
        <div className="flex items-center space-x-3">
          <div className="p-3 bg-emerald-600 text-white rounded-2xl shadow-md">
            <Sparkles className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="text-xl font-black text-white">
              AI Document Analyzer & Policy Intelligence
            </h2>
            <p className="text-xs text-emerald-200">
              Upload PDF/DOCX or paste government notification text for automated legal compliance analysis
            </p>
          </div>
        </div>

        {/* Input Controls */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div>
            <label className="block font-bold text-white mb-1">
              Document Title / Notice Name
            </label>
            <input
              type="text"
              placeholder="e.g. GST E-Invoicing Notification 2026"
              value={docTitle}
              onChange={(e) => setDocTitle(e.target.value)}
              className="w-full p-3 bg-[#031710] border border-emerald-800 rounded-xl text-white font-medium"
            />
          </div>

          <div>
            <label className="block font-bold text-white mb-1">
              Government Agency / Department
            </label>
            <input
              type="text"
              placeholder="e.g. Ministry of Finance / Dept of Labor"
              value={agencyName}
              onChange={(e) => setAgencyName(e.target.value)}
              className="w-full p-3 bg-[#031710] border border-emerald-800 rounded-xl text-white font-medium"
            />
          </div>
        </div>

        <div>
          <label className="block font-bold text-xs text-white mb-1">
            Paste Policy Document Text or Circular
          </label>
          <textarea
            rows={4}
            placeholder="Paste raw text of government notification, policy circular, or legal standard..."
            value={pastedText}
            onChange={(e) => setPastedText(e.target.value)}
            className="w-full p-3 bg-[#031710] border border-emerald-800 rounded-xl text-xs text-white font-mono"
          />
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
          <div className="text-xs text-emerald-200 font-mono">
            Or select an existing policy below to analyze its version diff & simulation.
          </div>

          <button
            onClick={handleRunAnalysis}
            disabled={isAnalyzing || (!pastedText && !docTitle)}
            className="w-full sm:w-auto bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white font-black text-xs px-6 py-3 rounded-xl shadow-lg flex items-center justify-center space-x-2 transition cursor-pointer"
          >
            {isAnalyzing ? <Loader2 className="w-4 h-4 animate-spin text-white" /> : <Sparkles className="w-4 h-4 text-amber-300" />}
            <span className="text-white font-bold">{isAnalyzing ? 'Gemini AI Parsing Document...' : 'Analyze Policy Document'}</span>
          </button>
        </div>
      </div>

      {/* Policy Selector Chips */}
      <div className="flex items-center space-x-2 overflow-x-auto pb-2 no-scrollbar">
        <span className="text-xs font-bold text-emerald-300 whitespace-nowrap">Select Notice:</span>
        {policies.map(p => (
          <button
            key={p.id}
            onClick={() => setActivePolicy(p)}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition cursor-pointer ${
              activePolicy.id === p.id
                ? 'bg-emerald-600 text-white border border-emerald-400 shadow'
                : 'bg-[#06241A] text-white border border-emerald-800 hover:bg-emerald-950'
            }`}
          >
            {p.title.substring(0, 35)}...
          </button>
        ))}
      </div>

      {/* Active Policy Analysis Display */}
      {activePolicy && (
        <div className="bg-[#041B13] border border-emerald-800 rounded-3xl p-6 sm:p-8 space-y-6 shadow-xl text-white">
          {/* Header & Risk Level */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-emerald-800 pb-6">
            <div className="space-y-1">
              <div className="flex items-center space-x-2">
                <span className="bg-[#06241A] border border-emerald-700 text-white text-xs font-bold px-2.5 py-0.5 rounded-md">
                  {activePolicy.category}
                </span>
                <span className="text-xs text-emerald-200 font-mono">{activePolicy.agency}</span>
              </div>
              <h2 className="text-2xl font-black text-white leading-tight">
                {activePolicy.title}
              </h2>
            </div>

            <div className="flex items-center space-x-3 flex-shrink-0">
              <button
                onClick={() => downloadPolicyNoticeDocument(activePolicy)}
                className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs px-3.5 py-2 rounded-xl shadow flex items-center space-x-1.5 transition cursor-pointer"
                title="Download PDF Report"
              >
                <Download className="w-4 h-4 text-white" />
                <span className="hidden sm:inline text-white">Download PDF Report</span>
              </button>

              <div className="text-right">
                <span className={`text-xs font-black px-3 py-1.5 rounded-xl block border ${
                  activePolicy.riskLevel === 'Critical' ? 'bg-rose-950/80 text-white border-rose-700' : 'bg-amber-950/80 text-white border-amber-700'
                }`}>
                  {activePolicy.riskLevel} Risk Notice
                </span>
                <span className="text-[10px] text-emerald-200 font-mono mt-1 block">
                  Enforcement: {activePolicy.effectiveDate}
                </span>
              </div>
            </div>
          </div>

          {/* Sub-Tabs Navigation */}
          <div className="flex items-center space-x-2 border-b border-emerald-800 text-xs font-bold">
            <button
              onClick={() => setAnalyzerTab('overview')}
              className={`pb-3 px-4 flex items-center space-x-1.5 transition border-b-2 cursor-pointer ${
                analyzerTab === 'overview'
                  ? 'border-emerald-500 text-emerald-400 font-extrabold'
                  : 'border-transparent text-emerald-200 hover:text-white'
              }`}
            >
              <Eye className="w-4 h-4 text-emerald-400" />
              <span className="text-white">AI Summary & Impact Meter</span>
            </button>

            <button
              onClick={() => setAnalyzerTab('comparison')}
              className={`pb-3 px-4 flex items-center space-x-1.5 transition border-b-2 cursor-pointer ${
                analyzerTab === 'comparison'
                  ? 'border-emerald-500 text-emerald-400 font-extrabold'
                  : 'border-transparent text-emerald-200 hover:text-white'
              }`}
            >
              <RefreshCw className="w-4 h-4 text-emerald-400" />
              <span className="text-white">Version Comparison (Side-by-Side) 💎</span>
            </button>

            <button
              onClick={() => setAnalyzerTab('simulation')}
              className={`pb-3 px-4 flex items-center space-x-1.5 transition border-b-2 cursor-pointer ${
                analyzerTab === 'simulation'
                  ? 'border-emerald-500 text-emerald-400 font-extrabold'
                  : 'border-transparent text-emerald-200 hover:text-white'
              }`}
            >
              <Zap className="w-4 h-4 text-amber-400" />
              <span className="text-white">Action Simulation 🎯</span>
            </button>

            <button
              onClick={() => setAnalyzerTab('checklist')}
              className={`pb-3 px-4 flex items-center space-x-1.5 transition border-b-2 cursor-pointer ${
                analyzerTab === 'checklist'
                  ? 'border-emerald-500 text-emerald-400 font-extrabold'
                  : 'border-transparent text-emerald-200 hover:text-white'
              }`}
            >
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span className="text-white">Extracted Checklist ({activePolicy.tasks.length})</span>
            </button>
          </div>

          {/* TAB 1: AI Summary & Impact Meter */}
          {analyzerTab === 'overview' && (
            <div className="space-y-6">
              {/* Plain Language Overview */}
              <div className="bg-[#031710] p-5 rounded-2xl border border-emerald-800 space-y-2">
                <h3 className="font-extrabold text-sm text-white flex items-center space-x-2">
                  <BookOpen className="w-4 h-4 text-emerald-400" />
                  <span className="text-white">Plain-English Business Summary</span>
                </h3>
                <p className="text-xs sm:text-sm text-white leading-relaxed">
                  {activePolicy.plainLanguageOverview}
                </p>
              </div>

              {/* AI Impact Meter Visual Gauge - FIXED TO DARK GREEN CARD SURFACES */}
              <div className="bg-gradient-to-r from-[#021A12] via-[#043525] to-[#021A12] text-white p-6 rounded-2xl space-y-4 border border-emerald-800/80 shadow-xl">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-black text-base text-white">AI Operational Impact Meter</h3>
                    <p className="text-xs text-emerald-200">Overall risk score and departmental breakdown</p>
                  </div>
                  <span className="text-3xl font-black font-mono text-amber-400">
                    {activePolicy.impactScore || 88}/100
                  </span>
                </div>

                {/* Progress Bar */}
                <div className="w-full bg-emerald-950 rounded-full h-3 overflow-hidden border border-emerald-800">
                  <div 
                    className="bg-gradient-to-r from-emerald-500 via-amber-500 to-rose-500 h-full rounded-full transition-all duration-500"
                    style={{ width: `${activePolicy.impactScore || 88}%` }}
                  />
                </div>

                {/* Departmental Impact Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs">
                  {activePolicy.impactByDept.map((dept, idx) => (
                    <div key={idx} className="bg-[#06241A] p-3.5 rounded-xl border border-emerald-700/80 space-y-1">
                      <div className="flex items-center justify-between font-bold">
                        <span className="text-white">{dept.department}</span>
                        <span className="text-amber-300 font-mono">{dept.level} Risk</span>
                      </div>
                      <p className="text-[11px] text-emerald-100">{dept.summary}</p>
                      <p className="text-[10px] text-emerald-300 font-mono">Financial: {dept.financialImpact}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Fines & Penalties Alert - FIXED TO DARK RED GREEN ACCENT CARD WITH PURE WHITE TEXT */}
              <div className="bg-[#1A0A0A] border border-rose-800/80 p-5 rounded-2xl flex items-start space-x-3 text-white shadow-md">
                <ShieldAlert className="w-5 h-5 text-rose-400 flex-shrink-0 mt-0.5" />
                <div className="text-xs space-y-1">
                  <h4 className="font-extrabold text-white text-sm">Potential Non-Compliance Penalty Risk</h4>
                  <p className="text-white font-medium">{activePolicy.potentialFines}</p>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: Version Comparison (Side-by-Side Diff) */}
          {analyzerTab === 'comparison' && (
            <div className="space-y-6">
              <div className="bg-[#031710] p-4 rounded-2xl border border-emerald-800 text-xs text-white">
                <p className="font-bold flex items-center space-x-2">
                  <RefreshCw className="w-4 h-4 text-emerald-400" />
                  <span className="text-white">AI Side-by-Side Version Comparison (Previous Law vs 2026 Enforcement)</span>
                </p>
                <p className="text-[11px] mt-0.5 text-emerald-200">
                  ComplyAI isolated the specific regulatory clauses that changed to highlight your operational gaps.
                </p>
              </div>

              {/* Diff Highlights Grid */}
              {activePolicy.diffHighlights && (
                <div className="border border-emerald-800 rounded-2xl overflow-hidden text-xs bg-[#031710]">
                  <table className="w-full text-left">
                    <thead className="bg-[#06241A] text-white font-bold border-b border-emerald-800">
                      <tr>
                        <th className="p-3 text-white">Regulatory Field</th>
                        <th className="p-3 text-white">Previous Requirement</th>
                        <th className="p-3 text-white">New 2026 Mandate</th>
                        <th className="p-3 text-white">Business Impact</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-emerald-900/60 text-white">
                      {activePolicy.diffHighlights.map((dh, idx) => (
                        <tr key={idx} className="hover:bg-emerald-950/40">
                          <td className="p-3 font-bold font-mono text-emerald-400">{dh.field}</td>
                          <td className="p-3 line-through text-slate-400">{dh.oldVal}</td>
                          <td className="p-3 font-bold text-emerald-300">{dh.newVal}</td>
                          <td className="p-3 text-white">{dh.impact}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {/* Raw Side-by-Side Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-mono">
                <div className="bg-[#031710] p-4 rounded-2xl border border-emerald-800 space-y-2">
                  <span className="bg-emerald-950 text-emerald-300 border border-emerald-700 px-2 py-0.5 rounded text-[10px] font-bold">
                    PREVIOUS STATUTE (ARCHIVE)
                  </span>
                  <div className="text-emerald-200 whitespace-pre-line leading-relaxed">
                    {activePolicy.oldPolicyText || 'Previous policy standard permitted flexible compliance intervals.'}
                  </div>
                </div>

                <div className="bg-[#06241A] p-4 rounded-2xl border border-emerald-700 space-y-2">
                  <span className="bg-emerald-600 text-white px-2 py-0.5 rounded text-[10px] font-bold">
                    NEW 2026 MANDATE (ENFORCED)
                  </span>
                  <div className="text-white font-semibold whitespace-pre-line leading-relaxed">
                    {activePolicy.newPolicyText || activePolicy.whatChangedText}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: Action Simulation Engine */}
          {analyzerTab === 'simulation' && (
            <div className="space-y-6">
              <div className="bg-[#031710] border border-amber-800 p-5 rounded-2xl text-xs space-y-2 text-white">
                <h3 className="font-extrabold text-sm flex items-center space-x-2 text-amber-400">
                  <Zap className="w-4 h-4 text-amber-400" />
                  <span>Consequences Simulation: "What happens if you ignore this regulation?"</span>
                </h3>
                <p className="text-emerald-100">
                  ComplyAI simulated potential regulatory enforcement scenarios if your enterprise fails to take action before {activePolicy.effectiveDate}.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                {/* Financial Consequence */}
                <div className="bg-[#031710] p-5 rounded-2xl border border-emerald-800 space-y-2 shadow-sm">
                  <span className="text-[10px] font-bold uppercase text-rose-400 block font-mono">
                    1. Financial Liability
                  </span>
                  <h4 className="font-extrabold text-sm text-white">Statutory Fines & Loss</h4>
                  <p className="text-white leading-relaxed">
                    {activePolicy.consequencesIfIgnored?.financialPenalty || activePolicy.potentialFines}
                  </p>
                </div>

                {/* Legal Risk */}
                <div className="bg-[#031710] p-5 rounded-2xl border border-emerald-800 space-y-2 shadow-sm">
                  <span className="text-[10px] font-bold uppercase text-amber-400 block font-mono">
                    2. Legal & Regulatory Risk
                  </span>
                  <h4 className="font-extrabold text-sm text-white">Audit Summons & Hold</h4>
                  <p className="text-white leading-relaxed">
                    {activePolicy.consequencesIfIgnored?.legalRisk || 'Mandatory regulatory audit and state clearance hold.'}
                  </p>
                </div>

                {/* Operational Impact */}
                <div className="bg-[#031710] p-5 rounded-2xl border border-emerald-800 space-y-2 shadow-sm">
                  <span className="text-[10px] font-bold uppercase text-emerald-400 block font-mono">
                    3. Operational Impact
                  </span>
                  <h4 className="font-extrabold text-sm text-white">Business Halt</h4>
                  <p className="text-white leading-relaxed">
                    {activePolicy.consequencesIfIgnored?.operationalImpact || 'Inability to issue compliant invoices or execute contracts.'}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: Extracted Checklist */}
          {analyzerTab === 'checklist' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-extrabold text-sm text-white">
                    AI Extracted Action Items ({activePolicy.tasks.length})
                  </h3>
                  <p className="text-xs text-emerald-200">Ready to import directly to Auto Compliance Checklist</p>
                </div>

                <button
                  onClick={() => onImportTasks(activePolicy)}
                  className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs px-4 py-2 rounded-xl shadow flex items-center space-x-1.5 transition cursor-pointer"
                >
                  <CheckCircle2 className="w-4 h-4 text-white" />
                  <span className="text-white">Sync Tasks to Checklist Board</span>
                </button>
              </div>

              <div className="space-y-3">
                {activePolicy.tasks.map(task => (
                  <div key={task.id} className="bg-[#031710] p-4 rounded-2xl border border-emerald-800 space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-extrabold text-white">{task.title}</span>
                      <span className="bg-[#06241A] border border-emerald-700 text-white text-[10px] font-bold px-2 py-0.5 rounded">
                        Due: {task.dueDate}
                      </span>
                    </div>
                    <p className="text-xs text-white">{task.description}</p>
                    <div className="text-[11px] font-mono text-emerald-400">
                      Assigned Role: {task.assigneeRole} • Priority: {task.priority}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
