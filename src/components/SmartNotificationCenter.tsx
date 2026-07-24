import React, { useState } from 'react';
import { NotificationItem } from '../types';
import { Bell, CheckCircle2, AlertTriangle, Radio, Mail, MessageSquare, Send } from 'lucide-react';

interface SmartNotificationCenterProps {
  notifications: NotificationItem[];
  onMarkAllRead: () => void;
}

export const SmartNotificationCenter: React.FC<SmartNotificationCenterProps> = ({
  notifications,
  onMarkAllRead,
}) => {
  const [selectedNotification, setSelectedNotification] = useState<NotificationItem | null>(notifications[0] || null);

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      {/* Header */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 space-y-4 shadow-sm">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="p-2.5 bg-indigo-600 text-white rounded-2xl shadow">
              <Bell className="w-6 h-6 animate-bounce" />
            </div>
            <div>
              <h2 className="text-xl font-black font-serif text-slate-900 dark:text-white">
                Smart Notification & Alert Dispatcher
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Multi-channel compliance alerts via Email & WhatsApp
              </p>
            </div>
          </div>

          <button
            onClick={onMarkAllRead}
            className="text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:underline cursor-pointer"
          >
            Mark All as Read
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* List */}
        <div className="lg:col-span-2 space-y-3">
          {notifications.map(notif => (
            <div
              key={notif.id}
              onClick={() => setSelectedNotification(notif)}
              className={`p-4 rounded-2xl border transition cursor-pointer flex items-start space-x-3 ${
                selectedNotification?.id === notif.id
                  ? 'bg-indigo-50/90 dark:bg-slate-800 border-indigo-600 dark:border-indigo-500 ring-2 ring-indigo-500/20 dark:ring-indigo-500/40 shadow-sm'
                  : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
              }`}
            >
              <div className="p-2 bg-slate-100 dark:bg-slate-800 rounded-xl text-slate-700 dark:text-slate-300 flex-shrink-0">
                {notif.type === 'risk' ? (
                  <AlertTriangle className="w-5 h-5 text-rose-500" />
                ) : notif.type === 'completed' ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                ) : (
                  <Bell className="w-5 h-5 text-indigo-500" />
                )}
              </div>

              <div className="flex-1 space-y-1 text-xs">
                <div className="flex items-center justify-between">
                  <h4 className="font-extrabold text-slate-900 dark:text-white text-sm">{notif.title}</h4>
                  <span className="text-[11px] text-slate-500 dark:text-slate-400 font-mono font-semibold">{notif.timestamp}</span>
                </div>
                <p className="text-slate-700 dark:text-slate-300 text-xs font-medium leading-relaxed">{notif.message}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Live Channel Preview Simulation (Email & WhatsApp) */}
        {selectedNotification && (
          <div className="bg-slate-900 text-white rounded-3xl p-6 space-y-6 shadow-xl border border-slate-800">
            <h3 className="font-extrabold text-sm font-serif border-b border-slate-800 pb-3 flex items-center justify-between">
              <span>Multi-Channel Dispatch Preview</span>
              <span className="bg-emerald-500/20 text-emerald-300 text-[10px] font-mono px-2 py-0.5 rounded">
                Live Simulator
              </span>
            </h3>

            {/* Email Preview Card */}
            <div className="bg-slate-800/80 p-4 rounded-2xl border border-slate-700 space-y-2 text-xs">
              <div className="flex items-center justify-between text-indigo-300 font-bold font-mono text-[10px]">
                <span className="flex items-center space-x-1">
                  <Mail className="w-3.5 h-3.5" />
                  <span>Email Dispatcher</span>
                </span>
                <span className="text-emerald-400">✓ Delivered</span>
              </div>
              <p className="font-extrabold text-white">{selectedNotification.title}</p>
              <p className="text-slate-300 text-[11px] leading-relaxed">
                Dear Compliance Lead, ComplyAI detected an action item: "{selectedNotification.message}". Please review on your dashboard.
              </p>
            </div>

            {/* WhatsApp Preview Card */}
            <div className="bg-emerald-950/60 p-4 rounded-2xl border border-emerald-800 space-y-2 text-xs">
              <div className="flex items-center justify-between text-emerald-300 font-bold font-mono text-[10px]">
                <span className="flex items-center space-x-1">
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>WhatsApp Business API</span>
                </span>
                <span className="text-emerald-400">✓ Sent</span>
              </div>
              <p className="text-emerald-100 font-mono text-[11px]">
                ⚡ <strong>ComplyAI Alert:</strong> {selectedNotification.title}. {selectedNotification.message}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
