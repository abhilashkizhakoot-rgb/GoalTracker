/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Phone, Wifi, WifiOff, Battery, Bell, Flame, Calendar, CheckSquare, ListTodo, Award, BookOpen, 
  Settings, User, Plus, RefreshCw, AlertTriangle, Play, Pause, Trash2, Edit2, ChevronDown, 
  ChevronRight, Compass, Shield, Search, Send, Clock, BookOpenCheck, CheckCircle2, Circle
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  InterviewGoal, GoalTask, Skill, Course, Chapter, DailyTask, 
  SyncOperation, SyncConflict, ActivityFeedItem, User as DomainUser, Project
} from '../types';

interface AndroidEmulatorProps {
  isOnline: boolean;
  setIsOnline: (online: boolean) => void;
  syncQueue: SyncOperation[];
  setSyncQueue: React.Dispatch<React.SetStateAction<SyncOperation[]>>;
  addLog: (msg: string) => void;
}

export default function AndroidEmulator({
  isOnline,
  setIsOnline,
  syncQueue,
  setSyncQueue,
  addLog
}: AndroidEmulatorProps) {
  // Mobile app state
  const [currentUser, setCurrentUser] = useState<DomainUser | null>({
    id: 'user-id-abhilash',
    email: 'abhilashkizhakoot@gmail.com',
    username: 'Abhilash',
    streakCount: 5,
    lastCompletedDate: '2026-06-18' // yesterday relative to June 19, 2026
  });

  const [activeScreen, setActiveScreen] = useState<'dashboard' | 'goals' | 'goal-detail' | 'skills' | 'courses' | 'dailies' | 'feed'>('dashboard');
  const [selectedGoalId, setSelectedGoalId] = useState<string | null>(null);

  // Core Data models initialized with realistic seeded Demo Account data
  const [goals, setGoals] = useState<InterviewGoal[]>([
    { id: 'goal-1', title: 'Senior Android Engineer Interview', company: 'Google', targetDate: '2026-07-15', status: 'active', ownerId: 'user-id-abhilash', createdAt: '2026-06-01' },
    { id: 'goal-2', title: 'Systems Architect Assessment', company: 'Stripe', targetDate: '2026-07-28', status: 'active', ownerId: 'user-id-abhilash', createdAt: '2026-06-10' }
  ]);

  const [tasks, setTasks] = useState<GoalTask[]>([
    // Goal 1 Tasks
    { id: 'task-101', goalId: 'goal-1', title: 'Prepare custom WorkManager offline synchronization worker design', dueDate: '2026-06-22', priority: 'high', progress: 100, completed: true, inProgress: false, lastModified: Date.now() },
    { id: 'task-102', goalId: 'goal-1', title: 'Implement Room databases DAOs and flows migration', dueDate: '2026-06-25', priority: 'high', progress: 40, completed: false, inProgress: true, lastModified: Date.now() },
    { id: 'task-103', goalId: 'goal-1', title: 'Mock Retrofit conflict engine test cases', dueDate: '2026-06-30', priority: 'medium', progress: 0, completed: false, inProgress: false, lastModified: Date.now() },
    // Goal 2 Tasks
    { id: 'task-201', goalId: 'goal-2', title: 'Review OAuth refresh flows and cookie constraints', dueDate: '2026-06-26', priority: 'medium', progress: 100, completed: true, inProgress: false, lastModified: Date.now() },
    { id: 'task-202', goalId: 'goal-2', title: 'Draw Spanner schema diagrams for secondary indices', dueDate: '2026-07-04', priority: 'low', progress: 10, completed: false, inProgress: true, lastModified: Date.now() }
  ]);

  const [skills, setSkills] = useState<Skill[]>([
    { id: 'skill-1', goalId: 'goal-1', name: 'Kotlin Coroutines & Flow', confidenceLevel: 5, status: 'expert', notes: 'Proficient in structured concurrency and state integration with Jetpack Compose.', resourceUrl: 'https://kotlinlang.org/docs/flow.html', lastModified: Date.now() },
    { id: 'skill-2', goalId: 'goal-1', name: 'Room Database Encryption', confidenceLevel: 3, status: 'learning', notes: 'Studying custom SQLite cipher attachments and migrations.', resourceUrl: 'https://developer.android.com/training/data-storage/room', lastModified: Date.now() },
    { id: 'skill-3', goalId: 'goal-1', name: 'Jetpack Compose Canvas API', confidenceLevel: 2, status: 'learning', notes: 'Need to code interactive custom streak charts.', resourceUrl: 'https://developer.android.com/reference/kotlin/androidx/compose/ui/graphics/package-summary', lastModified: Date.now() },
    { id: 'skill-4', goalId: 'goal-2', name: 'Distributed Consensus (Paxos/Raft)', confidenceLevel: 4, status: 'expert', notes: 'Deep architectural understanding of Google Spanner details.', resourceUrl: 'https://research.google/pubs/pub39966/', lastModified: Date.now() }
  ]);

  const [courses, setCourses] = useState<Course[]>([
    { id: 'course-1', goalId: 'goal-1', name: 'Modern Android App Architecture with Jetpack', platform: 'Android Academy', url: 'https://academy.android.dev/arch', instructor: 'Lars Vogel', totalLessons: 18, completedLessons: 12, paused: false, dueDate: '2026-06-25', lastModified: Date.now() },
    { id: 'course-2', goalId: 'goal-1', name: 'Advanced MVVM and Dependency Injection with Hilt', platform: 'Udemy', url: 'https://udemy.com/hilt-kotlin', instructor: 'Philipp Lackner', totalLessons: 12, completedLessons: 4, paused: false, dueDate: '2026-06-28', lastModified: Date.now() },
    { id: 'course-3', goalId: 'goal-2', name: 'Designing Data-Intensive Applications', platform: 'O\'Reilly', url: 'https://oreilly.com/ddia', instructor: 'Martin Kleppmann', totalLessons: 12, completedLessons: 12, paused: true, dueDate: '2026-07-10', lastModified: Date.now() },
    { id: 'course-4', goalId: 'goal-1', name: 'Kotlin Coroutines Masterclass', platform: 'JetBrains', url: 'https://jetbrains.com/coroutines', instructor: 'Roman Elizarov', totalLessons: 10, completedLessons: 8, paused: false, dueDate: '2026-06-24', lastModified: Date.now() },
    { id: 'course-5', goalId: 'goal-2', name: 'Google Cloud Spanner Deep Dive', platform: 'Google Cloud', url: 'https://cloud.google.com/spanner', instructor: 'Spanner Team', totalLessons: 8, completedLessons: 1, paused: false, dueDate: '2026-07-20', lastModified: Date.now() }
  ]);

  const [chapters, setChapters] = useState<Chapter[]>([
    { id: 'chapter-1', courseId: 'course-1', title: 'Introduction to Jetpack Compose Declarative UI Templates', progress: 100, completed: true, googleDocUrl: 'https://docs.google.com/document/d/compose-intro', externalUrl: 'https://android.dev/compose-guides', lastModified: Date.now() },
    { id: 'chapter-2', courseId: 'course-1', title: 'State Holders, VM Bindings, and MVI architecture pattern', progress: 100, completed: true, googleDocUrl: 'https://docs.google.com/document/d/state-vm', externalUrl: 'https://android.dev/mvi', lastModified: Date.now() },
    { id: 'chapter-3', courseId: 'course-1', title: 'Background Processing & scheduled alarms with WorkManager', progress: 40, completed: false, googleDocUrl: 'https://docs.google.com/document/d/workmanager', externalUrl: 'https://android.dev/workmanager', lastModified: Date.now() },
    { id: 'chapter-4', courseId: 'course-2', title: 'Dependency injection foundations & @Provides annotation mechanics', progress: 100, completed: true, googleDocUrl: 'https://docs.google.com/document/d/hilt', externalUrl: 'https://android.dev/hilt', lastModified: Date.now() },
    { id: 'chapter-5', courseId: 'course-2', title: 'Custom qualifiers, scoping annotations and ViewModel binds', progress: 20, completed: false, googleDocUrl: 'https://docs.google.com/document/d/hilt-scoping', externalUrl: 'https://android.dev/hilt-advanced', lastModified: Date.now() }
  ]);

  const [dailies, setDailies] = useState<DailyTask[]>([
    { id: 'daily-1', userId: 'user-id-abhilash', title: 'Code one LeetCode dynamic programming challenge', dueDate: '2026-06-19', priority: 'high', completed: false, inProgress: true, streakCount: 5, lastCompletedDate: '2026-06-18', lastModified: Date.now() },
    { id: 'daily-2', userId: 'user-id-abhilash', title: 'Engage for 15 minutes of technical vocabulary flashcards', dueDate: '2026-06-19', priority: 'medium', completed: false, inProgress: false, streakCount: 5, lastCompletedDate: '2026-06-18', lastModified: Date.now() },
    { id: 'daily-3', userId: 'user-id-abhilash', title: 'Review active system design cheatsheets', dueDate: '2026-06-19', priority: 'low', completed: true, inProgress: false, streakCount: 6, lastCompletedDate: '2026-06-19', lastModified: Date.now() }
  ]);

  const [activities, setActivities] = useState<ActivityFeedItem[]>([
    { id: 'feed-1', userId: 'user-id-abhilash', action: 'Streak Extended!', details: 'Completed daily task "Review active system design cheatsheets" and updated streak to 6.', timestamp: '2026-06-19T10:14:00Z' },
    { id: 'feed-2', userId: 'user-id-abhilash', action: 'Goal Created', details: 'Added a new Interview Goal target "Systems Architect Assessment" at Stripe.', timestamp: '2026-06-10T09:30:00Z' },
  ]);

  const quotes: { text: string; author: string }[] = [
    { text: "Consistency is not about perfection, it is about steady cumulative growth.", author: "James Clear" },
    { text: "Perfect execution is a myth. Responsive recovery is the actual engineering magic.", author: "Android Craftsperson" }
  ];

  // Overlay management
  const [activeFCMAlert, setActiveFCMAlert] = useState<{ title: string; body: string } | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [showAddGoalDialog, setShowAddGoalDialog] = useState(false);
  const [showaddTaskDialog, setShowAddTaskDialog] = useState(false);
  const [showAddSkillDialog, setShowAddSkillDialog] = useState(false);
  const [customGoalTitle, setCustomGoalTitle] = useState('');
  const [customGoalCompany, setCustomGoalCompany] = useState('');
  const [customTaskTitle, setCustomTaskTitle] = useState('');
  const [customTaskPriority, setCustomTaskPriority] = useState<'low' | 'medium' | 'high'>('medium');
  const [customSkillName, setCustomSkillName] = useState('');
  const [customSkillNotes, setCustomSkillNotes] = useState('');

  // Conflict state simulation
  const [isSyncing, setIsSyncing] = useState(false);
  const [activeConflicts, setActiveConflicts] = useState<SyncConflict[]>([]);

  // Toggle active tasks & complete state securely
  const registerLocalChange = (entityType: any, opType: 'CREATE' | 'UPDATE' | 'DELETE', entityId: string, payload: any) => {
    const serialized = JSON.stringify(payload);
    const newOp: SyncOperation = {
      id: Math.random().toString(),
      entityId,
      entityType,
      opType,
      serializedData: serialized,
      timestamp: Date.now()
    };

    if (!isOnline) {
      setSyncQueue(prev => [...prev, newOp]);
      addLog(`[Offline Mode] Operation buffered in Local SQLite Sync Queue: ${opType} ${entityType} (${entityId})`);
    } else {
      addLog(`[Live Server Realtime] API route invoked: POST /api/sync with entity ${entityType} op ${opType}`);
    }
  };

  // --- BUSINESS RULE 1: Maximum 4 in-progress courses ---
  const toggleCoursePause = (courseId: string) => {
    const courseToToggle = courses.find(c => c.id === courseId);
    if (!courseToToggle) return;

    if (courseToToggle.paused) {
      // Calculate current active courses count
      const activeCount = courses.filter(c => !c.paused).length;
      if (activeCount >= 4) {
        // Enforce max 4 active limit
        setErrorMessage("Max 4 in-progress courses exceeded! Pause another course first.");
        addLog(`[Business Rule Enforced] Blocked unpausing course. Active counts: ${activeCount}`);
        return;
      }
    }

    const updated = courses.map(c => {
      if (c.id === courseId) {
        const up = { ...c, paused: !c.paused, lastModified: Date.now() };
        registerLocalChange('course', 'UPDATE', c.id, up);
        return up;
      }
      return c;
    });
    setCourses(updated);
    addLog(`Course pause state toggled for: "${courseToToggle.name}" - Now ${courseToToggle.paused ? 'Active' : 'Paused'}`);
  };

  // --- BUSINESS RULE 2: Daily task streak calculations ---
  const completeDailyTask = (id: string) => {
    const targetIdx = dailies.findIndex(d => d.id === id);
    if (targetIdx === -1) return;

    const target = dailies[targetIdx];
    if (target.completed) {
      // Undo daily completion
      const updated = dailies.map(d => {
        if (d.id === id) {
          const up = { ...d, completed: false, lastCompletedDate: null, lastModified: Date.now() };
          registerLocalChange('daily', 'UPDATE', d.id, up);
          return up;
        }
        return d;
      });
      setDailies(updated);
      addLog(`Daily Task undone: "${target.title}". Streak holds at ${currentUser?.streakCount}`);
      return;
    }

    // Toggle complete: Perform Streak Update Logic
    // Complete logic check from instructions:
    // "On complete: if last_completed_date == yesterday => streak_count += 1; if == today => no change; else streak_count = 1; set last_completed_date = today."
    
    // Let's grab current date strings for simulation
    const todayStr = '2026-06-19';
    const yesterdayStr = '2026-06-18';

    let currentStreak = currentUser?.streakCount || 0;
    let newStreak = currentStreak;
    const lastCompleted = currentUser?.lastCompletedDate;

    if (lastCompleted === yesterdayStr) {
      newStreak = currentStreak + 1;
      addLog(`[Streak Incremented] Correctly detected last completion was yesterday (${yesterdayStr}). Streak increased: ${currentStreak} -> ${newStreak}`);
    } else if (lastCompleted === todayStr) {
      // No change
      addLog(`[Streak Maintained] Streak already marked for today (${todayStr}). No streak changes applied.`);
    } else {
      newStreak = 1;
      addLog(`[Streak Reset] Last completed date (${lastCompleted}) is stale. Streak restarted at 1.`);
    }

    // Update state
    if (currentUser) {
      setCurrentUser({
        ...currentUser,
        streakCount: newStreak,
        lastCompletedDate: todayStr
      });
    }

    const updatedDailies = dailies.map(d => {
      if (d.id === id) {
        const up = { 
          ...d, 
          completed: true, 
          streakCount: newStreak, 
          lastCompletedDate: todayStr, 
          lastModified: Date.now() 
        };
        registerLocalChange('daily', 'UPDATE', d.id, up);
        return up;
      }
      return d;
    });
    setDailies(updatedDailies);

    // Append to feed
    const newActivity: ActivityFeedItem = {
      id: Math.random().toString(),
      userId: currentUser?.id || ' Abh',
      action: 'Streak Extended!',
      details: `Completed "${target.title}". Streak increased to ${newStreak}! 🔥`,
      timestamp: new Date().toISOString()
    };
    setActivities(prev => [newActivity, ...prev]);
  };

  // Switch Goal status/add goal
  const handleAddNewGoal = () => {
    if (!customGoalTitle.trim() || !customGoalCompany.trim()) return;
    const newID = 'goal-' + Math.random().toString().slice(2, 6);
    const newGoal: InterviewGoal = {
      id: newID,
      title: customGoalTitle,
      company: customGoalCompany,
      targetDate: '2026-08-01',
      status: 'active',
      ownerId: currentUser?.id || 'default',
      createdAt: '2026-06-19'
    };

    setGoals(prev => [...prev, newGoal]);
    registerLocalChange('goal', 'CREATE', newID, newGoal);
    addLog(`Goal created optimistically: [${customGoalCompany}] ${customGoalTitle}`);
    setCustomGoalTitle('');
    setCustomGoalCompany('');
    setShowAddGoalDialog(false);
  };

  const handleAddNewTask = () => {
    if (!customTaskTitle.trim() || !selectedGoalId) return;
    const newID = 'task-' + Math.random().toString().slice(2, 6);
    const newTask: GoalTask = {
      id: newID,
      goalId: selectedGoalId,
      title: customTaskTitle,
      dueDate: '2026-07-01',
      priority: customTaskPriority,
      progress: 0,
      completed: false,
      inProgress: true,
      lastModified: Date.now()
    };

    setTasks(prev => [...prev, newTask]);
    registerLocalChange('task', 'CREATE', newID, newTask);
    addLog(`Task created under goal ${selectedGoalId}: ${customTaskTitle}`);
    setCustomTaskTitle('');
    setShowAddTaskDialog(false);
  };

  const handleAddNewSkill = () => {
    if (!customSkillName.trim() || !selectedGoalId) return;
    const newID = 'skill-' + Math.random().toString().slice(2, 6);
    const newSkill: Skill = {
      id: newID,
      goalId: selectedGoalId,
      name: customSkillName,
      confidenceLevel: 3,
      status: 'learning',
      notes: customSkillNotes,
      resourceUrl: '',
      lastModified: Date.now()
    };

    setSkills(prev => [...prev, newSkill]);
    registerLocalChange('skill', 'CREATE', newID, newSkill);
    addLog(`Added new skill under goal: ${customSkillName}`);
    setCustomSkillName('');
    setCustomSkillNotes('');
    setShowAddSkillDialog(false);
  };

  // Simulate an incoming Cloud Alert (via FCM Push notifications)
  const triggerPushSimulation = () => {
    const alerts = [
      { title: "🔥 Streak At Risk!", body: "You haven't completed your daily tasks today. Complete them now to protect your 5-day streak!" },
      { title: "📅 Interview Incoming", body: "Lars is waiting! Your Google Mock interview is in 24 hours. Practice your WorkManager sync questions!" },
      { title: "📚 Paused Course Alert", body: "The course 'Designing Data-Intensive Applications' is currently paused. Resume learning!" }
    ];
    const picked = alerts[Math.floor(Math.random() * alerts.length)];
    setActiveFCMAlert(picked);
    addLog(`[FCM Push Log] Simulated push payload received: "${picked.title}"`);
    
    // Play subtle audio synthetic note for notification feel
    try {
      const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.type = 'sine';
      osc.frequency.setValueAtTime(587.33, audioCtx.currentTime); // D5
      osc.frequency.setValueAtTime(880, audioCtx.currentTime + 0.1); // A5
      gain.gain.setValueAtTime(0.1, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.3);
      osc.start();
      osc.stop(audioCtx.currentTime + 0.35);
    } catch (e) {
      // Ignored
    }
  };

  // Force Conflict Generation Simulation
  const injectSyncConflict = () => {
    if (courses.length === 0) return;
    // Set a scenario: User changed chapter title offline, server modified it due to collaborative input.
    const sampleCourse = courses[0];
    const conflict: SyncConflict = {
      entityId: sampleCourse.id,
      entityType: 'course',
      fieldName: 'dueDate',
      clientValue: '2026-06-30 (Modified offline by me)',
      serverValue: '2026-06-25 (Assigned by system instructor Lars)',
      clientEntity: { ...sampleCourse, dueDate: '2026-06-30' },
      serverEntity: { ...sampleCourse, dueDate: '2026-06-25' }
    };

    setActiveConflicts([conflict]);
    setIsOnline(true);
    addLog("[Conflict Engine] Seeded a Server-Wins vs User Selection conflict state. Trigger sync to resolve.");
    setErrorMessage("Sync Conflict generated! Please initiate Sync to reconcile changes.");
  };

  // Perform full repository and queue sync simulation
  const performSyncWorkerSimulation = () => {
    if (!isOnline) {
      setErrorMessage("Devices is Offline! Enable network connection first.");
      return;
    }
    
    setIsSyncing(true);
    addLog("[WorkManager] Starting background CoroutineWorker: SyncWorker.doWork()");
    
    let timer = 0;
    const interval = setInterval(() => {
      timer += 25;
      if (timer >= 100) {
        clearInterval(interval);
        setIsSyncing(false);

        if (activeConflicts.length > 0) {
          addLog("[SyncWorker Alert] Reached conflict. Surface resolution wizard on UI.");
          // keep conflict visible
        } else {
          // Sync successful, clear operations
          setSyncQueue([]);
          addLog("[SyncWorker Successful] Clean up local cache queue. All optimistic entities committed (200 OK).");
          // Update status in items
          setCourses(prev => prev.map(c => ({ ...c, isPendingSync: false })));
          setDailies(prev => prev.map(d => ({ ...d, isPendingSync: false })));
          setTasks(prev => prev.map(t => ({ ...t, isPendingSync: false })));
          setGoals(prev => prev.map(g => ({ ...g, isPendingSync: false })));
        }
      }
    }, 400);
  };

  const resolveConflictState = (userPrefersServer: boolean) => {
    if (activeConflicts.length === 0) return;
    const firstConflict = activeConflicts[0];

    addLog(`[Conflict Handled] Manually resolved. User chose: ${userPrefersServer ? 'SERVER STATE (Lars assigned date)' : 'CLIENT OPTIMISTIC STATE'}`);
    
    const correctDate = userPrefersServer ? '2026-06-25' : '2026-06-30';
    setCourses(prev => prev.map(c => {
      if (c.id === firstConflict.entityId) {
        return { ...c, dueDate: correctDate, isPendingSync: false };
      }
      return c;
    }));

    setActiveConflicts([]);
    setSyncQueue([]);
    addLog("[Sync Engine] All outstanding operations resolved and matching db schema.");
  };

  return (
    <div className="flex flex-col h-full bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm">
      {/* Quick control tools for previewing offline flows */}
      <div className="bg-slate-50 p-3.5 flex flex-wrap gap-2 items-center justify-between border-b border-slate-200 shrink-0">
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-bold text-slate-400 tracking-wider uppercase">STATE CONTROLS:</span>
          <button 
            id="toggle-network-state"
            onClick={() => {
              setIsOnline(!isOnline);
              addLog(`[System Network Alert] Devices switched to: ${!isOnline ? 'OFFLINE (Airplane Mode)' : 'ONLINE (LTE/Wi-Fi Active)'}`);
            }}
            className={`px-2.5 py-1 rounded-full text-xs font-mono font-bold flex items-center gap-1 transition-all ${
              isOnline ? 'bg-emerald-50 text-emerald-700 border border-emerald-200 hover:bg-emerald-100' : 'bg-amber-50 text-amber-800 border border-amber-200 hover:bg-amber-100'
            }`}
          >
            {isOnline ? <Wifi className="w-3 h-3" /> : <WifiOff className="w-3 h-3" />}
            {isOnline ? 'Network Online' : 'Network Offline'}
          </button>
        </div>

        <div className="flex flex-wrap gap-2">
          <button 
            id="simulate-incoming-push"
            onClick={triggerPushSimulation}
            className="px-2.5 py-1 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border border-indigo-200 rounded-md text-xs font-semibold flex items-center gap-1 transition-all shadow-sm"
          >
            <Bell className="w-3 h-3 text-indigo-500" /> Simulate FCM Push
          </button>

          <button 
            id="simulate-sync-conflict"
            onClick={injectSyncConflict}
            className="px-2.5 py-1 bg-purple-50 hover:bg-purple-100 text-purple-700 border border-purple-200 rounded-md text-xs font-semibold flex items-center gap-1 transition-all shadow-sm"
          >
            <AlertTriangle className="w-3 h-3 text-purple-500" /> Inject Conflict
          </button>
          
          <button 
            id="sync-now-worker"
            onClick={performSyncWorkerSimulation}
            disabled={syncQueue.length === 0 && activeConflicts.length === 0}
            className="px-3 py-1 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-40 disabled:cursor-not-allowed text-white rounded-md text-xs font-bold flex items-center gap-1.5 transition-all shadow-sm"
          >
            <RefreshCw className={`w-3 h-3 ${isSyncing ? 'animate-spin' : ''}`} />
            Sync Now ({syncQueue.length})
          </button>
        </div>
      </div>

      {/* Main Container: Left simulator bezel, right metadata logs review */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 overflow-hidden bg-slate-50">
        
        {/* Android Emulator Smartphone Layout (Col 12) */}
        <div className="lg:col-span-12 flex items-center justify-center p-6 bg-slate-100/30 overflow-y-auto">
          
          {/* Smartphone Bezel Chassis - SLEEK BRIGHT RING */}
          <div className="relative w-full max-w-[340px] aspect-[9/18.5] bg-slate-950 rounded-[44px] border-[10px] border-slate-800 shadow-xl overflow-hidden flex flex-col ring-8 ring-indigo-50">
            
            {/* Top Camera Punch Hole & Speaker */}
            <div className="absolute top-2 left-1/2 -translate-x-1/2 w-28 h-5 bg-slate-950 rounded-full z-50 flex items-center justify-center gap-2 border border-slate-800/60">
              <div className="w-1.5 h-1.5 rounded-full bg-blue-800/80 animate-pulse"></div>
              <div className="w-12 h-1 bg-slate-800 rounded"></div>
            </div>

            {/* Android Device Status Bar */}
            <div className="bg-slate-900 text-slate-400 text-[10px] font-semibold px-6 pt-7 pb-2 flex items-center justify-between border-b border-slate-800/40 z-40 select-none">
              <div className="flex items-center gap-1">
                <span className="font-mono text-slate-300">06:19 PM</span>
                <span className="text-[8px] px-1 bg-slate-800 rounded font-normal text-slate-500">UTC</span>
              </div>
              <div className="flex items-center gap-1.5">
                {isOnline ? (
                  <Wifi className="w-3 h-3 text-emerald-400" />
                ) : (
                  <WifiOff className="w-3 h-3 text-amber-500" />
                )}
                {syncQueue.length > 0 && <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" title="Synchronizations queued" />}
                <Battery className="w-3 h-3 rotate-90" />
                <span className="font-mono">82%</span>
              </div>
            </div>

            {/* Interactive Client-Side App Environment */}
            <div className="flex-1 bg-slate-900 flex flex-col overflow-hidden relative">
              
              {/* Active Foreground Push Alert Layer */}
              <AnimatePresence>
                {activeFCMAlert && (
                  <motion.div 
                    initial={{ y: -60, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -60, opacity: 0 }}
                    className="absolute top-2 left-3 right-3 bg-slate-950 border border-blue-500/40 rounded-xl p-3 z-50 shadow-xl"
                  >
                    <div className="flex gap-2">
                      <div className="w-7 h-7 rounded-lg bg-blue-900/30 flex items-center justify-center border border-blue-500/30 mt-0.5">
                        <Flame className="w-4 h-4 text-orange-400 animate-pulse" />
                      </div>
                      <div className="flex-1">
                        <h4 className="text-xs font-bold text-slate-100 flex items-center justify-between">
                          {activeFCMAlert.title}
                          <button onClick={() => setActiveFCMAlert(null)} className="text-slate-500 hover:text-slate-300 text-[11px] font-mono font-bold font-sans">✕</button>
                        </h4>
                        <p className="text-[10px] text-slate-400 mt-0.5 leading-relaxed">{activeFCMAlert.body}</p>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Sync Conflict Resolver Banner Override */}
              {activeConflicts.length > 0 && (
                <div className="absolute inset-0 bg-slate-950/90 z-[49] flex flex-col justify-center p-4">
                  <div className="bg-slate-900 border border-amber-500/40 rounded-2xl p-4 shadow-2xl flex flex-col gap-3">
                    <div className="flex items-center gap-2">
                      <AlertTriangle className="w-6 h-6 text-amber-400" />
                      <h3 className="text-sm font-black text-slate-100 uppercase tracking-widest font-mono">Sync Conflict Wizard</h3>
                    </div>
                    <p className="text-[11px] text-slate-400">
                      Our sync worker caught a localized deviation constraint. Choose resolution route for course: <span className="font-bold text-slate-200">"{courses[0]?.name}"</span>
                    </p>

                    <div className="flex flex-col gap-2 font-mono text-[10px] bg-slate-950 p-2.5 rounded-lg border border-slate-800">
                      <div>
                        <span className="text-amber-400">FIELD RESOLVED:</span> Due Date Limit
                      </div>
                      <div className="mt-1 pb-1 border-b border-slate-800">
                        <span className="text-emerald-400">Offline Client Input:</span>
                        <div className="text-slate-300 italic">"{activeConflicts[0].clientValue}"</div>
                      </div>
                      <div className="mt-1">
                        <span className="text-indigo-400">Cloud Server Status:</span>
                        <div className="text-slate-300 italic">"{activeConflicts[0].serverValue}"</div>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2 mt-2">
                      <button 
                        onClick={() => resolveConflictState(true)}
                        className="p-2 border border-blue-500/50 bg-blue-950 text-blue-300 rounded font-mono text-[10px] hover:bg-blue-900"
                      >
                        Keep Server State
                      </button>
                      <button 
                        onClick={() => resolveConflictState(false)}
                        className="p-2 border border-emerald-500/50 bg-emerald-950 text-emerald-300 rounded font-mono text-[10px] hover:bg-emerald-900"
                      >
                        Enforce Client State
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* ERROR/WARNING BANNER AREA */}
              {errorMessage && (
                <div className="bg-rose-900/90 text-rose-100 text-[10px] p-2 flex items-center justify-between border-b border-rose-800 font-mono z-40">
                  <span className="flex items-center gap-1">⚠️ {errorMessage}</span>
                  <button onClick={() => setErrorMessage(null)} className="font-extrabold hover:text-white px-1">✕</button>
                </div>
              )}

              {/* VIEWPORT CONTENT BODY */}
              <div className="flex-1 overflow-y-auto px-4 py-3">
                
                {/* SCREEN 1: DASHBOARD VIEW */}
                {activeScreen === 'dashboard' && (
                  <div className="flex flex-col gap-4">
                    {/* Hero Quote Header */}
                    <div className="bg-gradient-to-br from-slate-800 to-slate-900 p-4 rounded-2xl border border-slate-700/60 shadow">
                      <span className="text-[9px] uppercase tracking-wider text-amber-500 font-mono font-bold">GoalTracker Daily Motivations</span>
                      <p className="text-xs italic text-slate-200 mt-1">"{quotes[0].text}"</p>
                      <span className="text-[10px] text-slate-400 block text-right mt-1.5">— {quotes[0].author}</span>
                    </div>

                    {/* Quick Metrics */}
                    <div className="grid grid-cols-2 gap-2.5">
                      <div className="bg-slate-950 border border-slate-800 p-3 rounded-xl flex flex-col items-center justify-center">
                        <div className="flex items-center gap-1 text-orange-400">
                          <Flame className="w-4 h-4 text-orange-500 fill-orange-500" />
                          <span className="text-lg font-black">{currentUser?.streakCount}</span>
                        </div>
                        <span className="text-[9px] text-slate-400 uppercase tracking-wider font-semibold">Active Streak</span>
                      </div>

                      <div className="bg-slate-950 border border-slate-800 p-3 rounded-xl flex flex-col items-center justify-center">
                        <div className="flex items-center gap-1 text-cyan-400">
                          <BookOpen className="w-4 h-4" />
                          <span className="text-lg font-black">
                            {courses.filter(c => !c.paused).length}/4
                          </span>
                        </div>
                        <span className="text-[9px] text-slate-400 uppercase tracking-wider font-semibold">Active Courses</span>
                      </div>
                    </div>

                    {/* Quick interview dates countdown */}
                    <div className="flex flex-col gap-2">
                      <h3 className="text-xs font-black text-slate-300 uppercase tracking-wider font-mono">Upcoming Interviews</h3>
                      <div className="flex flex-col gap-2 text-xs">
                        {goals.map(g => (
                          <div key={g.id} className="bg-slate-950/70 border border-slate-800 p-2.5 rounded-xl flex items-center justify-between">
                            <div>
                              <div className="font-bold text-slate-200">{g.company}</div>
                              <div className="text-[10.5px] text-slate-400">{g.title}</div>
                            </div>
                            <div className="text-right">
                              <span className="text-[10px] bg-slate-900 border border-slate-800 px-2 py-0.5 text-cyan-400 rounded-full font-mono">July 15</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Streak Warning widget */}
                    {currentUser?.lastCompletedDate !== '2026-06-19' && (
                      <div className="bg-amber-950/50 border border-amber-800/40 rounded-xl p-3 flex flex-col gap-1.5">
                        <div className="flex items-center gap-1.5 text-amber-300 font-bold text-xs">
                          <Flame className="w-4 h-4 text-orange-500" /> Keep Streak Burnin'!
                        </div>
                        <p className="text-[10px] text-slate-400 leading-snug">Complete today's daily task to extend your {currentUser?.streakCount}-day habit streak active.</p>
                        <button 
                          id="nav-to-dailies"
                          onClick={() => setActiveScreen('dailies')}
                          className="w-full py-1 bg-amber-600 hover:bg-amber-500 text-white rounded text-[10px] font-bold mt-1 transition-colors"
                        >
                          Go to Daily Habits Planner
                        </button>
                      </div>
                    )}

                    {/* Quick Action links */}
                    <div className="bg-slate-950 p-3 rounded-2xl border border-slate-800/80">
                      <span className="text-[10px] text-slate-500 font-mono font-bold block mb-2">QUICK MODULE DECK:</span>
                      <div className="grid grid-cols-2 gap-1.5">
                        <button onClick={() => setActiveScreen('goals')} className="p-2 bg-slate-900 hover:bg-slate-800 border border-slate-800 text-[10.5px] rounded-lg text-slate-300 flex items-center gap-1.5 text-left"><ListTodo className="w-3.5 h-3.5 text-cyan-400" /> Target Goals</button>
                        <button onClick={() => setActiveScreen('courses')} className="p-2 bg-slate-900 hover:bg-slate-800 border border-slate-800 text-[10.5px] rounded-lg text-slate-300 flex items-center gap-1.5 text-left"><BookOpen className="w-3.5 h-3.5 text-violet-400" /> Syllabus Hub</button>
                        <button onClick={() => setActiveScreen('dailies')} className="p-2 bg-slate-900 hover:bg-slate-800 border border-slate-800 text-[10.5px] rounded-lg text-slate-300 flex items-center gap-1.5 text-left"><Calendar className="w-3.5 h-3.5 text-emerald-400" /> Habits Daily</button>
                        <button onClick={() => setActiveScreen('feed')} className="p-2 bg-slate-900 hover:bg-slate-800 border border-slate-800 text-[10.5px] rounded-lg text-slate-300 flex items-center gap-1.5 text-left"><Compass className="w-3.5 h-3.5 text-blue-400" /> Events Logs</button>
                      </div>
                    </div>
                  </div>
                )}

                {/* SCREEN 2: GOALS & TASKS VIEW (Cascading collapsible list) */}
                {activeScreen === 'goals' && (
                  <div className="flex flex-col gap-3">
                    <div className="flex items-center justify-between pb-1 border-b border-slate-800">
                      <h3 className="text-xs font-black text-slate-300 uppercase tracking-widest font-mono">Job Interview Goals</h3>
                      <button 
                        id="open-add-goal-dialog"
                        onClick={() => setShowAddGoalDialog(true)}
                        className="p-1 bg-cyan-900/40 border border-cyan-800 text-cyan-300 rounded hover:bg-cyan-900 transition-colors"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    {showAddGoalDialog && (
                      <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 flex flex-col gap-2">
                        <span className="text-[10.5px] font-bold text-slate-300">New Target Interview Goal</span>
                        <input 
                          type="text" 
                          placeholder="Career Level/Job Title" 
                          value={customGoalTitle} 
                          onChange={e => setCustomGoalTitle(e.target.value)}
                          className="bg-slate-900 border border-slate-800 rounded p-1.5 text-xs text-slate-200 focus:outline-none focus:border-cyan-500"
                        />
                        <input 
                          type="text" 
                          placeholder="Company (Google, Netflix etc)" 
                          value={customGoalCompany} 
                          onChange={e => setCustomGoalCompany(e.target.value)}
                          className="bg-slate-900 border border-slate-800 rounded p-1.5 text-xs text-slate-200 focus:outline-none focus:border-cyan-500"
                        />
                        <div className="flex gap-1.5 mt-1 justify-end">
                          <button onClick={() => setShowAddGoalDialog(false)} className="px-2 py-1 text-slate-400 hover:text-slate-200 text-[10.5px] font-mono">Cancel</button>
                          <button onClick={handleAddNewGoal} className="px-3 py-1 bg-cyan-600 hover:bg-cyan-500 text-white rounded text-[10.5px] font-bold">Add Goal</button>
                        </div>
                      </div>
                    )}

                    <div className="flex flex-col gap-2.5">
                      {goals.map(g => (
                        <div key={g.id} className="bg-slate-950 border border-slate-800 rounded-xl overflow-hidden shadow">
                          
                          {/* Goal Collapsible Trigger */}
                          <div 
                            id={`goal-trigger-${g.id}`}
                            onClick={() => {
                              setSelectedGoalId(g.id === selectedGoalId ? null : g.id);
                              addLog(`Selected target goal path: "${g.title} (${g.company})"`);
                            }}
                            className="p-3 bg-slate-900 hover:bg-slate-850 cursor-pointer flex items-center justify-between border-b border-slate-800 text-xs"
                          >
                            <div className="flex items-center gap-1.5">
                              {selectedGoalId === g.id ? <ChevronDown className="w-3.5 h-3.5 text-cyan-400" /> : <ChevronRight className="w-3.5 h-3.5 text-slate-400" />}
                              <div>
                                <span className="font-bold text-slate-100">{g.company}</span>
                                <span className="text-slate-400 block text-[10px]">{g.title}</span>
                              </div>
                            </div>
                            <span className="text-[9px] bg-cyan-950 text-cyan-300 font-mono px-2 py-0.5 rounded border border-cyan-800/40">Active</span>
                          </div>

                          {/* Cascading task details */}
                          {selectedGoalId === g.id && (
                            <div className="p-3 bg-slate-950 flex flex-col gap-2">
                              
                              {/* Option links */}
                              <div className="flex items-center justify-between pb-1 border-b border-slate-900 text-[10px]">
                                <span className="text-slate-400 font-bold uppercase tracking-wider font-mono">Milestone Tasks</span>
                                <button 
                                  onClick={() => setShowAddTaskDialog(true)}
                                  className="text-[9.5px] text-cyan-400 hover:underline flex items-center gap-0.5"
                                >
                                  + Add Task
                                </button>
                              </div>

                              {showaddTaskDialog && (
                                <div className="p-2 border border-slate-800 rounded bg-slate-900 flex flex-col gap-1.5 mb-2">
                                  <input 
                                    type="text" 
                                    placeholder="Task Title Description" 
                                    value={customTaskTitle} 
                                    onChange={e => setCustomTaskTitle(e.target.value)}
                                    className="bg-slate-950 border border-slate-800 rounded p-1 text-[11px] text-slate-200 focus:outline-none"
                                  />
                                  <div className="flex justify-between items-center">
                                    <select 
                                      value={customTaskPriority}
                                      onChange={e => setCustomTaskPriority(e.target.value as any)}
                                      className="bg-slate-950 border border-slate-800 rounded p-0.5 text-[10px] text-slate-300"
                                    >
                                      <option value="low">Low</option>
                                      <option value="medium">Medium</option>
                                      <option value="high">High</option>
                                    </select>
                                    <div className="flex gap-1.5">
                                      <button onClick={() => setShowAddTaskDialog(false)} className="text-[9.5px] text-slate-400">Cancel</button>
                                      <button onClick={handleAddNewTask} className="px-2 py-0.5 bg-cyan-600 text-white rounded text-[10px]">Add</button>
                                    </div>
                                  </div>
                                </div>
                              )}

                              {tasks.filter(t => t.goalId === g.id).length === 0 ? (
                                <p className="text-[10.5px] text-slate-500 italic">No tasks created. Add milestone to synchronise.</p>
                              ) : (
                                <div className="flex flex-col gap-1.5">
                                  {tasks.filter(t => t.goalId === g.id).map(t => (
                                    <div key={t.id} className="flex items-center justify-between bg-slate-900 p-2 rounded-lg border border-slate-800/60">
                                      <div className="flex items-center gap-1.5 flex-1 pr-2">
                                        <button 
                                          onClick={() => {
                                            const updated = tasks.map(tk => {
                                              if (tk.id === t.id) {
                                                const final = { ...tk, completed: !tk.completed, lastModified: Date.now() };
                                                registerLocalChange('task', 'UPDATE', tk.id, final);
                                                return final;
                                              }
                                              return tk;
                                            });
                                            setTasks(updated);
                                            addLog(`Toggled complete task: "${t.title}"`);
                                          }}
                                          className="text-slate-500 hover:text-cyan-400 focus:none"
                                        >
                                          {t.completed ? (
                                            <CheckCircle2 className="w-4 h-4 text-emerald-400 fill-emerald-400/20" />
                                          ) : (
                                            <Circle className="w-4 h-4" />
                                          )}
                                        </button>
                                        <span className={`text-[10.5px] leading-tight ${t.completed ? 'line-through text-slate-500' : 'text-slate-300'}`}>
                                          {t.title}
                                        </span>
                                      </div>
                                      
                                      <div className="flex items-center gap-1">
                                        <span className={`text-[8px] font-mono uppercase px-1 rounded ${
                                          t.priority === 'high' ? 'bg-rose-950 text-rose-400' : t.priority === 'medium' ? 'font-serif bg-amber-950 text-amber-400' : 'bg-slate-900 text-slate-400'
                                        }`}>
                                          {t.priority}
                                        </span>
                                        <button 
                                          onClick={() => {
                                            setTasks(prev => prev.filter(p => p.id !== t.id));
                                            registerLocalChange('task', 'DELETE', t.id, null);
                                            addLog(`Task requested deletion offline: "${t.title}"`);
                                          }} 
                                          className="text-slate-500 hover:text-rose-400 p-0.5"
                                        >
                                          <Trash2 className="w-3 h-3" />
                                        </button>
                                      </div>
                                    </div>
                                  ))}
                                </div>
                              )}

                              {/* Navigation route buttons to goal-specific focus detail */}
                              <button 
                                id={`view-focus-${g.id}`}
                                onClick={() => {
                                  setSelectedGoalId(g.id);
                                  setActiveScreen('goal-detail');
                                }}
                                className="w-full text-center py-1 bg-cyan-900/30 hover:bg-cyan-900/50 text-cyan-300 text-[10px] font-mono border border-cyan-800/40 rounded-lg mt-1"
                              >
                                View Detailed Syllabus & Skills Check list
                              </button>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* SCREEN 3: GOAL DETAIL (Sub tabs for focus areas) */}
                {activeScreen === 'goal-detail' && (() => {
                  const currentGoal = goals.find(g => g.id === selectedGoalId);
                  if (!currentGoal) {
                    return <p className="text-xs text-slate-400">Please choose goal from list first</p>;
                  }

                  return (
                    <div className="flex flex-col gap-3">
                      {/* Header context */}
                      <div className="flex items-center justify-between pb-1.5 border-b border-slate-850">
                        <div>
                          <span className="text-[9px] uppercase tracking-wider text-slate-500 font-mono">SELECTED GOAL:</span>
                          <h3 className="text-xs font-black text-slate-100">{currentGoal.company} • {currentGoal.title}</h3>
                        </div>
                        <button onClick={() => setActiveScreen('goals')} className="text-[10px] text-cyan-400 hover:underline">Back</button>
                      </div>

                      {/* SKILLS CHECKLIST MODULE */}
                      <div className="flex flex-col gap-2 bg-slate-950 p-2.5 rounded-xl border border-slate-800/80">
                        <div className="flex items-center justify-between text-[10.5px] pb-1 border-b border-slate-900">
                          <span className="text-slate-300 font-black flex items-center gap-1 font-mono"><Award className="w-3.5 h-3.5 text-amber-500" /> Active Skills Matrix</span>
                          <button onClick={() => setShowAddSkillDialog(true)} className="text-[9.5px] text-amber-400 hover:underline">+ Add Skill</button>
                        </div>

                        {showAddSkillDialog && (
                          <div className="p-2 border border-slate-850 rounded bg-slate-900 flex flex-col gap-1.5 mb-2">
                            <input 
                              type="text" 
                              placeholder="Skill/Topic (e.g. Coroutines)" 
                              value={customSkillName}
                              onChange={e => setCustomSkillName(e.target.value)}
                              className="bg-slate-950 border border-slate-800 rounded p-1 text-[11px] text-slate-200"
                            />
                            <input 
                              type="text" 
                              placeholder="Quick Notes / Reminders" 
                              value={customSkillNotes}
                              onChange={e => setCustomSkillNotes(e.target.value)}
                              className="bg-slate-950 border border-slate-800 rounded p-1 text-[11px] text-slate-200"
                            />
                            <div className="flex gap-1.5 justify-end">
                              <button onClick={() => setShowAddSkillDialog(false)} className="text-[9px] text-slate-400">Cancel</button>
                              <button onClick={handleAddNewSkill} className="px-2 py-0.5 bg-amber-600 text-white rounded text-[9.5px]">Save</button>
                            </div>
                          </div>
                        )}

                        <div className="flex flex-col gap-2">
                          {skills.filter(s => s.goalId === currentGoal.id).map(s => (
                            <div key={s.id} className="bg-slate-900/60 p-2 rounded-lg border border-slate-850 flex flex-col gap-1">
                              <div className="flex items-center justify-between text-[11px]">
                                <span className="font-bold text-slate-200">{s.name}</span>
                                <span className={`text-[8px] font-mono px-1 rounded ${
                                  s.status === 'expert' ? 'bg-emerald-950 text-emerald-400' : 'bg-slate-800 text-slate-300'
                                }`}>
                                  ⭐ {s.confidenceLevel}/5
                                </span>
                              </div>
                              <p className="text-[9.5px] text-slate-400 leading-snug">{s.notes}</p>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* COURSES & PLATFORM hub */}
                      <div className="flex flex-col gap-2 bg-slate-950 p-2.5 rounded-xl border border-slate-800/80">
                        <span className="text-[10.5px] text-slate-300 font-black pb-1 border-b border-slate-900 flex items-center gap-1 font-mono">
                          <BookOpen className="w-3.5 h-3.5 text-violet-400" /> Syllabus Lessons
                        </span>

                        <div className="flex flex-col gap-2">
                          {courses.filter(c => c.goalId === currentGoal.id).map(c => (
                            <div key={c.id} className="bg-slate-900/60 p-2 rounded-lg border border-slate-850 flex flex-col gap-1.5">
                              <div className="flex items-start justify-between">
                                <div>
                                  <h4 className="text-[11px] font-bold text-slate-200 leading-tight">{c.name}</h4>
                                  <span className="text-[9px] text-slate-500 block">{c.platform} • By {c.instructor}</span>
                                </div>
                                <button 
                                  onClick={() => toggleCoursePause(c.id)}
                                  className={`p-1 rounded text-[8px] font-semibold transition-all ${
                                    c.paused ? 'bg-emerald-950 text-emerald-400 border border-emerald-800' : 'bg-slate-800 text-slate-300'
                                  }`}
                                >
                                  {c.paused ? 'UNPAUSE' : 'PAUSE'}
                                </button>
                              </div>

                              {/* Progress bar info */}
                              <div className="flex flex-col gap-1">
                                <div className="flex justify-between text-[8px] text-slate-400 font-mono">
                                  <span>Lesson: {c.completedLessons}/{c.totalLessons}</span>
                                  <span>{Math.round((c.completedLessons/c.totalLessons)*100)}%</span>
                                </div>
                                <div className="w-full bg-slate-950 h-1.5 rounded-full overflow-hidden border border-slate-850">
                                  <div className="bg-violet-500 h-full transition-all duration-300" style={{ width: `${(c.completedLessons/c.totalLessons)*100}%` }}></div>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  );
                })()}

                {/* SCREEN 4: COURSES HUB */}
                {activeScreen === 'courses' && (
                  <div className="flex flex-col gap-3">
                    <div className="pb-1 border-b border-slate-800 flex items-center justify-between">
                      <h3 className="text-xs font-black text-slate-300 uppercase tracking-widest font-mono">Syllabus Courses Hub</h3>
                      <span className="text-[9.5px] font-mono text-cyan-400">Limit: {courses.filter(c => !c.paused).length}/4</span>
                    </div>

                    <div className="flex flex-col gap-2.5">
                      {courses.map(c => (
                        <div key={c.id} className="bg-slate-950 border border-slate-800 p-3 rounded-xl flex flex-col gap-1.5">
                          <div className="flex justify-between items-start">
                            <div>
                              <h4 className="text-xs font-bold text-slate-200 leading-tight">{c.name}</h4>
                              <p className="text-[9px] text-slate-500 font-mono">{c.platform} • Instructor: {c.instructor}</p>
                            </div>
                            
                            <button 
                              id={`course-pause-${c.id}`}
                              onClick={() => toggleCoursePause(c.id)}
                              className={`px-2 py-0.5 rounded text-[9px] font-mono ${
                                c.paused ? 'bg-emerald-900/40 text-emerald-300 border border-emerald-850' : 'bg-amber-900/40 text-amber-300 border border-amber-850'
                              }`}
                            >
                              {c.paused ? 'Resume' : 'Pause'}
                            </button>
                          </div>

                          {/* Lessons and Platform Details */}
                          <div className="flex items-center justify-between text-[10px] font-serif">
                            <span className="text-slate-400">Lessons Completed: {c.completedLessons}/{c.totalLessons}</span>
                            <span className={`text-[8.5px] font-mono uppercase px-1 rounded ${
                              c.paused ? 'bg-amber-950 text-amber-400' : 'bg-emerald-950 text-emerald-400'
                            }`}>
                              {c.paused ? 'Paused' : 'In-Progress'}
                            </span>
                          </div>

                          <div className="w-full bg-slate-900 h-2 rounded-full overflow-hidden">
                            <div className="bg-indigo-500 h-full transition-all duration-300" style={{ width: `${(c.completedLessons / c.totalLessons) * 100}%` }} />
                          </div>

                          {/* Quick checklist chapters expand */}
                          <div className="mt-1 bg-slate-900/70 p-2 rounded-lg border border-slate-850/60">
                            <span className="text-[9px] font-mono font-bold text-slate-400 block mb-1 uppercase">Syllabus Chapters:</span>
                            <div className="flex flex-col gap-1 text-[9px] text-slate-400">
                              <div className="flex items-center justify-between">
                                <span className="truncate">Ch 1: Async Synchronization Patterns</span>
                                <span className="text-emerald-400">✓ Done</span>
                              </div>
                              <div className="flex items-center justify-between">
                                <span className="truncate">Ch 2: Room Migrations & Offline IDs</span>
                                <span className="text-amber-500">⏳ Learning</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* SCREEN 5: DAILY PLANS & HABITS */}
                {activeScreen === 'dailies' && (
                  <div className="flex flex-col gap-3">
                    <div className="pb-1 border-b border-slate-800 flex justify-between items-center bg-slate-900 sticky top-0 py-1">
                      <h3 className="text-xs font-black text-slate-300 uppercase tracking-widest font-mono">Daily Streak Planner</h3>
                      <div className="flex items-center gap-1 bg-orange-950 px-2 py-0.5 rounded text-xs text-orange-400">
                        <Flame className="w-3.5 h-3.5 fill-current" />
                        <span className="font-extrabold">{currentUser?.streakCount}d</span>
                      </div>
                    </div>

                    <p className="text-[10px] text-slate-400 leading-snug">
                      Perform daily habits before UTC rollover at midnight to extend streaks. Missed days restore habits count at 1.
                    </p>

                    <div className="flex flex-col gap-2 mt-1.5">
                      {dailies.map(d => (
                        <div key={d.id} className="bg-slate-950 border border-slate-800 p-3 rounded-xl flex items-center justify-between">
                          <div className="flex items-center gap-2 flex-1 pr-3">
                            <button 
                              id={`toggle-daily-state-${d.id}`}
                              onClick={() => completeDailyTask(d.id)}
                              className="text-slate-500 hover:text-emerald-400 transition"
                            >
                              {d.completed ? (
                                <CheckCircle2 className="w-5 h-5 text-emerald-400 fill-emerald-500/10" />
                              ) : (
                                <Circle className="w-5 h-5 text-slate-600" />
                              )}
                            </button>
                            <div>
                              <span className={`text-[10.5px] leading-snug font-serif ${d.completed ? 'line-through text-slate-500' : 'text-slate-200'}`}>
                                {d.title}
                              </span>
                              {d.completed && (
                                <span className="text-[8px] bg-emerald-950 text-emerald-400 block w-max px-1.5 py-0.2 rounded mt-0.5 font-mono">
                                  COMPLETED + STREAK SAVED 🔥
                                </span>
                              )}
                            </div>
                          </div>

                          <span className={`text-[8.5px] font-mono font-bold uppercase px-1.5 py-0.5 rounded ${
                            d.priority === 'high' ? 'bg-rose-950 text-rose-400' : 'bg-slate-900 text-slate-400'
                          }`}>
                            {d.priority}
                          </span>
                        </div>
                      ))}
                    </div>

                    {/* Streak rules diagram card */}
                    <div className="bg-slate-950 p-2.5 rounded-lg border border-slate-850 mt-2 text-[9px] font-mono text-slate-400 leading-relaxed">
                      <span className="text-slate-300 font-bold block mb-1 uppercase tracking-wider text-[9px]">STREAK INCREMENT COGNITION CODE:</span>
                      <div>• If Completed Previous Date: Yesterday =&gt; <span className="text-emerald-400">Streak Count + 1</span></div>
                      <div>• If Completed Previous Date: Today =&gt; <span className="text-slate-400">Streak Maintained</span></div>
                      <div>• If Completed Stale: Restart =&gt; <span className="text-rose-400">Streak Set to 1</span></div>
                    </div>
                  </div>
                )}

                {/* SCREEN 6: ACTIVITY FEED LOGS */}
                {activeScreen === 'feed' && (
                  <div className="flex flex-col gap-3">
                    <h3 className="text-xs font-black text-slate-300 uppercase tracking-widest font-mono">Event Log & Push Feed</h3>
                    <div className="flex flex-col gap-2 text-[10px]">
                      {activities.map(a => (
                        <div key={a.id} className="bg-slate-950 border border-slate-800 p-2.5 rounded-xl">
                          <div className="flex justify-between items-center text-[9px] font-mono">
                            <span className="text-orange-400 font-bold uppercase">{a.action}</span>
                            <span className="text-slate-500">18:12 UTC</span>
                          </div>
                          <p className="text-slate-300 mt-1 leading-relaxed">{a.details}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

              </div>

              {/* RETRO Android Navigation Rail (Bottom buttons representation) */}
              <div className="bg-slate-950 border-t border-slate-800/80 px-6 py-2.5 flex justify-between select-none text-slate-400 z-40 text-xs">
                <button 
                  id="tab-dashboard"
                  onClick={() => setActiveScreen('dashboard')} 
                  className={`flex flex-col items-center gap-1 ${activeScreen === 'dashboard' ? 'text-cyan-400 font-bold' : ''}`}
                >
                  <Flame className="w-4 h-4" />
                  <span className="text-[8.5px]">Focus</span>
                </button>
                <button 
                  id="tab-goals"
                  onClick={() => setActiveScreen('goals')} 
                  className={`flex flex-col items-center gap-1 ${activeScreen === 'goals' || activeScreen === 'goal-detail' ? 'text-cyan-400 font-bold' : ''}`}
                >
                  <ListTodo className="w-4 h-4" />
                  <span className="text-[8.5px]">Goals</span>
                </button>
                <button 
                  id="tab-syllabus"
                  onClick={() => setActiveScreen('courses')} 
                  className={`flex flex-col items-center gap-1 ${activeScreen === 'courses' ? 'text-cyan-400 font-bold' : ''}`}
                >
                  <BookOpen className="w-4 h-4" />
                  <span className="text-[8.5px]">Syllabus</span>
                </button>
                <button 
                  id="tab-habits"
                  onClick={() => setActiveScreen('dailies')} 
                  className={`flex flex-col items-center gap-1 ${activeScreen === 'dailies' ? 'text-cyan-400 font-bold' : ''}`}
                >
                  <Calendar className="w-4 h-4" />
                  <span className="text-[8.5px]">Habits</span>
                </button>
              </div>

              {/* Bottom Android Home gesture pills bar */}
              <div className="h-6 bg-slate-950 flex items-center justify-center select-none z-40">
                <div className="w-20 h-1 bg-slate-700/80 rounded-full mb-1"></div>
              </div>

            </div>

          </div>

        </div>

        {/* Sync Queues inspector panel side indicators (Col 5) */}
        <div className="lg:col-span-5 p-4 border-t lg:border-t-0 lg:border-l border-slate-700/60 bg-slate-900/60 flex flex-col justify-between overflow-y-auto">
          
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-1.5">
              <Shield className="w-5 h-5 text-amber-500" />
              <h2 className="text-xs font-black text-slate-105 uppercase tracking-widest font-mono">SQLite Operations Buffer</h2>
            </div>
            <p className="text-[11px] text-slate-400 leading-snug">
              When the network is set to <span className="text-amber-300">Offline</span>, creations or adjustments are cached inside the Room entity table <span className="font-semibold text-slate-300">"pending_sync_queue"</span> with transient client-side UUID keys.
            </p>

            {/* Offline queue items list visualization */}
            <div className="flex-1 bg-slate-950 rounded-xl p-3 border border-slate-800 min-h-[160px] max-h-[220px] overflow-y-auto">
              <span className="text-[10px] text-slate-500 font-mono font-bold block mb-2 uppercase">Buffered Queue Items: {syncQueue.length}</span>
              {syncQueue.length === 0 ? (
                <div className="h-28 flex flex-col items-center justify-center text-slate-600 gap-1.5">
                  <CheckSquare className="w-6 h-6 text-slate-700" />
                  <p className="text-[10.5px] italic text-center">Sync Queue is idle. Switch device to Offline and change states to queue operations.</p>
                </div>
              ) : (
                <div className="flex flex-col gap-2 font-mono text-[9px]">
                  {syncQueue.map((item, idx) => (
                    <div key={item.id} className="bg-slate-900 border border-slate-800 p-2 rounded flex flex-col gap-1">
                      <div className="flex justify-between text-slate-400">
                        <span className="text-slate-300 font-bold text-amber-400">{item.opType}</span>
                        <span>{item.entityType.toUpperCase()}</span>
                      </div>
                      <div className="text-[8.5px] text-slate-500 truncate">UUID: {item.entityId}</div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Sync reconciliation explanations */}
            <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
              <h4 className="text-[10.5px] font-bold text-slate-300 font-mono flex items-center gap-1 mb-1.5"><Clock className="w-3.5 h-3.5 text-blue-400" /> WorkManager Policy</h4>
              <p className="text-[10px] text-slate-400 leading-snug">
                The sync worker commits client operations sequentially. Server-wins conflict rules reject duplicate inserts, resolving server priority modifications instantly.
              </p>
            </div>
          </div>

          <div className="pt-3 border-t border-slate-800 text-[10.5px] font-mono text-slate-500 select-none flex justify-between items-center mt-3">
            <span>GoalTracker Android Console</span>
            <span>Version 1.0.4-LKG</span>
          </div>

        </div>

      </div>

    </div>
  );
}
