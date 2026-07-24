import { PolicyNotice, TeamMember, GovUpdate, DocumentVaultItem, NotificationItem, AIRecommendation } from '../types';
import { getAvatarUrl } from '../utils/avatarHelper';

export const SAMPLE_TEAM_MEMBERS: TeamMember[] = [
  { id: 'tm-5', name: 'Jay Patel', role: 'Compliance Manager', email: 'jay.patel@apexsol.com', department: 'Tax & Finance', avatarColor: 'bg-blue-600', activeTaskCount: 0, assignedTasksCount: 0, completedTasksCount: 0, avatarUrl: getAvatarUrl('Jay Patel', 'male') },
  { id: 'tm-1', name: 'Sarah Jenkins', role: 'Compliance Officer & HR Dir', email: 'sarah.j@apexsol.com', department: 'HR & Operations', avatarColor: 'bg-indigo-600', activeTaskCount: 3, assignedTasksCount: 3, completedTasksCount: 1, avatarUrl: getAvatarUrl('Sarah Jenkins', 'female') },
  { id: 'tm-2', name: 'Marcus Vance', role: 'Chief Financial Officer', email: 'm.vance@apexsol.com', department: 'Finance & Tax', avatarColor: 'bg-emerald-600', activeTaskCount: 2, assignedTasksCount: 2, completedTasksCount: 0, avatarUrl: getAvatarUrl('Marcus Vance', 'male') },
  { id: 'tm-3', name: 'Elena Rostova', role: 'IT & Data Protection Lead', email: 'elena.r@apexsol.com', department: 'IT & Data Privacy', avatarColor: 'bg-purple-600', activeTaskCount: 2, assignedTasksCount: 2, completedTasksCount: 0, avatarUrl: getAvatarUrl('Elena Rostova', 'female') },
  { id: 'tm-4', name: 'James Miller', role: 'Safety & Facilities Manager', email: 'james.m@apexsol.com', department: 'Workplace Safety', avatarColor: 'bg-amber-600', activeTaskCount: 1, assignedTasksCount: 1, completedTasksCount: 0, avatarUrl: getAvatarUrl('James Miller', 'male') },
];

export const PRESET_POLICIES: PolicyNotice[] = [
  {
    id: 'pol-gst-2026',
    title: 'Ministry of Finance & Tax: Mandatory E-Invoicing & Input Tax Credit (ITC) Reconciliation Rule',
    agency: 'Central Board of Indirect Taxes and Customs (CBIC) / IRS',
    jurisdiction: 'Federal',
    category: 'Tax & Accounting',
    publishedDate: '2026-06-15',
    effectiveDate: '2026-08-31',
    status: 'Action Needed',
    riskLevel: 'Critical',
    summary: 'All registered commercial entities with annual turnover exceeding $500,000 must generate e-invoices directly via government portal and complete real-time ITC reconciliation prior to monthly filings.',
    plainLanguageOverview: 'If your business generates over $500k annually, you can no longer issue manual invoices or defer monthly tax credit matches. Invoices must be registered via API within 7 days of issue, or input tax credits will be disallowed.',
    whatChangedText: '• Turnover eligibility threshold reduced from $1.5M to $500k.\n• Mandatory 7-day e-invoice reporting window.\n• Auto-disallowance of mismatched Input Tax Credits on GSTR-3B / Tax Form 1040.',
    potentialFines: 'Penalty of $2,500 per unregistered invoice + 18% annual interest on delayed ITC reversals.',
    sourceUrl: 'https://cbic.gov.in/notifications/e-invoicing-2026',
    oldPolicyText: `Section 48(B) [2022 Archive]:
Registered taxpayers with aggregate turnover exceeding $1,500,000 shall register B2B invoices on the e-invoice portal within 30 days of invoice date. Input tax credits may be reconciled quarterly.`,
    newPolicyText: `Section 48(B) [2026 Enforcement Directive]:
Taxpayers with aggregate turnover exceeding $500,000 MUST generate Invoice Reference Numbers (IRN) within 7 days of invoice issue date. Automated cross-matching will lock ITC claims if counterparty filing is unverified.`,
    diffHighlights: [
      { field: 'Turnover Threshold', oldVal: '$1,500,000', newVal: '$500,000', impact: 'Includes 65% more small businesses' },
      { field: 'Reporting Window', oldVal: '30 Days', newVal: '7 Days', impact: 'Requires daily automated accounting integration' },
      { field: 'Reconciliation', oldVal: 'Quarterly', newVal: 'Real-time Monthly', impact: 'Immediate audit risk on tax credits' }
    ],
    consequencesIfIgnored: {
      financialPenalty: 'Up to $25,000 cumulative penalty per tax quarter + disallowance of $42,000 in claimed tax credits.',
      legalRisk: 'High. Automatic tax clearance hold and audit summons issued by government tax authority.',
      operationalImpact: 'Inability to issue legally valid B2B invoices to primary corporate clients.'
    },
    impactScore: 94,
    impactByDept: [
      { department: 'Finance & Tax', level: 'Critical', summary: 'Upgrade ERP software to support e-invoicing API integration.', financialImpact: '$1,200 software upgrade fee', keyRisk: 'Inability to claim input tax credits' },
      { department: 'Sales & Invoicing', level: 'High', summary: 'Train sales staff on 7-day invoice upload deadline.', financialImpact: '10 hours staff training', keyRisk: 'Delayed customer payments' }
    ],
    requiredActions: [
      { id: 'act-gst-1', action: 'Audit accounting system for e-invoice API compliance', timeframe: 'Immediate', department: 'Finance & Tax', status: 'Pending' },
      { id: 'act-gst-2', action: 'Setup automated monthly ITC reconciliation routine', timeframe: '30 Days', department: 'Finance & Tax', status: 'Pending' }
    ],
    tasks: [
      {
        id: 'task-gst-1',
        policyId: 'pol-gst-2026',
        policyTitle: 'Mandatory E-Invoicing & ITC Reconciliation Rule',
        title: 'Configure E-Invoicing API Gateway in Accounting Software',
        category: 'Tax & Accounting',
        description: 'Connect accounting package (QuickBooks/Tally/Xero) to official e-invoice portal credentials and perform end-to-end test invoice upload.',
        assigneeName: 'Marcus Vance',
        assigneeRole: 'Chief Financial Officer',
        priority: 'Critical',
        status: 'In Progress',
        dueDate: '2026-08-10',
        estimatedDays: 3,
        verificationStep: 'System generated IRN QR code on test invoice copy.'
      },
      {
        id: 'task-gst-2',
        policyId: 'pol-gst-2026',
        policyTitle: 'Mandatory E-Invoicing & ITC Reconciliation Rule',
        title: 'Conduct Monthly Vendor Input Tax Credit Audit',
        category: 'Tax & Accounting',
        description: 'Verify that all vendors have uploaded corresponding invoices to prevent disallowance of input tax credit claims.',
        assigneeName: 'Marcus Vance',
        assigneeRole: 'Chief Financial Officer',
        priority: 'High',
        status: 'To Do',
        dueDate: '2026-08-25',
        estimatedDays: 2,
        verificationStep: 'Exported ITC reconciliation summary report.'
      }
    ]
  },
  {
    id: 'pol-flsa-overtime-2026',
    title: 'Department of Labor (DOL) / Labor Law: Updated Salary Threshold for Overtime Exemptions',
    agency: 'Department of Labor / Ministry of Labour',
    jurisdiction: 'Federal',
    category: 'HR & Labor',
    publishedDate: '2026-04-20',
    effectiveDate: '2026-09-01',
    status: 'In Progress',
    riskLevel: 'High',
    summary: 'Raises the executive, administrative, and professional employee exempt salary threshold to $58,656 annually ($1,128/week). Staff earning under this threshold must receive 1.5x overtime pay.',
    plainLanguageOverview: 'You must review all salaried staff currently earning under $58,656. You must either raise their salary to remain exempt from overtime or convert them to hourly status with clock-in overtime logs.',
    whatChangedText: '• Minimum salary threshold increased from $43,888 to $58,656.\n• Automatic triennial threshold index updates.\n• Stricter job duty audit requirements.',
    potentialFines: 'Back pay for all unrecorded overtime hours + double liquidated damages + $2,400 civil penalty per violation.',
    sourceUrl: 'https://dol.gov/agencies/whd/overtime-2026',
    oldPolicyText: `FLSA Standard Exemption [Previous]:
Salaried employees earning at least $844 per week ($43,888 per year) who perform executive, administrative, or professional duties are exempt from overtime pay requirements.`,
    newPolicyText: `FLSA Standard Exemption [2026 Enforcement]:
Salaried employees earning at least $1,128 per week ($58,656 per year) qualify for executive/administrative exemption. All employees under this salary level MUST receive 1.5x overtime pay for hours worked over 40 hours per week.`,
    diffHighlights: [
      { field: 'Annual Salary Floor', oldVal: '$43,888 ($844/wk)', newVal: '$58,656 ($1,128/wk)', impact: '$14,768 annual salary gap per affected worker' },
      { field: 'Overtime Rule', oldVal: 'Exempt if duties met', newVal: 'Strictly non-exempt under $58.6k', impact: 'Requires time tracking for mid-tier staff' }
    ],
    consequencesIfIgnored: {
      financialPenalty: 'Average back pay assessment of $18,500 per misclassified employee + equal liquidated damages.',
      legalRisk: 'Class-action wage and hour lawsuit filed by labor department or employee attorneys.',
      operationalImpact: 'Severe employee morale breakdown and unexpected wage liability.'
    },
    impactScore: 88,
    impactByDept: [
      { department: 'HR & Operations', level: 'High', summary: 'Audit 18 salaried staff roles currently earning between $44,000 and $58,000.', financialImpact: 'Estimated $12,000 salary adjustment pool', keyRisk: 'Class-action overtime wage claims' }
    ],
    requiredActions: [
      { id: 'act-flsa-1', action: 'Audit salaried staff payroll against $58,656 threshold', timeframe: 'Immediate', department: 'HR & Operations', status: 'Completed' },
      { id: 'act-flsa-2', action: 'Issue updated offer letters or time-tracking guidelines', timeframe: '30 Days', department: 'HR & Operations', status: 'Pending' }
    ],
    tasks: [
      {
        id: 'task-flsa-1',
        policyId: 'pol-flsa-overtime-2026',
        policyTitle: 'Updated Salary Threshold for Overtime Exemptions',
        title: 'Execute Payroll Salary Audit for Exempt Staff',
        category: 'HR & Labor',
        description: 'Identify all full-time salaried staff earning under $58,656/yr. Calculate cost comparison between salary increase vs hourly overtime compensation.',
        assigneeName: 'Sarah Jenkins',
        assigneeRole: 'Compliance Officer & HR Dir',
        priority: 'High',
        status: 'Completed',
        dueDate: '2026-07-15',
        estimatedDays: 4,
        verificationStep: 'Executive salary review matrix spreadsheet signed by CFO.',
        completedAt: '2026-07-14'
      },
      {
        id: 'task-flsa-2',
        policyId: 'pol-flsa-overtime-2026',
        policyTitle: 'Updated Salary Threshold for Overtime Exemptions',
        title: 'Update Employee Handbook & Time Tracking Software Policy',
        category: 'HR & Labor',
        description: 'Publish updated handbook policies regarding mandatory timekeeping for reclassified employees and train department managers.',
        assigneeName: 'Sarah Jenkins',
        assigneeRole: 'Compliance Officer & HR Dir',
        priority: 'Medium',
        status: 'In Progress',
        dueDate: '2026-08-15',
        estimatedDays: 2,
        verificationStep: 'Signed handbook acknowledgment receipts from all reclassified staff.'
      }
    ]
  },
  {
    id: 'pol-ftc-privacy-2026',
    title: 'FTC & Data Protection: Mandatory Small Business Written Information Security Program (WISP)',
    agency: 'Federal Trade Commission / Data Protection Authority',
    jurisdiction: 'Federal',
    category: 'Data Privacy & Security',
    publishedDate: '2026-03-10',
    effectiveDate: '2026-10-01',
    status: 'Action Needed',
    riskLevel: 'Critical',
    summary: 'Requires any business holding customer payment records, SSNs, or sensitive health data to maintain a written cybersecurity protocol, multi-factor authentication (MFA), and annual penetration testing.',
    plainLanguageOverview: 'You must document a Written Information Security Program (WISP), enforce MFA on all employee accounts, and log data access controls. Informal security policies are no longer legally compliant.',
    whatChangedText: '• Mandatory Written Information Security Plan (WISP) document.\n• MFA required for all cloud and database logins.\n• Incident response plan must be tested annually.',
    potentialFines: 'Fines up to $50,120 per violation FTC enforcement action.',
    sourceUrl: 'https://ftc.gov/safeguards-rule-wisp-2026',
    oldPolicyText: `Safeguards Rule [Previous Guidelines]:
Financial institutions and entities handling sensitive customer information are encouraged to maintain reasonable data security safeguards suitable to company size.`,
    newPolicyText: `Safeguards Rule [2026 Mandatory Standards]:
ALL businesses holding customer financial or personal data MUST maintain a formal Written Information Security Program (WISP), appoint a designated Qualified Individual, and mandate Multi-Factor Authentication (MFA) across all digital assets.`,
    diffHighlights: [
      { field: 'WISP Requirement', oldVal: 'Encouraged', newVal: 'Mandatory Written Plan', impact: 'Requires documented policy manual' },
      { field: 'Authentication', oldVal: 'Single password allowed', newVal: 'Strict MFA Enforced', impact: 'IT deployment required across all endpoints' }
    ],
    consequencesIfIgnored: {
      financialPenalty: 'Up to $50,120 fine per FTC violation + mandatory 20-year consent decree security auditing.',
      legalRisk: 'Extremely High. Individual officer liability and loss of merchant card processing licenses.',
      operationalImpact: 'Immediate suspension of online payment processing gateway.'
    },
    impactScore: 91,
    impactByDept: [
      { department: 'IT & Data Privacy', level: 'Critical', summary: 'Enforce MFA on all employee Google Workspaces, Microsoft 365, and CRM tools.', financialImpact: '$600 MFA hardware key & license cost', keyRisk: 'FTC compliance audit failure' }
    ],
    requiredActions: [
      { id: 'act-ftc-1', action: 'Draft company Written Information Security Program (WISP)', timeframe: '30 Days', department: 'IT & Data Privacy', status: 'Pending' },
      { id: 'act-ftc-2', action: 'Enable mandatory MFA across all cloud accounts', timeframe: 'Immediate', department: 'IT & Data Privacy', status: 'Pending' }
    ],
    tasks: [
      {
        id: 'task-ftc-1',
        policyId: 'pol-ftc-privacy-2026',
        policyTitle: 'Mandatory Small Business Written Information Security Program (WISP)',
        title: 'Draft & Publish Company Information Security Plan (WISP)',
        category: 'Data Privacy & Security',
        description: 'Complete the FTC WISP policy template covering data encryption, backup schedules, employee offboarding procedures, and vendor risk management.',
        assigneeName: 'Elena Rostova',
        assigneeRole: 'IT & Data Protection Lead',
        priority: 'Critical',
        status: 'To Do',
        dueDate: '2026-09-01',
        estimatedDays: 5,
        verificationStep: 'Signed WISP policy document uploaded to company document vault.'
      }
    ]
  }
];

export const SAMPLE_GOV_UPDATES: GovUpdate[] = [
  {
    id: 'gov-1',
    title: 'CBIC Circular No. 208/2026: Clarification on Input Tax Credit Availability on Commercial Vehicles',
    agency: 'Central Board of Indirect Taxes & Customs',
    department: 'Tax & Accounting',
    date: '2026-07-20',
    riskLevel: 'Moderate',
    summary: 'Clarifies conditions under which MSMEs can claim input tax credit on leased commercial delivery trucks and utility vans.',
    fullContent: 'The Board clarifies that ITC shall be available for vehicles used exclusively for transportation of goods or staff exceeding 13 seating capacity.',
    isNew: true
  },
  {
    id: 'gov-2',
    title: 'OSHA Advisory 2026-09: Heat Illness Prevention Standard for Indoor Warehouses & Kitchens',
    agency: 'Occupational Safety and Health Administration',
    department: 'OSHA & Workplace Safety',
    date: '2026-07-18',
    riskLevel: 'High',
    summary: 'Requires indoor facilities exceeding 80°F heat index to provide mandatory 10-minute cool-down breaks every 2 hours and shaded hydration stations.',
    fullContent: 'Employers must measure indoor heat index daily and maintain logbooks for facility inspections.',
    isNew: true
  },
  {
    id: 'gov-3',
    title: 'State Licensing Board: Annual Commercial Shop & Establishment Renewal Online Migration',
    agency: 'Department of Consumer & Business Services',
    department: 'Licensing & Permits',
    date: '2026-07-10',
    riskLevel: 'Low',
    summary: 'All shop & establishment license renewals must now be submitted through the unified digital portal 30 days prior to expiry.',
    fullContent: 'Paper applications will no longer be accepted after August 31, 2026.',
    isNew: false
  }
];

export const SAMPLE_DOCUMENT_VAULT: DocumentVaultItem[] = [
  {
    id: 'doc-1',
    title: 'Official GST / Sales Tax Registration Certificate',
    category: 'Certificates',
    fileType: 'PDF',
    fileSize: '1.4 MB',
    uploadedDate: '2026-01-15',
    expiryDate: '2030-12-31',
    tags: ['GST', 'Tax', 'Registration', 'Official'],
    aiSummary: 'Verified government tax identification certificate. Registration Number: 27AAACA123411Z5.'
  },
  {
    id: 'doc-2',
    title: 'Commercial Shop & Establishment Operation License',
    category: 'Licenses',
    fileType: 'PDF',
    fileSize: '850 KB',
    uploadedDate: '2025-08-10',
    expiryDate: '2026-08-15',
    tags: ['License', 'Municipality', 'Shop Act'],
    aiSummary: 'Municipal operating permit for primary headquarters. Renewal due in under 30 days.'
  },
  {
    id: 'doc-3',
    title: 'Employee Handbook & FLSA Overtime Policy 2026 Edition',
    category: 'Contracts',
    fileType: 'DOCX',
    fileSize: '3.2 MB',
    uploadedDate: '2026-05-01',
    tags: ['HR', 'Handbook', 'FLSA', 'Overtime'],
    aiSummary: 'Updated company policy manual containing salary exemption classifications and workplace safety standards.'
  },
  {
    id: 'doc-4',
    title: 'Written Information Security Program (WISP) FTC Compliance',
    category: 'Audit Reports',
    fileType: 'PDF',
    fileSize: '2.1 MB',
    uploadedDate: '2026-06-20',
    tags: ['FTC', 'WISP', 'Cybersecurity', 'Privacy'],
    aiSummary: 'Comprehensive data protection protocol document defining MFA rules, data backup schedules, and incident response procedures.'
  }
];

export const SAMPLE_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'notif-1',
    type: 'circular',
    title: 'New Government Circular Detected',
    message: 'CBIC issued Circular 208/2026 regarding Input Tax Credit rules on commercial vehicles.',
    timestamp: '10 mins ago',
    isRead: false,
    channelPreview: { emailSent: true, whatsappSent: true }
  },
  {
    id: 'notif-2',
    type: 'deadline',
    title: 'Upcoming Compliance Deadline: 18 Days Left',
    message: 'Shop & Establishment operating permit renewal deadline is approaching on August 15, 2026.',
    timestamp: '2 hours ago',
    isRead: false,
    channelPreview: { emailSent: true, whatsappSent: true }
  },
  {
    id: 'notif-3',
    type: 'risk',
    title: 'High-Risk Action Item Required',
    message: 'FTC Safeguards WISP requirement mandates MFA activation for 4 remaining team members.',
    timestamp: '1 day ago',
    isRead: true,
    channelPreview: { emailSent: true, whatsappSent: false }
  },
  {
    id: 'notif-4',
    type: 'completed',
    title: 'Task Marked Completed by Sarah Jenkins',
    message: 'FLSA Payroll Salary Audit for Exempt Staff completed successfully.',
    timestamp: '2 days ago',
    isRead: true
  }
];

export const SAMPLE_RECOMMENDATIONS: AIRecommendation[] = [
  {
    id: 'rec-1',
    title: 'Renew Shop & Establishment Operating License',
    description: 'Your municipal commercial license expires on August 15, 2026. Submit digital renewal form now to prevent $500 late fee.',
    impactScore: 92,
    category: 'Licensing & Permits',
    actionText: 'Open Document Vault & Renew',
    actionTab: 'vault',
    urgency: 'Critical'
  },
  {
    id: 'rec-2',
    title: 'Configure E-Invoicing API for 7-Day Deadline',
    description: 'New GST/Tax mandate requires IRN generation within 7 days. Enable automated integration to safeguard Input Tax Credits.',
    impactScore: 95,
    category: 'Tax & Accounting',
    actionText: 'Go to Auto Checklist',
    actionTab: 'checklist',
    urgency: 'Critical'
  },
  {
    id: 'rec-3',
    title: 'Enforce MFA Across All Customer CRM Logins',
    description: 'FTC Safeguards Rule requires multi-factor authentication for staff accessing financial records to prevent privacy breach fines.',
    impactScore: 88,
    category: 'Data Privacy & Security',
    actionText: 'Review WISP Task',
    actionTab: 'checklist',
    urgency: 'High'
  }
];
