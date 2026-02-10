import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  GitBranch, 
  Search, 
  Bell, 
  Settings, 
  ChevronRight, 
  Command,
  Activity,
  Users,
  Database
} from 'lucide-react';
import { cn } from '../../../lib/utils';
import { ThemeSwitcher, Theme } from './ThemeSwitcher';

type View = 'dashboard' | 'debugger' | 'explorer' | 'content-detail';

interface ShellProps {
  currentView: View;
  setView: (view: View) => void;
  currentTheme: Theme;
  setTheme: (theme: Theme) => void;
  children: React.ReactNode;
}

export function Shell({ currentView, setView, currentTheme, setTheme, children }: ShellProps) {
  const [env, setEnv] = useState<'production' | 'staging'>('production');

  const navItems = [
    { id: 'dashboard', label: 'Analytics Dashboard', icon: <Activity size={18} /> },
    { id: 'debugger', label: 'Recommendation Debugger', icon: <GitBranch size={18} /> },
    { id: 'explorer', label: 'Content Explorer', icon: <Database size={18} /> },
    { id: 'content-detail', label: 'Content Detail', icon: <LayoutDashboard size={18} /> },
  ];

  return (
    <div className="flex h-screen w-full bg-[var(--bg-app)] text-[var(--text-primary)] font-[family-name:var(--font-base)] transition-colors duration-300">
      {/* Sidebar */}
      <aside className="w-64 flex-shrink-0 border-r border-[var(--border-subtle)] bg-[var(--bg-sidebar)] flex flex-col">
        <div className="h-14 flex items-center px-4 border-b border-[var(--border-subtle)]">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-[var(--accent-primary)] flex items-center justify-center text-white font-bold">
              SF
            </div>
            <span className="font-semibold tracking-tight">StreamForge</span>
          </div>
        </div>

        <nav className="flex-1 p-4 space-y-1">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setView(item.id as View)}
              className={cn(
                "w-full flex items-center gap-3 px-3 py-2 rounded-md text-sm transition-colors",
                currentView === item.id 
                  ? "bg-[var(--accent-primary)] text-white shadow-sm" 
                  : "text-[var(--text-secondary)] hover:bg-[var(--bg-app)] hover:text-[var(--text-primary)]"
              )}
            >
              {item.icon}
              {item.label}
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-[var(--border-subtle)]">
          <div className="flex items-center gap-3 text-sm text-[var(--text-secondary)]">
            <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center text-[var(--bg-sidebar)]">
              <Users size={16} />
            </div>
            <div className="flex flex-col">
              <span className="font-medium text-[var(--text-primary)]">Eng. Team</span>
              <span className="text-xs">admin@streamforge.io</span>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden">
        {/* Header */}
        <header className="h-14 flex-shrink-0 border-b border-[var(--border-subtle)] bg-[var(--bg-card)] flex items-center justify-between px-6">
          <div className="flex items-center gap-4">
            {/* Breadcrumbs */}
            <div className="flex items-center gap-2 text-sm text-[var(--text-secondary)]">
              <span>StreamForge</span>
              <ChevronRight size={14} />
              <span className="text-[var(--text-primary)] font-medium capitalize">
                {currentView.replace('-', ' ')}
              </span>
            </div>

            <div className="h-4 w-[1px] bg-[var(--border-subtle)] mx-2" />

            {/* Environment Switcher */}
            <div className="flex bg-[var(--bg-app)] rounded-md p-0.5 border border-[var(--border-subtle)]">
              <button 
                onClick={() => setEnv('production')}
                className={cn(
                  "px-3 py-1 text-xs font-medium rounded-sm transition-all",
                  env === 'production' 
                    ? "bg-white text-emerald-600 shadow-sm dark:bg-zinc-800" 
                    : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                )}
              >
                Production
              </button>
              <button 
                onClick={() => setEnv('staging')}
                className={cn(
                  "px-3 py-1 text-xs font-medium rounded-sm transition-all",
                  env === 'staging' 
                    ? "bg-white text-amber-600 shadow-sm dark:bg-zinc-800" 
                    : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                )}
              >
                Staging
              </button>
            </div>

            {/* System Status */}
            <div className="flex items-center gap-1.5 px-3 py-1 bg-[var(--bg-app)] border border-[var(--border-subtle)] rounded-md">
              <div className="w-2 h-2 rounded-full bg-[var(--accent-success)] animate-pulse" />
              <span className="text-xs font-medium text-[var(--text-secondary)]">System Healthy</span>
            </div>
          </div>

          <div className="flex items-center gap-4">
            {/* Search */}
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search size={14} className="text-[var(--text-secondary)]" />
              </div>
              <input 
                type="text" 
                placeholder="Search..." 
                className="pl-9 pr-12 py-1.5 text-sm bg-[var(--bg-app)] border border-[var(--border-subtle)] rounded-md w-64 focus:outline-none focus:ring-1 focus:ring-[var(--accent-primary)] transition-all"
              />
              <div className="absolute inset-y-0 right-0 pr-2 flex items-center pointer-events-none">
                <div className="flex items-center gap-1 bg-[var(--border-subtle)]/30 px-1.5 py-0.5 rounded text-[10px] font-mono text-[var(--text-secondary)]">
                  <Command size={10} />
                  <span>K</span>
                </div>
              </div>
            </div>

            <ThemeSwitcher currentTheme={currentTheme} setTheme={setTheme} />
            
            <button className="text-[var(--text-secondary)] hover:text-[var(--text-primary)]">
              <Bell size={18} />
            </button>
            <button className="text-[var(--text-secondary)] hover:text-[var(--text-primary)]">
              <Settings size={18} />
            </button>
          </div>
        </header>

        {/* Scrollable Content Area */}
        <div className="flex-1 overflow-auto p-6 scroll-smooth">
          <div className="max-w-[1600px] mx-auto space-y-6">
            {children}
          </div>
        </div>
      </main>
    </div>
  );
}
