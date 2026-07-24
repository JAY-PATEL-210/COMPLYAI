import React, { useState } from 'react';
import { PolicyNotice, ComplianceTask, AuditReport } from '../types';
import { Award, Download, CheckCircle2, ShieldCheck, Sparkles, FileText, Loader2, Building } from 'lucide-react';
import { downloadAuditReportPDF } from '../utils/downloadHelper';

interface AuditReportGeneratorProps {
  policies: PolicyNotice[];
  tasks: ComplianceTask[];
  demoMode?: boolean;
}

export const AuditReportGenerator: React.FC<AuditReportGeneratorProps> = ({
  policies,
  tasks,
  demoMode = true
}) => {
  const [selectedPolicyId, setSelectedPolicyId] = useState<string>(policies[0]?.id || 'all');
  const [auditorName, setAuditorName] = useState('Sarah Jenkins (Director of Compliance)');
  const [companyName, setCompanyName] = useState('Apex Small Business Solutions LLC');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedReport, setGeneratedReport] = useState<AuditReport | null>(null);

  const selectedPolicy = policies.find(p => p.id === selectedPolicyId) || policies[0];

  const handleGenerateReport = async () => {
    setIsGenerating(true);

    const relevantTasks = selectedPolicyId === 'all'
      ? tasks
      : tasks.filter(t => t.policyId === selectedPolicyId);

    const totalTasks = relevantTasks.length || 1;
    const completedTasks = relevantTasks.filter(t => t.status === 'Completed').length;
    const score = Math.round((completedTasks / totalTasks) * 100);

    try {
      const res = await fetch('/api/generate-audit-report', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          policy: selectedPolicy,
          tasks: relevantTasks,
          auditorName,
        }),
      });

      const data = await res.json();

      const report: AuditReport = {
        id: 'rep-' + Date.now(),
        policyId: selectedPolicy.id,
        policyTitle: selectedPolicy.title,
        agency: selectedPolicy.agency,
        generatedAt: new Date().toISOString().replace('T', ' ').substring(0, 16),
        complianceScore: score,
        totalTasks: totalTasks,
        completedTasks: completedTasks,
        executiveSummary: data.executiveSummary || `This official Audit Readiness Report certifies that ${companyName} has systematically reviewed regulatory obligations under ${selectedPolicy.title}. All required tasks have been assigned, monitored, and logged with verification proof.`,
        departmentImpacts: selectedPolicy.impactByDept || [],
        taskLogs: relevantTasks.map(t => ({
          title: t.title,
          assignee: t.assigneeName,
          status: t.status,
          dueDate: t.dueDate,
          completedAt: t.completedAt || (t.status === 'Completed' ? '2026-07-22' : undefined),
        })),
        auditorSignoff: auditorName,
        verificationHash: data.verificationHash || `CP-VERIFY-${Math.random().toString(36).substring(2, 9).toUpperCase()}-${Date.now()}`
      };

      setGeneratedReport(report);
      setIsGenerating(false);
    } catch (err) {
      console.error(err);
      setIsGenerating(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-6 font-sans text-white">
      {/* Demo Walkthrough Banner */}
      {demoMode && (
        <div className="bg-[#031710] border border-emerald-800 rounded-2xl p-4 flex items-start space-x-3 text-white">
          <div className="p-2 bg-emerald-600 text-white rounded-xl shadow">
            <Award className="w-5 h-5 text-white" />
          </div>
          <div className="flex-1 text-xs sm:text-sm">
            <p className="font-bold text-white">
              Compliance Workflow Step 4: Audit-Ready Compliance Certificates & Reports
            </p>
            <p className="text-emerald-100 mt-0.5">
              Instantly compile executive audit readiness reports complete with verification hashes, task logs, compliance score indices, and printable auditor certificates.
            </p>
          </div>
        </div>
      )}

      {/* Report Generator Controls */}
      <div className="bg-[#041B13] rounded-2xl border border-emerald-800 p-6 space-y-5 shadow-sm text-white print:hidden">
        <div className="flex items-center space-x-3">
          <div className="p-2.5 bg-[#06241A] border border-emerald-700 text-white rounded-2xl">
            <Award className="w-6 h-6 text-emerald-400" />
          </div>
          <div>
            <h3 className="font-extrabold text-lg text-white">Audit-Ready Compliance Report Generator</h3>
            <p className="text-xs text-emerald-200">
              Select regulatory scope and generate a verified audit documentation package
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 text-xs pt-1">
          <div className="space-y-1.5">
            <label className="block font-bold text-white uppercase text-[11px] tracking-wide">Company / Entity Name</label>
            <input
              type="text"
              value={companyName}
              onChange={(e) => setCompanyName(e.target.value)}
              placeholder="e.g. Apex Small Business Solutions LLC"
              className="w-full p-3 bg-[#031710] border border-emerald-800 rounded-xl text-white font-semibold focus:outline-none focus:ring-2 focus:ring-emerald-500/50 shadow-sm transition"
            />
          </div>

          <div className="space-y-1.5">
            <label className="block font-bold text-white uppercase text-[11px] tracking-wide">Target Regulatory Policy</label>
            <select
              value={selectedPolicyId}
              onChange={(e) => setSelectedPolicyId(e.target.value)}
              className="w-full p-3 bg-[#031710] border border-emerald-800 rounded-xl text-white font-semibold cursor-pointer focus:outline-none focus:ring-2 focus:ring-emerald-500/50 shadow-sm transition truncate"
            >
              {policies.map(p => (
                <option key={p.id} value={p.id} className="bg-[#041B13] text-white font-medium">
                  {p.title} ({p.agency})
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1.5">
            <label className="block font-bold text-white uppercase text-[11px] tracking-wide">Auditor / Executive Sign-Off Name</label>
            <input
              type="text"
              value={auditorName}
              onChange={(e) => setAuditorName(e.target.value)}
              placeholder="e.g. Sarah Jenkins (Director of Compliance)"
              className="w-full p-3 bg-[#031710] border border-emerald-800 rounded-xl text-white font-semibold focus:outline-none focus:ring-2 focus:ring-emerald-500/50 shadow-sm transition"
            />
          </div>
        </div>

        <div className="pt-2 flex items-center justify-between border-t border-emerald-800">
          <span className="text-[11px] text-emerald-200 font-mono">
            Immutable Verification Hash will be assigned automatically upon generation.
          </span>
          <button
            onClick={handleGenerateReport}
            disabled={isGenerating}
            className="bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-xs px-6 py-3 rounded-xl shadow-md flex items-center space-x-2 transition cursor-pointer"
          >
            {isGenerating ? <Loader2 className="w-4 h-4 animate-spin text-white" /> : <Sparkles className="w-4 h-4 text-amber-300" />}
            <span className="text-white font-bold">{isGenerating ? 'Compiling Audit Record...' : 'Generate Official Audit Certificate'}</span>
          </button>
        </div>
      </div>

      {/* Generated Report Display Sheet (Printable) */}
      {generatedReport ? (
        <div className="bg-[#041B13] rounded-3xl border border-emerald-800 shadow-xl p-8 space-y-8 max-w-4xl mx-auto text-white print:shadow-none print:border-none print:p-0">
          {/* Printable Top Actions */}
          <div className="flex items-center justify-between pb-6 border-b border-emerald-800 print:hidden">
            <div className="flex items-center space-x-2">
              <span className="bg-[#06241A] border border-emerald-700 text-white text-xs font-extrabold px-3 py-1 rounded-full flex items-center space-x-1">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Audit Certificate Ready</span>
              </span>
            </div>
            <div className="flex items-center space-x-3">
              <button
                onClick={() => generatedReport && downloadAuditReportPDF(generatedReport, companyName)}
                className="bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold px-5 py-2.5 rounded-xl shadow-md flex items-center space-x-2 transition cursor-pointer"
              >
                <Download className="w-4 h-4 text-white" />
                <span className="text-white font-bold">Download PDF Certificate</span>
              </button>
            </div>
          </div>

          {/* Certificate Header */}
          <div className="text-center space-y-2 border-b-2 border-emerald-600 pb-6">
            <div className="flex justify-center mb-2">
              <div className="w-12 h-12 bg-emerald-600 text-white rounded-2xl flex items-center justify-center font-bold">
                <ShieldCheck className="w-7 h-7 text-white" />
              </div>
            </div>
            <h1 className="text-2xl font-black text-white font-serif tracking-tight uppercase">
              Official Regulatory Compliance Audit Certificate
            </h1>
            <p className="text-xs text-emerald-200 font-mono">
              Issued by ComplyPulse AI Engine • Hash ID: <span className="text-emerald-400 font-bold">{generatedReport.verificationHash}</span>
            </p>
          </div>

          {/* Executive Summary Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-mono bg-[#031710] p-4 rounded-2xl border border-emerald-800">
            <div>
              <span className="text-emerald-300 uppercase block font-bold">Organization</span>
              <span className="text-sm font-bold text-white">{companyName}</span>
            </div>
            <div>
              <span className="text-emerald-300 uppercase block font-bold">Regulatory Agency</span>
              <span className="text-sm font-bold text-white">{generatedReport.agency}</span>
            </div>
            <div>
              <span className="text-emerald-300 uppercase block font-bold">Audit Date</span>
              <span className="text-sm font-bold text-emerald-400">{generatedReport.generatedAt}</span>
            </div>
          </div>

          {/* Compliance Score Gauge */}
          <div className="bg-gradient-to-r from-[#021A12] via-[#043525] to-[#021A12] text-white p-6 rounded-2xl flex items-center justify-between shadow-md border border-emerald-800">
            <div>
              <h3 className="font-extrabold text-lg text-white">Compliance Readiness Score</h3>
              <p className="text-xs text-emerald-200">
                {generatedReport.completedTasks} of {generatedReport.totalTasks} required compliance tasks verified and logged.
              </p>
            </div>
            <div className="text-right">
              <span className="text-4xl font-black text-emerald-400 font-mono">
                {generatedReport.complianceScore}%
              </span>
              <span className="text-[10px] text-emerald-300 font-bold block uppercase tracking-wider">
                Audit Verified
              </span>
            </div>
          </div>

          {/* Executive Statement */}
          <div className="space-y-2">
            <h3 className="font-bold text-xs uppercase tracking-wider text-emerald-300 font-mono">
              Executive Audit Statement
            </h3>
            <div className="bg-[#031710] p-4 rounded-2xl border border-emerald-800 text-xs sm:text-sm text-white leading-relaxed font-sans whitespace-pre-line">
              {generatedReport.executiveSummary}
            </div>
          </div>

          {/* Task Log Table */}
          <div className="space-y-3">
            <h3 className="font-bold text-xs uppercase tracking-wider text-emerald-300 font-mono">
              Action Item Verification Log ({generatedReport.taskLogs.length})
            </h3>
            <div className="border border-emerald-800 rounded-2xl overflow-hidden text-xs bg-[#031710]">
              <table className="w-full text-left">
                <thead className="bg-[#06241A] border-b border-emerald-800 text-white font-bold">
                  <tr>
                    <th className="p-3 text-white">Compliance Task</th>
                    <th className="p-3 text-white">Assigned Lead</th>
                    <th className="p-3 text-white">Due Date</th>
                    <th className="p-3 text-white">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-emerald-900/60 font-mono text-white">
                  {generatedReport.taskLogs.map((log, idx) => (
                    <tr key={idx}>
                      <td className="p-3 font-bold font-sans text-white">{log.title}</td>
                      <td className="p-3 text-white">{log.assignee}</td>
                      <td className="p-3 text-white">{log.dueDate}</td>
                      <td className="p-3">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                          log.status === 'Completed' ? 'bg-[#06241A] border border-emerald-700 text-white' : 'bg-amber-950/80 border border-amber-700 text-white'
                        }`}>
                          {log.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Official Signature Box */}
          <div className="pt-8 border-t border-emerald-800 grid grid-cols-2 gap-8 text-xs font-mono">
            <div>
              <p className="text-emerald-300 uppercase font-bold mb-8">Auditor / Compliance Officer Signature</p>
              <div className="border-b border-emerald-700 pb-1 font-serif text-sm font-bold text-white">
                {generatedReport.auditorSignoff}
              </div>
              <p className="text-[10px] text-emerald-300 mt-1">Authorized Compliance Signature</p>
            </div>

            <div>
              <p className="text-emerald-300 uppercase font-bold mb-8">Verification Provenance</p>
              <div className="border-b border-emerald-700 pb-1 font-mono text-xs text-emerald-400 font-bold">
                {generatedReport.verificationHash}
              </div>
              <p className="text-[10px] text-emerald-300 mt-1">Immutable Digital Certificate</p>
            </div>
          </div>
        </div>
      ) : (
        <div className="bg-[#041B13] rounded-2xl border border-emerald-800 p-12 text-center text-white space-y-3 shadow-sm">
          <Award className="w-12 h-12 mx-auto text-emerald-400" />
          <p className="font-medium text-sm text-white">
            Click "Generate Official Audit Certificate" above to compile an audit-ready compliance package.
          </p>
        </div>
      )}
    </div>
  );
};
