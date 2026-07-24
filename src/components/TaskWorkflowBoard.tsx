import React, { useState } from 'react';
import { ComplianceTask, TaskStatus, TaskPriority, TeamMember, BusinessCategory } from '../types';
import {
  CheckSquare,
  Clock,
  UserCheck,
  AlertTriangle,
  Plus,
  Send,
  Upload,
  CheckCircle2,
  FileCheck,
  Filter,
  Kanban,
  ListFilter,
  Bell,
  Sparkles
} from 'lucide-react';

interface TaskWorkflowBoardProps {
  tasks: ComplianceTask[];
  teamMembers: TeamMember[];
  onUpdateTaskStatus: (taskId: string, newStatus: TaskStatus, verificationNote?: string) => void;
  onAssignTask: (taskId: string, memberName: string, memberRole: string) => void;
  onSendReminder: (task: ComplianceTask) => void;
  onAddNewTask: (task: ComplianceTask) => void;
  demoMode: boolean;
}

export const TaskWorkflowBoard: React.FC<TaskWorkflowBoardProps> = ({
  tasks,
  teamMembers,
  onUpdateTaskStatus,
  onAssignTask,
  onSendReminder,
  onAddNewTask,
  demoMode
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedAssignee, setSelectedAssignee] = useState<string>('All');
  const [viewMode, setViewMode] = useState<'kanban' | 'list'>('kanban');

  // Verification Modal State
  const [activeTaskForProof, setActiveTaskForProof] = useState<ComplianceTask | null>(null);
  const [proofNote, setProofNote] = useState('');

  // New Task Modal State
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [newTaskCategory, setNewTaskCategory] = useState<BusinessCategory>('HR & Labor');
  const [newTaskDesc, setNewTaskDesc] = useState('');
  const [newTaskAssignee, setNewTaskAssignee] = useState(teamMembers[0]?.name || 'Sarah Jenkins');
  const [newTaskPriority, setNewTaskPriority] = useState<TaskPriority>('High');
  const [newTaskDueDate, setNewTaskDueDate] = useState('2026-08-15');
  const [newTaskVerification, setNewTaskVerification] = useState('');

  const filteredTasks = tasks.filter(t => {
    const matchesCat = selectedCategory === 'All' || t.category === selectedCategory;
    const matchesAssignee = selectedAssignee === 'All' || t.assigneeName === selectedAssignee;
    return matchesCat && matchesAssignee;
  });

  const columns: { status: TaskStatus; title: string; color: string }[] = [
    { status: 'To Do', title: 'To Do / Action Required', color: 'border-slate-300 bg-slate-50' },
    { status: 'In Progress', title: 'In Progress', color: 'border-indigo-300 bg-indigo-50/30' },
    { status: 'In Review', title: 'In Verification Review', color: 'border-amber-300 bg-amber-50/30' },
    { status: 'Completed', title: 'Verified Compliant', color: 'border-emerald-300 bg-emerald-50/30' }
  ];

  const getPriorityBadge = (p: TaskPriority) => {
    switch (p) {
      case 'Critical':
        return <span className="bg-[#1F0A0A] border border-rose-600 text-white text-[10px] font-bold px-2 py-0.5 rounded uppercase">Critical</span>;
      case 'High':
        return <span className="bg-[#1F1604] border border-amber-600 text-white text-[10px] font-bold px-2 py-0.5 rounded uppercase">High</span>;
      case 'Medium':
        return <span className="bg-[#06241A] border border-emerald-600 text-white text-[10px] font-bold px-2 py-0.5 rounded uppercase">Medium</span>;
      default:
        return <span className="bg-[#06241A] border border-emerald-700 text-white text-[10px] font-bold px-2 py-0.5 rounded uppercase">Low</span>;
    }
  };

  const handleCreateTaskSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;

    const assignedMember = teamMembers.find(m => m.name === newTaskAssignee);

    const task: ComplianceTask = {
      id: 'task-custom-' + Date.now(),
      policyId: 'custom-policy',
      policyTitle: 'Custom Operational Requirement',
      title: newTaskTitle,
      category: newTaskCategory,
      description: newTaskDesc || 'Manual compliance action item.',
      assigneeName: newTaskAssignee,
      assigneeRole: assignedMember?.role || 'Team Lead',
      priority: newTaskPriority,
      status: 'To Do',
      dueDate: newTaskDueDate,
      estimatedDays: 3,
      verificationStep: newTaskVerification || 'Upload completion verification document.'
    };

    onAddNewTask(task);
    setIsAddModalOpen(false);
    setNewTaskTitle('');
    setNewTaskDesc('');
  };

  const submitProof = () => {
    if (activeTaskForProof) {
      onUpdateTaskStatus(activeTaskForProof.id, 'Completed', proofNote || 'Verified by team lead.');
      setActiveTaskForProof(null);
      setProofNote('');
    }
  };

  return (
    <div className="space-y-6">
      {/* Demo Walkthrough Banner */}
      {demoMode && (
        <div className="bg-gradient-to-r from-emerald-500/10 via-blue-500/10 to-indigo-500/10 border border-emerald-200 rounded-2xl p-4 flex items-start space-x-3 text-slate-800">
          <div className="p-2 bg-emerald-600 text-white rounded-xl shadow">
            <CheckSquare className="w-5 h-5" />
          </div>
          <div className="flex-1 text-xs sm:text-sm">
            <p className="font-bold text-emerald-900">
              Compliance Workflow Step 2: Automated Task Checklists & Team Assignment
            </p>
            <p className="text-slate-600 mt-0.5">
              Tasks extracted by AI Policy Intelligence are assigned to team members (HR, CFO, IT, Safety Lead). Assign roles, change status, submit audit proof, or send automated deadline notifications.
            </p>
          </div>
        </div>
      )}

      {/* Control Toolbar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3 text-xs">
          <div className="flex items-center space-x-1.5 bg-slate-100 p-1 rounded-xl">
            <button
              onClick={() => setViewMode('kanban')}
              className={`px-3 py-1.5 rounded-lg font-bold flex items-center space-x-1 transition cursor-pointer ${viewMode === 'kanban' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'}`}
            >
              <Kanban className="w-3.5 h-3.5" />
              <span>Kanban Board</span>
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`px-3 py-1.5 rounded-lg font-bold flex items-center space-x-1 transition cursor-pointer ${viewMode === 'list' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'}`}
            >
              <ListFilter className="w-3.5 h-3.5" />
              <span>List View</span>
            </button>
          </div>

          <div className="flex items-center space-x-2">
            <span className="font-extrabold text-slate-800 dark:text-slate-100 uppercase">Category:</span>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="p-2 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-600 text-slate-900 dark:text-white rounded-xl font-bold text-xs cursor-pointer focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <option value="All" className="bg-white dark:bg-slate-900 text-slate-900 dark:text-white font-medium">All Categories ({tasks.length})</option>
              <option value="HR & Labor" className="bg-white dark:bg-slate-900 text-slate-900 dark:text-white font-medium">HR & Labor</option>
              <option value="Tax & Accounting" className="bg-white dark:bg-slate-900 text-slate-900 dark:text-white font-medium">Tax & Accounting</option>
              <option value="Data Privacy & Security" className="bg-white dark:bg-slate-900 text-slate-900 dark:text-white font-medium">Data Privacy & Security</option>
              <option value="OSHA & Workplace Safety" className="bg-white dark:bg-slate-900 text-slate-900 dark:text-white font-medium">OSHA & Workplace Safety</option>
            </select>
          </div>

          <div className="flex items-center space-x-2">
            <span className="font-extrabold text-slate-800 dark:text-slate-100 uppercase">Assignee:</span>
            <select
              value={selectedAssignee}
              onChange={(e) => setSelectedAssignee(e.target.value)}
              className="p-2 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-600 text-slate-900 dark:text-white rounded-xl font-bold text-xs cursor-pointer focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <option value="All" className="bg-white dark:bg-slate-900 text-slate-900 dark:text-white font-medium">All Team Members</option>
              {teamMembers.map(m => (
                <option key={m.id} value={m.name} className="bg-white dark:bg-slate-900 text-slate-900 dark:text-white font-medium">{m.name} ({m.role})</option>
              ))}
            </select>
          </div>
        </div>

        <button
          onClick={() => setIsAddModalOpen(true)}
          className="bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold px-4 py-2 rounded-xl shadow flex items-center space-x-2 transition cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Add Custom Task</span>
        </button>
      </div>

      {/* Kanban Board Layout */}
      {viewMode === 'kanban' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {columns.map(col => {
            const colTasks = filteredTasks.filter(t => t.status === col.status);
            return (
              <div key={col.status} className={`p-4 rounded-2xl border ${col.color} space-y-3 min-h-[500px]`}>
                <div className="flex items-center justify-between pb-2 border-b border-slate-200/80">
                  <h3 className="font-bold text-xs uppercase tracking-wider text-slate-800 flex items-center space-x-1.5">
                    <span>{col.title}</span>
                  </h3>
                  <span className="bg-slate-200 text-slate-800 text-xs font-extrabold px-2 py-0.5 rounded-full">
                    {colTasks.length}
                  </span>
                </div>

                <div className="space-y-3">
                  {colTasks.map(task => (
                    <div
                      key={task.id}
                      className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition space-y-3"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <span className="bg-indigo-50 text-indigo-700 text-[10px] font-bold px-2 py-0.5 rounded">
                          {task.category}
                        </span>
                        {getPriorityBadge(task.priority)}
                      </div>

                      <div>
                        <h4 className="font-bold text-sm text-slate-900 leading-snug">{task.title}</h4>
                        <p className="text-xs text-slate-500 mt-1 line-clamp-2">{task.description}</p>
                      </div>

                      {/* Policy Title Reference */}
                      <p className="text-[11px] text-slate-400 font-mono italic truncate">
                        Ref: {task.policyTitle}
                      </p>

                      {/* Assignee & Due Date Row */}
                      <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs">
                        <div className="flex items-center space-x-1.5">
                          <div className="w-6 h-6 rounded-full bg-indigo-500 text-white font-bold text-[10px] flex items-center justify-center">
                            {task.assigneeName.charAt(0)}
                          </div>
                          <div>
                            <select
                              value={task.assigneeName}
                              onChange={(e) => {
                                const m = teamMembers.find(tm => tm.name === e.target.value);
                                if (m) onAssignTask(task.id, m.name, m.role);
                              }}
                              className="bg-transparent text-[11px] font-bold text-slate-800 focus:outline-none cursor-pointer"
                            >
                              {teamMembers.map(m => (
                                <option key={m.id} value={m.name}>{m.name}</option>
                              ))}
                            </select>
                          </div>
                        </div>

                        <span className="text-[11px] text-amber-700 font-bold flex items-center space-x-1">
                          <Clock className="w-3 h-3 text-amber-500" />
                          <span>{task.dueDate}</span>
                        </span>
                      </div>

                      {/* Verification Requirement */}
                      <div className="bg-slate-50 p-2 rounded-xl text-[11px] text-slate-600 font-mono">
                        <span className="font-bold text-slate-800">Verification: </span>
                        <span>{task.verificationStep}</span>
                      </div>

                      {/* Task Action Controls */}
                      <div className="pt-2 flex items-center justify-between text-xs gap-1">
                        <button
                          onClick={() => onSendReminder(task)}
                          className="text-slate-500 hover:text-amber-600 p-1 rounded transition flex items-center space-x-1 cursor-pointer"
                          title="Send deadline reminder alert to assignee"
                        >
                          <Bell className="w-3.5 h-3.5 text-amber-500" />
                          <span className="text-[10px] font-medium">Remind</span>
                        </button>

                        {task.status === 'To Do' && (
                          <button
                            onClick={() => onUpdateTaskStatus(task.id, 'In Progress')}
                            className="bg-indigo-600 hover:bg-indigo-700 text-white text-[11px] font-bold px-2.5 py-1 rounded-lg shadow transition cursor-pointer"
                          >
                            Start Task
                          </button>
                        )}

                        {task.status === 'In Progress' && (
                          <button
                            onClick={() => onUpdateTaskStatus(task.id, 'In Review')}
                            className="bg-amber-600 hover:bg-amber-700 text-white text-[11px] font-bold px-2.5 py-1 rounded-lg shadow transition cursor-pointer"
                          >
                            Submit Review
                          </button>
                        )}

                        {task.status === 'In Review' && (
                          <button
                            onClick={() => setActiveTaskForProof(task)}
                            className="bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] font-bold px-2.5 py-1 rounded-lg shadow transition cursor-pointer"
                          >
                            Verify & Complete
                          </button>
                        )}

                        {task.status === 'Completed' && (
                          <span className="text-emerald-600 text-[11px] font-bold flex items-center space-x-1">
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            <span>Verified</span>
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        /* List View */
        <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 font-bold uppercase">
              <tr>
                <th className="p-3.5">Task & Policy Ref</th>
                <th className="p-3.5">Category</th>
                <th className="p-3.5">Assignee</th>
                <th className="p-3.5">Priority</th>
                <th className="p-3.5">Due Date</th>
                <th className="p-3.5">Status</th>
                <th className="p-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-800">
              {filteredTasks.map(task => (
                <tr key={task.id} className="hover:bg-slate-50/80 transition">
                  <td className="p-3.5">
                    <p className="font-bold text-sm text-slate-900">{task.title}</p>
                    <p className="text-[11px] text-slate-500 font-mono italic">{task.policyTitle}</p>
                  </td>
                  <td className="p-3.5">
                    <span className="bg-indigo-50 text-indigo-700 font-semibold px-2 py-0.5 rounded">
                      {task.category}
                    </span>
                  </td>
                  <td className="p-3.5 font-medium">{task.assigneeName}</td>
                  <td className="p-3.5">{getPriorityBadge(task.priority)}</td>
                  <td className="p-3.5 font-bold text-amber-700">{task.dueDate}</td>
                  <td className="p-3.5">
                    <span className="font-bold text-xs">{task.status}</span>
                  </td>
                  <td className="p-3.5 text-right space-x-2">
                    <button
                      onClick={() => onSendReminder(task)}
                      className="p-1.5 text-amber-600 hover:bg-amber-50 rounded cursor-pointer"
                      title="Send Reminder"
                    >
                      <Bell className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Proof Submission Modal */}
      {activeTaskForProof && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 space-y-4 shadow-2xl">
            <div className="flex items-center space-x-3 text-emerald-700">
              <FileCheck className="w-6 h-6" />
              <h3 className="font-bold text-lg">Audit Verification & Completion Sign-Off</h3>
            </div>

            <p className="text-xs text-slate-600">
              Task: <strong>{activeTaskForProof.title}</strong>
            </p>

            <div className="bg-slate-50 p-3 rounded-xl text-xs text-slate-700 font-mono">
              <strong>Required Audit Step:</strong> {activeTaskForProof.verificationStep}
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Verification Proof Notes / Document Reference
              </label>
              <textarea
                rows={3}
                value={proofNote}
                onChange={(e) => setProofNote(e.target.value)}
                placeholder="e.g. Uploaded revised employee handbook PDF v2.4 signed by CFO on 2026-07-23."
                className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800"
              />
            </div>

            <div className="flex items-center justify-end space-x-2 pt-2">
              <button
                onClick={() => setActiveTaskForProof(null)}
                className="px-4 py-2 text-xs font-bold text-slate-600 hover:text-slate-900 cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={submitProof}
                className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs px-5 py-2 rounded-xl shadow cursor-pointer"
              >
                Sign & Mark Compliant
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add Custom Task Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 space-y-4 shadow-2xl">
            <h3 className="font-bold text-lg text-slate-900">Add Custom Compliance Action</h3>

            <form onSubmit={handleCreateTaskSubmit} className="space-y-3 text-xs">
              <div>
                <label className="block font-bold text-slate-700 mb-1">Task Title</label>
                <input
                  type="text"
                  required
                  value={newTaskTitle}
                  onChange={(e) => setNewTaskTitle(e.target.value)}
                  placeholder="e.g. Conduct annual cybersecurity audit"
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-800"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Category</label>
                  <select
                    value={newTaskCategory}
                    onChange={(e) => setNewTaskCategory(e.target.value as BusinessCategory)}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-800"
                  >
                    <option value="HR & Labor">HR & Labor</option>
                    <option value="Tax & Accounting">Tax & Accounting</option>
                    <option value="Data Privacy & Security">Data Privacy & Security</option>
                    <option value="OSHA & Workplace Safety">OSHA & Workplace Safety</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Priority</label>
                  <select
                    value={newTaskPriority}
                    onChange={(e) => setNewTaskPriority(e.target.value as TaskPriority)}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-800"
                  >
                    <option value="Critical">Critical</option>
                    <option value="High">High</option>
                    <option value="Medium">Medium</option>
                    <option value="Low">Low</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Assignee</label>
                <select
                  value={newTaskAssignee}
                  onChange={(e) => setNewTaskAssignee(e.target.value)}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-800"
                >
                  {teamMembers.map(m => (
                    <option key={m.id} value={m.name}>{m.name} ({m.role})</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Due Date</label>
                <input
                  type="date"
                  value={newTaskDueDate}
                  onChange={(e) => setNewTaskDueDate(e.target.value)}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-800"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Audit Verification Requirement</label>
                <input
                  type="text"
                  value={newTaskVerification}
                  onChange={(e) => setNewTaskVerification(e.target.value)}
                  placeholder="e.g. Signed audit log PDF uploaded"
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-800"
                />
              </div>

              <div className="flex items-center justify-end space-x-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-4 py-2 font-bold text-slate-600 hover:text-slate-900 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold px-5 py-2 rounded-xl shadow cursor-pointer"
                >
                  Create Task
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
