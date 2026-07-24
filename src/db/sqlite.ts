import Database from 'better-sqlite3';
import path from 'path';
import fs from 'fs';
import { PolicyNotice, ComplianceTask, TeamMember, DocumentVaultItem, NotificationItem, AuditReport } from '../types';

const dbPath = path.resolve(process.cwd(), 'complyai.db');
const db = new Database(dbPath);

// Enable WAL (Write-Ahead Logging) for fast concurrent reads and writes
db.pragma('journal_mode = WAL');

// Initialize database schema
export function initDatabase() {
  db.exec(`
    CREATE TABLE IF NOT EXISTS policies (
      id TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      agency TEXT,
      jurisdiction TEXT,
      category TEXT,
      publishedDate TEXT,
      effectiveDate TEXT,
      status TEXT,
      riskLevel TEXT,
      summary TEXT,
      plainLanguageOverview TEXT,
      whatChangedText TEXT,
      potentialFines TEXT,
      impactScore INTEGER,
      data JSON NOT NULL,
      createdAt TEXT DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS tasks (
      id TEXT PRIMARY KEY,
      policyId TEXT,
      policyTitle TEXT,
      title TEXT NOT NULL,
      category TEXT,
      description TEXT,
      assigneeName TEXT,
      assigneeRole TEXT,
      priority TEXT,
      status TEXT,
      dueDate TEXT,
      estimatedDays INTEGER,
      verificationStep TEXT,
      verificationNote TEXT,
      completedAt TEXT,
      createdAt TEXT DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS team_members (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      role TEXT,
      email TEXT,
      department TEXT,
      avatarColor TEXT,
      avatarUrl TEXT,
      activeTaskCount INTEGER DEFAULT 0,
      assignedTasksCount INTEGER DEFAULT 0,
      completedTasksCount INTEGER DEFAULT 0,
      createdAt TEXT DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS documents (
      id TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      category TEXT,
      fileType TEXT,
      fileSize TEXT,
      uploadedDate TEXT,
      expiryDate TEXT,
      verificationHash TEXT,
      data JSON NOT NULL,
      createdAt TEXT DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS notifications (
      id TEXT PRIMARY KEY,
      type TEXT,
      title TEXT NOT NULL,
      message TEXT,
      timestamp TEXT,
      isRead INTEGER DEFAULT 0,
      createdAt TEXT DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS audit_reports (
      id TEXT PRIMARY KEY,
      policyId TEXT,
      generatedAt TEXT,
      verificationHash TEXT,
      executiveSummary TEXT,
      data JSON NOT NULL,
      createdAt TEXT DEFAULT (datetime('now'))
    );
  `);
}

// ----------------------------------------------------
// POLICIES
// ----------------------------------------------------
export function getAllPolicies(): PolicyNotice[] {
  const rows = db.prepare('SELECT data FROM policies ORDER BY createdAt DESC').all() as { data: string }[];
  return rows.map(r => JSON.parse(r.data));
}

export function insertPolicy(policy: PolicyNotice): PolicyNotice {
  const stmt = db.prepare(`
    INSERT OR REPLACE INTO policies (id, title, agency, jurisdiction, category, publishedDate, effectiveDate, status, riskLevel, summary, plainLanguageOverview, whatChangedText, potentialFines, impactScore, data)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);
  stmt.run(
    policy.id,
    policy.title,
    policy.agency || '',
    policy.jurisdiction || '',
    policy.category || '',
    policy.publishedDate || '',
    policy.effectiveDate || '',
    policy.status || 'New',
    policy.riskLevel || 'Moderate',
    policy.summary || '',
    policy.plainLanguageOverview || '',
    policy.whatChangedText || '',
    policy.potentialFines || '',
    policy.impactScore || 50,
    JSON.stringify(policy)
  );

  // Also save associated tasks if present
  if (policy.tasks && policy.tasks.length > 0) {
    for (const task of policy.tasks) {
      insertTask(task);
    }
  }

  return policy;
}

// ----------------------------------------------------
// TASKS
// ----------------------------------------------------
export function getAllTasks(): ComplianceTask[] {
  const rows = db.prepare('SELECT * FROM tasks ORDER BY createdAt DESC').all() as any[];
  return rows.map(r => ({
    id: r.id,
    policyId: r.policyId,
    policyTitle: r.policyTitle,
    title: r.title,
    category: r.category,
    description: r.description,
    assigneeName: r.assigneeName,
    assigneeRole: r.assigneeRole,
    priority: r.priority,
    status: r.status,
    dueDate: r.dueDate,
    estimatedDays: r.estimatedDays,
    verificationStep: r.verificationStep,
    verificationNote: r.verificationNote,
    completedAt: r.completedAt
  }));
}

export function insertTask(task: ComplianceTask): ComplianceTask {
  const stmt = db.prepare(`
    INSERT OR REPLACE INTO tasks (id, policyId, policyTitle, title, category, description, assigneeName, assigneeRole, priority, status, dueDate, estimatedDays, verificationStep, verificationNote, completedAt)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);
  stmt.run(
    task.id,
    task.policyId || '',
    task.policyTitle || '',
    task.title,
    task.category || 'HR & Labor',
    task.description || '',
    task.assigneeName || 'Unassigned',
    task.assigneeRole || 'Member',
    task.priority || 'Medium',
    task.status || 'To Do',
    task.dueDate || '',
    task.estimatedDays || 1,
    task.verificationStep || '',
    task.verificationNote || '',
    task.completedAt || ''
  );
  return task;
}

export function updateTaskStatus(id: string, status: string, completedAt?: string): boolean {
  const stmt = db.prepare('UPDATE tasks SET status = ?, completedAt = COALESCE(?, completedAt) WHERE id = ?');
  const result = stmt.run(status, completedAt || null, id);
  return result.changes > 0;
}

export function assignTask(id: string, assigneeName: string, assigneeRole: string): boolean {
  const stmt = db.prepare('UPDATE tasks SET assigneeName = ?, assigneeRole = ? WHERE id = ?');
  const result = stmt.run(assigneeName, assigneeRole, id);
  return result.changes > 0;
}

// ----------------------------------------------------
// TEAM MEMBERS
// ----------------------------------------------------
export function getAllTeamMembers(): TeamMember[] {
  const rows = db.prepare('SELECT * FROM team_members ORDER BY createdAt ASC').all() as any[];
  return rows.map(r => ({
    id: r.id,
    name: r.name,
    role: r.role,
    email: r.email,
    department: r.department,
    avatarColor: r.avatarColor,
    avatarUrl: r.avatarUrl,
    activeTaskCount: r.activeTaskCount,
    assignedTasksCount: r.assignedTasksCount,
    completedTasksCount: r.completedTasksCount
  }));
}

export function insertTeamMember(member: TeamMember): TeamMember {
  const stmt = db.prepare(`
    INSERT OR REPLACE INTO team_members (id, name, role, email, department, avatarColor, avatarUrl, activeTaskCount, assignedTasksCount, completedTasksCount)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);
  stmt.run(
    member.id,
    member.name,
    member.role,
    member.email,
    member.department,
    member.avatarColor || '',
    member.avatarUrl || '',
    member.activeTaskCount || 0,
    member.assignedTasksCount || 0,
    member.completedTasksCount || 0
  );
  return member;
}

export function deleteTeamMember(id: string): boolean {
  const stmt = db.prepare('DELETE FROM team_members WHERE id = ?');
  const result = stmt.run(id);
  return result.changes > 0;
}

// ----------------------------------------------------
// DOCUMENTS
// ----------------------------------------------------
export function getAllDocuments(): DocumentVaultItem[] {
  const rows = db.prepare('SELECT data FROM documents ORDER BY createdAt DESC').all() as { data: string }[];
  return rows.map(r => JSON.parse(r.data));
}

export function insertDocument(doc: DocumentVaultItem): DocumentVaultItem {
  const stmt = db.prepare(`
    INSERT OR REPLACE INTO documents (id, title, category, fileType, fileSize, uploadedDate, expiryDate, verificationHash, data)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);
  stmt.run(
    doc.id,
    doc.title,
    doc.category || '',
    doc.fileType || 'PDF',
    doc.fileSize || '1 MB',
    doc.uploadedDate || doc.uploadDate || new Date().toISOString().split('T')[0],
    doc.expiryDate || '',
    doc.verificationHash || '',
    JSON.stringify(doc)
  );
  return doc;
}

// ----------------------------------------------------
// NOTIFICATIONS
// ----------------------------------------------------
export function getAllNotifications(): NotificationItem[] {
  const rows = db.prepare('SELECT * FROM notifications ORDER BY createdAt DESC').all() as any[];
  return rows.map(r => ({
    id: r.id,
    type: r.type,
    title: r.title,
    message: r.message,
    timestamp: r.timestamp,
    isRead: Boolean(r.isRead)
  }));
}

export function insertNotification(notif: NotificationItem): NotificationItem {
  const stmt = db.prepare(`
    INSERT OR REPLACE INTO notifications (id, type, title, message, timestamp, isRead)
    VALUES (?, ?, ?, ?, ?, ?)
  `);
  stmt.run(
    notif.id,
    notif.type,
    notif.title,
    notif.message,
    notif.timestamp,
    notif.isRead ? 1 : 0
  );
  return notif;
}

export function markAllNotificationsRead(): void {
  db.prepare('UPDATE notifications SET isRead = 1').run();
}

// ----------------------------------------------------
// SEEDING DATABASE IF EMPTY
// ----------------------------------------------------
export function seedDatabaseIfEmpty(
  samplePolicies: PolicyNotice[],
  sampleTeamMembers: TeamMember[],
  sampleVaultDocs: DocumentVaultItem[],
  sampleNotifications: NotificationItem[]
) {
  initDatabase();

  const countPolicies = (db.prepare('SELECT count(*) as count FROM policies').get() as any).count;
  if (countPolicies === 0) {
    console.log('📦 Seeding SQLite database with default ComplyAI datasets...');
    for (const p of samplePolicies) {
      insertPolicy(p);
    }
    for (const m of sampleTeamMembers) {
      insertTeamMember(m);
    }
    for (const d of sampleVaultDocs) {
      insertDocument(d);
    }
    for (const n of sampleNotifications) {
      insertNotification(n);
    }
    console.log('✅ SQLite database successfully seeded!');
  }
}
