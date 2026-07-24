import React, { useState, useEffect } from 'react';
import { Search, Command, ArrowRight, FileText, CheckSquare, FolderCheck, X, Sparkles, AlertTriangle, Layers } from 'lucide-react';
import { PolicyNotice, ComplianceTask, DocumentVaultItem } from '../types';

interface CommandPaletteModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (tab: string) => void;
  policies: PolicyNotice[];
  tasks: ComplianceTask[];
  vaultDocs: DocumentVaultItem[];
}

export const CommandPaletteModal: React.FC<CommandPaletteModalProps> = ({
  isOpen,
  onClose,
  onNavigate,
  policies,
  tasks,
  vaultDocs,
}) => {
  const [query, setQuery] = useState('');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        if (isOpen) onClose();
        else {
          // Open handled by parent or state toggle
        }
      }
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const quickNav = [
    { label: 'Executive Dashboard', tab: 'dashboard', icon: Layers, category: 'View' },
    { label: 'AI Policy Analyzer', tab: 'analyzer', icon: FileText, category: 'AI' },
    { label: 'Risk & Penalty Estimator', tab: 'penalty-estimator', icon: AlertTriangle, category: 'AI' },
    { label: 'Task Workflow Board', tab: 'checklist', icon: CheckSquare, category: 'Ops' },
    { label: 'Document Vault', tab: 'vault', icon: FolderCheck, category: 'Monitoring' },
  ];

  const filteredPolicies = policies.filter(p => p.title.toLowerCase().includes(query.toLowerCase()));
  const filteredTasks = tasks.filter(t => t.title.toLowerCase().includes(query.toLowerCase()));
  const filteredDocs = vaultDocs.filter(d => d.title.toLowerCase().includes(query.toLowerCase()));

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-start justify-center pt-20 px-4 font-sans animate-in fade-in duration-200">
      <div className="bg-[#041B13] border border-emerald-800 rounded-3xl max-w-2xl w-full shadow-2xl overflow-hidden text-white flex flex-col max-h-[80vh]">
        {/* Search Header */}
        <div className="p-4 border-b border-emerald-800/80 flex items-center space-x-3 bg-[#031710]">
          <Search className="w-5 h-5 text-emerald-400 flex-shrink-0" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search regulations, tasks, vault documents..."
            className="flex-1 bg-transparent border-none outline-none text-sm text-white placeholder-emerald-300/70 font-medium"
            autoFocus
          />
          <button onClick={onClose} className="p-1 rounded-lg hover:bg-emerald-900/50 text-white cursor-pointer">
            <X className="w-4 h-4 text-white" />
          </button>
        </div>

        {/* Results Body */}
        <div className="p-4 overflow-y-auto space-y-4 text-xs">
          {/* Quick Navigation */}
          {!query && (
            <div className="space-y-2">
              <p className="text-[10px] font-bold uppercase tracking-wider text-emerald-300">Quick Navigation</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {quickNav.map(item => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.tab}
                      onClick={() => {
                        onNavigate(item.tab);
                        onClose();
                      }}
                      className="p-3 rounded-2xl border border-emerald-800/80 bg-[#06241A] hover:bg-emerald-900/60 hover:border-emerald-500 transition flex items-center justify-between text-left cursor-pointer group"
                    >
                      <div className="flex items-center space-x-2.5">
                        <Icon className="w-4 h-4 text-emerald-400 group-hover:scale-110 transition" />
                        <span className="font-bold text-white">{item.label}</span>
                      </div>
                      <ArrowRight className="w-3.5 h-3.5 text-white opacity-0 group-hover:opacity-100 transition" />
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Policy Results */}
          {filteredPolicies.length > 0 && (
            <div className="space-y-2">
              <p className="text-[10px] font-bold uppercase tracking-wider text-emerald-300">Policy Notices ({filteredPolicies.length})</p>
              {filteredPolicies.map(p => (
                <div
                  key={p.id}
                  onClick={() => { onNavigate('analyzer'); onClose(); }}
                  className="p-3 rounded-2xl border border-emerald-800 bg-[#06241A] hover:border-emerald-500 transition cursor-pointer flex items-center justify-between"
                >
                  <div className="flex items-center space-x-3">
                    <FileText className="w-4 h-4 text-emerald-400" />
                    <div>
                      <p className="font-bold text-white">{p.title}</p>
                      <p className="text-[10px] text-emerald-200">{p.agency} • {p.category}</p>
                    </div>
                  </div>
                  <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-white font-mono text-[9px] font-bold border border-emerald-500/30">
                    {p.riskLevel}
                  </span>
                </div>
              ))}
            </div>
          )}

          {/* Tasks Results */}
          {filteredTasks.length > 0 && (
            <div className="space-y-2">
              <p className="text-[10px] font-bold uppercase tracking-wider text-emerald-300">Compliance Tasks ({filteredTasks.length})</p>
              {filteredTasks.map(t => (
                <div
                  key={t.id}
                  onClick={() => { onNavigate('checklist'); onClose(); }}
                  className="p-3 rounded-2xl border border-emerald-800 bg-[#06241A] hover:border-emerald-500 transition cursor-pointer flex items-center justify-between"
                >
                  <div className="flex items-center space-x-3">
                    <CheckSquare className="w-4 h-4 text-emerald-400" />
                    <div>
                      <p className="font-bold text-white">{t.title}</p>
                      <p className="text-[10px] text-emerald-200">Due: {t.dueDate} • Assignee: {t.assigneeName}</p>
                    </div>
                  </div>
                  <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-white font-mono text-[9px] font-bold">
                    {t.status}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-3 border-t border-emerald-800/80 bg-[#031710] flex items-center justify-between text-[10px] text-white font-mono">
          <span>Navigation: Use arrow keys or click</span>
          <kbd className="px-1.5 py-0.5 rounded bg-emerald-950 border border-emerald-700 text-white">ESC to exit</kbd>
        </div>
      </div>
    </div>
  );
};
