/**
 * Stocks Section Placeholder
 * Framework for future stock market data integration
 * This component demonstrates the modular structure for adding stock market features
 */

import { BarChart3, TrendingUp, Building2 } from 'lucide-react';

export const StocksPlaceholder = () => {
  return (
    <div id="stocks" className="space-y-6">
      <div className="flex items-center space-x-3">
        <Building2 className="h-6 w-6 text-primary-600 dark:text-primary-400" />
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Stock Market</h2>
      </div>

      <div className="card bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 border-purple-200 dark:border-purple-800">
        <div className="flex items-start space-x-4">
          <BarChart3 className="h-8 w-8 text-purple-600 dark:text-purple-400 flex-shrink-0" />
          <div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
              Stock Market Integration Coming Soon
            </h3>
            <p className="text-gray-700 dark:text-gray-300 mb-4">
              This section is designed to showcase stock market data alongside crypto markets. 
              The architecture is modular and API-agnostic, making it easy to integrate stock market APIs 
              such as Alpha Vantage, Yahoo Finance, or IEX Cloud.
            </p>
            <div className="bg-white dark:bg-gray-800 rounded-lg p-4 space-y-2">
              <p className="text-sm font-semibold text-gray-900 dark:text-white">Integration Points:</p>
              <ul className="text-sm text-gray-600 dark:text-gray-400 list-disc list-inside space-y-1">
                <li>API service layer in <code className="bg-gray-100 dark:bg-gray-700 px-1 rounded">src/services/api.ts</code></li>
                <li>Reusable components (CoinCard can be adapted to StockCard)</li>
                <li>Unified filtering and sorting system</li>
                <li>Chart widgets compatible with stock symbols</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {['S&P 500', 'NASDAQ', 'Dow Jones'].map((index) => (
          <div key={index} className="card text-center">
            <TrendingUp className="h-8 w-8 text-gray-400 mx-auto mb-2" />
            <h3 className="font-semibold text-gray-900 dark:text-white">{index}</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Coming soon</p>
          </div>
        ))}
      </div>
    </div>
  );
};

