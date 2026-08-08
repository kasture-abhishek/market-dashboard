/**
 * Type definitions for crypto market data
 * This structure supports both crypto and future stock market integration
 */

export interface Coin {
  id: string;
  symbol: string;
  name: string;
  image: string;
  current_price: number | null;
  market_cap: number | null;
  market_cap_rank: number | null;
  fully_diluted_valuation?: number | null;
  total_volume: number | null;
  high_24h: number | null;
  low_24h: number | null;
  price_change_24h: number | null;
  price_change_percentage_24h: number | null;
  market_cap_change_24h: number | null;
  market_cap_change_percentage_24h: number | null;
  circulating_supply: number | null;
  total_supply?: number | null;
  max_supply?: number | null;
  ath: number | null;
  ath_change_percentage: number | null;
  ath_date: string;
  atl: number | null;
  atl_change_percentage: number | null;
  atl_date: string;
  last_updated: string;
  sparkline_in_7d?: {
    price: number[];
  };
}

export interface NewCoin {
  id: string;
  symbol: string;
  name: string;
  image: string;
  current_price: number;
  market_cap: number;
  total_volume: number;
  price_change_percentage_24h: number;
  listing_date?: string;
}

export type SortOption = 'market_cap' | 'price_change_percentage_24h' | 'volume' | 'name';
export type FilterOption = 'all' | 'gainers' | 'losers' | 'high_volume';

export interface MarketData {
  coins: Coin[];
  loading: boolean;
  error: string | null;
  lastUpdated: Date | null;
}

