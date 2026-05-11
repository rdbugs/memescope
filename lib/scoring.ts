import { DexPair } from '@/types/dexscreener';

export function calculateMemeScore(pair: DexPair): {
  score: number;
  confidence: 'Low' | 'Medium' | 'High';
  explanation: string;
} {
  const liquidity = pair.liquidity?.usd ?? 0;
  const volume = pair.volume?.h24 ?? 0;
  const marketCap = pair.marketCap ?? pair.fdv ?? 0;
  const ageHours = pair.pairCreatedAt ? (Date.now() - pair.pairCreatedAt) / 3_600_000 : 999;
  const volatility = Math.min(100, Math.abs(volume - liquidity) / Math.max(liquidity, 1));
  const txActivity = Math.min(1, volume / Math.max(marketCap * 0.4, 1));

  const liquidityN = Math.min(1, liquidity / 250_000);
  const volumeN = Math.min(1, volume / 500_000);
  const mcN = marketCap ? Math.min(1, marketCap / 5_000_000) : 0;
  const ageN = ageHours < 1 ? 0.2 : ageHours <= 72 ? 1 : Math.max(0.2, 1 - ageHours / 240);
  const volatilityN = 1 - Math.min(1, volatility);

  const socialPlaceholder = 0.62;
  const holderPlaceholder = 0.58;

  const score = Math.round(
    (liquidityN * 0.2 +
      volumeN * 0.2 +
      mcN * 0.12 +
      ageN * 0.14 +
      holderPlaceholder * 0.12 +
      socialPlaceholder * 0.12 +
      volatilityN * 0.05 +
      txActivity * 0.05) *
      100
  );

  const confidence = score >= 75 ? 'High' : score >= 50 ? 'Medium' : 'Low';
  return {
    score,
    confidence,
    explanation: `Liquidity ${liquidity.toFixed(0)}, 24h vol ${volume.toFixed(0)}, age ${ageHours.toFixed(1)}h, tx activity ${(txActivity * 100).toFixed(0)}%.`
  };
}

export function calculateRugRisk(pair: DexPair): 'Low' | 'Medium' | 'High' {
  const liquidity = pair.liquidity?.usd ?? 0;
  const volume = pair.volume?.h24 ?? 0;
  const marketCap = pair.marketCap ?? pair.fdv ?? 0;
  const ageHours = pair.pairCreatedAt ? (Date.now() - pair.pairCreatedAt) / 3_600_000 : 999;
  const liqRatio = liquidity / Math.max(marketCap, 1);

  let risk = 0;
  if (liquidity < 1_000) risk += 3;
  if (ageHours < 2) risk += 2;
  if (volume > liquidity * 12) risk += 2;
  if (liqRatio < 0.03) risk += 2;
  if (marketCap > 50_000_000 && liquidity < 50_000) risk += 2;

  if (risk >= 7) return 'High';
  if (risk >= 4) return 'Medium';
  return 'Low';
}
