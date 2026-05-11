'use client';
import { EnrichedPair } from '@/types/dashboard';
import { formatAge, formatCompact, formatCurrency } from '@/lib/format';
import { motion } from 'framer-motion';

export function PairsBoard({ pairs }: { pairs: EnrichedPair[] }) {
  return (
    <section className="glass mt-6 rounded-xl p-4">
      <h2 className="mb-4 text-xl font-semibold">Top Meme Coins</h2>
      <div className="hidden lg:block">
        <table className="w-full table-fixed text-sm">
          <thead className="text-slate-400">
            <tr>
              <th className="w-[22%] text-left">Token</th><th>Meme Score</th><th>Price</th><th>Liquidity</th><th>Market Cap</th><th>Volume (24H)</th><th>Pair Age</th><th>Rug Risk</th><th>Trend</th><th>Chain</th>
            </tr>
          </thead>
          <tbody>
            {pairs.map((p) => (
              <tr key={`${p.chainId}:${p.pairAddress}`} className="border-t border-white/10">
                <td className="py-3 pr-2">
                  <div className="max-w-[280px] truncate font-medium" title={p.baseToken.name}>{p.baseToken.name}</div>
                  <div className="text-xs text-slate-400 truncate">{p.baseToken.symbol}</div>
                </td>
                <td><span className="rounded-full border border-cyan-400/40 px-2 py-1 text-cyan-300">{p.memeScore}</span></td>
                <td>{formatCurrency(p.priceUsd)}</td><td>{formatCurrency(p.liquidity?.usd)}</td><td>{formatCompact(p.marketCap ?? p.fdv)}</td><td>{formatCompact(p.volume?.h24)}</td><td>{formatAge(p.pairCreatedAt)}</td>
                <td><span className={`${p.rugRisk === 'Low' ? 'text-emerald-400' : p.rugRisk === 'Medium' ? 'text-amber-400' : 'text-red-400'}`}>{p.rugRisk}</span></td>
                <td>{p.trend}</td><td className="uppercase">{p.chainId}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="grid gap-3 lg:hidden">
        {pairs.map((p) => (
          <motion.div key={`${p.chainId}:${p.pairAddress}`} layout className="rounded-lg border border-white/10 bg-slate-950/60 p-3">
            <div className="flex items-center justify-between"><div className="max-w-[72%] truncate font-semibold" title={p.baseToken.name}>{p.baseToken.name}</div><span className="text-cyan-300">{p.memeScore}</span></div>
            <div className="mt-2 grid grid-cols-2 gap-2 text-xs text-slate-300">
              <span>Liquidity: {formatCurrency(p.liquidity?.usd)}</span><span>Vol: {formatCompact(p.volume?.h24)}</span><span>Age: {formatAge(p.pairCreatedAt)}</span><span>Risk: {p.rugRisk}</span>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
