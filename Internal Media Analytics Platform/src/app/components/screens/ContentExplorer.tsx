import React from 'react';
import { Search } from 'lucide-react';
import { Theme } from '../layout/ThemeSwitcher';

interface ContentExplorerProps {
  theme: Theme;
}

const contentData = [
  { id: 1, title: 'Stranger Things 5', genre: 'Sci-Fi', views: '45.2M' },
  { id: 2, title: 'Planet Earth III', genre: 'Documentary', views: '12.8M' },
  { id: 3, title: 'The Crown', genre: 'Drama', views: '28.4M' },
  { id: 4, title: 'Squid Game', genre: 'Thriller', views: '89.1M' },
  { id: 5, title: 'Drive to Survive', genre: 'Sports', views: '15.6M' },
];

const filters = [
  { category: 'Genre', options: ['Sci-Fi', 'Documentary', 'Drama', 'Thriller', 'Comedy', 'Action'] },
  { category: 'Region', options: ['North America', 'Europe', 'Asia Pacific', 'Latin America'] },
  { category: 'Device', options: ['Mobile', 'Tablet', 'Smart TV', 'Web'] },
];

export function ContentExplorer({ theme }: ContentExplorerProps) {
  return (
    <div className="flex gap-6">
      {/* Sidebar Filters */}
      <div className="w-64 flex-shrink-0 flex flex-col gap-6 overflow-y-auto pb-6">
        <div className="flex items-center justify-between">
          <h2 className="font-bold text-[var(--text-primary)]">Filters</h2>
          <button className="text-xs text-[var(--accent-primary)] hover:underline">Reset</button>
        </div>

        {filters.map((group) => (
          <div key={group.category} className="space-y-3">
            <h3 className="text-xs font-semibold text-[var(--text-secondary)] uppercase tracking-wider">{group.category}</h3>
            <div className="space-y-2">
              {group.options.map((option) => (
                <div key={option} className="flex items-center gap-2">
                  <input type="checkbox" className="h-4 w-4 accent-[var(--accent-primary)]" />
                  <span className="text-sm text-[var(--text-primary)]">{option}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col gap-6">
        {/* Search Bar */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-secondary)]" size={18} />
          <input 
            type="text" 
            placeholder="Search by title, ID, or tag..." 
            className="w-full pl-10 pr-4 py-2.5 bg-[var(--bg-card)] border border-[var(--border-subtle)] rounded-[var(--radius-card)] text-[var(--text-primary)] focus:outline-none focus:ring-1 focus:ring-[var(--accent-primary)] shadow-[var(--shadow-card)]"
          />
        </div>

        {/* Content Table */}
        <div className="bg-[var(--bg-card)] border border-[var(--border-subtle)] rounded-[var(--radius-card)] shadow-[var(--shadow-card)] overflow-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-[var(--bg-app)] text-[var(--text-secondary)] text-xs uppercase font-semibold sticky top-0">
              <tr>
                <th className="px-6 py-3 border-b border-[var(--border-subtle)]">Title</th>
                <th className="px-6 py-3 border-b border-[var(--border-subtle)]">Genre</th>
                <th className="px-6 py-3 border-b border-[var(--border-subtle)] text-right">Total Views</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-subtle)]">
              {contentData.map((row) => (
                <tr key={row.id} className="hover:bg-[var(--bg-app)] transition-colors">
                  <td className="px-6 py-4 font-medium text-[var(--text-primary)]">{row.title}</td>
                  <td className="px-6 py-4">
                    <span className="px-2 py-1 rounded-full bg-[var(--bg-app)] border border-[var(--border-subtle)] text-xs text-[var(--text-secondary)]">
                      {row.genre}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right font-mono text-[var(--text-primary)]">{row.views}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
