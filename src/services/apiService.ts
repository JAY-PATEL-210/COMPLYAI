import { PolicyNotice, ComplianceTask, TeamMember, DocumentVaultItem, NotificationItem, TaskStatus } from '../types';

export interface DatabaseState {
  policies: PolicyNotice[];
  tasks: ComplianceTask[];
  teamMembers: TeamMember[];
  documents: DocumentVaultItem[];
  notifications: NotificationItem[];
}

export async function fetchAllDatabaseData(): Promise<DatabaseState | null> {
  try {
    const res = await fetch('/api/db/all');
    if (!res.ok) throw new Error(`Server returned status ${res.status}`);
    const data = await res.json();
    if (data.success) {
      return {
        policies: data.policies || [],
        tasks: data.tasks || [],
        teamMembers: data.teamMembers || [],
        documents: data.documents || [],
        notifications: data.notifications || []
      };
    }
  } catch (err) {
    console.warn('Failed to fetch from SQLite database API, falling back to local memory state.', err);
  }
  return null;
}

export async function savePolicyToDb(policy: PolicyNotice): Promise<void> {
  try {
    await fetch('/api/policies', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(policy)
    });
  } catch (err) {
    console.error('Failed to save policy to SQLite DB:', err);
  }
}

export async function saveTaskToDb(task: ComplianceTask): Promise<void> {
  try {
    await fetch('/api/tasks', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(task)
    });
  } catch (err) {
    console.error('Failed to save task to SQLite DB:', err);
  }
}

export async function updateTaskStatusInDb(taskId: string, status: TaskStatus, completedAt?: string): Promise<void> {
  try {
    await fetch(`/api/tasks/${taskId}/status`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status, completedAt })
    });
  } catch (err) {
    console.error('Failed to update task status in SQLite DB:', err);
  }
}

export async function updateTaskAssigneeInDb(taskId: string, assigneeName: string, assigneeRole: string): Promise<void> {
  try {
    await fetch(`/api/tasks/${taskId}/assign`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ assigneeName, assigneeRole })
    });
  } catch (err) {
    console.error('Failed to update task assignee in SQLite DB:', err);
  }
}

export async function saveTeamMemberToDb(member: TeamMember): Promise<void> {
  try {
    await fetch('/api/team', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(member)
    });
  } catch (err) {
    console.error('Failed to save team member to SQLite DB:', err);
  }
}

export async function deleteTeamMemberFromDb(memberId: string): Promise<void> {
  try {
    await fetch(`/api/team/${memberId}`, {
      method: 'DELETE'
    });
  } catch (err) {
    console.error('Failed to delete team member from SQLite DB:', err);
  }
}

export async function saveDocumentToDb(doc: DocumentVaultItem): Promise<void> {
  try {
    await fetch('/api/documents', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(doc)
    });
  } catch (err) {
    console.error('Failed to save document to SQLite DB:', err);
  }
}

export async function saveNotificationToDb(notif: NotificationItem): Promise<void> {
  try {
    await fetch('/api/notifications', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(notif)
    });
  } catch (err) {
    console.error('Failed to save notification to SQLite DB:', err);
  }
}

export async function markAllNotificationsReadInDb(): Promise<void> {
  try {
    await fetch('/api/notifications/read-all', {
      method: 'PUT'
    });
  } catch (err) {
    console.error('Failed to mark notifications read in SQLite DB:', err);
  }
}
