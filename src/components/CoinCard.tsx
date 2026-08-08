/**
 * Coin Card Component
 * Displays individual coin information with price, volume, and market cap
 * Includes color-coded indicators for price movement
 */

import type { Coin } from '../types';
import { TrendingUp, TrendingDown } from 'lucide-react';

interface CoinCardProps {
  coin: Coin;
  onClick?: () => void;
}

export const CoinCard = ({ coin, onClick }: CoinCardProps) => {
  // Handle null values safely
  const priceChange = coin.price_change_percentage_24h ?? 0;
  const isPositive = priceChange >= 0;
  const priceChangeColor = isPositive
    ? 'text-green-600 dark:text-green-400'
    : 'text-red-600 dark:text-red-400';

  const formatPrice = (price: number | null | undefined) => {
    if (price === null || price === undefined || isNaN(price)) return 'N/A';
    if (price < 0.01) return `$${price.toFixed(6)}`;
    if (price < 1) return `$${price.toFixed(4)}`;
    return `$${price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  };

  const formatMarketCap = (cap: number | null | undefined) => {
    if (cap === null || cap === undefined || isNaN(cap)) return 'N/A';
    if (cap >= 1e12) return `$${(cap / 1e12).toFixed(2)}T`;
    if (cap >= 1e9) return `$${(cap / 1e9).toFixed(2)}B`;
    if (cap >= 1e6) return `$${(cap / 1e6).toFixed(2)}M`;
    return `$${cap.toLocaleString()}`;
  };

  const formatVolume = (volume: number | null | undefined) => {
    if (volume === null || volume === undefined || isNaN(volume)) return 'N/A';
    if (volume >= 1e9) return `$${(volume / 1e9).toFixed(2)}B`;
    if (volume >= 1e6) return `$${(volume / 1e6).toFixed(2)}M`;
    return `$${volume.toLocaleString()}`;
  };

  const formatPercentage = (value: number | null | undefined) => {
    if (value === null || value === undefined || isNaN(value)) return 'N/A';
    return `${value.toFixed(2)}%`;
  };

  return (
    <div
      onClick={onClick}
      className={`card cursor-pointer hover:shadow-lg transition-all duration-200 ${
        onClick ? 'hover:scale-[1.02]' : ''
      }`}
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center space-x-3">
          <img
            src={coin.image}
            alt={coin.name}
            className="w-10 h-10 rounded-full"
            onError={(e) => {
              (e.target as HTMLImageElement).src = 'https://via.placeholder.com/40';
            }}
          />
          <div>
            <h3 className="font-semibold text-gray-900 dark:text-white">
              {coin.name}
            </h3>
            <p className="text-sm text-gray-500 dark:text-gray-400 uppercase">
              {coin.symbol}
            </p>
          </div>
        </div>
        <span className="text-xs text-gray-500 dark:text-gray-400">
          {coin.market_cap_rank ? `#${coin.market_cap_rank}` : 'N/A'}
        </span>
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-600 dark:text-gray-400">Price</span>
          <span className="font-bold text-gray-900 dark:text-white">
            {formatPrice(coin.current_price)}
          </span>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-600 dark:text-gray-400">24h Change</span>
          <div className={`flex items-center space-x-1 font-semibold ${priceChangeColor}`}>
            {priceChange !== 0 && (isPositive ? (
              <TrendingUp className="h-4 w-4" />
            ) : (
              <TrendingDown className="h-4 w-4" />
            ))}
            <span>{formatPercentage(coin.price_change_percentage_24h)}</span>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-600 dark:text-gray-400">Market Cap</span>
          <span className="text-sm font-medium text-gray-900 dark:text-white">
            {formatMarketCap(coin.market_cap)}
          </span>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-600 dark:text-gray-400">Volume</span>
          <span className="text-sm font-medium text-gray-900 dark:text-white">
            {formatVolume(coin.total_volume)}
          </span>
        </div>
      </div>
    </div>
  );
};

