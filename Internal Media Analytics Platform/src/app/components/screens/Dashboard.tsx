import React from 'react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar
} from 'recharts';
import { ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { Theme } from '../layout/ThemeSwitcher';
import { cn } from '../../../lib/utils';

interface DashboardProps {
  theme: Theme;
}

// Mock Data (static UI)
const sparklineData = Array.from({ length: 20 }, (_, i) => ({ value: 50 + Math.random() * 40 - 20 }));
const watchTimeData = Array.from({ length: 24 }, (_, i) => ({
  time: `${i}:00`,
  hours: 3200 + Math.sin(i / 3) * 600 + Math.random() * 200,
}));

const topTitlesData = [
  { name: 'Cosmic Drift', views: 4200 },
  { name: 'The Algorithm', views: 3100 },
  { name: 'Dark Mirror', views: 2600 },
  { name: 'System Core', views: 1900 },
  { name: 'Neuromancer Doc', views: 1500 },
];

const funnelData = [
  { stage: 'Impressions', value: 100 },
  { stage: 'Clicks', value: 38 },
  { stage: 'Plays', value: 24 },
  { stage: 'Completion', value: 14 },
];

const getColors = (theme: Theme) => {
  switch (theme) {
    case 'obsidian':
      return { primary: '#E50914', secondary: '#39e553', grid: '#2a2f3a', text: '#9ca3af' };
    case 'datadog':
      return { primary: '#7c3aed', secondary: '#059669', grid: '#d1d5db', text: '#4b5563' };
    case 'linear':
      return { primary: '#5e6ad2', secondary: '#4cc38a', grid: 'rgba(255,255,255,0.1)', text: '#888' };
    default: // stripe
      return { primary: '#6366f1', secondary: '#10b981', grid: '#e2e8f0', text: '#64748b' };
  }
};

export function Dashboard({ theme }: DashboardProps) {
  const colors = getColors(theme);

  return (
    <div className="space-y-6">
      {/* Metric Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'DAU', value: '1.2M', delta: '+12%', trend: 'up' },
          { label: 'Watch Time', value: '450k hrs', delta: '+5%', trend: 'up' },
          { label: 'Completion Rate', value: '68%', delta: '-2%', trend: 'down' },
          { label: 'Rec CTR', value: '4.2%', delta: '+0.8%', trend: 'up' },
        ].map((stat, i) => (
          <div key={i} className="bg-[var(--bg-card)] border border-[var(--border-subtle)] p-4 rounded-[var(--radius-card)] shadow-[var(--shadow-card)] flex flex-col justify-between h-32">
            <div>
              <div className="text-xs text-[var(--text-secondary)] font-medium uppercase tracking-wider">{stat.label}</div>
              <div className="text-2xl font-bold font-mono-nums mt-1 text-[var(--text-primary)]">{stat.value}</div>
            </div>
            <div className="flex items-end justify-between">
              <div className={cn(
                "flex items-center text-xs font-medium",
                stat.trend === 'up' ? "text-[var(--accent-success)]" : "text-[var(--accent-danger)]"
              )}>
                {stat.trend === 'up' ? <ArrowUpRight size={14} className="mr-1" /> : <ArrowDownRight size={14} className="mr-1" />}
                {stat.delta}
              </div>
              <div className="h-10 w-20">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={sparklineData}>
                    <Line type="monotone" dataKey="value" stroke={stat.trend === 'up' ? colors.secondary : colors.primary} strokeWidth={2} dot={false} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-12 gap-6">
        {/* Watch Time Over Time */}
        <div className="col-span-12 lg:col-span-7 bg-[var(--bg-card)] border border-[var(--border-subtle)] p-6 rounded-[var(--radius-card)] shadow-[var(--shadow-card)]">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-semibold text-[var(--text-primary)]">Watch Time Over Time</h3>
              <p className="text-sm text-[var(--text-secondary)]">Hourly watch-time totals</p>
            </div>
          </div>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={watchTimeData}>
                <defs>
                  <linearGradient id="watchTimeFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor={colors.primary} stopOpacity={0.15} />
                    <stop offset="95%" stopColor={colors.primary} stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke={colors.grid} vertical={false} />
                <XAxis dataKey="time" stroke={colors.text} fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke={colors.text} fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `${Math.round(value / 100) / 10}k`} />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-subtle)', borderRadius: '8px' }}
                  itemStyle={{ color: 'var(--text-primary)' }}
                />
                <Area type="monotone" dataKey="hours" stroke={colors.primary} strokeWidth={2} fill="url(#watchTimeFill)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Top Titles */}
        <div className="col-span-12 lg:col-span-5 bg-[var(--bg-card)] border border-[var(--border-subtle)] p-6 rounded-[var(--radius-card)] shadow-[var(--shadow-card)]">
          <h3 className="text-lg font-semibold text-[var(--text-primary)] mb-4">Top Titles</h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={topTitlesData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} stroke={colors.grid} />
                <XAxis type="number" hide />
                <YAxis dataKey="name" type="category" width={120} tick={{ fill: colors.text, fontSize: 11 }} tickLine={false} axisLine={false} />
                <Tooltip cursor={{ fill: colors.grid, opacity: 0.1 }} contentStyle={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-subtle)' }} />
                <Bar dataKey="views" fill={colors.secondary} radius={[0, 4, 4, 0]} barSize={16} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Engagement Funnel */}
      <div className="bg-[var(--bg-card)] border border-[var(--border-subtle)] rounded-[var(--radius-card)] shadow-[var(--shadow-card)] overflow-hidden">
        <div className="p-4 border-b border-[var(--border-subtle)] flex items-center justify-between">
          <h3 className="text-lg font-semibold text-[var(--text-primary)]">Engagement Funnel</h3>
          <button className="text-sm text-[var(--accent-primary)] hover:underline">View Details</button>
        </div>
        <div className="p-6 grid grid-cols-1 lg:grid-cols-5 gap-4">
          {funnelData.map((step) => (
            <div key={step.stage} className="bg-[var(--bg-app)] border border-[var(--border-subtle)] rounded-[var(--radius-card)] p-4">
              <div className="text-xs text-[var(--text-secondary)] uppercase tracking-wider">{step.stage}</div>
              <div className="text-2xl font-bold text-[var(--text-primary)] mt-1">{step.value}%</div>
              <div className="mt-3 h-2 w-full bg-[var(--border-subtle)] rounded-full overflow-hidden">
                <div className="h-full bg-[var(--accent-primary)]" style={{ width: `${step.value}%` }} />
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
