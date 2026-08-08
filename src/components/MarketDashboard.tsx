/**
 * Main Market Dashboard Component
 * Displays crypto market data with filtering, sorting, and search
 */

import { useState, useEffect, useMemo } from 'react';
import { fetchMarketData } from '../services/api';
import type { Coin, FilterOption, SortOption } from '../types';
import { CoinCard } from './CoinCard';
import { FilterBar } from './FilterBar';
import { ChartWidget } from './ChartWidget';
import { RefreshCw, AlertCircle } from 'lucide-react';

export const MarketDashboard = () => {
  const [coins, setCoins] = useState<Coin[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterOption, setFilterOption] = useState<FilterOption>('all');
  const [sortOption, setSortOption] = useState<SortOption>('market_cap');
  const [selectedCoin, setSelectedCoin] = useState<Coin | null>(null);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);

  // Fetch market data
  const loadMarketData = async () => {
    try {
      setLoading(true);
      setError(null);
      // Use a smaller limit initially for faster loading
      const data = await fetchMarketData(50);
      setCoins(data);
      setLastUpdated(new Date());
    } catch (err) {
      console.error('Error loading market data:', err);
      setError(err instanceof Error ? err.message : 'Failed to load market data');
      // Even on error, show empty state instead of infinite loading
      setCoins([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadMarketData();
    // Auto-refresh every 60 seconds
    const interval = setInterval(loadMarketData, 60000);
    return () => clearInterval(interval);
  }, []);

  // Filter and sort coins
  const filteredAndSortedCoins = useMemo(() => {
    let filtered = [...coins];

    // Apply search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (coin) =>
          coin.name.toLowerCase().includes(query) ||
          coin.symbol.toLowerCase().includes(query)
      );
    }

    // Apply filter option
    switch (filterOption) {
      case 'gainers':
        filtered = filtered.filter((coin) => (coin.price_change_percentage_24h ?? 0) > 0);
        break;
      case 'losers':
        filtered = filtered.filter((coin) => (coin.price_change_percentage_24h ?? 0) < 0);
        break;
      case 'high_volume':
        // Filter coins with volume > $10M
        filtered = filtered.filter((coin) => (coin.total_volume ?? 0) > 10000000);
        break;
      default:
        break;
    }

    // Apply sorting
    filtered.sort((a, b) => {
      switch (sortOption) {
        case 'market_cap':
          return (b.market_cap ?? 0) - (a.market_cap ?? 0);
        case 'price_change_percentage_24h':
          return (b.price_change_percentage_24h ?? 0) - (a.price_change_percentage_24h ?? 0);
        case 'volume':
          return (b.total_volume ?? 0) - (a.total_volume ?? 0);
        case 'name':
          return a.name.localeCompare(b.name);
        default:
          return 0;
      }
    });

    return filtered;
  }, [coins, searchQuery, filterOption, sortOption]);

  if (loading && coins.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-64 space-y-4">
        <RefreshCw className="h-8 w-8 animate-spin text-primary-600 dark:text-primary-400" />
        <span className="text-gray-600 dark:text-gray-400">Loading market data...</span>
        <p className="text-sm text-gray-500 dark:text-gray-500">This may take a few seconds</p>
      </div>
    );
  }

  if (error && coins.length === 0) {
    return (
      <div className="card text-center">
        <AlertCircle className="h-12 w-12 text-red-500 mx-auto mb-4" />
        <p className="text-red-600 dark:text-red-400 mb-4">{error}</p>
        <button onClick={loadMarketData} className="btn btn-primary">
          Retry
        </button>
      </div>
    );
  }

  return (
    <div id="markets" className="space-y-6">
      {/* Header with refresh button */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Market Overview</h2>
          {lastUpdated && (
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
              Last updated: {lastUpdated.toLocaleTimeString()}
            </p>
          )}
        </div>
        <button
          onClick={loadMarketData}
          disabled={loading}
          className="btn btn-secondary flex items-center space-x-2"
        >
          <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
          <span>Refresh</span>
        </button>
      </div>

      {/* Filter Bar */}
      <FilterBar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        filterOption={filterOption}
        onFilterChange={setFilterOption}
        sortOption={sortOption}
        onSortChange={setSortOption}
      />

      {/* Selected Coin Chart */}
      {selectedCoin && (
        <ChartWidget symbol={selectedCoin.symbol} height={400} />
      )}

      {/* Error banner (if error but data exists) */}
      {error && coins.length > 0 && (
        <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg p-4 flex items-center space-x-2">
          <AlertCircle className="h-5 w-5 text-yellow-600 dark:text-yellow-400" />
          <p className="text-sm text-yellow-800 dark:text-yellow-200">{error}</p>
        </div>
      )}

      {/* Coins Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {filteredAndSortedCoins.map((coin) => (
          <CoinCard
            key={coin.id}
            coin={coin}
            onClick={() => setSelectedCoin(coin)}
          />
        ))}
      </div>

      {filteredAndSortedCoins.length === 0 && (
        <div className="card text-center py-12">
          <p className="text-gray-500 dark:text-gray-400">No coins found matching your criteria.</p>
        </div>
      )}
    </div>
  );
};

