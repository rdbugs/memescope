'use client';
import { useEffect, useState } from 'react';

export default function WatchlistPage() {
  const [items, setItems] = useState<string[]>([]);

  useEffect(() => {
    setItems(JSON.parse(localStorage.getItem('memescope:watchlist') ?? '[]'));
  }, []);

  return (
    <main className="mx-auto max-w-4xl p-6">
      <h1 className="text-2xl font-bold">Watchlist</h1>
      <p className="mt-2 text-slate-400">Saved favorites from your local device.</p>
      <div className="mt-4 space-y-2">{items.length ? items.map((i) => <div key={i} className="glass rounded-lg p-3">{i}</div>) : <div className="text-slate-400">No favorites yet.</div>}</div>
    </main>
  );
}
