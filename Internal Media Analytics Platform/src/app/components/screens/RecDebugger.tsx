import React from 'react';
import { 
  Clock, 
  SkipForward, 
  ThumbsUp, 
  Play, 
  Search, 
  ChevronDown
} from 'lucide-react';
import { cn } from '../../../lib/utils';
import { Theme } from '../layout/ThemeSwitcher';

interface RecDebuggerProps {
  theme: Theme;
}

const recPanels = [
  {
    title: 'Content-Based',
    items: [
      { id: 1, title: 'Black Mirror', score: 92, reason: 'genre_match: sci-fi' },
      { id: 2, title: 'Dark Mirror', score: 88, reason: 'keyword_match: dystopia' },
      { id: 3, title: 'The Algorithm', score: 81, reason: 'topic_similarity: AI' },
    ],
  },
  {
    title: 'Collaborative',
    items: [
      { id: 4, title: 'Stranger Things 5', score: 94, reason: 'users_like_you_watched' },
      { id: 5, title: 'Arcane', score: 87, reason: 'co-watch_cluster' },
      { id: 6, title: 'The Expanse', score: 79, reason: 'neighbor_overlap' },
    ],
  },
  {
    title: 'Trending',
    items: [
      { id: 7, title: 'Cosmic Drift', score: 90, reason: 'time_decay_boost' },
      { id: 8, title: 'System Core', score: 84, reason: 'platform_trend' },
      { id: 9, title: 'Planet Earth III', score: 78, reason: 'region_trend' },
    ],
  },
  {
    title: 'Blended',
    items: [
      { id: 10, title: 'Black Mirror', score: 93, reason: 'blend: content+collab' },
      { id: 11, title: 'Stranger Things 5', score: 89, reason: 'blend: collab+trend' },
      { id: 12, title: 'Cosmic Drift', score: 83, reason: 'blend: trend+content' },
    ],
  },
];

const history = [
  { type: 'watched', title: 'Black Mirror', time: '2h ago', duration: '45m' },
  { type: 'searched', title: 'Dystopian', time: '3h ago' },
  { type: 'skipped', title: 'Friends', time: '1d ago' },
  { type: 'rated', title: 'Arcane', time: '2d ago', rating: 5 },
];

export function RecDebugger({ theme }: RecDebuggerProps) {
  return (
    <div className="grid grid-cols-12 gap-6">
      {/* Left Column: User Selector + Activity Timeline */}
      <div className="col-span-12 lg:col-span-3 flex flex-col gap-6">
        <div className="bg-[var(--bg-card)] border border-[var(--border-subtle)] rounded-[var(--radius-card)] p-5 shadow-[var(--shadow-card)]">
          <label className="text-xs text-[var(--text-secondary)] uppercase font-semibold">User Selector</label>
          <button className="mt-2 w-full flex items-center justify-between px-3 py-2 bg-[var(--bg-app)] border border-[var(--border-subtle)] rounded-md text-sm text-[var(--text-primary)]">
            usr_8923_x9z — John Doe
            <ChevronDown size={14} className="text-[var(--text-secondary)]" />
          </button>
          <p className="mt-2 text-xs text-[var(--text-secondary)]">Select a user to inspect recommendation outputs.</p>
        </div>

        <div className="bg-[var(--bg-card)] border border-[var(--border-subtle)] rounded-[var(--radius-card)] p-5 shadow-[var(--shadow-card)] flex-1 overflow-hidden flex flex-col">
          <h3 className="font-bold text-[var(--text-primary)] mb-4 flex items-center gap-2">
            <Clock size={16} /> Activity Timeline
          </h3>
          <div className="space-y-4 overflow-y-auto pr-2 relative">
            <div className="absolute left-3 top-2 bottom-2 w-0.5 bg-[var(--border-subtle)]" />
            {history.map((item, i) => (
              <div key={i} className="relative flex items-start gap-3 pl-1">
                <div className={cn(
                  "w-5 h-5 rounded-full border-2 border-[var(--bg-card)] z-10 flex items-center justify-center shrink-0",
                  item.type === 'watched' ? "bg-emerald-500" :
                  item.type === 'searched' ? "bg-blue-500" :
                  item.type === 'skipped' ? "bg-gray-400" : "bg-amber-500"
                )}>
                  {item.type === 'watched' && <Play size={10} className="text-white" />}
                  {item.type === 'searched' && <Search size={10} className="text-white" />}
                  {item.type === 'skipped' && <SkipForward size={10} className="text-white" />}
                  {item.type === 'rated' && <ThumbsUp size={10} className="text-white" />}
                </div>
                <div>
                  <p className="text-sm font-medium text-[var(--text-primary)]">{item.title}</p>
                  <p className="text-xs text-[var(--text-secondary)]">{item.time} • {item.type}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recommendation Panels */}
      <div className="col-span-12 lg:col-span-9 grid grid-cols-1 lg:grid-cols-2 gap-6">
        {recPanels.map((panel) => (
          <div key={panel.title} className="bg-[var(--bg-card)] border border-[var(--border-subtle)] rounded-[var(--radius-card)] p-5 shadow-[var(--shadow-card)]">
            <h3 className="font-bold text-[var(--text-primary)] mb-4">{panel.title}</h3>
            <div className="space-y-3">
              {panel.items.map((item) => (
                <div key={item.id} className="flex items-center justify-between p-3 bg-[var(--bg-app)] border border-[var(--border-subtle)] rounded-md">
                  <div>
                    <div className="text-sm font-semibold text-[var(--text-primary)]">{item.title}</div>
                    <div className="text-[10px] font-mono text-[var(--text-secondary)]">explain: {item.reason}</div>
                  </div>
                  <div className="text-sm font-mono text-[var(--accent-primary)]">{item.score}</div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
