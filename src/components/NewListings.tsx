/**
 * New Listings Component
 * Displays recently launched coins/tokens with essential stats and mini charts
 */

import { useState, useEffect } from 'react';
import { fetchNewListings } from '../services/api';
import type { NewCoin } from '../types';
import { CoinCard } from './CoinCard';
import { RefreshCw, Sparkles, AlertCircle } from 'lucide-react';

export const NewListings = () => {
  const [newCoins, setNewCoins] = useState<NewCoin[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadNewListings = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await fetchNewListings(20);
      setNewCoins(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load new listings');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadNewListings();
    // Auto-refresh every 5 minutes
    const interval = setInterval(loadNewListings, 300000);
    return () => clearInterval(interval);
  }, []);

  if (loading && newCoins.length === 0) {
    return (
      <div className="flex items-center justify-center h-64">
        <RefreshCw className="h-8 w-8 animate-spin text-primary-600" />
        <span className="ml-3 text-gray-600 dark:text-gray-400">Loading new listings...</span>
      </div>
    );
  }

  if (error && newCoins.length === 0) {
    return (
      <div className="card text-center">
        <AlertCircle className="h-12 w-12 text-red-500 mx-auto mb-4" />
        <p className="text-red-600 dark:text-red-400 mb-4">{error}</p>
        <button onClick={loadNewListings} className="btn btn-primary">
          Retry
        </button>
      </div>
    );
  }

  return (
    <div id="new-coins" className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <Sparkles className="h-6 w-6 text-primary-600 dark:text-primary-400" />
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Newly Listed Coins</h2>
        </div>
        <button
          onClick={loadNewListings}
          disabled={loading}
          className="btn btn-secondary flex items-center space-x-2"
        >
          <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
          <span>Refresh</span>
        </button>
      </div>

      {/* Info Banner */}
      <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
        <p className="text-sm text-blue-800 dark:text-blue-200">
          💡 <strong>Note:</strong> New listings are detected based on market data. For production use, 
          consider integrating with specialized new token tracking APIs or aggregating from multiple sources.
        </p>
      </div>

      {/* New Coins Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {newCoins.map((coin) => {
          // Convert NewCoin to Coin format for CoinCard
          const coinData = {
            ...coin,
            market_cap_rank: null,
            high_24h: coin.current_price,
            low_24h: coin.current_price,
            price_change_24h: null,
            market_cap_change_24h: null,
            market_cap_change_percentage_24h: null,
            circulating_supply: null,
            ath: coin.current_price,
            ath_change_percentage: null,
            ath_date: new Date().toISOString(),
            atl: coin.current_price,
            atl_change_percentage: null,
            atl_date: new Date().toISOString(),
            last_updated: new Date().toISOString(),
          };
          return <CoinCard key={coin.id} coin={coinData} />;
        })}
      </div>

      {newCoins.length === 0 && !loading && (
        <div className="card text-center py-12">
          <p className="text-gray-500 dark:text-gray-400">No new listings found at the moment.</p>
        </div>
      )}
    </div>
  );
};

