import { DexPair } from './dexscreener';

export type RugRisk = 'Low' | 'Medium' | 'High';

export interface EnrichedPair extends DexPair {
  memeScore: number;
  confidence: 'Low' | 'Medium' | 'High';
  trend: 'Bullish' | 'Neutral' | 'Bearish';
  rugRisk: RugRisk;
}
