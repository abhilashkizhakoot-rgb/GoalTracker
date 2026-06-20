/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import AndroidEmulator from './components/AndroidEmulator';
import CodeWorkspace from './components/CodeWorkspace';
import { SyncOperation } from './types';
import { 
  AppWindow, Smartphone, Terminal, Server, LogOut, CheckCircle2, User, HelpCircle, 
  BookOpen, ChevronDown, Award
} from 'lucide-react';

export default function App() {
  const [isOnline, setIsOnline] = useState<boolean>(true);
  const [syncQueue, setSyncQueue] = useState<SyncOperation[]>([]);
  const [logs, setLogs] = useState<string[]>([
    "[System Bootstrap] Initialized GoalTracker SQLite DB environment successfully.",
    "[Shared Prefs] EncryptedSharedPreferences loaded safely. Found active Bearer JWT token with expiry 2026-06-25.",
    "[Sync Engine] Sync worker connected. Sync state: IDLE (No outstanding operations).",
    "[App Startup] Mocked seeded user account: abhilashkizhakoot@gmail.com",
    "[Notification Channel] FCM registry token registered with high-priority channel."
  ]);

  const [activeTab, setActiveTab] = useState<'emulator' | 'code'>('emulator');

  // Utility to append interactive activity logs to the console log drawer
  const addLog = (msg: string) => {
    const time = new Date().toLocaleTimeString();
    setLogs(prev => [`[${time}] ${msg}`, ...prev]);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col h-screen select-none font-sans overflow-hidden antialiased">
      
      {/* HEADER SECTION - SLEEK HIGHLIGHTED */}
      <header className="h-16 bg-white border-b border-slate-200 px-6 flex items-center justify-between flex-shrink-0 z-50 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center shadow-sm">
            <AppWindow className="w-5 h-5 text-white" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-lg font-bold tracking-tight text-slate-800">GoalTracker <span className="text-indigo-600">Pro</span></span>
              <span className="text-[10px] bg-slate-100 border border-slate-200 font-mono text-slate-600 px-2 py-0.5 rounded-full font-semibold">v1.0.4 SDK</span>
            </div>
          </div>
        </div>

        {/* User Context details relative to User account from prompt meta info */}
        <div className="hidden lg:flex items-center gap-6 text-xs">
          <div className="flex items-center gap-2 px-3 py-1 bg-emerald-50 text-emerald-700 rounded-full border border-emerald-100">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span className="text-xs font-semibold uppercase tracking-wider">Synced & Connected</span>
          </div>

          <div className="flex items-center gap-1.5 text-slate-500 font-medium">
            <span>SYSTEM DATE:</span>
            <span className="text-indigo-600 font-bold">2026-06-19</span>
          </div>

          <div className="flex items-center gap-3 border-l pl-6 border-slate-200">
            <div className="text-right">
              <p className="text-sm font-bold text-slate-800">Abhilash</p>
              <p className="text-[10px] text-slate-500 font-medium italic">abhilashkizhakoot@gmail.com</p>
            </div>
            <div className="w-10 h-10 rounded-full bg-indigo-100 border-2 border-white shadow-sm flex items-center justify-center text-indigo-700 font-bold">AK</div>
          </div>
        </div>
      </header>

      {/* CORE CONTENT LAYOUT */}
      <main className="flex-1 flex flex-col overflow-hidden bg-slate-50">
        
        {/* Mobile View responsive tab selector */}
        <div className="flex md:hidden bg-white border-b border-slate-200 p-1 shrink-0">
          <button 
            id="mobile-tab-emulator"
            onClick={() => setActiveTab('emulator')}
            className={`flex-1 py-1.5 text-center text-xs font-semibold rounded-lg ${
              activeTab === 'emulator' ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-500 hover:bg-slate-50'
            }`}
          >
            Android Emulator
          </button>
          <button 
            id="mobile-tab-code"
            onClick={() => setActiveTab('code')}
            className={`flex-1 py-1.5 text-center text-xs font-semibold rounded-lg ${
              activeTab === 'code' ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-500 hover:bg-slate-50'
            }`}
          >
            Syllabus Code
          </button>
        </div>

        {/* Desktop Bento Workspace splits (50% split) */}
        <div className="flex-1 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 overflow-hidden gap-6 p-6 min-h-0 bg-slate-50">
          
          {/* Column A: Interactive Android Phone Emulator (Col 6) */}
          <section className={`lg:col-span-6 flex flex-col min-h-0 relative ${
            activeTab === 'emulator' ? 'flex' : 'hidden md:flex'
          }`}>
            <div className="mb-2.5 flex items-center justify-between shrink-0 select-none">
              <span className="text-xs font-bold uppercase tracking-widest text-slate-400 flex items-center gap-2">
                <Smartphone className="w-4 h-4 text-indigo-500" /> Emulator Simulation
              </span>
              <span className="text-xs text-slate-400 font-medium font-mono">SQLite State & Realtime Bus</span>
            </div>
            
            <div className="flex-grow min-h-0 bg-white rounded-2xl p-4 shadow-sm border border-slate-200">
              <AndroidEmulator 
                isOnline={isOnline}
                setIsOnline={setIsOnline}
                syncQueue={syncQueue}
                setSyncQueue={setSyncQueue}
                addLog={addLog}
              />
            </div>
          </section>

          {/* Column B: Android Studio Files Explorer & code display (Col 6) */}
          <section className={`lg:col-span-6 flex flex-col min-h-0 relative ${
            activeTab === 'code' ? 'flex' : 'hidden md:flex'
          }`}>
            <div className="mb-2.5 flex items-center justify-between shrink-0 select-none">
              <span className="text-xs font-bold uppercase tracking-widest text-slate-400 flex items-center gap-2">
                <Server className="w-4 h-4 text-indigo-500" /> Kotlin Spec Files
              </span>
              <span className="text-xs text-slate-400 font-medium font-mono">Parity with Flask backend API</span>
            </div>

            <div className="flex-grow min-h-0 bg-white rounded-2xl p-4 shadow-sm border border-slate-200">
              <CodeWorkspace />
            </div>
          </section>

        </div>

        {/* BOTTOM PANEL: REALTIME Handshake logs styled sleek */}
        <footer className="h-44 bg-white border-t border-slate-200 p-4 flex flex-col shrink-0 select-none relative z-50">
          <div className="flex items-center justify-between pb-2 border-b border-slate-100 select-none">
            <span className="text-xs font-bold tracking-widest text-slate-400 uppercase flex items-center gap-1.5 leading-none">
              <Terminal className="w-3.5 h-3.5 text-indigo-500" /> Handshake & Retrofit Live Log Deck
            </span>
            <div className="flex gap-4 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
              <span>Device: Pixel 7 Pro (Emulator)</span>
              <span className="text-indigo-600">Local DB Size: 1.2 MB</span>
            </div>
          </div>

          <div id="logs-output-window" className="flex-1 overflow-y-auto mt-2 text-[11px] font-mono text-slate-600 leading-relaxed scrollbar-thin select-text">
            {logs.map((log, idx) => (
              <div key={idx} className="flex gap-2 py-0.5 border-b border-slate-50 hover:bg-slate-50/75 px-1 rounded transition-colors">
                <span className="text-slate-300 shrink-0 select-none font-bold">›</span>
                <span className={`flex-1 break-all ${
                  log.includes('[Error') || log.includes('Blocked') ? 'text-rose-600 font-semibold' :
                  log.includes('[Streak') ? 'text-orange-600 font-bold bg-orange-50 px-1 rounded' :
                  log.includes('[Offline') ? 'text-amber-700 font-medium' :
                  log.includes('[Conflict') ? 'text-indigo-700 font-semibold bg-indigo-50 px-1 rounded' :
                  'text-slate-600'
                }`}>{log}</span>
              </div>
            ))}
          </div>
        </footer>

      </main>

    </div>
  );
}
