import React from 'react';
import { PolicyNotice } from '../types';
import { Calendar, Clock, Download, ExternalLink, Bell, CheckCircle2 } from 'lucide-react';
import { downloadPolicyNoticeDocument, downloadIcsCalendar } from '../utils/downloadHelper';

interface ComplianceCalendarViewProps {
  policies: PolicyNotice[];
  onTriggerReminder: (title: string) => void;
}

export const ComplianceCalendarView: React.FC<ComplianceCalendarViewProps> = ({ policies, onTriggerReminder }) => {
  const sorted = [...policies].sort((a, b) => new Date(a.effectiveDate).getTime() - new Date(b.effectiveDate).getTime());

  const getDaysLeft = (dateStr: string) => {
    const eff = new Date(dateStr).getTime();
    const now = new Date().getTime();
    return Math.ceil((eff - now) / (1000 * 3600 * 24));
  };

  const handleExportIcs = (policy: PolicyNotice) => {
    downloadIcsCalendar(policy);
  };

  const handleGoogleCalendar = (policy: PolicyNotice) => {
    try {
      const title = encodeURIComponent(`[COMPLYAI DEADLINE] ${policy.title}`);
      const details = encodeURIComponent(`Enforcement for ${policy.agency}. ${policy.summary}`);
      const dateFormatted = policy.effectiveDate.replace(/-/g, '');
      const url = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&details=${details}&dates=${dateFormatted}/${dateFormatted}`;
      const win = window.open(url, '_blank');
      if (!win) {
        window.location.href = url;
      }
    } catch (e) {
      console.warn("Could not open Google Calendar window:", e);
    }
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 space-y-2 shadow-sm">
        <div className="flex items-center space-x-3">
          <div className="p-2.5 bg-indigo-600 text-white rounded-2xl shadow">
            <Calendar className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl font-black font-serif text-slate-900 dark:text-white">
              Compliance Deadlines & Regulatory Calendar
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Sync tax filings, license renewals, and labor audits directly to your primary calendar
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {sorted.map(policy => {
          const daysLeft = getDaysLeft(policy.effectiveDate);
          const isUrgent = daysLeft > 0 && daysLeft <= 45;

          return (
            <div
              key={policy.id}
              className={`bg-white dark:bg-slate-900 rounded-2xl border p-5 space-y-4 shadow-sm relative ${
                isUrgent ? 'border-amber-400 ring-2 ring-amber-400/20' : 'border-slate-200 dark:border-slate-800'
              }`}
            >
              <div className="flex items-center justify-between text-xs gap-2 overflow-hidden">
                <span className="bg-indigo-50 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 font-bold px-2 py-0.5 rounded flex-shrink-0">
                  {policy.category}
                </span>
                <span className="text-slate-500 font-mono truncate max-w-[180px]" title={policy.agency}>{policy.agency}</span>
              </div>

              <h3 className="font-extrabold text-sm text-slate-900 dark:text-white line-clamp-2">
                {policy.title}
              </h3>

              <div className="bg-slate-50 dark:bg-slate-800 p-4 rounded-xl flex items-center justify-between">
                <div>
                  <span className="text-[10px] font-bold text-slate-400 uppercase block">Enforcement Date</span>
                  <span className="text-sm font-extrabold text-slate-900 dark:text-white font-mono">{policy.effectiveDate}</span>
                </div>
                <div className="text-right">
                  <span className={`text-2xl font-black font-mono ${isUrgent ? 'text-amber-600' : 'text-indigo-600 dark:text-indigo-400'}`}>
                    {daysLeft > 0 ? daysLeft : 0}
                  </span>
                  <span className="text-[10px] font-bold text-slate-400 block uppercase">Days Left</span>
                </div>
              </div>

              <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-2 text-xs">
                <button
                  onClick={() => onTriggerReminder(policy.title)}
                  className="bg-amber-50 hover:bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300 font-bold px-2.5 py-1.5 rounded-lg border border-amber-200 dark:border-amber-800 flex items-center space-x-1 transition cursor-pointer"
                >
                  <Bell className="w-3.5 h-3.5" />
                  <span>Test Alert</span>
                </button>

                <div className="flex items-center space-x-1">
                  <button
                    onClick={() => downloadPolicyNoticeDocument(policy)}
                    className="p-1.5 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-lg transition cursor-pointer"
                    title="Download Policy Summary Document"
                  >
                    <Download className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleGoogleCalendar(policy)}
                    className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold px-3 py-1.5 rounded-lg flex items-center space-x-1 transition cursor-pointer"
                  >
                    <Calendar className="w-3.5 h-3.5" />
                    <span>Google Cal</span>
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
