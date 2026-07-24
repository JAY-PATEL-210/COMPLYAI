import React, { useState } from 'react';
import { GovUpdate, BusinessCategory } from '../types';
import { Radio, Search, Filter, Sparkles, ExternalLink, ArrowRight } from 'lucide-react';

interface GovUpdatesFeedProps {
  updates: GovUpdate[];
  onAnalyzeUpdate: (title: string, summary: string) => void;
}

export const GovUpdatesFeed: React.FC<GovUpdatesFeedProps> = ({ updates, onAnalyzeUpdate }) => {
  const [selectedDept, setSelectedDept] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filtered = updates.filter(u => {
    const matchesDept = selectedDept === 'All' || u.department === selectedDept;
    const matchesSearch = u.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          u.summary.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesDept && matchesSearch;
  });

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      {/* Header */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 space-y-4 shadow-sm">
        <div className="flex items-center space-x-3">
          <div className="p-2.5 bg-indigo-600 text-white rounded-2xl shadow">
            <Radio className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <h2 className="text-xl font-black font-serif text-slate-900 dark:text-white">
              Government Circulars & Regulatory Feed
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Live monitoring of official gazette notifications, tax circulars, and labor mandates
            </p>
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 absolute left-3 top-3 text-slate-500 dark:text-slate-300" />
            <input
              type="text"
              placeholder="Search circulars..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 p-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-600 rounded-xl text-slate-900 dark:text-white font-semibold placeholder:text-slate-500 dark:placeholder:text-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div className="flex items-center space-x-2 w-full sm:w-auto">
            <span className="text-slate-800 dark:text-slate-100 font-extrabold">Department:</span>
            <select
              value={selectedDept}
              onChange={(e) => setSelectedDept(e.target.value)}
              className="bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-600 text-slate-900 dark:text-white p-2.5 rounded-xl text-xs font-bold cursor-pointer focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <option value="All" className="bg-white dark:bg-slate-900 text-slate-900 dark:text-white font-medium">All Departments</option>
              <option value="Tax & Accounting" className="bg-white dark:bg-slate-900 text-slate-900 dark:text-white font-medium">Tax & Accounting</option>
              <option value="HR & Labor" className="bg-white dark:bg-slate-900 text-slate-900 dark:text-white font-medium">HR & Labor</option>
              <option value="OSHA & Workplace Safety" className="bg-white dark:bg-slate-900 text-slate-900 dark:text-white font-medium">OSHA & Safety</option>
              <option value="Licensing & Permits" className="bg-white dark:bg-slate-900 text-slate-900 dark:text-white font-medium">Licensing</option>
            </select>
          </div>
        </div>
      </div>

      {/* Circular Cards Feed */}
      <div className="space-y-4">
        {filtered.map(item => (
          <div
            key={item.id}
            className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-3 shadow-sm hover:shadow-md transition"
          >
            <div className="flex flex-wrap items-center justify-between text-xs gap-2 overflow-hidden">
              <div className="flex items-center space-x-2 min-w-0">
                <span className="bg-indigo-50 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 font-bold px-2 py-0.5 rounded flex-shrink-0">
                  {item.department}
                </span>
                <span className="text-slate-600 dark:text-slate-300 font-medium truncate max-w-[200px]" title={item.agency}>{item.agency}</span>
              </div>
              <span className="text-slate-500 dark:text-slate-300 font-mono font-semibold flex-shrink-0">{item.date}</span>
            </div>

            <h3 className="font-extrabold text-base text-slate-900 dark:text-white leading-snug">
              {item.title}
            </h3>

            <p className="text-xs text-slate-700 dark:text-slate-200 leading-relaxed font-normal">
              {item.summary}
            </p>

            <div className="pt-2 flex items-center justify-between text-xs border-t border-slate-100 dark:border-slate-800">
              <span className={`font-bold px-2.5 py-0.5 rounded border ${
                item.riskLevel === 'High' ? 'bg-[#1F1604] border-amber-600 text-white' : 'bg-[#06241A] border-emerald-600 text-white'
              }`}>
                {item.riskLevel} Risk
              </span>

              <button
                onClick={() => onAnalyzeUpdate(item.title, item.summary)}
                className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-3 py-1.5 rounded-xl flex items-center space-x-1.5 transition cursor-pointer shadow-md"
              >
                <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                <span className="text-white">Analyze with AI</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
