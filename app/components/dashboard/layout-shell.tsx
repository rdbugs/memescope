'use client';
import { Bell, BarChart3, Flame, Radar, Settings, ShieldAlert, Star, TrendingUp, Search } from 'lucide-react';

const nav = [
  ['Dashboard', BarChart3],
  ['Trending', TrendingUp],
  ['New Pairs', Flame],
  ['Narratives', Radar],
  ['Watchlist', Star],
  ['Alerts', Bell],
  ['Rug Scanner', ShieldAlert],
  ['Analytics', BarChart3],
  ['Settings', Settings]
] as const;

export function LayoutShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen lg:grid lg:grid-cols-[250px_1fr]">
      <aside className="glass hidden lg:block p-4">
        <h1 className="mb-6 text-2xl font-bold text-cyan-300">MemeScope</h1>
        <nav className="space-y-2">
          {nav.map(([label, Icon], idx) => (
            <a key={label} className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm ${idx === 0 ? 'bg-cyan-500/20 text-cyan-300' : 'text-slate-300 hover:bg-white/5'}`}>
              <Icon size={16} />{label}
            </a>
          ))}
        </nav>
      </aside>
      <div>
        <header className="glass sticky top-0 z-20 flex items-center gap-3 p-4">
          <div className="flex flex-1 items-center gap-2 rounded-lg border border-white/10 bg-slate-950/70 px-3 py-2 text-sm text-slate-400">
            <Search size={15} /> Search token or contract
          </div>
          <button className="rounded-lg border border-white/10 px-3 py-2 text-sm">All Chains</button>
          <button className="rounded-lg border border-white/10 px-3 py-2 text-sm">24H</button>
          <button className="rounded-lg border border-white/10 p-2"><Bell size={16} /></button>
        </header>
        <main className="p-4 md:p-6">{children}</main>
      </div>
    </div>
  );
}
