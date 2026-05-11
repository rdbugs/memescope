export interface DexPair {
  chainId: string;
  pairAddress: string;
  pairCreatedAt?: number;
  baseToken: {
    name: string;
    symbol: string;
    address: string;
  };
  priceUsd?: string;
  fdv?: number;
  marketCap?: number;
  liquidity?: {
    usd?: number;
  };
  volume?: {
    h24?: number;
  };
  url: string;
}

export interface DexSearchResponse {
  pairs?: DexPair[];
}
