import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import { Activity, TrendingUp, TrendingDown } from 'lucide-react';

const Analytics = () => {
  // Daily traffic data
  const trafficData = [
    { day: 'Mon', visits: 4200, pageViews: 8400, bounceRate: 45 },
    { day: 'Tue', visits: 3800, pageViews: 7600, bounceRate: 48 },
    { day: 'Wed', visits: 5100, pageViews: 10200, bounceRate: 42 },
    { day: 'Thu', visits: 4600, pageViews: 9200, bounceRate: 44 },
    { day: 'Fri', visits: 5500, pageViews: 11000, bounceRate: 40 },
    { day: 'Sat', visits: 3200, pageViews: 6400, bounceRate: 52 },
    { day: 'Sun', visits: 2900, pageViews: 5800, bounceRate: 55 },
  ];

  // Conversion funnel data
  const funnelData = [
    { stage: 'Visits', count: 10000 },
    { stage: 'Product Views', count: 7500 },
    { stage: 'Add to Cart', count: 3200 },
    { stage: 'Checkout', count: 1800 },
    { stage: 'Purchase', count: 1200 },
  ];

  // Key metrics
  const metrics = [
    {
      title: 'Conversion Rate',
      value: '12.0%',
      change: '+2.4%',
      trend: 'up',
      icon: TrendingUp,
    },
    {
      title: 'Avg. Session Duration',
      value: '3m 24s',
      change: '+18s',
      trend: 'up',
      icon: Activity,
    },
    {
      title: 'Bounce Rate',
      value: '45.2%',
      change: '-3.1%',
      trend: 'down',
      icon: TrendingDown,
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Analytics</h1>
        <p className="text-gray-600 mt-1">Deep dive into your website performance</p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {metrics.map((metric, index) => {
          const Icon = metric.icon;
          const isPositive = metric.trend === 'up';
          return (
            <div key={index} className="bg-white rounded-lg shadow-md p-6">
              <div className="flex items-center justify-between mb-4">
                <p className="text-gray-600 font-medium">{metric.title}</p>
                <Icon
                  className={`h-5 w-5 ${
                    isPositive ? 'text-green-500' : 'text-red-500'
                  }`}
                />
              </div>
              <p className="text-3xl font-bold text-gray-900">{metric.value}</p>
              <p
                className={`text-sm mt-2 ${
                  isPositive ? 'text-green-600' : 'text-red-600'
                }`}
              >
                {metric.change} from last week
              </p>
            </div>
          );
        })}
      </div>

      {/* Traffic Chart */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Weekly Traffic</h2>
        <ResponsiveContainer width="100%" height={350}>
          <LineChart data={trafficData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="day" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line
              type="monotone"
              dataKey="visits"
              stroke="#4f46e5"
              strokeWidth={3}
              dot={{ r: 4 }}
            />
            <Line
              type="monotone"
              dataKey="pageViews"
              stroke="#06b6d4"
              strokeWidth={3}
              dot={{ r: 4 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Conversion Funnel */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Conversion Funnel</h2>
        <ResponsiveContainer width="100%" height={350}>
          <BarChart data={funnelData} layout="vertical">
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis type="number" />
            <YAxis dataKey="stage" type="category" width={120} />
            <Tooltip />
            <Bar dataKey="count" fill="#4f46e5" />
          </BarChart>
        </ResponsiveContainer>
        <div className="mt-4 text-center">
          <p className="text-gray-600">
            Overall Conversion Rate:{' '}
            <span className="font-bold text-indigo-600">12.0%</span>
          </p>
          <p className="text-sm text-gray-500 mt-1">
            1,200 purchases from 10,000 visitors
          </p>
        </div>
      </div>
    </div>
  );
};

export default Analytics;