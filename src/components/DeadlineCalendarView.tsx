import React, { useState } from 'react';
import { PolicyNotice } from '../types';
import { Calendar, Clock, Bell, Download, ExternalLink, AlertTriangle, CheckCircle2, Sparkles, Send } from 'lucide-react';
import { downloadPolicyNoticeDocument, downloadIcsCalendar } from '../utils/downloadHelper';

interface DeadlineCalendarViewProps {
  policies: PolicyNotice[];
  onTriggerSimulatedReminder: (title: string, assignee: string) => void;
  demoMode: boolean;
}

export const DeadlineCalendarView: React.FC<DeadlineCalendarViewProps> = ({
  policies,
  onTriggerSimulatedReminder,
  demoMode
}) => {
  const [notify30Days, setNotify30Days] = useState(true);
  const [notify7Days, setNotify7Days] = useState(true);
  const [notifyEmail, setNotifyEmail] = useState(true);

  // Sort policies by effective date
  const sortedPolicies = [...policies].sort((a, b) =>
    new Date(a.effectiveDate).getTime() - new Date(b.effectiveDate).getTime()
  );

  const getDaysLeftNumber = (effectiveDate: string) => {
    const eff = new Date(effectiveDate).getTime();
    const now = new Date().getTime();
    return Math.ceil((eff - now) / (1000 * 3600 * 24));
  };

  const handleExportIcs = (policy: PolicyNotice) => {
    downloadIcsCalendar(policy);
  };

  const handleGoogleCalendar = (policy: PolicyNotice) => {
    const title = encodeURIComponent(`[COMPLIANCE DEADLINE] ${policy.title}`);
    const details = encodeURIComponent(`Mandatory enforcement date for ${policy.agency}. Summary: ${policy.summary}`);
    const dateFormatted = policy.effectiveDate.replace(/-/g, '');
    const url = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&details=${details}&dates=${dateFormatted}/${dateFormatted}`;
    window.open(url, '_blank');
  };

  return (
    <div className="space-y-6">
      {/* Demo Walkthrough Banner */}
      {demoMode && (
        <div className="bg-gradient-to-r from-amber-500/10 via-indigo-500/10 to-blue-500/10 border border-amber-200 rounded-2xl p-4 flex items-start space-x-3 text-slate-800">
          <div className="p-2 bg-amber-600 text-white rounded-xl shadow">
            <Clock className="w-5 h-5" />
          </div>
          <div className="flex-1 text-xs sm:text-sm">
            <p className="font-bold text-amber-900">
              Compliance Workflow Step 3: Regulatory Deadlines & Automated Reminders
            </p>
            <p className="text-slate-600 mt-0.5">
              Never miss a legal enforcement date. Synchronize deadlines directly to Google Calendar or Outlook .ics files, and test automated reminder notifications.
            </p>
          </div>
        </div>
      )}

      {/* Deadline Countdown Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {sortedPolicies.map(policy => {
          const daysLeft = getDaysLeftNumber(policy.effectiveDate);
          const isUrgent = daysLeft > 0 && daysLeft <= 45;
          const isPassed = daysLeft <= 0;

          return (
            <div
              key={policy.id}
              className={`bg-white rounded-2xl border p-5 space-y-4 shadow-sm hover:shadow-md transition relative ${
                isUrgent ? 'border-amber-300 ring-2 ring-amber-400/20' : 'border-slate-200'
              }`}
            >
              {/* Category & Status */}
              <div className="flex items-center justify-between gap-2 overflow-hidden">
                <span className="bg-indigo-50 text-indigo-700 text-xs font-bold px-2.5 py-0.5 rounded-md flex-shrink-0">
                  {policy.category}
                </span>
                <span className="bg-slate-100 text-slate-700 text-xs font-semibold px-2 py-0.5 rounded truncate max-w-[180px]" title={policy.agency}>
                  {policy.agency}
                </span>
              </div>

              {/* Title */}
              <h3 className="font-extrabold text-base text-slate-900 leading-snug line-clamp-2">
                {policy.title}
              </h3>

              {/* Days Countdown Gauge */}
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 flex items-center justify-between">
                <div>
                  <span className="text-[11px] font-bold text-slate-500 uppercase block">Enforcement Date</span>
                  <span className="text-sm font-extrabold text-slate-900">{policy.effectiveDate}</span>
                </div>

                <div className="text-right">
                  {isPassed ? (
                    <span className="bg-emerald-100 text-emerald-800 font-extrabold text-xs px-3 py-1 rounded-full flex items-center space-x-1">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                      <span>In Effect</span>
                    </span>
                  ) : (
                    <div className="space-y-0.5">
                      <span className={`text-2xl font-black ${isUrgent ? 'text-amber-600' : 'text-indigo-600'}`}>
                        {daysLeft}
                      </span>
                      <span className="text-[10px] text-slate-500 font-bold block uppercase">Days Left</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Summary */}
              <p className="text-xs text-slate-600 line-clamp-2">
                {policy.plainLanguageOverview}
              </p>

              {/* Action Buttons */}
              <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2 text-xs">
                <button
                  onClick={() => onTriggerSimulatedReminder(policy.title, 'Sarah Jenkins (HR Director)')}
                  className="bg-[#06241A] hover:bg-emerald-950 text-white font-bold px-2.5 py-1.5 rounded-lg border border-emerald-600 flex items-center space-x-1 transition cursor-pointer shadow-sm"
                >
                  <Bell className="w-3.5 h-3.5 text-emerald-400" />
                  <span className="text-white">Test Alert</span>
                </button>

                <div className="flex items-center space-x-1">
                  <button
                    onClick={() => downloadPolicyNoticeDocument(policy)}
                    className="p-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg font-semibold transition cursor-pointer"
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

      {/* Automated Reminder Settings & Schedule Simulator */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4 shadow-sm">
        <div className="flex items-center space-x-3 text-slate-900">
          <div className="p-2 bg-indigo-100 text-indigo-700 rounded-xl">
            <Bell className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-extrabold text-base">Automated Deadline Reminder Dispatcher</h3>
            <p className="text-xs text-slate-500">Configure trigger conditions for automated team alerts prior to legal enforcement</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 text-xs">
          <label className="flex items-center space-x-2 bg-slate-50 dark:bg-slate-800 p-3 rounded-xl border border-slate-200 dark:border-slate-700 cursor-pointer">
            <input
              type="checkbox"
              checked={notify30Days}
              onChange={(e) => setNotify30Days(e.target.checked)}
              className="rounded text-indigo-600 w-4 h-4 cursor-pointer"
            />
            <span className="font-bold text-slate-800 dark:text-slate-200">30 Days Before Enforcement</span>
          </label>

          <label className="flex items-center space-x-2 bg-slate-50 dark:bg-slate-800 p-3 rounded-xl border border-slate-200 dark:border-slate-700 cursor-pointer">
            <input
              type="checkbox"
              checked={notify7Days}
              onChange={(e) => setNotify7Days(e.target.checked)}
              className="rounded text-indigo-600 w-4 h-4 cursor-pointer"
            />
            <span className="font-bold text-slate-800 dark:text-slate-200">7 Days Before Enforcement</span>
          </label>

          <label className="flex items-center space-x-2 bg-slate-50 dark:bg-slate-800 p-3 rounded-xl border border-slate-200 dark:border-slate-700 cursor-pointer">
            <input
              type="checkbox"
              checked={notifyEmail}
              onChange={(e) => setNotifyEmail(e.target.checked)}
              className="rounded text-indigo-600 w-4 h-4 cursor-pointer"
            />
            <span className="font-bold text-slate-800 dark:text-slate-200">Email & SMS Multi-Channel Alerts</span>
          </label>
        </div>
      </div>
    </div>
  );
};
