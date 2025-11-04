import React, { useState, useEffect } from 'react';
import MetricCard from './MetricCard';
import CircularProgress from './CircularProgress';
import LineChart from './LineChart';
import { TrendingUp, TrendingDown, Users, DollarSign, Activity, Target } from 'lucide-react';

const Dashboard = () => {
  const [metrics, setMetrics] = useState({
    revenue: 45280,
    users: 12847,
    conversion: 73,
    growth: 18.5
  });

  const [chartData, setChartData] = useState([]);

  useEffect(() => {
    // Simulate real-time data updates
    const interval = setInterval(() => {
      setMetrics(prev => ({
        ...prev,
        revenue: prev.revenue + Math.floor(Math.random() * 100),
        users: prev.users + Math.floor(Math.random() * 10),
        conversion: Math.max(60, Math.min(90, prev.conversion + (Math.random() - 0.5) * 2)),
        growth: Math.max(10, Math.min(25, prev.growth + (Math.random() - 0.5) * 1))
      }));

      // Update chart data
      setChartData(prev => {
        const newData = [...prev];
        if (newData.length >= 20) {
          newData.shift();
        }
        newData.push({
          time: new Date().toLocaleTimeString(),
          value: Math.floor(Math.random() * 100) + 50
        });
        return newData;
      });
    }, 3000);

    // Initialize chart data
    const initialData = Array.from({ length: 10 }, (_, i) => ({
      time: new Date(Date.now() - (9 - i) * 60000).toLocaleTimeString(),
      value: Math.floor(Math.random() * 100) + 50
    }));
    setChartData(initialData);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="h-full overflow-y-auto bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      <div className="p-4 lg:p-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl lg:text-4xl font-bold text-white mb-2">SPRING</h1>
          <p className="text-gray-400">Dashboard Overview</p>
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* Left Column - Metrics */}
          <div className="lg:col-span-2 space-y-6">
            {/* Metric Cards Row */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <MetricCard
                title="Revenue"
                value={`$${metrics.revenue.toLocaleString()}`}
                change="+12.5%"
                trend="up"
                icon={DollarSign}
                color="blue"
              />
              <MetricCard
                title="Users"
                value={metrics.users.toLocaleString()}
                change="+8.2%"
                trend="up"
                icon={Users}
                color="green"
              />
              <MetricCard
                title="Growth"
                value={`${metrics.growth.toFixed(1)}%`}
                change="+2.1%"
                trend="up"
                icon={TrendingUp}
                color="purple"
              />
              <MetricCard
                title="Activity"
                value="94.2%"
                change="-1.3%"
                trend="down"
                icon={Activity}
                color="cyan"
              />
            </div>

            {/* Chart Section */}
            <div className="bg-dark-100 rounded-xl p-6 border border-dark-300">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6">
                <h3 className="text-lg font-semibold text-white mb-2 sm:mb-0">Performance Trends</h3>
                <div className="flex space-x-2">
                  <button className="px-3 py-1 text-xs bg-accent-blue text-white rounded-lg">7D</button>
                  <button className="px-3 py-1 text-xs bg-dark-200 text-gray-400 rounded-lg hover:bg-dark-300">30D</button>
                  <button className="px-3 py-1 text-xs bg-dark-200 text-gray-400 rounded-lg hover:bg-dark-300">90D</button>
                </div>
              </div>
              <LineChart data={chartData} />
            </div>
          </div>

          {/* Right Column - Progress & Stats */}
          <div className="space-y-6">
            {/* Circular Progress */}
            <div className="bg-dark-100 rounded-xl p-6 border border-dark-300">
              <h3 className="text-lg font-semibold text-white mb-4">Conversion Rate</h3>
              <div className="flex items-center justify-center">
                <CircularProgress 
                  percentage={Math.round(metrics.conversion)} 
                  size={120}
                  strokeWidth={8}
                />
              </div>
              <div className="mt-4 text-center">
                <p className="text-sm text-gray-400">Target: 75%</p>
              </div>
            </div>

            {/* Additional Stats */}
            <div className="bg-dark-100 rounded-xl p-6 border border-dark-300">
              <h3 className="text-lg font-semibold text-white mb-4">Quick Stats</h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-gray-400">Sessions</span>
                  <span className="text-white font-medium">24,847</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-400">Bounce Rate</span>
                  <span className="text-white font-medium">32.4%</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-400">Avg. Duration</span>
                  <span className="text-white font-medium">4m 32s</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-400">Page Views</span>
                  <span className="text-white font-medium">156,892</span>
                </div>
              </div>
            </div>

            {/* Goals */}
            <div className="bg-dark-100 rounded-xl p-6 border border-dark-300">
              <h3 className="text-lg font-semibold text-white mb-4">Monthly Goals</h3>
              <div className="space-y-3">
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-400">Revenue</span>
                    <span className="text-white">85%</span>
                  </div>
                  <div className="w-full bg-dark-300 rounded-full h-2">
                    <div className="bg-gradient-to-r from-accent-blue to-accent-purple h-2 rounded-full" style={{width: '85%'}}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-400">Users</span>
                    <span className="text-white">92%</span>
                  </div>
                  <div className="w-full bg-dark-300 rounded-full h-2">
                    <div className="bg-gradient-to-r from-accent-green to-accent-cyan h-2 rounded-full" style={{width: '92%'}}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-400">Conversions</span>
                    <span className="text-white">73%</span>
                  </div>
                  <div className="w-full bg-dark-300 rounded-full h-2">
                    <div className="bg-gradient-to-r from-accent-purple to-accent-blue h-2 rounded-full" style={{width: '73%'}}></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;