'use client';
import { motion } from 'framer-motion';

const cards = [
  ['Coins Scanned (24H)', '6,482', '+12.4%'],
  ['High Potential Coins', '48', '+8.1%'],
  ['Average Meme Score', '64.7', '+5.3%'],
  ['Rug Risk %', '9.2%', '-1.2%'],
  ['Trending Narrative', 'AI Meme', '+17%'],
  ['Smart Money Activity', 'High', '+6.4%']
];

export function StatsCards() {
  return (
    <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-6">
      {cards.map(([title, value, delta], i) => (
        <motion.div key={title} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }} className="glass rounded-xl p-4">
          <p className="text-xs text-slate-400">{title}</p>
          <p className="mt-2 text-2xl font-semibold">{value}</p>
          <p className="mt-2 text-sm text-emerald-400">{delta}</p>
        </motion.div>
      ))}
    </section>
  );
}
