'use client';

import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';

import {
  kpiData,
  weeklyProductionData,
  productionByLine,
  orderStatusDistribution,
  recentActivities,
} from '@/data/mockData';

import {
  ProductionIcon,
  EfficiencyIcon,
  OrdersIcon,
  DefectsIcon,
  ArrowUpIcon,
  ArrowDownIcon,
  ClockIcon,
  RefreshIcon,
  EyeIcon,
  TrendUpIcon,
} from '@/components/icons/Icons';

const iconMap: Record<string, React.ComponentType<{ className?: string; size?: number }>> = {
  production: ProductionIcon,
  efficiency: EfficiencyIcon,
  orders: OrdersIcon,
  defects: DefectsIcon,
};

const iconGradients: Record<string, string> = {
  production: 'from-blue-900 to-cyan-600',
  efficiency: 'from-cyan-600 to-teal-500',
  orders: 'from-blue-800 to-blue-500',
  defects: 'from-amber-500 to-orange-500',
};

const activityTypeColors: Record<string, string> = {
  order: 'bg-blue-500',
  line: 'bg-green-500',
  inventory: 'bg-amber-500',
  system: 'bg-gray-500',
};

export default function Dashboard() {
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold gradient-text">Dashboard</h1>
          <p className="text-sm text-gray-500 mt-1">
            Real-time production overview and key metrics
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-600 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
            <RefreshIcon size={16} />
            Refresh
          </button>
          <button className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-white btn-gradient rounded-lg">
            <EyeIcon size={16} />
            View Reports
          </button>
        </div>
      </div>

      {/* KPI Cards Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {kpiData.map((kpi, index) => {
          const IconComponent = iconMap[kpi.icon];
          const gradient = iconGradients[kpi.icon];
          const isPositive = kpi.change >= 0;

          return (
            <div
              key={index}
              className="bg-white rounded-xl shadow-sm p-5 card-hover"
            >
              <div className="flex items-start justify-between">
                <div
                  className={`w-12 h-12 rounded-lg bg-gradient-to-br ${gradient} flex items-center justify-center`}
                >
                  {IconComponent && (
                    <IconComponent className="text-white" size={22} />
                  )}
                </div>
                <span
                  className={`flex items-center gap-1 text-xs font-semibold px-2 py-1 rounded-full ${
                    isPositive
                      ? 'text-green-700 bg-green-50'
                      : 'text-red-700 bg-red-50'
                  }`}
                >
                  {isPositive ? (
                    <ArrowUpIcon size={12} />
                  ) : (
                    <ArrowDownIcon size={12} />
                  )}
                  {Math.abs(kpi.change)}%
                </span>
              </div>
              <div className="mt-4">
                <h3 className="text-2xl font-bold text-gray-900">
                  {kpi.value}
                </h3>
                <p className="text-sm text-gray-500 mt-1">{kpi.title}</p>
              </div>
              <p className="text-xs text-gray-400 mt-2">{kpi.changeLabel}</p>
            </div>
          );
        })}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Production Trend - Area Chart */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-lg font-semibold gradient-text">
                Production Trend
              </h2>
              <p className="text-sm text-gray-500 mt-1">
                Weekly production vs target
              </p>
            </div>
            <TrendUpIcon className="text-cyan-600" size={20} />
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={weeklyProductionData}>
              <defs>
                <linearGradient
                  id="colorProduction"
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="1"
                >
                  <stop offset="5%" stopColor="#1E3A8A" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#1E3A8A" stopOpacity={0} />
                </linearGradient>
                <linearGradient
                  id="colorTarget"
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="1"
                >
                  <stop offset="5%" stopColor="#0891B2" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#0891B2" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
              <XAxis
                dataKey="name"
                tick={{ fontSize: 12, fill: '#94A3B8' }}
                axisLine={{ stroke: '#E2E8F0' }}
                tickLine={false}
              />
              <YAxis
                tick={{ fontSize: 12, fill: '#94A3B8' }}
                axisLine={{ stroke: '#E2E8F0' }}
                tickLine={false}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#fff',
                  border: '1px solid #E2E8F0',
                  borderRadius: '8px',
                  boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)',
                }}
              />
              <Legend />
              <Area
                type="monotone"
                dataKey="production"
                stroke="#1E3A8A"
                strokeWidth={2}
                fillOpacity={1}
                fill="url(#colorProduction)"
                name="Production"
              />
              <Area
                type="monotone"
                dataKey="target"
                stroke="#0891B2"
                strokeWidth={2}
                strokeDasharray="5 5"
                fillOpacity={1}
                fill="url(#colorTarget)"
                name="Target"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Production by Line - Bar Chart */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-lg font-semibold gradient-text">
                Production by Line
              </h2>
              <p className="text-sm text-gray-500 mt-1">
                Output vs target per line
              </p>
            </div>
            <TrendUpIcon className="text-cyan-600" size={20} />
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={productionByLine} barGap={4}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
              <XAxis
                dataKey="name"
                tick={{ fontSize: 12, fill: '#94A3B8' }}
                axisLine={{ stroke: '#E2E8F0' }}
                tickLine={false}
              />
              <YAxis
                tick={{ fontSize: 12, fill: '#94A3B8' }}
                axisLine={{ stroke: '#E2E8F0' }}
                tickLine={false}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#fff',
                  border: '1px solid #E2E8F0',
                  borderRadius: '8px',
                  boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)',
                }}
              />
              <Legend />
              <Bar
                dataKey="production"
                fill="#1E3A8A"
                radius={[4, 4, 0, 0]}
                name="Production"
              />
              <Bar
                dataKey="target"
                fill="#0891B2"
                radius={[4, 4, 0, 0]}
                name="Target"
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Order Status Distribution - Pie Chart */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-lg font-semibold gradient-text">
                Order Status Distribution
              </h2>
              <p className="text-sm text-gray-500 mt-1">
                Current order breakdown by status
              </p>
            </div>
            <OrdersIcon className="text-cyan-600" size={20} />
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={orderStatusDistribution}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                paddingAngle={4}
                dataKey="value"
                label={({ name, percent }: { name?: string; percent?: number }) =>
                  `${name || ""} ${((percent || 0) * 100).toFixed(0)}%`
                }
                labelLine={true}
              >
                {orderStatusDistribution.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: '#fff',
                  border: '1px solid #E2E8F0',
                  borderRadius: '8px',
                  boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)',
                }}
              />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Recent Activity */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-lg font-semibold gradient-text">
                Recent Activity
              </h2>
              <p className="text-sm text-gray-500 mt-1">
                Latest production events
              </p>
            </div>
            <ClockIcon className="text-cyan-600" size={20} />
          </div>
          <div className="space-y-4 max-h-[300px] overflow-y-auto pr-2">
            {recentActivities.map((activity) => (
              <div
                key={activity.id}
                className="flex items-start gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <div className="flex-shrink-0 mt-1">
                  <div
                    className={`w-2.5 h-2.5 rounded-full ${
                      activityTypeColors[activity.type] || 'bg-gray-500'
                    }`}
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-gray-900">
                    {activity.action}
                  </p>
                  <p className="text-xs text-gray-500 mt-0.5 line-clamp-2">
                    {activity.description}
                  </p>
                  <div className="flex items-center gap-2 mt-1.5">
                    <span className="text-xs text-gray-400">
                      {activity.timestamp}
                    </span>
                    <span className="text-xs text-gray-300">|</span>
                    <span className="text-xs text-gray-400">
                      {activity.user}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
