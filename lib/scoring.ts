export interface MemeScoreInput {
  liquidityUsd: number;
  volumeGrowth24hPct: number;
  holderGrowth24hPct: number;
  socialMentions24h: number;
  pairAgeHours: number;
}

export interface MemeScoreBreakdown {
  liquidity: number;
  volumeGrowth: number;
  holderGrowth: number;
  socialMentions: number;
  pairAge: number;
}

export type MemeRiskLevel = 'Low' | 'Medium' | 'High';

export interface MemeScoreResult {
  totalScore: number;
  breakdown: MemeScoreBreakdown;
  riskLevel: MemeRiskLevel;
}

const WEIGHTS = {
  liquidity: 25,
  volumeGrowth: 20,
  holderGrowth: 20,
  socialMentions: 20,
  pairAge: 15
} as const;

function clamp(value: number, min = 0, max = 1): number {
  return Math.max(min, Math.min(max, value));
}

function normalizeLinear(value: number, min: number, max: number): number {
  if (max <= min) return 0;
  return clamp((value - min) / (max - min));
}

/**
 * Age favors pairs between 6h and 72h:
 * - very new pairs (< 1h) are risky
 * - aging pairs (> 7d) often have declining meme momentum
 */
function normalizePairAge(ageHours: number): number {
  if (ageHours <= 0) return 0;
  if (ageHours < 1) return normalizeLinear(ageHours, 0, 1) * 0.35;
  if (ageHours <= 72) return 0.35 + normalizeLinear(ageHours, 1, 72) * 0.65;
  if (ageHours <= 168) return 1 - normalizeLinear(ageHours, 72, 168) * 0.5;
  return 0.5 * (1 - normalizeLinear(ageHours, 168, 336));
}

function toPoints(normalized: number, weight: number): number {
  return Number((clamp(normalized) * weight).toFixed(2));
}

export function calculateMemePotentialScore(input: MemeScoreInput): MemeScoreResult {
  const liquidityScore = toPoints(normalizeLinear(input.liquidityUsd, 5_000, 500_000), WEIGHTS.liquidity);
  const volumeGrowthScore = toPoints(
    normalizeLinear(input.volumeGrowth24hPct, -20, 200),
    WEIGHTS.volumeGrowth
  );
  const holderGrowthScore = toPoints(normalizeLinear(input.holderGrowth24hPct, 0, 50), WEIGHTS.holderGrowth);
  const socialMentionsScore = toPoints(normalizeLinear(input.socialMentions24h, 20, 10_000), WEIGHTS.socialMentions);
  const pairAgeScore = toPoints(normalizePairAge(input.pairAgeHours), WEIGHTS.pairAge);

  const totalScore = Number(
    (liquidityScore + volumeGrowthScore + holderGrowthScore + socialMentionsScore + pairAgeScore).toFixed(2)
  );

  let riskLevel: MemeRiskLevel = 'High';
  if (totalScore >= 70) {
    riskLevel = 'Low';
  } else if (totalScore >= 45) {
    riskLevel = 'Medium';
  }

  return {
    totalScore,
    breakdown: {
      liquidity: liquidityScore,
      volumeGrowth: volumeGrowthScore,
      holderGrowth: holderGrowthScore,
      socialMentions: socialMentionsScore,
      pairAge: pairAgeScore
    },
    riskLevel
  };
}
