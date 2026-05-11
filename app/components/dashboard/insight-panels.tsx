'use client';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';

const narratives = [
  ['AI Meme', '28.4K', '+18%'],
  ['Frog Meme', '17.2K', '+9%'],
  ['Political Meme', '12.8K', '+6%'],
  ['Dog Meme', '9.7K', '+4%'],
  ['Cat Meme', '7.1K', '+3%']
];

const sentiment = [
  { name: 'Positive', value: 71, color: '#22c55e' },
  { name: 'Neutral', value: 21, color: '#94a3b8' },
  { name: 'Negative', value: 8, color: '#ef4444' }
];

export function InsightPanels() {
  return (
    <section className="mt-6 grid gap-4 lg:grid-cols-3">
      <div className="glass rounded-xl p-4"><h3 className="font-semibold">Narrative Trends</h3>{narratives.map((n) => <div key={n[0]} className="mt-3 flex justify-between text-sm"><span>{n[0]}</span><span className="text-slate-400">{n[1]} • {n[2]}</span></div>)}</div>
      <div className="glass rounded-xl p-4"><h3 className="font-semibold">Social Sentiment</h3><div className="h-44"><ResponsiveContainer><PieChart><Pie data={sentiment} dataKey="value" innerRadius={45} outerRadius={70}>{sentiment.map((s)=><Cell key={s.name} fill={s.color} />)}</Pie></PieChart></ResponsiveContainer></div></div>
      <div className="glass rounded-xl p-4"><h3 className="font-semibold">Alerts</h3><ul className="mt-3 space-y-2 text-sm text-slate-300"><li>🚀 3 tokens crossed meme score 80+</li><li>📈 5 tokens spiked volume &gt; 220%</li><li>⚠️ 2 tokens flagged high rug risk</li></ul></div>
    </section>
  );
}
