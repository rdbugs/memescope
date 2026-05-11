import { DexPair, DexSearchResponse } from '@/types/dexscreener';

const DEXSCREENER_URL = 'https://api.dexscreener.com/latest/dex/search?q=meme';

export async function getLatestMemePairs(): Promise<DexPair[]> {
  const response = await fetch(DEXSCREENER_URL, {
    next: { revalidate: 60 },
    headers: {
      Accept: 'application/json'
    }
  });

  if (!response.ok) {
    throw new Error('Failed to fetch Dexscreener pairs');
  }

  const data = (await response.json()) as DexSearchResponse;

  return (data.pairs ?? [])
    .filter((pair) => pair.pairCreatedAt)
    .sort((a, b) => (b.pairCreatedAt ?? 0) - (a.pairCreatedAt ?? 0))
    .slice(0, 100);
}
