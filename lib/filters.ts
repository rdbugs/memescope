import { DexPair } from '@/types/dexscreener';

const SUSPICIOUS_PATTERNS = [/^test/i, /^pump/i, /v2$/i, /airdrop/i, /claim/i, /http/i, /free/i];
const CHAIN_ALLOWLIST = new Set(['solana', 'ethereum', 'bsc', 'base', 'arbitrum']);

export function filterRelevantMemeCoins(
  pairs: DexPair[],
  options: { maxAgeDays?: number; minLiquidityUsd?: number } = {}
): DexPair[] {
  const maxAgeDays = options.maxAgeDays ?? 7;
  const minLiquidityUsd = options.minLiquidityUsd ?? 100;
  const cutoff = Date.now() - maxAgeDays * 24 * 60 * 60 * 1000;
  const seen = new Set<string>();

  return pairs.filter((pair) => {
    const liquidity = pair.liquidity?.usd ?? 0;
    const marketCap = pair.marketCap ?? pair.fdv ?? 0;
    const vol = pair.volume?.h24 ?? 0;
    const created = pair.pairCreatedAt ?? 0;
    const tokenName = `${pair.baseToken.name} ${pair.baseToken.symbol}`.trim();
    const key = `${pair.chainId}:${pair.baseToken.address}`;

    if (!CHAIN_ALLOWLIST.has((pair.chainId || '').toLowerCase())) return false;
    if (seen.has(key)) return false;
    if (!created || created < cutoff) return false;
    if (liquidity < minLiquidityUsd) return false;
    if (vol <= 0 || marketCap <= 0) return false;
    if (SUSPICIOUS_PATTERNS.some((pattern) => pattern.test(tokenName))) return false;
    if (/(.)\1{6,}/.test(tokenName)) return false;

    seen.add(key);
    return true;
  });
}
