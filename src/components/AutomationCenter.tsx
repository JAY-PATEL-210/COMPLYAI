import React, { useState } from 'react';
import { 
  Zap, Upload, FileText, CheckSquare, Users, Mail, RefreshCw, 
  Award, Play, CheckCircle2, ArrowDown, Sparkles, ShieldCheck
} from 'lucide-react';

interface AutomationCenterProps {
  onRunFullWorkflow: () => void;
}

export const AutomationCenter: React.FC<AutomationCenterProps> = ({ onRunFullWorkflow }) => {
  const [currentActiveStep, setCurrentActiveStep] = useState<number>(-1);
  const [isExecuting, setIsExecuting] = useState<boolean>(false);

  const pipelineSteps = [
    { id: 0, label: 'Upload Regulation', desc: 'Ingests circular PDF or manual government portal URL', icon: Upload },
    { id: 1, label: 'AI Reads Document', desc: 'Gemini 3.6 extracts legalese text & effective dates', icon: FileText },
    { id: 2, label: 'Summarizes', desc: 'Translates policy into plain English bullet points', icon: Sparkles },
    { id: 3, label: 'Creates Checklist', desc: 'Generates specific operational action items', icon: CheckSquare },
    { id: 4, label: 'Assigns Employees', desc: 'Routes tasks to CFO, Legal Lead, & IT Officers', icon: Users },
    { id: 5, label: 'Sends Email & WhatsApp Reminder', desc: 'Dispatches automated deadline alerts', icon: Mail },
    { id: 6, label: 'Updates Executive Dashboard', desc: 'Recalculates 94/100 Compliance Score', icon: RefreshCw },
    { id: 7, label: 'Generates Audit Report', desc: 'Creates immutable PDF audit signoff package', icon: Award },
  ];

  const handleSimulatePipeline = () => {
    setIsExecuting(true);
    setCurrentActiveStep(0);

    let step = 0;
    const interval = setInterval(() => {
      step += 1;
      if (step < pipelineSteps.length) {
        setCurrentActiveStep(step);
      } else {
        clearInterval(interval);
        setIsExecuting(false);
        onRunFullWorkflow();
      }
    }, 900);
  };

  return (
    <div className="space-y-8 max-w-5xl mx-auto font-sans">
      {/* Banner */}
      <div className="p-6 rounded-3xl bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white border border-indigo-900/50 shadow-2xl flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center space-x-2">
            <Zap className="w-6 h-6 text-amber-400 animate-bounce" />
            <h2 className="text-2xl font-black">Autonomous Automation Engine</h2>
          </div>
          <p className="text-xs text-indigo-200">
            End-to-end 8-step compliance workflow automation pipeline.
          </p>
        </div>

        <button
          onClick={handleSimulatePipeline}
          disabled={isExecuting}
          className="px-6 py-3.5 rounded-2xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-extrabold text-xs shadow-xl shadow-indigo-600/30 transition flex items-center space-x-2 cursor-pointer disabled:opacity-50"
        >
          {isExecuting ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Play className="w-4 h-4 fill-white" />}
          <span>{isExecuting ? 'Executing Pipeline...' : 'Run Full Workflow Test'}</span>
        </button>
      </div>

      {/* Visual Pipeline Stepper Cards */}
      <div className="space-y-3">
        {pipelineSteps.map((s, idx) => {
          const Icon = s.icon;
          const isDone = currentActiveStep > idx;
          const isCurrent = currentActiveStep === idx;
          return (
            <React.Fragment key={s.id}>
              <div className={`p-4 rounded-2xl border transition-all duration-300 flex items-center justify-between ${
                isCurrent 
                  ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white border-indigo-400 shadow-xl scale-[1.02]'
                  : isDone
                    ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-900 dark:text-emerald-300'
                    : 'glass-card text-slate-700 dark:text-slate-300'
              }`}>
                <div className="flex items-center space-x-4">
                  <div className={`p-3 rounded-xl ${
                    isCurrent ? 'bg-white/20 text-white' : isDone ? 'bg-emerald-500 text-white' : 'bg-indigo-500/10 text-indigo-500'
                  }`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold flex items-center space-x-2">
                      <span>Step {idx + 1}: {s.label}</span>
                      {isDone && <CheckCircle2 className="w-4 h-4 text-emerald-500" />}
                    </h4>
                    <p className={`text-xs ${isCurrent ? 'text-indigo-100' : 'text-slate-400'}`}>{s.desc}</p>
                  </div>
                </div>

                <span className={`px-3 py-1 rounded-full text-[10px] font-mono font-bold ${
                  isCurrent ? 'bg-white/20 text-white animate-pulse' : isDone ? 'bg-emerald-500/20 text-emerald-600' : 'bg-slate-200 dark:bg-slate-800 text-slate-400'
                }`}>
                  {isCurrent ? 'EXECUTING...' : isDone ? 'COMPLETED' : 'IDLE'}
                </span>
              </div>

              {idx < pipelineSteps.length - 1 && (
                <div className="flex justify-center my-1">
                  <ArrowDown className="w-4 h-4 text-indigo-400 opacity-60" />
                </div>
              )}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
};
