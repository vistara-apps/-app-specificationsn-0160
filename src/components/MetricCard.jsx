import React from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';

const MetricCard = ({ title, value, change, trend, icon: Icon, color }) => {
  const colorClasses = {
    blue: 'from-accent-blue to-blue-600',
    green: 'from-accent-green to-green-600',
    purple: 'from-accent-purple to-purple-600',
    cyan: 'from-accent-cyan to-cyan-600',
  };

  const isPositive = trend === 'up';

  return (
    <div className="bg-dark-100 rounded-xl p-4 lg:p-6 border border-dark-300 hover:border-dark-400 transition-all duration-200">
      <div className="flex items-center justify-between mb-3">
        <div className={`w-10 h-10 rounded-lg bg-gradient-to-r ${colorClasses[color]} flex items-center justify-center`}>
          <Icon className="w-5 h-5 text-white" />
        </div>
        <div className={`flex items-center space-x-1 text-xs ${
          isPositive ? 'text-green-400' : 'text-red-400'
        }`}>
          {isPositive ? (
            <TrendingUp className="w-3 h-3" />
          ) : (
            <TrendingDown className="w-3 h-3" />
          )}
          <span>{change}</span>
        </div>
      </div>
      
      <div>
        <h3 className="text-lg lg:text-2xl font-bold text-white mb-1">{value}</h3>
        <p className="text-xs lg:text-sm text-gray-400">{title}</p>
      </div>
    </div>
  );
};

export default MetricCard;