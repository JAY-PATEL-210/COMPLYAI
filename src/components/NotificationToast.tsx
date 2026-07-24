import React from 'react';
import { Bell, CheckCircle2, AlertTriangle, X } from 'lucide-react';

export interface ToastMessage {
  id: string;
  type: 'info' | 'success' | 'alert';
  title: string;
  message: string;
}

interface NotificationToastProps {
  toasts: ToastMessage[];
  onDismiss: (id: string) => void;
}

export const NotificationToast: React.FC<NotificationToastProps> = ({ toasts, onDismiss }) => {
  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-5 right-5 z-50 space-y-3 max-w-sm w-full pointer-events-none">
      {toasts.map(toast => (
        <div
          key={toast.id}
          className={`pointer-events-auto p-4 rounded-2xl border shadow-xl flex items-start space-x-3 transition transform duration-300 animate-slide-up ${
            toast.type === 'alert'
              ? 'bg-rose-900 text-white border-rose-700'
              : toast.type === 'success'
              ? 'bg-slate-900 text-white border-emerald-500'
              : 'bg-slate-900 text-white border-indigo-500'
          }`}
        >
          <div className="p-1.5 rounded-xl bg-white/10 flex-shrink-0">
            {toast.type === 'alert' ? (
              <AlertTriangle className="w-5 h-5 text-rose-300" />
            ) : toast.type === 'success' ? (
              <CheckCircle2 className="w-5 h-5 text-emerald-400" />
            ) : (
              <Bell className="w-5 h-5 text-indigo-300 animate-bounce" />
            )}
          </div>

          <div className="flex-1 text-xs space-y-0.5">
            <h4 className="font-bold font-serif text-sm">{toast.title}</h4>
            <p className="text-slate-200 leading-snug">{toast.message}</p>
          </div>

          <button
            onClick={() => onDismiss(toast.id)}
            className="p-1 hover:bg-white/10 rounded-lg text-slate-400 hover:text-white cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      ))}
    </div>
  );
};
