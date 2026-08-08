/**
 * Main App Component
 * Orchestrates all dashboard sections and manages routing/navigation
 */

import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { MarketDashboard } from './components/MarketDashboard';
import { NewListings } from './components/NewListings';
import { EducationSection } from './components/EducationSection';
import { StocksPlaceholder } from './components/StocksPlaceholder';
import { Activity } from 'lucide-react';

type Section = 'markets' | 'new-coins' | 'education' | 'stocks';

function App() {
  const [activeSection, setActiveSection] = useState<Section>('markets');

  const sections = [
    { id: 'markets' as Section, label: 'Markets', component: <MarketDashboard /> },
    { id: 'new-coins' as Section, label: 'New Coins', component: <NewListings /> },
    { id: 'education' as Section, label: 'Education', component: <EducationSection /> },
    { id: 'stocks' as Section, label: 'Stocks', component: <StocksPlaceholder /> },
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Navbar />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Mobile Navigation Tabs */}
        <div className="md:hidden mb-6 flex space-x-2 overflow-x-auto pb-2">
          {sections.map((section) => (
            <button
              key={section.id}
              onClick={() => setActiveSection(section.id)}
              className={`px-4 py-2 rounded-lg whitespace-nowrap transition-colors ${
                activeSection === section.id
                  ? 'bg-primary-600 text-white'
                  : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300'
              }`}
            >
              {section.label}
            </button>
          ))}
        </div>

        {/* Desktop: Show all sections with scroll-to navigation */}
        <div className="hidden md:block space-y-16">
          {sections.map((section) => (
            <div key={section.id}>
              {section.component}
            </div>
          ))}
        </div>

        {/* Mobile: Show active section only */}
        <div className="md:hidden">
          {sections.find((s) => s.id === activeSection)?.component}
        </div>

        {/* Footer */}
        <footer className="mt-16 pt-8 border-t border-gray-200 dark:border-gray-700">
          <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
            <div className="flex items-center space-x-2 text-gray-600 dark:text-gray-400">
              <Activity className="h-5 w-5" />
              <span className="text-sm">Real-time crypto market data powered by CoinGecko</span>
            </div>
            <p className="text-sm text-gray-500 dark:text-gray-500">
              © 2024 Crypto Dashboard. Built with React, TypeScript, and Tailwind CSS.
            </p>
          </div>
        </footer>
      </main>
    </div>
  );
}

export default App;

