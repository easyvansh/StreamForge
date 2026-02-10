import React from 'react';
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip
} from 'recharts';
import { Theme } from '../layout/ThemeSwitcher';

interface ContentDetailProps {
  theme: Theme;
}

const watchTimeData = Array.from({ length: 12 }, (_, i) => ({
  minute: `${(i + 1) * 5}m`,
  viewers: 100 - i * 6 + Math.random() * 3,
}));

const dropOffData = Array.from({ length: 10 }, (_, i) => ({
  segment: `${i * 10}-${i * 10 + 10}%`,
  retention: Math.max(10, 100 - i * 9),
}));

const trafficSources = [
  { name: 'Recommendations', value: 58 },
  { name: 'Search', value: 27 },
  { name: 'Direct', value: 9 },
  { name: 'External', value: 6 },
];

const getColors = (theme: Theme) => {
  switch (theme) {
    case 'obsidian':
      return { primary: '#E50914', secondary: '#39e553', grid: '#2a2f3a', text: '#9ca3af' };
    case 'datadog':
      return { primary: '#7c3aed', secondary: '#059669', grid: '#d1d5db', text: '#4b5563' };
    case 'linear':
      return { primary: '#5e6ad2', secondary: '#4cc38a', grid: 'rgba(255,255,255,0.1)', text: '#888' };
    default:
      return { primary: '#6366f1', secondary: '#10b981', grid: '#e2e8f0', text: '#64748b' };
  }
};

export function ContentDetail({ theme }: ContentDetailProps) {
  const colors = getColors(theme);
  const pieColors = [colors.primary, colors.secondary, '#f59e0b', '#94a3b8'];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-[var(--bg-card)] border border-[var(--border-subtle)] rounded-[var(--radius-card)] p-5 shadow-[var(--shadow-card)]">
        <div className="text-xs text-[var(--text-secondary)] uppercase tracking-wider">Content Detail</div>
        <div className="text-2xl font-bold text-[var(--text-primary)] mt-1">Black Mirror — Season 5</div>
        <div className="text-sm text-[var(--text-secondary)] mt-1">Genre: Sci-Fi • Runtime: 55m • Release: 2026</div>
      </div>

      {/* Performance Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Total Views', value: '12.4M' },
          { label: 'Completion Rate', value: '71%' },
          { label: 'Avg Watch Time', value: '38m' },
          { label: 'Rec CTR', value: '4.9%' },
        ].map((metric) => (
          <div key={metric.label} className="bg-[var(--bg-card)] border border-[var(--border-subtle)] rounded-[var(--radius-card)] p-4 shadow-[var(--shadow-card)]">
            <div className="text-xs text-[var(--text-secondary)] uppercase tracking-wider">{metric.label}</div>
            <div className="text-2xl font-bold text-[var(--text-primary)] mt-1">{metric.value}</div>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-12 gap-6">
        {/* Watch-Time Graph */}
        <div className="col-span-12 lg:col-span-7 bg-[var(--bg-card)] border border-[var(--border-subtle)] rounded-[var(--radius-card)] p-6 shadow-[var(--shadow-card)]">
          <h3 className="text-lg font-semibold text-[var(--text-primary)] mb-4">Watch-Time Graph</h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={watchTimeData}>
                <defs>
                  <linearGradient id="watchTimeDetail" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor={colors.primary} stopOpacity={0.2} />
                    <stop offset="95%" stopColor={colors.primary} stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke={colors.grid} vertical={false} />
                <XAxis dataKey="minute" stroke={colors.text} fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke={colors.text} fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-subtle)' }} />
                <Area type="monotone" dataKey="viewers" stroke={colors.primary} strokeWidth={2} fill="url(#watchTimeDetail)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Drop-Off Curve */}
        <div className="col-span-12 lg:col-span-5 bg-[var(--bg-card)] border border-[var(--border-subtle)] rounded-[var(--radius-card)] p-6 shadow-[var(--shadow-card)]">
          <h3 className="text-lg font-semibold text-[var(--text-primary)] mb-4">Drop-Off Curve</h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={dropOffData}>
                <CartesianGrid strokeDasharray="3 3" stroke={colors.grid} vertical={false} />
                <XAxis dataKey="segment" stroke={colors.text} fontSize={10} tickLine={false} axisLine={false} />
                <YAxis stroke={colors.text} fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-subtle)' }} />
                <Bar dataKey="retention" fill={colors.secondary} radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Traffic Sources */}
      <div className="bg-[var(--bg-card)] border border-[var(--border-subtle)] rounded-[var(--radius-card)] p-6 shadow-[var(--shadow-card)]">
        <h3 className="text-lg font-semibold text-[var(--text-primary)] mb-4">Traffic Sources</h3>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={trafficSources} dataKey="value" nameKey="name" innerRadius={60} outerRadius={90} paddingAngle={3}>
                  {trafficSources.map((_, i) => (
                    <Cell key={i} fill={pieColors[i % pieColors.length]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-subtle)' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="space-y-3">
            {trafficSources.map((source, i) => (
              <div key={source.name} className="flex items-center justify-between bg-[var(--bg-app)] border border-[var(--border-subtle)] rounded-md p-3">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: pieColors[i % pieColors.length] }} />
                  <span className="text-sm text-[var(--text-primary)]">{source.name}</span>
                </div>
                <span className="text-sm font-mono text-[var(--text-secondary)]">{source.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
