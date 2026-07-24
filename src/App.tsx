import React, { useState, useEffect } from 'react';
import { PRESET_POLICIES, SAMPLE_TEAM_MEMBERS, SAMPLE_GOV_UPDATES, SAMPLE_DOCUMENT_VAULT, SAMPLE_NOTIFICATIONS, SAMPLE_RECOMMENDATIONS } from './data/samplePolicies';
import { PolicyNotice, ComplianceTask, TaskStatus, TeamMember, UserRole, LanguageCode, DocumentVaultItem, NotificationItem, AIRecommendation } from './types';
import {
  fetchAllDatabaseData,
  savePolicyToDb,
  saveTaskToDb,
  updateTaskStatusInDb,
  updateTaskAssigneeInDb,
  saveTeamMemberToDb,
  saveDocumentToDb,
  saveNotificationToDb,
  markAllNotificationsReadInDb
} from './services/apiService';
import { HeaderNavbar } from './components/HeaderNavbar';
import { Sidebar } from './components/Sidebar';
import { LandingPage } from './components/LandingPage';
import { SmartDashboard } from './components/SmartDashboard';
import { PolicyAnalyzerView } from './components/PolicyAnalyzerView';
import { VoiceAssistantChat } from './components/VoiceAssistantChat';
import { AutoChecklistView } from './components/AutoChecklistView';
import { AutomationCenter } from './components/AutomationCenter';
import { GovUpdatesFeed } from './components/GovUpdatesFeed';
import { ComplianceCalendarView } from './components/ComplianceCalendarView';
import { SmartNotificationCenter } from './components/SmartNotificationCenter';
import { AuditReportGenerator } from './components/AuditReportGenerator';
import { DocumentVault } from './components/DocumentVault';
import { TeamManagementView } from './components/TeamManagementView';
import { AnalyticsDashboardView } from './components/AnalyticsDashboardView';
import { AdminPanel } from './components/AdminPanel';
import { ProfilePage } from './components/ProfilePage';
import { AIRiskPenaltyEstimator } from './components/AIRiskPenaltyEstimator';
import { CommandPaletteModal } from './components/CommandPaletteModal';
import { FloatingAIAssistant } from './components/FloatingAIAssistant';
import { NotificationToast, ToastMessage } from './components/NotificationToast';
import { ErrorBoundary } from './components/ErrorBoundary';

export default function App() {
  const [policies, setPolicies] = useState<PolicyNotice[]>(PRESET_POLICIES);
  const [selectedPolicy, setSelectedPolicy] = useState<PolicyNotice | null>(PRESET_POLICIES[0]);
  const [teamMembers, setTeamMembers] = useState<TeamMember[]>(SAMPLE_TEAM_MEMBERS);
  const [vaultDocs, setVaultDocs] = useState<DocumentVaultItem[]>(SAMPLE_DOCUMENT_VAULT);
  const [notifications, setNotifications] = useState<NotificationItem[]>(SAMPLE_NOTIFICATIONS);
  const [recommendations] = useState<AIRecommendation[]>(SAMPLE_RECOMMENDATIONS);

  // Initial tasks extracted from preset policies
  const initialTasks: ComplianceTask[] = PRESET_POLICIES.flatMap(p => p.tasks);
  const [tasks, setTasks] = useState<ComplianceTask[]>(initialTasks);

  // App Global State
  const [activeTab, setActiveTab] = useState<string>('landing');
  const [userRole, setUserRole] = useState<UserRole>('Business Owner');
  const [language, setLanguage] = useState<LanguageCode>('en');
  const [isDarkMode, setIsDarkMode] = useState<boolean>(true); // Default to Dark Mode for premium aesthetic
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState<boolean>(false);
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState<boolean>(false);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  // Load data from SQLite database on mount
  useEffect(() => {
    async function loadDb() {
      const data = await fetchAllDatabaseData();
      if (data) {
        if (data.policies.length > 0) {
          setPolicies(data.policies);
          setSelectedPolicy(data.policies[0]);
        }
        if (data.tasks.length > 0) setTasks(data.tasks);
        if (data.teamMembers.length > 0) setTeamMembers(data.teamMembers);
        if (data.documents.length > 0) setVaultDocs(data.documents);
        if (data.notifications.length > 0) setNotifications(data.notifications);
      }
    }
    loadDb();
  }, []);

  const addToast = (type: 'info' | 'success' | 'alert', title: string, message: string) => {
    const newToast: ToastMessage = {
      id: 'toast-' + Date.now(),
      type,
      title,
      message
    };
    setToasts(prev => [...prev, newToast]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== newToast.id));
    }, 5000);
  };

  const dismissToast = (id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  const handlePolicyAnalyzed = (newPolicy: PolicyNotice) => {
    setPolicies(prev => [newPolicy, ...prev]);
    setSelectedPolicy(newPolicy);
    if (newPolicy.tasks && newPolicy.tasks.length > 0) {
      setTasks(prev => [...newPolicy.tasks, ...prev]);
    }
    savePolicyToDb(newPolicy);
    addToast('success', 'Policy Document Analyzed', `Successfully parsed "${newPolicy.title}". ${newPolicy.tasks.length} tasks added & saved to SQLite database.`);
  };

  const handleImportTasksToBoard = (policy: PolicyNotice) => {
    setActiveTab('checklist');
    addToast('info', 'Checklist Synced to Board', `Imported ${policy.tasks.length} compliance tasks for "${policy.title}".`);
  };

  const handleUpdateTaskStatus = (taskId: string, newStatus: TaskStatus) => {
    const completedAtDate = newStatus === 'Completed' ? new Date().toISOString().split('T')[0] : undefined;
    setTasks(prev => prev.map(t => {
      if (t.id === taskId) {
        return {
          ...t,
          status: newStatus,
          completedAt: completedAtDate || t.completedAt
        };
      }
      return t;
    }));
    updateTaskStatusInDb(taskId, newStatus, completedAtDate);
    addToast('success', 'Task Status Updated', `Task moved to "${newStatus}" and saved to SQLite.`);
  };

  const handleAssignTask = (taskId: string, memberName: string, memberRole: string) => {
    setTasks(prev => prev.map(t => {
      if (t.id === taskId) {
        return { ...t, assigneeName: memberName, assigneeRole: memberRole };
      }
      return t;
    }));
    updateTaskAssigneeInDb(taskId, memberName, memberRole);
    addToast('info', 'Assignee Updated', `Reassigned task to ${memberName} (${memberRole}).`);
  };

  const handleSendReminder = (task: ComplianceTask) => {
    addToast('alert', 'Deadline Reminder Sent', `Dispatch notification sent to ${task.assigneeName} for task "${task.title}" (Due: ${task.dueDate}).`);
  };

  const handleAddNewTask = (newTask: ComplianceTask) => {
    setTasks(prev => [newTask, ...prev]);
    saveTaskToDb(newTask);
    addToast('success', 'Task Created', `Custom task "${newTask.title}" added & saved to database.`);
  };

  const handleAddVaultDocument = (newDoc: DocumentVaultItem) => {
    setVaultDocs(prev => [newDoc, ...prev]);
    saveDocumentToDb(newDoc);
    addToast('success', 'Document Hash Stored', `Document "${newDoc.title}" uploaded to vault and saved to SQLite.`);
  };

  const handleAddTeamMember = (newMember: TeamMember) => {
    setTeamMembers(prev => [...prev, newMember]);
    saveTeamMemberToDb(newMember);
    addToast('success', 'Team Member Added', `${newMember.name} (${newMember.role}) added to SQLite database.`);
  };

  const handleSimulateNotice = () => {
    const simulatedNotice: PolicyNotice = {
      id: 'pol-sim-' + Date.now(),
      title: 'CBIC Circular No. 208/2026: Mandatory E-Invoicing & ITC Matching for MSMEs',
      agency: 'Central Board of Indirect Taxes & Customs',
      jurisdiction: 'Federal',
      category: 'Tax & Accounting',
      publishedDate: new Date().toISOString().split('T')[0],
      effectiveDate: '2026-10-31',
      status: 'New',
      riskLevel: 'Critical',
      summary: 'Mandatory real-time GSTR-1 & 3B reconciliation and E-Invoicing for businesses with aggregate turnover above ₹1.5 Cr.',
      plainLanguageOverview: 'Starting October 31, 2026, all sales invoices must be registered on the Invoice Registration Portal (IRP) within 7 days of issue. Failure to match input tax credit (ITC) results in 18% statutory penalty.',
      whatChangedText: '• Turnover limit lowered from ₹5 Cr to ₹1.5 Cr.\n• 7-day reporting limit on IRP portal.\n• Automatic disallowance of unmatched Input Tax Credit.',
      potentialFines: 'Up to ₹25,000 penalty per non-compliant e-invoice.',
      impactByDept: [
        {
          department: 'Finance & Tax',
          level: 'Critical',
          summary: 'Upgrade ERP billing software to connect with IRP portal API.',
          financialImpact: '₹25,000 penalty per invoice.',
          keyRisk: 'Disallowance of Input Tax Credit.'
        }
      ],
      requiredActions: [
        { id: 'act-sim-1', action: 'Integrate IRP API with ERP software', timeframe: '30 Days', department: 'Finance & Tax', status: 'Pending' }
      ],
      tasks: [
        {
          id: 'task-sim-1',
          policyId: 'pol-sim-' + Date.now(),
          policyTitle: 'CBIC E-Invoicing Mandate',
          title: 'Integrate Billing ERP with Government Invoice Registration Portal (IRP)',
          category: 'Tax & Accounting',
          description: 'Configure API credentials for real-time invoice uploading.',
          assigneeName: 'Marcus Vance',
          assigneeRole: 'Chief Financial Officer',
          priority: 'Critical',
          status: 'To Do',
          dueDate: '2026-10-15',
          estimatedDays: 5,
          verificationStep: 'IRP API integration certificate uploaded.'
        }
      ],
      oldPolicyText: `Previous Rule [CBIC Circular 2022]:
Optional manual e-invoicing for turnover under ₹5 Cr. 30-day grace period for reconciliation.`,
      newPolicyText: `CBIC Circular 208/2026 Mandate:
Mandatory IRP registration for turnover > ₹1.5 Cr within 7 days. Strict 18% penalty on unmatched ITC.`,
      diffHighlights: [
        { field: 'Turnover Limit', oldVal: '₹5 Cr', newVal: '₹1.5 Cr', impact: 'Lowered threshold includes all MSMEs' },
        { field: 'Reporting Window', oldVal: '30 Days', newVal: '7 Days', impact: '4x faster filing speed required' }
      ],
      consequencesIfIgnored: {
        financialPenalty: '₹25,000 penalty per invoice + 18% statutory interest.',
        legalRisk: 'High. Input tax credit hold on buyer accounts.',
        operationalImpact: 'Buyers will reject non-e-invoiced billing.'
      },
      impactScore: 95
    };

    setPolicies(prev => [simulatedNotice, ...prev]);
    setSelectedPolicy(simulatedNotice);
    setTasks(prev => [...simulatedNotice.tasks, ...prev]);
    savePolicyToDb(simulatedNotice);

    const newNotif: NotificationItem = {
      id: 'notif-' + Date.now(),
      title: 'CBIC Circular 208/2026 Notice Received',
      message: 'New critical regulation detected by ComplyAI. 1 task generated.',
      timestamp: 'Just now',
      type: 'risk',
      isRead: false
    };
    setNotifications(prev => [newNotif, ...prev]);
    saveNotificationToDb(newNotif);

    addToast('alert', '⚡ SIMULATED GOV NOTICE DETECTED', `New circular: "${simulatedNotice.title}". Task assigned to Marcus Vance.`);
  };

  const unreadCount = notifications.filter(n => !n.isRead).length;

  return (
    <div className={isDarkMode ? 'dark' : ''}>
      <div className={`min-h-screen font-sans flex flex-col transition-colors duration-500 selection:bg-indigo-500 selection:text-white ${
        isDarkMode ? 'bg-premium-dark text-slate-100' : 'bg-premium-light text-slate-900'
      }`}>
        {/* Sticky Top Header */}
        <HeaderNavbar
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          userRole={userRole}
          setUserRole={setUserRole}
          language={language}
          setLanguage={setLanguage}
          isDarkMode={isDarkMode}
          setIsDarkMode={setIsDarkMode}
          unreadNotificationCount={unreadCount}
          onSimulateNotice={handleSimulateNotice}
          onOpenAnalyzer={() => setActiveTab('analyzer')}
          onOpenCommandPalette={() => setIsCommandPaletteOpen(true)}
        />

        <div className="flex-1 flex relative">
          {/* Collapsible Left Sidebar */}
          {activeTab !== 'landing' && (
            <Sidebar
              activeTab={activeTab}
              setActiveTab={setActiveTab}
              isDarkMode={isDarkMode}
              isCollapsed={isSidebarCollapsed}
              setIsCollapsed={setIsSidebarCollapsed}
              unreadCount={unreadCount}
              userRole={userRole}
              language={language}
              onOpenCommandPalette={() => setIsCommandPaletteOpen(true)}
            />
          )}

          {/* Main Content Area */}
          <main className={`flex-1 w-full py-8 px-4 sm:px-6 lg:px-8 space-y-8 transition-all duration-300 ${
            activeTab !== 'landing' 
              ? isSidebarCollapsed ? 'md:ml-20' : 'md:ml-64'
              : 'max-w-7xl mx-auto'
          }`}>
            <ErrorBoundary>
              {/* View 1: Landing Page */}
              {activeTab === 'landing' && (
                <LandingPage
                  onTryDemo={() => setActiveTab('dashboard')}
                  onOpenAnalyzer={() => setActiveTab('analyzer')}
                  language={language}
                />
              )}

              {/* View 2: Executive Smart Dashboard */}
              {activeTab === 'dashboard' && (
                <SmartDashboard
                  policies={policies}
                  tasks={tasks}
                  userRole={userRole}
                  language={language}
                  recommendations={recommendations}
                  onNavigateTab={(tab) => setActiveTab(tab)}
                  onOpenAnalyzer={() => setActiveTab('analyzer')}
                  onSimulateNotice={handleSimulateNotice}
                />
              )}

              {/* View 3: AI Policy Analyzer */}
              {activeTab === 'analyzer' && (
                <PolicyAnalyzerView
                  policies={policies}
                  selectedPolicy={selectedPolicy}
                  onPolicyAnalyzed={handlePolicyAnalyzed}
                  onImportTasks={handleImportTasksToBoard}
                />
              )}

              {/* View 4: AI Risk & Penalty Estimator */}
              {activeTab === 'penalty-estimator' && (
                <AIRiskPenaltyEstimator
                  policies={policies}
                  onGenerateTasks={handleImportTasksToBoard}
                />
              )}

              {/* View 5: AI Assistant Chat */}
              {activeTab === 'assistant' && (
                <VoiceAssistantChat
                  policies={policies}
                  activePolicy={selectedPolicy}
                />
              )}

              {/* View 6: Auto Compliance Checklist */}
              {activeTab === 'checklist' && (
                <AutoChecklistView
                  tasks={tasks}
                  teamMembers={teamMembers}
                  onUpdateStatus={handleUpdateTaskStatus}
                  onAssignTask={handleAssignTask}
                  onSendReminder={handleSendReminder}
                  onAddTask={handleAddNewTask}
                />
              )}

              {/* View 7: Real-Time Automation Center */}
              {activeTab === 'automation' && (
                <AutomationCenter
                  onRunFullWorkflow={() => {
                    addToast('success', 'Automation Simulation Complete', 'All 8 automated steps executed cleanly!');
                    setActiveTab('dashboard');
                  }}
                />
              )}

              {/* View 8: Government Updates Feed */}
              {activeTab === 'updates' && (
                <GovUpdatesFeed
                  updates={SAMPLE_GOV_UPDATES}
                  onAnalyzeUpdate={(title, summary) => {
                    addToast('info', 'Importing Notice to Analyzer', `Analyzing "${title}"...`);
                    setActiveTab('analyzer');
                  }}
                />
              )}

              {/* View 9: Compliance Calendar */}
              {activeTab === 'calendar' && (
                <ComplianceCalendarView
                  policies={policies}
                  onTriggerReminder={(title) =>
                    addToast('alert', 'Reminder Dispatched', `Test deadline notification sent for "${title}".`)
                  }
                />
              )}

              {/* View 10: Smart Notifications */}
              {activeTab === 'notifications' && (
                <SmartNotificationCenter
                  notifications={notifications}
                  onMarkAllRead={() => {
                    setNotifications(prev => prev.map(n => ({ ...n, isRead: true })));
                    addToast('info', 'Notifications Updated', 'All notifications marked as read.');
                  }}
                />
              )}

              {/* View 11: Audit Report Generator */}
              {activeTab === 'audit' && (
                <AuditReportGenerator
                  policies={policies}
                  tasks={tasks}
                />
              )}

              {/* View 12: Document Vault */}
              {activeTab === 'vault' && (
                <DocumentVault
                  documents={vaultDocs}
                  onUploadDocument={handleAddVaultDocument}
                />
              )}

              {/* View 13: Team Management */}
              {activeTab === 'team' && (
                <TeamManagementView
                  teamMembers={teamMembers}
                  userRole={userRole}
                  onAddMember={handleAddTeamMember}
                />
              )}

              {/* View 14: Risk Heatmap & Analytics */}
              {activeTab === 'analytics' && (
                <AnalyticsDashboardView />
              )}

              {/* View 15: Admin Panel */}
              {activeTab === 'admin' && (
                <AdminPanel 
                  userRole={userRole} 
                  teamMembers={teamMembers}
                  onAddMember={handleAddTeamMember}
                  onSwitchRole={setUserRole}
                />
              )}

              {/* View 16: Profile Settings */}
              {activeTab === 'profile' && (
                <ProfilePage 
                  userRole={userRole} 
                  onShowToast={addToast}
                />
              )}
            </ErrorBoundary>
          </main>
        </div>

        {/* Global Command Palette Modal */}
        <CommandPaletteModal
          isOpen={isCommandPaletteOpen}
          onClose={() => setIsCommandPaletteOpen(false)}
          onNavigate={(tab) => setActiveTab(tab)}
          policies={policies}
          tasks={tasks}
          vaultDocs={vaultDocs}
        />

        {/* Floating Action Button (FAB) AI Assistant */}
        <FloatingAIAssistant policies={policies} />

        {/* Footer */}
        <footer className={`border-t py-6 text-xs transition-colors duration-300 print:hidden ${
          isDarkMode ? 'bg-[#070B14] border-slate-800/80 text-slate-400' : 'bg-white border-slate-200 text-slate-500'
        }`}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="flex items-center space-x-2">
              <span className="font-black text-indigo-500">ComplyAI</span>
              <span>— Autonomous Enterprise Compliance Officer • Built for High Growth & Enterprise OS</span>
            </div>
            <div className="font-mono text-[11px] text-slate-500">
              Enterprise Version 3.6 • AES-256 Encrypted
            </div>
          </div>
        </footer>

        {/* Toast Notification Stack */}
        <NotificationToast toasts={toasts} onDismiss={dismissToast} />
      </div>
    </div>
  );
}
