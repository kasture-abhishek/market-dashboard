/**
 * API Service Layer
 * Modular and API-agnostic design for easy expansion to stock market data
 */

import axios from 'axios';
import type { Coin, NewCoin } from '../types';

const COINGECKO_API_BASE = 'https://api.coingecko.com/api/v3';

// Create axios instance with default config
const apiClient = axios.create({
  baseURL: COINGECKO_API_BASE,
  timeout: 15000, // Increased timeout
  headers: {
    'Accept': 'application/json',
  },
});

// Add request interceptor for error handling
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.code === 'ECONNABORTED') {
      throw new Error('Request timeout - please check your internet connection');
    }
    if (error.response) {
      // Server responded with error status
      throw new Error(`API Error: ${error.response.status} - ${error.response.statusText}`);
    } else if (error.request) {
      // Request was made but no response received
      throw new Error('Network error - please check your internet connection');
    }
    throw error;
  }
);

/**
 * Fetches real-time crypto market data
 * @param limit - Number of coins to fetch (default: 100)
 * @returns Array of coin data with price, volume, market cap, etc.
 */
export const fetchMarketData = async (limit: number = 100): Promise<Coin[]> => {
  try {
    const response = await apiClient.get('/coins/markets', {
      params: {
        vs_currency: 'usd',
        order: 'market_cap_desc',
        per_page: limit,
        page: 1,
        sparkline: true,
        price_change_percentage: '24h',
      },
    });
    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      throw new Error(`Failed to fetch market data: ${error.message}`);
    }
    throw new Error('Failed to fetch market data: Unknown error');
  }
};

/**
 * Fetches newly listed coins/tokens
 * Note: CoinGecko free tier doesn't have a direct "new listings" endpoint
 * This uses a workaround by fetching coins sorted by market cap and filtering recent additions
 * For production, consider using paid APIs or aggregating from multiple sources
 */
export const fetchNewListings = async (limit: number = 20): Promise<NewCoin[]> => {
  try {
    // Fetch coins with lower market cap (often newer listings)
    const response = await apiClient.get('/coins/markets', {
      params: {
        vs_currency: 'usd',
        order: 'id_asc', // Alternative: sort by ID which can approximate new listings
        per_page: limit,
        page: 1,
        price_change_percentage: '24h',
      },
    });
    
    // Transform to NewCoin format
    return response.data.map((coin: Coin) => ({
      id: coin.id,
      symbol: coin.symbol,
      name: coin.name,
      image: coin.image,
      current_price: coin.current_price,
      market_cap: coin.market_cap,
      total_volume: coin.total_volume,
      price_change_percentage_24h: coin.price_change_percentage_24h,
    }));
  } catch (error) {
    if (axios.isAxiosError(error)) {
      throw new Error(`Failed to fetch new listings: ${error.message}`);
    }
    throw new Error('Failed to fetch new listings: Unknown error');
  }
};

/**
 * Fetches detailed data for a specific coin
 * Useful for chart views and detailed analysis
 */
export const fetchCoinDetails = async (coinId: string): Promise<Coin> => {
  try {
    const response = await apiClient.get(`/coins/${coinId}`, {
      params: {
        localization: false,
        tickers: false,
        market_data: true,
        community_data: false,
        developer_data: false,
        sparkline: true,
      },
    });
    
    // Transform to Coin format
    return {
      id: response.data.id,
      symbol: response.data.symbol,
      name: response.data.name,
      image: response.data.image.large,
      current_price: response.data.market_data.current_price.usd,
      market_cap: response.data.market_data.market_cap.usd,
      market_cap_rank: response.data.market_cap_rank,
      total_volume: response.data.market_data.total_volume.usd,
      high_24h: response.data.market_data.high_24h.usd,
      low_24h: response.data.market_data.low_24h.usd,
      price_change_24h: response.data.market_data.price_change_24h.usd,
      price_change_percentage_24h: response.data.market_data.price_change_percentage_24h.usd,
      market_cap_change_24h: response.data.market_data.market_cap_change_24h.usd,
      market_cap_change_percentage_24h: response.data.market_data.market_cap_change_percentage_24h.usd,
      circulating_supply: response.data.market_data.circulating_supply,
      total_supply: response.data.market_data.total_supply,
      max_supply: response.data.market_data.max_supply,
      ath: response.data.market_data.ath.usd,
      ath_change_percentage: response.data.market_data.ath_change_percentage.usd,
      ath_date: response.data.market_data.ath_date.usd,
      atl: response.data.market_data.atl.usd,
      atl_change_percentage: response.data.market_data.atl_change_percentage.usd,
      atl_date: response.data.market_data.atl_date.usd,
      last_updated: response.data.last_updated,
    };
  } catch (error) {
    if (axios.isAxiosError(error)) {
      throw new Error(`Failed to fetch coin details: ${error.message}`);
    }
    throw new Error('Failed to fetch coin details: Unknown error');
  }
};

/**
 * Placeholder for future stock market API integration
 * This structure allows easy addition of stock market data
 */
export const fetchStockMarketData = async (): Promise<any[]> => {
  // TODO: Implement stock market API integration
  // Example structure:
  // const response = await stockApiClient.get('/markets/stocks');
  // return response.data;
  return Promise.resolve([]);
};

