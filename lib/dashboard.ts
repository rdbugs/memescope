import { filterRelevantMemeCoins } from './filters';
import { calculateMemeScore, calculateRugRisk } from './scoring';
import { DexPair } from '@/types/dexscreener';
import { EnrichedPair } from '@/types/dashboard';

export function buildDashboardPairs(pairs: DexPair[]): EnrichedPair[] {
  return filterRelevantMemeCoins(pairs)
    .map((pair) => {
      const scored = calculateMemeScore(pair);
      const trend = scored.score >= 75 ? 'Bullish' : scored.score >= 50 ? 'Neutral' : 'Bearish';

      return {
        ...pair,
        memeScore: scored.score,
        confidence: scored.confidence,
        trend,
        rugRisk: calculateRugRisk(pair)
      } as EnrichedPair;
    })
    .sort((a, b) => b.memeScore - a.memeScore)
    .slice(0, 50);
}
