import React from 'react';
import { Palette, Monitor, Zap, LayoutGrid, Activity } from 'lucide-react';
import { cn } from '../../../lib/utils';
import { motion } from 'motion/react';

export type Theme = 'stripe' | 'obsidian' | 'datadog' | 'linear';

interface ThemeSwitcherProps {
  currentTheme: Theme;
  setTheme: (theme: Theme) => void;
}

export function ThemeSwitcher({ currentTheme, setTheme }: ThemeSwitcherProps) {
  const themes: { id: Theme; label: string; color: string; icon: React.ReactNode }[] = [
    { id: 'stripe', label: 'Stripe', color: '#6366f1', icon: <LayoutGrid size={14} /> },
    { id: 'obsidian', label: 'Obsidian', color: '#e50914', icon: <Monitor size={14} /> },
    { id: 'datadog', label: 'Datadog', color: '#7c3aed', icon: <Activity size={14} /> },
    { id: 'linear', label: 'Linear', color: '#5e6ad2', icon: <Zap size={14} /> },
  ];

  return (
    <div className="flex items-center gap-2 p-1 bg-[var(--bg-card)] border border-[var(--border-subtle)] rounded-lg shadow-sm">
      {themes.map((theme) => (
        <button
          key={theme.id}
          onClick={() => setTheme(theme.id)}
          className={cn(
            "relative px-3 py-1.5 rounded-md text-xs font-medium transition-all flex items-center gap-2",
            currentTheme === theme.id 
              ? "text-white" 
              : "text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-app)]"
          )}
          style={{
             backgroundColor: currentTheme === theme.id ? theme.color : 'transparent',
          }}
        >
          {theme.icon}
          {theme.label}
        </button>
      ))}
    </div>
  );
}
