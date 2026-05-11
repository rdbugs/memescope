'use client';

import { useMemo, useState } from 'react';
import { DexPair } from '@/types/dexscreener';
import { formatAge, formatCompact, formatCurrency } from '@/lib/format';

type SortKey = 'age' | 'liquidity' | 'marketCap' | 'volume' | 'price';

export function PairsTable({ pairs }: { pairs: DexPair[] }) {
  const [sortKey, setSortKey] = useState<SortKey>('age');

  const sortedPairs = useMemo(() => {
    const items = [...pairs];
    items.sort((a, b) => {
      const getValue = (pair: DexPair) => {
        switch (sortKey) {
          case 'age':
            return pair.pairCreatedAt ?? 0;
          case 'liquidity':
            return pair.liquidity?.usd ?? 0;
          case 'marketCap':
            return pair.marketCap ?? pair.fdv ?? 0;
          case 'volume':
            return pair.volume?.h24 ?? 0;
          case 'price':
            return Number(pair.priceUsd ?? 0);
        }
      };
      return getValue(b) - getValue(a);
    });
    return items;
  }, [pairs, sortKey]);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        {(['age', 'liquidity', 'marketCap', 'volume', 'price'] as SortKey[]).map((key) => (
          <button
            key={key}
            onClick={() => setSortKey(key)}
            className={`rounded-md px-3 py-1.5 text-sm capitalize transition ${
              sortKey === key
                ? 'bg-cyan-500 text-slate-950'
                : 'bg-slate-800 text-slate-200 hover:bg-slate-700'
            }`}
          >
            Sort by {key}
          </button>
        ))}
      </div>

      <div className="overflow-x-auto rounded-xl border border-slate-800 bg-slate-900/50">
        <table className="min-w-full text-left text-sm">
          <thead className="bg-slate-900 text-slate-400">
            <tr>
              <th className="px-4 py-3">Token</th>
              <th className="px-4 py-3">Price</th>
              <th className="px-4 py-3">Liquidity</th>
              <th className="px-4 py-3">Market Cap</th>
              <th className="px-4 py-3">Volume (24h)</th>
              <th className="px-4 py-3">Pair Age</th>
            </tr>
          </thead>
          <tbody>
            {sortedPairs.map((pair) => (
              <tr key={pair.pairAddress} className="border-t border-slate-800 hover:bg-slate-800/40">
                <td className="px-4 py-3">
                  <a href={pair.url} target="_blank" className="font-medium text-cyan-300 hover:underline">
                    {pair.baseToken.name} ({pair.baseToken.symbol})
                  </a>
                </td>
                <td className="px-4 py-3">{formatCurrency(pair.priceUsd)}</td>
                <td className="px-4 py-3">{formatCurrency(pair.liquidity?.usd)}</td>
                <td className="px-4 py-3">{formatCompact(pair.marketCap ?? pair.fdv)}</td>
                <td className="px-4 py-3">{formatCompact(pair.volume?.h24)}</td>
                <td className="px-4 py-3">{formatAge(pair.pairCreatedAt)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
