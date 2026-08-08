/**
 * Filter and Search Bar Component
 * Provides filtering (gainers, losers, volume) and search functionality
 */

import { Search, Filter } from 'lucide-react';
import type { FilterOption, SortOption } from '../types';

interface FilterBarProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  filterOption: FilterOption;
  onFilterChange: (filter: FilterOption) => void;
  sortOption: SortOption;
  onSortChange: (sort: SortOption) => void;
}

export const FilterBar = ({
  searchQuery,
  onSearchChange,
  filterOption,
  onFilterChange,
  sortOption,
  onSortChange,
}: FilterBarProps) => {
  return (
    <div className="card mb-6">
      <div className="flex flex-col md:flex-row gap-4">
        {/* Search Input */}
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search coins..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="input pl-10"
          />
        </div>

        {/* Filter Dropdown */}
        <div className="flex items-center space-x-2">
          <Filter className="h-5 w-5 text-gray-400" />
          <select
            value={filterOption}
            onChange={(e) => onFilterChange(e.target.value as FilterOption)}
            className="input w-full md:w-auto"
          >
            <option value="all">All Coins</option>
            <option value="gainers">Top Gainers</option>
            <option value="losers">Top Losers</option>
            <option value="high_volume">High Volume</option>
          </select>
        </div>

        {/* Sort Dropdown */}
        <div className="flex items-center space-x-2">
          <span className="text-sm text-gray-600 dark:text-gray-400 whitespace-nowrap">Sort by:</span>
          <select
            value={sortOption}
            onChange={(e) => onSortChange(e.target.value as SortOption)}
            className="input w-full md:w-auto"
          >
            <option value="market_cap">Market Cap</option>
            <option value="price_change_percentage_24h">24h Change</option>
            <option value="volume">Volume</option>
            <option value="name">Name</option>
          </select>
        </div>
      </div>
    </div>
  );
};

