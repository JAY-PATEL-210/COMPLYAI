import React, { useState } from 'react';
import { ComplianceTask, TeamMember, TaskStatus, TaskPriority, BusinessCategory } from '../types';
import { 
  CheckSquare, Plus, Search, Filter, CheckCircle2, Clock, AlertTriangle, 
  User, Send, ShieldCheck, FileCheck, Download, LayoutGrid, Table as TableIcon, 
  Calendar as CalendarIcon, GitCommit, ArrowRight
} from 'lucide-react';
import { downloadChecklistPDF } from '../utils/downloadHelper';

interface AutoChecklistViewProps {
  tasks: ComplianceTask[];
  teamMembers: TeamMember[];
  onUpdateStatus: (taskId: string, status: TaskStatus) => void;
  onAssignTask: (taskId: string, name: string, role: string) => void;
  onSendReminder: (task: ComplianceTask) => void;
  onAddTask: (newTask: ComplianceTask) => void;
}

export const AutoChecklistView: React.FC<AutoChecklistViewProps> = ({
  tasks,
  teamMembers,
  onUpdateStatus,
  onAssignTask,
  onSendReminder,
  onAddTask,
}) => {
  const [viewMode, setViewMode] = useState<'kanban' | 'table' | 'calendar' | 'timeline'>('kanban');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  // New task form state
  const [newTitle, setNewTitle] = useState('');
  const [newCategory, setNewCategory] = useState<BusinessCategory>('Tax & Accounting');
  const [newAssignee, setNewAssignee] = useState(teamMembers[0]?.name || 'Sarah Jenkins');
  const [newPriority, setNewPriority] = useState<TaskPriority>('High');
  const [newDueDate, setNewDueDate] = useState('2026-08-31');
  const [newDescription, setNewDescription] = useState('');

  const handleCreateTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    const member = teamMembers.find(m => m.name === newAssignee) || teamMembers[0];

    const newTask: ComplianceTask = {
      id: 'task-custom-' + Date.now(),
      policyId: 'custom-pol',
      policyTitle: 'Custom Business Requirement',
      title: newTitle,
      category: newCategory,
      description: newDescription || 'Standard operational compliance action item.',
      assigneeName: member.name,
      assigneeRole: member.role,
      priority: newPriority,
      status: 'To Do',
      dueDate: newDueDate,
      estimatedDays: 3,
      verificationStep: 'Completion proof uploaded to document vault.'
    };

    onAddTask(newTask);
    setIsAddModalOpen(false);
    setNewTitle('');
    setNewDescription('');
  };

  const filteredTasks = tasks.filter(t => {
    const matchesSearch = t.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          t.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCat = selectedCategory === 'All' || t.category === selectedCategory;
    return matchesSearch && matchesCat;
  });

  const statuses: TaskStatus[] = ['To Do', 'In Progress', 'In Review', 'Completed'];

  return (
    <div className="space-y-6 max-w-7xl mx-auto font-sans">
      {/* Header & Mode Switcher Bar */}
      <div className="p-6 rounded-3xl glass-card space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center space-x-3">
            <div className="p-3 bg-gradient-to-tr from-indigo-600 to-purple-600 text-white rounded-2xl shadow-lg shadow-indigo-600/30">
              <CheckSquare className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-2xl font-black text-slate-900 dark:text-white">Task Workflow Operations</h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Multi-view compliance execution board with automated dispatch reminders.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* View Mode Switcher */}
            <div className="p-1 rounded-2xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex text-xs font-bold">
              {[
                { id: 'kanban', label: 'Kanban', icon: LayoutGrid },
                { id: 'table', label: 'Table Sheet', icon: TableIcon },
                { id: 'calendar', label: 'Calendar', icon: CalendarIcon },
                { id: 'timeline', label: 'Timeline', icon: GitCommit },
              ].map(vm => {
                const Icon = vm.icon;
                const isActive = viewMode === vm.id;
                return (
                  <button
                    key={vm.id}
                    onClick={() => setViewMode(vm.id as any)}
                    className={`px-3 py-1.5 rounded-xl flex items-center space-x-1.5 transition cursor-pointer ${
                      isActive ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-500 hover:text-slate-900 dark:hover:text-slate-200'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{vm.label}</span>
                  </button>
                );
              })}
            </div>

            <button
              onClick={() => setIsAddModalOpen(true)}
              className="px-4 py-2.5 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs shadow-md shadow-indigo-600/30 transition flex items-center space-x-2 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Add Custom Task</span>
            </button>
          </div>
        </div>

        {/* Filter Controls */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2">
          <div className="relative flex-1 w-full">
            <Search className="w-4 h-4 absolute left-3.5 top-3 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search compliance tasks by title or keyword..."
              className="w-full pl-10 pr-4 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/40 text-xs text-slate-900 dark:text-white placeholder-slate-400 outline-none focus:ring-1 focus:ring-indigo-500"
            />
          </div>

          <button
            onClick={() => downloadChecklistPDF(tasks, 'ComplyAI_Checklist')}
            className="px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition flex items-center space-x-2 cursor-pointer"
          >
            <Download className="w-3.5 h-3.5 text-indigo-500" />
            <span>Export PDF</span>
          </button>
        </div>
      </div>

      {/* VIEW 1: KANBAN BOARD */}
      {viewMode === 'kanban' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {statuses.map(st => {
            const colTasks = filteredTasks.filter(t => t.status === st);
            return (
              <div key={st} className="p-4 rounded-3xl glass-card space-y-3 flex flex-col min-h-[500px]">
                <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-2">
                  <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center space-x-2">
                    <span className={`w-2.5 h-2.5 rounded-full ${
                      st === 'Completed' ? 'bg-emerald-500' : st === 'In Progress' ? 'bg-indigo-500' : st === 'In Review' ? 'bg-amber-500' : 'bg-slate-400'
                    }`}></span>
                    <span>{st}</span>
                  </h3>
                  <span className="px-2 py-0.5 rounded-full bg-slate-200 dark:bg-slate-800 text-[10px] font-mono font-bold">
                    {colTasks.length}
                  </span>
                </div>

                <div className="flex-1 space-y-3 overflow-y-auto">
                  {colTasks.map(t => (
                    <div key={t.id} className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-3 hover:border-indigo-400 transition shadow-sm">
                      <div className="flex items-center justify-between">
                        <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold font-mono ${
                          t.priority === 'Critical' ? 'bg-rose-500/10 text-rose-600' : 'bg-indigo-500/10 text-indigo-600'
                        }`}>
                          {t.priority}
                        </span>
                        <span className="text-[10px] text-slate-400 font-mono">Due: {t.dueDate}</span>
                      </div>

                      <h4 className="text-xs font-bold text-slate-900 dark:text-white leading-snug">{t.title}</h4>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-2">{t.description}</p>

                      <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-[10px]">
                        <div className="flex items-center space-x-1.5 text-slate-600 dark:text-slate-300 font-medium">
                          <User className="w-3 h-3 text-indigo-500" />
                          <span>{t.assigneeName}</span>
                        </div>

                        {st !== 'Completed' && (
                          <button
                            onClick={() => onUpdateStatus(t.id, st === 'To Do' ? 'In Progress' : st === 'In Progress' ? 'In Review' : 'Completed')}
                            className="p-1 rounded-lg bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-100 transition cursor-pointer"
                            title="Move to Next State"
                          >
                            <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* VIEW 2: TABLE SHEET */}
      {viewMode === 'table' && (
        <div className="p-6 rounded-3xl glass-card overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-400 font-mono text-[11px]">
                <th className="pb-3 font-semibold">Task Title</th>
                <th className="pb-3 font-semibold">Category</th>
                <th className="pb-3 font-semibold">Assignee</th>
                <th className="pb-3 font-semibold">Priority</th>
                <th className="pb-3 font-semibold">Status</th>
                <th className="pb-3 font-semibold">Due Date</th>
                <th className="pb-3 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60">
              {filteredTasks.map(t => (
                <tr key={t.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-900/30 transition">
                  <td className="py-3.5 font-bold text-slate-900 dark:text-white max-w-xs">{t.title}</td>
                  <td className="py-3.5 text-slate-500">{t.category}</td>
                  <td className="py-3.5 font-medium">{t.assigneeName}</td>
                  <td className="py-3.5">
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-indigo-500/10 text-indigo-600">{t.priority}</span>
                  </td>
                  <td className="py-3.5">
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/15 text-emerald-600">{t.status}</span>
                  </td>
                  <td className="py-3.5 font-mono text-slate-400">{t.dueDate}</td>
                  <td className="py-3.5 text-right">
                    <button
                      onClick={() => onSendReminder(t)}
                      className="px-2.5 py-1 rounded-lg bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 font-bold hover:bg-indigo-100 transition cursor-pointer"
                    >
                      Remind
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* VIEW 3 & 4: CALENDAR / TIMELINE PREVIEW */}
      {(viewMode === 'calendar' || viewMode === 'timeline') && (
        <div className="p-8 rounded-3xl glass-card text-center space-y-4">
          <CalendarIcon className="w-12 h-12 text-indigo-500 mx-auto animate-bounce" />
          <h3 className="text-lg font-extrabold">{viewMode === 'calendar' ? 'Calendar Schedule View' : 'Timeline Gantt View'}</h3>
          <p className="text-xs text-slate-400 max-w-md mx-auto">Showing all {filteredTasks.length} tasks scheduled on timeline roadmap.</p>
        </div>
      )}
    </div>
  );
};
