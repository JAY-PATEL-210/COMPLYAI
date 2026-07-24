import React from 'react';
import { BarChart3, ShieldAlert, Award, TrendingUp, Zap, PieChart as PieChartIcon } from 'lucide-react';
import { ResponsiveContainer, PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';

export const AnalyticsDashboardView: React.FC = () => {
  const riskHeatmapData = [
    { department: 'Tax & Finance', critical: 1, high: 2, moderate: 1, low: 0 },
    { department: 'HR & Labor', critical: 0, high: 1, moderate: 2, low: 1 },
    { department: 'IT & Data Privacy', critical: 1, high: 0, moderate: 1, low: 1 },
    { department: 'OSHA & Safety', critical: 0, high: 0, moderate: 1, low: 2 },
  ];

  const financialSavedData = [
    { category: 'Tax Penalties Avoided', amount: 45000 },
    { category: 'Labor Overtime Backpay Saved', amount: 28000 },
    { category: 'Cybersecurity Fine Prevention', amount: 120000 },
    { category: 'License Late Fees Avoided', amount: 8500 },
  ];

  const COLORS = ['#ef4444', '#f59e0b', '#3b82f6', '#10b981'];

  return (
    <div className="space-y-8 max-w-6xl mx-auto">
      {/* Header */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white rounded-3xl p-8 border border-slate-800 space-y-2 shadow-xl">
        <div className="flex items-center space-x-3">
          <div className="p-2.5 bg-indigo-600 rounded-2xl shadow">
            <BarChart3 className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="text-2xl font-black font-serif">
              Enterprise Risk Analytics & Penalty Heatmap
            </h2>
            <p className="text-xs text-slate-300">
              Quantifying non-compliance exposure, penalty mitigation savings, and departmental vulnerability
            </p>
          </div>
        </div>
      </div>

      {/* Risk Heatmap Matrix */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 space-y-4 shadow-sm">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-extrabold text-base text-slate-900 dark:text-white font-serif">
              Departmental Risk Heatmap
            </h3>
            <p className="text-xs text-slate-500">Distribution of active policy alerts by severity</p>
          </div>
        </div>

        <div className="border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden text-xs font-mono">
          <table className="w-full text-left">
            <thead className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 font-bold">
              <tr>
                <th className="p-3.5">Department</th>
                <th className="p-3.5 text-rose-400">Critical Risk (90+)</th>
                <th className="p-3.5 text-amber-400">High Risk (70-89)</th>
                <th className="p-3.5 text-emerald-400">Moderate Risk (40-69)</th>
                <th className="p-3.5 text-teal-400">Low Risk (&lt;40)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-emerald-900/60 text-white">
              {riskHeatmapData.map((row, idx) => (
                <tr key={idx} className="hover:bg-emerald-950/40">
                  <td className="p-3.5 font-bold font-sans text-white">{row.department}</td>
                  <td className="p-3.5 font-bold">
                    <span className={`px-2.5 py-1 rounded-md ${row.critical > 0 ? 'bg-rose-600 text-white font-bold' : 'bg-[#06241A] text-white'}`}>
                      {row.critical}
                    </span>
                  </td>
                  <td className="p-3.5 font-bold">
                    <span className={`px-2.5 py-1 rounded-md ${row.high > 0 ? 'bg-amber-600 text-white font-bold' : 'bg-[#06241A] text-white'}`}>
                      {row.high}
                    </span>
                  </td>
                  <td className="p-3.5 font-bold">
                    <span className={`px-2.5 py-1 rounded-md ${row.moderate > 0 ? 'bg-emerald-600 text-white font-bold' : 'bg-[#06241A] text-white'}`}>
                      {row.moderate}
                    </span>
                  </td>
                  <td className="p-3.5 font-bold">
                    <span className={`px-2.5 py-1 rounded-md ${row.low > 0 ? 'bg-emerald-500 text-white font-bold' : 'bg-slate-100 text-slate-400'}`}>
                      {row.low}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Financial Penalty Savings Breakdown */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 space-y-4 shadow-sm">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-extrabold text-base text-slate-900 dark:text-white font-serif">
              Estimated Non-Compliance Penalty Savings ($)
            </h3>
            <p className="text-xs text-slate-500">Total estimated financial liability avoided through ComplyAI automated alerts</p>
          </div>
          <span className="text-xl font-black text-emerald-600 dark:text-emerald-400 font-mono">
            $201,500 Total Saved
          </span>
        </div>

        <div className="h-64 w-full pt-2">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={financialSavedData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
              <XAxis dataKey="category" tick={{ fontSize: 10 }} />
              <YAxis tick={{ fontSize: 11 }} />
              <Tooltip formatter={(value) => [`$${value.toLocaleString()}`, 'Amount Saved']} />
              <Bar dataKey="amount" fill="#10b981" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};
