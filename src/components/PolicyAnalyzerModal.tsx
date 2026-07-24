import React, { useState } from 'react';
import { X, Sparkles, Upload, FileText, CheckCircle2, AlertCircle, Loader2, ArrowRight } from 'lucide-react';
import { PolicyNotice } from '../types';

interface PolicyAnalyzerModalProps {
  isOpen: boolean;
  onClose: () => void;
  onPolicyAnalyzed: (policy: PolicyNotice) => void;
}

export const PolicyAnalyzerModal: React.FC<PolicyAnalyzerModalProps> = ({
  isOpen,
  onClose,
  onPolicyAnalyzed
}) => {
  const [documentTitle, setDocumentTitle] = useState('');
  const [agencyName, setAgencyName] = useState('');
  const [category, setCategory] = useState('HR & Labor');
  const [rawText, setRawText] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisStep, setAnalysisStep] = useState<string>('');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  if (!isOpen) return null;

  const handlePresetSample = (sampleType: 'dol' | 'irs' | 'ftc' | 'osha') => {
    setErrorMessage(null);
    if (sampleType === 'dol') {
      setDocumentTitle('DOL Final Rule: FLSA Overtime Exemption Salary Threshold Update');
      setAgencyName('U.S. Department of Labor');
      setCategory('HR & Labor');
      setRawText(`DEPARTMENT OF LABOR - Wage and Hour Division (29 CFR Part 541)
SUMMARY: The Department of Labor is updating regulations regarding exemptions for executive, administrative, and professional employees.
EFFECTIVE DATE: September 1, 2026.
DETAILS: The standard salary level threshold increases from $684/week ($35,568/year) to $1,128/week ($58,656/year). Employees earning below $58,656 annually must be reclassified as non-exempt hourly workers entitled to 1.5x overtime pay or given a salary increase. Highly compensated employee threshold increases to $151,164.`);
    } else if (sampleType === 'irs') {
      setDocumentTitle('IRS Electronic Filing Requirement for Information Returns');
      setAgencyName('Internal Revenue Service');
      setCategory('Tax & Accounting');
      setRawText(`DEPARTMENT OF THE TREASURY - Internal Revenue Service (26 CFR Part 301)
Electronic-Filing Requirement for Specified Returns and Other Documents
DATES: Effective October 1, 2026.
DETAILS: Small businesses filing 5 or more returns in aggregate (W-2, 1099-NEC, 941) must e-file through IRS MeF portal. Paper returns will be rejected with failure-to-file penalties up to $310 per return.`);
    } else if (sampleType === 'ftc') {
      setDocumentTitle('FTC Safeguards Rule Amendment: 30-Day Incident Notification');
      setAgencyName('Federal Trade Commission');
      setCategory('Data Privacy & Security');
      setRawText(`FEDERAL TRADE COMMISSION (16 CFR Part 314)
Standards for Safeguarding Customer Information
DATES: Effective August 1, 2026.
DETAILS: Small businesses holding consumer financial data must report unauthorized access or data breaches involving 500+ records to the FTC portal within 30 days of discovery. Requires written Information Security Program.`);
    } else if (sampleType === 'osha') {
      setDocumentTitle('OSHA Heat Illness Prevention in Indoor/Outdoor Workplaces');
      setAgencyName('OSHA');
      setCategory('OSHA & Workplace Safety');
      setRawText(`OSHA Safety Standard (29 CFR 1910.148)
DATES: Effective July 1, 2026.
DETAILS: Mandates cool drinking water (1 quart/hr per worker), shaded rest breaks, and supervisor heat stress training when heat index reaches 80°F. Mandatory paid 15-min rest break every 2 hours at 90°F+.`);
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setDocumentTitle(file.name.replace(/\.[^/.]+$/, ""));
      const reader = new FileReader();
      reader.onload = (event) => {
        const text = event.target?.result as string;
        setRawText(text || '');
      };
      reader.readAsText(file);
    }
  };

  const handleAnalyze = async () => {
    if (!rawText.trim()) {
      setErrorMessage('Please enter or upload government notice text before running AI analysis.');
      return;
    }

    setIsAnalyzing(true);
    setErrorMessage(null);
    setAnalysisStep('Initiating legal document analysis engine...');

    try {
      setTimeout(() => setAnalysisStep('Parsing legal jargon & regulatory delta...'), 800);
      setTimeout(() => setAnalysisStep('Evaluating business impact across HR, Tax & Operations...'), 1600);
      setTimeout(() => setAnalysisStep('Extracting team compliance tasks & audit steps...'), 2400);

      const res = await fetch('/api/analyze-policy', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          rawText,
          documentTitle,
          agencyName,
          category,
        }),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Failed to analyze policy document.');
      }

      const result = data.result;

      // Construct full policy notice object with fallback tasks
      const newPolicy: PolicyNotice = {
        id: 'pol-' + Date.now(),
        title: result.title || documentTitle || 'New Regulatory Policy Notice',
        agency: result.agency || agencyName || 'Government Regulator',
        jurisdiction: (result.jurisdiction as any) || 'Federal',
        category: (result.category as any) || category || 'HR & Labor',
        publishedDate: result.publishedDate || new Date().toISOString().split('T')[0],
        effectiveDate: result.effectiveDate || new Date(Date.now() + 60 * 24 * 3600 * 1000).toISOString().split('T')[0],
        status: 'Action Needed',
        riskLevel: (result.riskLevel as any) || 'High',
        summary: result.summary || 'AI parsed government regulatory update.',
        plainLanguageOverview: result.plainLanguageOverview || 'The government update requires operational changes.',
        whatChangedText: result.whatChangedText || 'Key rules updated.',
        potentialFines: result.potentialFines || 'Fines apply for non-compliance.',
        rawDocumentText: rawText,
        impactByDept: result.impactByDept || [],
        requiredActions: result.requiredActions || [],
        tasks: (result.tasks || []).map((t: any, idx: number) => ({
          id: `task-${Date.now()}-${idx}`,
          policyId: `pol-${Date.now()}`,
          policyTitle: result.title || documentTitle || 'New Regulatory Notice',
          title: t.title || 'Execute Compliance Requirement',
          category: (result.category as any) || category || 'HR & Labor',
          description: t.description || 'Action required.',
          assigneeName: t.assigneeName || 'Unassigned',
          assigneeRole: t.assigneeRole || 'Compliance Lead',
          priority: t.priority || 'High',
          status: 'To Do',
          dueDate: t.dueDate || new Date(Date.now() + 30 * 24 * 3600 * 1000).toISOString().split('T')[0],
          estimatedDays: t.estimatedDays || 3,
          verificationStep: t.verificationStep || 'Verify log documentation.'
        }))
      };

      setIsAnalyzing(false);
      onPolicyAnalyzed(newPolicy);
      onClose();
    } catch (err: any) {
      console.error(err);
      setIsAnalyzing(false);
      setErrorMessage(err.message || 'AI document analysis failed. Please verify API key.');
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-3xl w-full border border-slate-200 shadow-2xl overflow-hidden my-8">
        {/* Modal Header */}
        <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 p-6 text-white flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="p-2.5 bg-indigo-500/20 border border-indigo-400/30 rounded-2xl">
              <Sparkles className="w-6 h-6 text-indigo-400" />
            </div>
            <div>
              <h3 className="font-extrabold text-lg font-serif">AI Regulatory Document Analyzer</h3>
              <p className="text-xs text-slate-300">
                Upload government notifications, policy PDFs, or paste legal text
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-white/10 transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Content */}
        <div className="p-6 space-y-6 max-h-[80vh] overflow-y-auto">
          {errorMessage && (
            <div className="bg-rose-50 border border-rose-200 text-rose-800 p-4 rounded-2xl text-xs flex items-center space-x-3">
              <AlertCircle className="w-5 h-5 text-rose-600 flex-shrink-0" />
              <span>{errorMessage}</span>
            </div>
          )}

          {/* Quick Preset Samples Trigger */}
          <div className="bg-indigo-50/60 border border-indigo-200/60 rounded-2xl p-4 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-indigo-900 uppercase tracking-wider">
                ⚡ Sample Circular Presets (1-Click Load)
              </span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
              <button
                type="button"
                onClick={() => handlePresetSample('dol')}
                className="p-2 bg-white hover:bg-indigo-600 hover:text-white border border-indigo-200 rounded-xl font-semibold transition text-left text-slate-800 shadow-sm cursor-pointer"
              >
                DOL Overtime Rule
              </button>
              <button
                type="button"
                onClick={() => handlePresetSample('irs')}
                className="p-2 bg-white hover:bg-indigo-600 hover:text-white border border-indigo-200 rounded-xl font-semibold transition text-left text-slate-800 shadow-sm cursor-pointer"
              >
                IRS E-File Mandate
              </button>
              <button
                type="button"
                onClick={() => handlePresetSample('ftc')}
                className="p-2 bg-white hover:bg-indigo-600 hover:text-white border border-indigo-200 rounded-xl font-semibold transition text-left text-slate-800 shadow-sm cursor-pointer"
              >
                FTC Cyber Breach
              </button>
              <button
                type="button"
                onClick={() => handlePresetSample('osha')}
                className="p-2 bg-white hover:bg-indigo-600 hover:text-white border border-indigo-200 rounded-xl font-semibold transition text-left text-slate-800 shadow-sm cursor-pointer"
              >
                OSHA Heat Stress
              </button>
            </div>
          </div>

          {/* Metadata Form */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Document Title (Optional)</label>
              <input
                type="text"
                value={documentTitle}
                onChange={(e) => setDocumentTitle(e.target.value)}
                placeholder="e.g. FLSA Wage Rule Update 2026"
                className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white font-medium placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Issuing Agency (Optional)</label>
              <input
                type="text"
                value={agencyName}
                onChange={(e) => setAgencyName(e.target.value)}
                placeholder="e.g. Dept of Labor / IRS / FTC"
                className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white font-medium placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Compliance Domain</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white font-bold cursor-pointer focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                <option value="HR & Labor" className="bg-white dark:bg-slate-900 text-slate-900 dark:text-white">HR & Labor</option>
                <option value="Tax & Accounting" className="bg-white dark:bg-slate-900 text-slate-900 dark:text-white">Tax & Accounting</option>
                <option value="Data Privacy & Security" className="bg-white dark:bg-slate-900 text-slate-900 dark:text-white">Data Privacy & Security</option>
                <option value="OSHA & Workplace Safety" className="bg-white dark:bg-slate-900 text-slate-900 dark:text-white">OSHA & Workplace Safety</option>
                <option value="Licensing & Permits" className="bg-white dark:bg-slate-900 text-slate-900 dark:text-white">Licensing & Permits</option>
                <option value="Environmental & Health" className="bg-white dark:bg-slate-900 text-slate-900 dark:text-white">Environmental & Health</option>
              </select>
            </div>
          </div>

          {/* Document Text / Upload Input */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs">
              <label className="font-bold text-slate-800">
                Government Document Text or Policy Notification:
              </label>
              <label className="text-indigo-600 hover:text-indigo-800 font-bold flex items-center space-x-1 cursor-pointer">
                <Upload className="w-3.5 h-3.5" />
                <span>Upload Text/PDF file</span>
                <input type="file" accept=".txt,.doc,.docx" onChange={handleFileUpload} className="hidden" />
              </label>
            </div>
            <textarea
              rows={8}
              value={rawText}
              onChange={(e) => setRawText(e.target.value)}
              placeholder="Paste raw text from government gazette, legal notice, policy document, or press release here..."
              className="w-full p-3 bg-slate-50 border border-slate-200 rounded-2xl text-xs font-mono text-slate-800 focus:bg-white focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          {/* AI Processing Animation */}
          {isAnalyzing && (
            <div className="bg-slate-900 text-white rounded-2xl p-5 space-y-3 shadow-lg">
              <div className="flex items-center space-x-3">
                <Loader2 className="w-6 h-6 text-indigo-400 animate-spin" />
                <div>
                  <h4 className="font-bold text-sm text-indigo-200">Compliance Engine Analyzing Policy...</h4>
                  <p className="text-xs text-slate-300 font-mono mt-0.5">{analysisStep}</p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="bg-slate-50 px-6 py-4 border-t border-slate-200 flex items-center justify-between">
          <button
            onClick={onClose}
            className="px-4 py-2 text-xs font-bold text-slate-600 hover:text-slate-900 cursor-pointer"
          >
            Cancel
          </button>
          <button
            onClick={handleAnalyze}
            disabled={isAnalyzing || !rawText.trim()}
            className="bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white font-bold text-xs px-6 py-2.5 rounded-xl shadow-lg flex items-center space-x-2 transition cursor-pointer"
          >
            <Sparkles className="w-4 h-4 text-indigo-200" />
            <span>{isAnalyzing ? 'Running AI Engine...' : 'Run Gemini AI Analysis'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
