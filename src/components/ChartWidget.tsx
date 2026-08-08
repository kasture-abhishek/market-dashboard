/**
 * TradingView Chart Widget Component
 * Integrates TradingView's lightweight charting library for real-time crypto charts
 */

import { useEffect, useRef, useMemo } from 'react';

interface ChartWidgetProps {
  symbol: string;
  height?: number;
}

export const ChartWidget = ({ symbol, height = 400 }: ChartWidgetProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const scriptLoadedRef = useRef(false);
  
  // Generate unique ID for container (stable across re-renders)
  const containerId = useMemo(
    () => `tradingview_${symbol}_${Math.random().toString(36).substr(2, 9)}`,
    [symbol]
  );

  useEffect(() => {
    // Ensure container has ID
    if (containerRef.current) {
      containerRef.current.id = containerId;
    }

    // Load TradingView widget script
    if (!scriptLoadedRef.current) {
      const script = document.createElement('script');
      script.src = 'https://s3.tradingview.com/tv.js';
      script.async = true;
      script.onload = () => {
        scriptLoadedRef.current = true;
        initializeChart();
      };
      document.head.appendChild(script);
    } else {
      initializeChart();
    }

    function initializeChart() {
      if (!containerRef.current || !(window as any).TradingView) return;

      // Clear previous chart
      containerRef.current.innerHTML = '';

      // Create new TradingView widget
      new (window as any).TradingView.widget({
        autosize: true,
        symbol: `BINANCE:${symbol.toUpperCase()}USDT`,
        interval: 'D',
        timezone: 'Etc/UTC',
        theme: document.documentElement.classList.contains('dark') ? 'dark' : 'light',
        style: '1',
        locale: 'en',
        toolbar_bg: '#f1f3f6',
        enable_publishing: false,
        hide_top_toolbar: true,
        hide_legend: false,
        save_image: false,
        container_id: containerId,
        height: height,
        width: '100%',
      });
    }

    // Re-initialize chart when theme changes
    const observer = new MutationObserver(() => {
      if (scriptLoadedRef.current && containerRef.current) {
        initializeChart();
      }
    });

    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class'],
    });

    return () => {
      observer.disconnect();
      if (containerRef.current) {
        containerRef.current.innerHTML = '';
      }
    };
  }, [symbol, height, containerId]);

  return (
    <div className="card">
      <div className="mb-2">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
          {symbol.toUpperCase()}/USDT Chart
        </h3>
      </div>
      <div
        id={containerId}
        ref={containerRef}
        style={{ height: `${height}px`, width: '100%' }}
        className="rounded-lg overflow-hidden"
      />
      <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
        Chart powered by TradingView
      </p>
    </div>
  );
};

// Extend Window interface for TradingView
declare global {
  interface Window {
    TradingView: any;
  }
}

