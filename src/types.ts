/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface User {
  id: string;
  email: string;
  username: string;
  streakCount: number;
  lastCompletedDate: string | null;
}

export interface InterviewGoal {
  id: string;
  title: string; // "Software Engineer - Google", etc.
  company: string;
  targetDate: string;
  status: 'active' | 'archived' | 'completed';
  ownerId: string;
  createdAt: string;
}

export interface GoalTask {
  id: string; // clientUUID or serverID
  goalId: string;
  title: string;
  dueDate: string;
  priority: 'low' | 'medium' | 'high';
  progress: number; // 0-100
  completed: boolean;
  inProgress: boolean;
  lastModified: number;
}

export interface Skill {
  id: string;
  goalId: string;
  name: string;
  confidenceLevel: number; // 1-5
  status: 'not_started' | 'learning' | 'expert';
  notes: string;
  resourceUrl: string;
  lastModified: number;
}

export interface Course {
  id: string;
  goalId: string;
  userId?: string | null; // Can be missing, use goal owner check
  name: string;
  platform: string;
  url: string;
  instructor: string;
  totalLessons: number;
  completedLessons: number;
  paused: boolean;
  dueDate: string;
  lastModified: number;
}

export interface Chapter {
  id: string;
  courseId: string;
  taskId?: string | null;
  title: string;
  progress: number; // 0-100
  completed: boolean;
  googleDocUrl: string;
  externalUrl: string;
  lastModified: number;
}

export interface DailyTask {
  id: string;
  userId: string;
  title: string;
  dueDate: string;
  priority: 'low' | 'medium' | 'high';
  completed: boolean;
  inProgress: boolean;
  streakCount: number;
  lastCompletedDate: string | null;
  lastModified: number;
}

export interface ProjectSubTask {
  id: string;
  projectId: string;
  title: string;
  completed: boolean;
  inProgress: boolean;
  lastModified: number;
}

export interface Project {
  id: string;
  goalId: string;
  title: string;
  completed: boolean;
  lastModified: number;
  subTasks: ProjectSubTask[];
}

export interface ActivityFeedItem {
  id: string;
  userId: string;
  action: string;
  details: string;
  timestamp: string;
}

export interface MotivationalQuote {
  text: string;
  author: string;
}

// Synchronization Operation Metadata
export type OperationType = 'CREATE' | 'UPDATE' | 'DELETE';

export interface SyncOperation {
  id: string; // Operations DB primary key
  entityId: string; // clientUUID of the entity
  entityType: 'goal' | 'task' | 'skill' | 'course' | 'chapter' | 'daily' | 'project' | 'subtask';
  opType: OperationType;
  serializedData: string; // JSON string of the client entity
  timestamp: number;
}

export interface SyncConflict {
  entityId: string;
  entityType: string;
  fieldName: string;
  clientValue: string;
  serverValue: string;
  resolvedValue?: string;
  clientEntity: any;
  serverEntity: any;
}

export interface AppState {
  users: User[];
  goals: InterviewGoal[];
  tasks: GoalTask[];
  skills: Skill[];
  courses: Course[];
  chapters: Chapter[];
  dailies: DailyTask[];
  projects: Project[];
  activities: ActivityFeedItem[];
  quotes: MotivationalQuote[];
  
  // App system configurations
  currentUser: User | null;
  isOnline: boolean;
  syncQueue: SyncOperation[];
  syncProgress: number | null; // null when not syncing, 0-100 when syncing
  syncLogs: string[];
  activeNotification: { title: string; body: string } | null;
  unresolvedConflicts: SyncConflict[];
}
