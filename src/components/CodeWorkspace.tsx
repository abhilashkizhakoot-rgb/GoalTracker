/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { 
  Folder, FileCode, Copy, Check, Download, Search, Terminal, ChevronRight, ChevronDown, 
  BookOpen, FileText, CheckCircle, Smartphone
} from 'lucide-react';
import { mockKotlinData, CodeFile } from '../data/mockKotlinData';

export default function CodeWorkspace() {
  const [selectedFileIdx, setSelectedFileIdx] = useState<number>(0);
  const [searchQuery, setSearchQuery] = useState('');
  const [copied, setCopied] = useState(false);

  const activeFile = mockKotlinData[selectedFileIdx] || mockKotlinData[0];

  // Search filtered code lists
  const filteredFiles = useMemo(() => {
    if (!searchQuery.trim()) return mockKotlinData;
    const query = searchQuery.toLowerCase();
    return mockKotlinData.filter(
      f => f.name.toLowerCase().includes(query) || f.path.toLowerCase().includes(query) || f.content.toLowerCase().includes(query)
    );
  }, [searchQuery]);

  const handleCopy = () => {
    if (!activeFile) return;
    navigator.clipboard.writeText(activeFile.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    if (!activeFile) return;
    const blob = new Blob([activeFile.content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = activeFile.name.replace(/\s+/g, '_').toLowerCase() + '.' + (activeFile.language === 'yaml' ? 'yaml' : 'kt');
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  // Quick formatter to inject basic colored tags for Kotlin structures (IDE style look)
  const formatCodeWithSyntaxHighlight = (code: string) => {
    if (!code) return '';
    // Escape standard safety symbols
    let safe = code
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');

    // Basic regex highlights
    // Annotations e.g. @Entity, @Dao, @GET
    safe = safe.replace(/(@\w+)/g, '<span class="text-amber-400">$1</span>');
    // Package/Imports
    safe = safe.replace(/(package|import|data class|interface|class|object|val|var|fun|suspend|override)\b/g, '<span class="text-indigo-400 font-bold">$1</span>');
    // Strings
    safe = safe.replace(/("[^"]*")/g, '<span class="text-emerald-400">$1</span>');
    // Comments
    safe = safe.replace(/(\/\/.*)/g, '<span class="text-slate-500 italic">$1</span>');
    // Types & modifiers
    safe = safe.replace(/\b(String|Int|Boolean|Long|Flow|List|Response|Response|Response|Unit)\b/g, '<span class="text-cyan-400">$1</span>');

    return <code dangerouslySetInnerHTML={{ __html: safe }} />;
  };

  return (
    <div className="flex flex-col h-full bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm">
      {/* Studio Banner */}
      <div className="bg-slate-50 p-3 h-12 flex items-center justify-between border-b border-slate-200 shrink-0">
        <div className="flex items-center gap-2">
          <Terminal className="w-4 h-4 text-indigo-600 animate-pulse" />
          <span className="text-xs font-bold text-slate-800 tracking-wide">GoalTracker Android Studio Workspace</span>
        </div>
        <div className="relative w-44 md:w-56">
          <Search className="absolute left-2 top-2 w-3.5 h-3.5 text-slate-400" />
          <input 
            type="text" 
            placeholder="Search classes/paths..." 
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className="w-full bg-white border border-slate-200 rounded-lg px-2.5 py-1 pl-7 text-[10.5px] text-slate-700 placeholder-slate-400 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 font-mono transition-all"
          />
        </div>
      </div>

      <div className="flex-1 grid grid-cols-1 md:grid-cols-12 overflow-hidden">
        
        {/* Left Side: Android File Explorer list (Col 4) */}
        <div className="md:col-span-4 bg-slate-50 border-b md:border-b-0 md:border-r border-slate-200 flex flex-col overflow-y-auto">
          <div className="p-3 border-b border-slate-200 bg-white select-none flex items-center justify-between">
            <span className="text-[10px] font-bold text-slate-400 tracking-wider">PROJECT FILES VIEW</span>
            <span className="text-[9px] bg-slate-100 text-slate-500 px-2 py-0.5 rounded-full font-mono font-semibold">AndroidSDK-34</span>
          </div>

          <div className="p-2 flex flex-col gap-0.5">
            
            {/* Top-Level Folders */}
            <div className="flex items-center gap-1 px-1.5 py-1 text-slate-500 select-none text-[11px] font-bold font-mono">
              <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
              <Folder className="w-3.5 h-3.5 text-indigo-500" />
              <span>goaltracker-android-app</span>
            </div>

            {/* Nested project structures mapped statically for real-world representation */}
            <div className="pl-4 flex flex-col gap-1">
              
              {/* Dynamic list populated from mockKotlinData files */}
              {filteredFiles.map((file) => {
                const globalIdx = mockKotlinData.findIndex(f => f.path === file.path);
                const isSelected = globalIdx === selectedFileIdx;
                
                return (
                  <button 
                    key={file.path}
                    onClick={() => {
                      setSelectedFileIdx(globalIdx);
                    }}
                    className={`w-full text-left px-2 py-1.5 rounded-lg flex items-start gap-2 transition-colors ${
                      isSelected 
                        ? 'bg-indigo-50 border-l-2 border-indigo-600 text-indigo-900 font-medium shadow-sm' 
                        : 'hover:bg-slate-100 text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {file.language === 'yaml' ? (
                      <BookOpen className="w-3.5 h-3.5 mt-0.5 text-amber-500 shrink-0" />
                    ) : (
                      <FileCode className="w-3.5 h-3.5 mt-0.5 text-indigo-500 shrink-0" />
                    )}
                    <div className="flex-1 min-w-0">
                      <span className="text-[11px] font-mono block truncate font-bold">{file.name}</span>
                      <span className="text-[9.5px] text-slate-400 font-mono block truncate">{file.path}</span>
                    </div>
                  </button>
                );
              })}

              {filteredFiles.length === 0 && (
                <p className="text-[10.5px] text-slate-400 font-mono italic p-3 text-center">No files found matching search.</p>
              )}

            </div>

          </div>
        </div>

        {/* Right Side: Kotlin Code Editor Panel (Col 8) */}
        <div className="md:col-span-8 flex flex-col overflow-hidden bg-slate-900 relative">
          
          {activeFile ? (
            <>
              {/* Header Tab actions */}
              <div className="bg-slate-800/80 px-4 py-2 border-b border-slate-700/60 flex items-center justify-between select-none shrink-0 text-xs text-slate-200">
                <div className="flex items-center gap-2">
                  <FileText className="w-4 h-4 text-indigo-400" />
                  <div>
                    <span className="font-mono text-slate-100 font-bold">{activeFile.name}</span>
                    <span className="text-[9.5px] text-slate-400 font-mono block">{activeFile.path}</span>
                  </div>
                </div>

                <div className="flex items-center gap-1.5">
                  <button 
                    onClick={handleCopy}
                    className="p-1.5 hover:bg-slate-700 border border-slate-700 text-slate-300 hover:text-slate-100 rounded text-xs flex items-center gap-1 font-mono transition-colors"
                    title="Copy full source output"
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    {copied ? 'Copied' : 'Copy'}
                  </button>

                  <button 
                    onClick={handleDownload}
                    className="p-1.5 hover:bg-slate-700 border border-slate-700 text-slate-300 hover:text-slate-100 rounded text-xs flex items-center gap-1 font-mono transition-colors"
                    title="Download file locally"
                  >
                    <Download className="w-3.5 h-3.5" />
                    Download
                  </button>
                </div>
              </div>

              {/* Description box */}
              <div className="bg-indigo-950/40 border-b border-indigo-900/30 p-2.5 px-4 text-xs italic text-indigo-200/90 leading-snug shrink-0 font-serif flex items-start gap-1.5">
                <span className="text-amber-400 font-bold font-mono shrink-0">💡 SPECS INFO:</span>
                <span>{activeFile.description}</span>
              </div>

              {/* Raw file pre content displaying Code view */}
              <div className="flex-1 overflow-auto p-4 font-mono text-[11px] leading-relaxed select-text bg-slate-950/25 scrollbar-thin">
                <pre className="text-slate-300 font-mono select-text whitespace-pre">
                  {formatCodeWithSyntaxHighlight(activeFile.content)}
                </pre>
              </div>
            </>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center text-slate-500 p-8 bg-slate-900">
              <FileCode className="w-12 h-12 text-slate-700 mb-2" />
              <p className="text-xs font-mono">No active file selection found.</p>
            </div>
          )}

        </div>

      </div>

    </div>
  );
}
