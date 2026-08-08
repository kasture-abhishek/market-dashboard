# Crypto Dashboard

A modern, real-time web dashboard for crypto market tracking and education. Built with React, TypeScript, Tailwind CSS, and integrated with CoinGecko API and TradingView charts.

## Features

### 🚀 Core Features

1. **Live Crypto Market Data**
   - Real-time price, volume, market cap, and percentage changes
   - Auto-refreshes every 60 seconds
   - Color-coded indicators for price movements (green/red)

2. **Interactive Charts**
   - TradingView widget integration for live price charts
   - Customizable timeframes and multiple asset views
   - Responsive chart display

3. **Newly Listed Coins Section**
   - Auto-fetches and displays recently launched coins/tokens
   - Includes essential stats and mini charts

4. **Advanced Filtering & Sorting**
   - Filter by: All coins, Top Gainers, Top Losers, High Volume
   - Sort by: Market Cap, 24h Change, Volume, Name
   - Real-time search functionality

5. **Stock Market Framework**
   - Modular architecture ready for stock market integration
   - API-agnostic design for easy expansion

6. **Modern UI/UX**
   - Light/Dark mode toggle with system preference detection
   - Fully responsive design (mobile, tablet, desktop)
   - Clean, minimalist design system
   - Smooth animations and transitions

## Tech Stack

- **Frontend**: React 18 + TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Charts**: TradingView Widgets
- **API**: CoinGecko (free tier)
- **Icons**: Lucide React
- **HTTP Client**: Axios

## Getting Started

### Prerequisites

- Node.js 18+ and npm/yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd crypto-dashboard
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:3000`

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## Project Structure

```
src/
├── components/          # React components
│   ├── Navbar.tsx       # Navigation bar with theme toggle
│   ├── CoinCard.tsx     # Individual coin display card
│   ├── ChartWidget.tsx  # TradingView chart integration
│   ├── FilterBar.tsx    # Search, filter, and sort controls
│   ├── MarketDashboard.tsx  # Main market overview
│   ├── NewListings.tsx  # Newly listed coins section
│   ├── EducationSection.tsx  # Educational content placeholder
│   └── StocksPlaceholder.tsx # Stock market integration framework
├── contexts/            # React contexts
│   └── ThemeContext.tsx # Dark mode management
├── services/            # API services
│   └── api.ts          # CoinGecko API integration
├── types/               # TypeScript type definitions
│   └── index.ts        # Shared types
├── styles/              # Global styles
│   └── index.css       # Tailwind CSS imports
├── App.tsx              # Main app component
└── main.tsx             # Entry point
```

## API Integration

### CoinGecko API

The dashboard uses CoinGecko's free public API. No API key is required for basic usage.

**Endpoints Used:**
- `/coins/markets` - Market data for multiple coins
- `/coins/{id}` - Detailed coin information

**Rate Limits:**
- Free tier: 10-50 calls/minute
- The dashboard implements auto-refresh with 60-second intervals

### TradingView Widgets

The chart functionality uses TradingView's lightweight charting library, loaded dynamically for optimal performance.

## Customization

### Adding Stock Market Data

The architecture is designed to easily integrate stock market APIs:

1. Extend `src/services/api.ts` with stock market API functions
2. Create `StockCard` component (similar to `CoinCard`)
3. Update `src/types/index.ts` with stock data types
4. Add stock market section to `App.tsx`

### Theme Customization

Edit `tailwind.config.js` to customize colors, fonts, and other design tokens.

### API Endpoints

To switch to a different crypto API (e.g., Binance, CoinMarketCap), modify the `apiClient` configuration in `src/services/api.ts`.

## Features in Detail

### Real-time Updates
- Market data auto-refreshes every 60 seconds
- New listings refresh every 5 minutes
- Manual refresh button available
- Loading states and error handling

### Responsive Design
- Mobile-first approach
- Breakpoints: sm (640px), md (768px), lg (1024px), xl (1280px)
- Touch-friendly interactions
- Optimized grid layouts

### Dark Mode
- System preference detection
- Manual toggle in navbar
- Persistent storage in localStorage
- Smooth theme transitions

## Future Enhancements

- [ ] User preferences and watchlists
- [ ] Price alerts and notifications
- [ ] Portfolio tracking
- [ ] Advanced charting tools
- [ ] Stock market integration
- [ ] Educational content expansion
- [ ] Performance optimizations (caching, pagination)
- [ ] Backend API for data caching

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

MIT License - feel free to use this project for learning or commercial purposes.

## Acknowledgments

- CoinGecko for providing free crypto market data
- TradingView for chart widgets
- Tailwind CSS for the utility-first CSS framework

