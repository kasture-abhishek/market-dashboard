/**
 * Education Section Component
 * Placeholder for educational content about crypto trading
 */

import { BookOpen, TrendingUp, DollarSign, Shield } from 'lucide-react';

export const EducationSection = () => {
  const topics = [
    {
      icon: TrendingUp,
      title: 'Market Analysis',
      description: 'Learn how to read charts, identify trends, and make informed trading decisions.',
    },
    {
      icon: DollarSign,
      title: 'Trading Strategies',
      description: 'Explore different trading strategies from day trading to long-term investing.',
    },
    {
      icon: Shield,
      title: 'Risk Management',
      description: 'Understand how to manage risk and protect your investments in volatile markets.',
    },
    {
      icon: BookOpen,
      title: 'Crypto Basics',
      description: 'Get started with the fundamentals of blockchain, cryptocurrencies, and DeFi.',
    },
  ];

  return (
    <div id="education" className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Education Center</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {topics.map((topic, index) => {
          const Icon = topic.icon;
          return (
            <div key={index} className="card hover:shadow-lg transition-shadow">
              <div className="flex items-start space-x-4">
                <div className="p-3 bg-primary-100 dark:bg-primary-900/30 rounded-lg">
                  <Icon className="h-6 w-6 text-primary-600 dark:text-primary-400" />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                    {topic.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    {topic.description}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="card bg-gradient-to-r from-primary-50 to-blue-50 dark:from-primary-900/20 dark:to-blue-900/20 border-primary-200 dark:border-primary-800">
        <p className="text-gray-700 dark:text-gray-300">
          📚 <strong>Coming Soon:</strong> Interactive tutorials, video guides, and comprehensive 
          educational resources to help you master crypto trading and market analysis.
        </p>
      </div>
    </div>
  );
};

