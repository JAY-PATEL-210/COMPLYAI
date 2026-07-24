export type RiskLevel = 'Critical' | 'High' | 'Moderate' | 'Low';
export type PolicyStatus = 'New' | 'Analyzing' | 'Action Needed' | 'In Progress' | 'Compliant';
export type TaskPriority = 'Critical' | 'High' | 'Medium' | 'Low';
export type TaskStatus = 'To Do' | 'In Progress' | 'In Review' | 'Completed';
export type BusinessCategory = 'HR & Labor' | 'Tax & Accounting' | 'Data Privacy & Security' | 'OSHA & Workplace Safety' | 'Licensing & Permits' | 'Environmental & Health';
export type UserRole = 'Business Owner' | 'Compliance Manager' | 'Employee' | 'Admin';
export type LanguageCode = 'en' | 'gu' | 'hi';

export interface DepartmentImpact {
  department: string;
  level: RiskLevel;
  summary: string;
  financialImpact: string;
  keyRisk: string;
}

export interface RequiredAction {
  id: string;
  action: string;
  timeframe: 'Immediate' | '30 Days' | '60 Days' | '90 Days';
  department: string;
  status: 'Pending' | 'Completed';
}

export interface ComplianceTask {
  id: string;
  policyId: string;
  policyTitle: string;
  title: string;
  category: BusinessCategory;
  description: string;
  assigneeName: string;
  assigneeRole: string;
  priority: TaskPriority;
  status: TaskStatus;
  dueDate: string; // ISO YYYY-MM-DD
  estimatedDays: number;
  verificationStep: string;
  verificationNote?: string;
  completedAt?: string;
}

export interface PolicyNotice {
  id: string;
  title: string;
  agency: string;
  jurisdiction: 'Federal' | 'State' | 'Local';
  category: BusinessCategory;
  publishedDate: string;
  effectiveDate: string;
  status: PolicyStatus;
  riskLevel: RiskLevel;
  summary: string;
  plainLanguageOverview: string;
  whatChangedText: string;
  potentialFines: string;
  rawDocumentText?: string;
  sourceUrl?: string;
  impactByDept: DepartmentImpact[];
  requiredActions: RequiredAction[];
  tasks: ComplianceTask[];
  // Enterprise Policy Highlight Features:
  oldPolicyText?: string;
  newPolicyText?: string;
  diffHighlights?: { field: string; oldVal: string; newVal: string; impact: string }[];
  consequencesIfIgnored?: {
    financialPenalty: string;
    legalRisk: string;
    operationalImpact: string;
  };
  impactScore?: number; // 0-100
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  email: string;
  department: string;
  avatarColor?: string;
  avatarUrl?: string;
  activeTaskCount?: number;
  assignedTasksCount?: number;
  completedTasksCount?: number;
}

export interface AuditReport {
  id: string;
  policyId: string;
  policyTitle: string;
  agency: string;
  generatedAt: string;
  complianceScore: number;
  totalTasks: number;
  completedTasks: number;
  executiveSummary: string;
  departmentImpacts: DepartmentImpact[];
  taskLogs: {
    title: string;
    assignee: string;
    status: TaskStatus;
    dueDate: string;
    completedAt?: string;
  }[];
  auditorSignoff: string;
  verificationHash: string;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
  policyContextId?: string;
  suggestedFollowups?: string[];
  isVoiceInput?: boolean;
}

export interface GovUpdate {
  id: string;
  title: string;
  agency: string;
  department: BusinessCategory;
  date: string;
  riskLevel: RiskLevel;
  summary: string;
  fullContent: string;
  isNew?: boolean;
}

export interface DocumentVaultItem {
  id: string;
  title: string;
  category: BusinessCategory | 'Certificates' | 'Licenses' | 'Contracts' | 'Audit Reports';
  fileType: 'PDF' | 'DOCX' | 'PNG' | 'ZIP';
  fileSize: string;
  uploadedDate: string;
  uploadDate?: string;
  expiryDate?: string;
  tags?: string[];
  aiSummary?: string;
  uploadedBy?: string;
  verificationHash?: string;
  status?: string;
  downloadUrl?: string;
}

export interface NotificationItem {
  id: string;
  type: 'circular' | 'deadline' | 'risk' | 'completed' | 'system';
  title: string;
  message: string;
  timestamp: string;
  isRead: boolean;
  channelPreview?: {
    emailSent: boolean;
    whatsappSent: boolean;
  };
}

export interface AIRecommendation {
  id: string;
  title: string;
  description: string;
  impactScore: number;
  category: BusinessCategory;
  actionText: string;
  actionTab: string;
  urgency: 'Critical' | 'High' | 'Medium';
}
