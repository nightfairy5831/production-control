"use client";

import { useState } from "react";
import {
  monthlyProductionData,
  defectTypeData,
  shiftPerformance,
  reportSummary,
  productionByLine,
} from "@/data/mockData";
import {
  CalendarIcon,
  DownloadIcon,
  FilterIcon,
  TrendUpIcon,
  RefreshIcon,
} from "@/components/icons/Icons";
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

const COLORS = {
  primary: "#1E3A8A",
  secondary: "#0891B2",
  accent: "#F59E0B",
  green: "#10B981",
  red: "#EF4444",
};

const dateRangeOptions = [
  "Last 7 Days",
  "Last 30 Days",
  "Last 3 Months",
  "Last Year",
  "Custom",
];

export default function ReportsPage() {
  const [dateRange, setDateRange] = useState("Last 30 Days");

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">
            Reports &amp; Analytics
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Production performance insights and trend analysis
          </p>
        </div>
      </div>

      {/* Controls Bar */}
      <div className="bg-white rounded-xl shadow-sm p-4 flex flex-col sm:flex-row items-start sm:items-center gap-3">
        <div className="flex items-center gap-2 flex-1">
          <CalendarIcon className="text-slate-400" size={20} />
          <select
            value={dateRange}
            onChange={(e) => setDateRange(e.target.value)}
            className="border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-700 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            {dateRangeOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>
        <div className="flex items-center gap-2">
          <button className="btn-gradient flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium">
            <DownloadIcon size={16} />
            Export Report
          </button>
          <button className="flex items-center justify-center w-9 h-9 rounded-lg border border-slate-200 text-slate-500 hover:bg-slate-50 transition-colors">
            <RefreshIcon size={18} />
          </button>
        </div>
      </div>

      {/* KPI Summary Row */}
      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-4">
        <div className="bg-white rounded-xl shadow-sm p-4 flex flex-col items-start gap-2">
          <div className="w-9 h-9 rounded-lg bg-blue-50 flex items-center justify-center">
            <TrendUpIcon className="text-blue-600" size={18} />
          </div>
          <span className="text-xl font-bold text-slate-800">
            {reportSummary.totalProductionThisMonth.toLocaleString()}
          </span>
          <span className="text-xs text-slate-500">Monthly Production</span>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-4 flex flex-col items-start gap-2">
          <div className="w-9 h-9 rounded-lg bg-cyan-50 flex items-center justify-center">
            <TrendUpIcon className="text-cyan-600" size={18} />
          </div>
          <span className="text-xl font-bold text-slate-800">
            {reportSummary.averageEfficiency}%
          </span>
          <span className="text-xs text-slate-500">Avg Efficiency</span>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-4 flex flex-col items-start gap-2">
          <div className="w-9 h-9 rounded-lg bg-red-50 flex items-center justify-center">
            <FilterIcon className="text-red-500" size={18} />
          </div>
          <span className="text-xl font-bold text-slate-800">
            {reportSummary.totalDefects.toLocaleString()}
          </span>
          <span className="text-xs text-slate-500">Total Defects</span>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-4 flex flex-col items-start gap-2">
          <div className="w-9 h-9 rounded-lg bg-green-50 flex items-center justify-center">
            <TrendUpIcon className="text-green-600" size={18} />
          </div>
          <span className="text-xl font-bold text-slate-800">
            {reportSummary.onTimeDelivery}%
          </span>
          <span className="text-xs text-slate-500">On-Time Delivery</span>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-4 flex flex-col items-start gap-2">
          <div className="w-9 h-9 rounded-lg bg-amber-50 flex items-center justify-center">
            <CalendarIcon className="text-amber-500" size={18} />
          </div>
          <span className="text-xl font-bold text-slate-800">
            {reportSummary.averageCycleTime}h
          </span>
          <span className="text-xs text-slate-500">Avg Cycle Time</span>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-4 flex flex-col items-start gap-2">
          <div className="w-9 h-9 rounded-lg bg-purple-50 flex items-center justify-center">
            <DownloadIcon className="text-purple-500" size={18} />
          </div>
          <span className="text-xl font-bold text-slate-800">
            ${reportSummary.costPerUnit.toFixed(2)}
          </span>
          <span className="text-xs text-slate-500">Cost Per Unit</span>
        </div>
      </div>

      {/* Charts Section - 2x2 Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Monthly Production Trend */}
        <div className="bg-white rounded-xl shadow-sm p-5">
          <h2 className="text-base font-semibold text-slate-800 mb-4">
            Monthly Production Trend
          </h2>
          <ResponsiveContainer width="100%" height={280}>
            <AreaChart data={monthlyProductionData}>
              <defs>
                <linearGradient
                  id="gradProduction"
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="1"
                >
                  <stop
                    offset="5%"
                    stopColor={COLORS.primary}
                    stopOpacity={0.3}
                  />
                  <stop
                    offset="95%"
                    stopColor={COLORS.primary}
                    stopOpacity={0}
                  />
                </linearGradient>
                <linearGradient
                  id="gradTarget"
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="1"
                >
                  <stop
                    offset="5%"
                    stopColor={COLORS.secondary}
                    stopOpacity={0.15}
                  />
                  <stop
                    offset="95%"
                    stopColor={COLORS.secondary}
                    stopOpacity={0}
                  />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
              <XAxis
                dataKey="month"
                tick={{ fontSize: 12, fill: "#64748B" }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                tick={{ fontSize: 12, fill: "#64748B" }}
                axisLine={false}
                tickLine={false}
                tickFormatter={(v) => `${(v / 1000).toFixed(0)}k`}
              />
              <Tooltip
                contentStyle={{
                  borderRadius: "8px",
                  border: "none",
                  boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                  fontSize: "13px",
                }}
                formatter={(value) => String(value).replace(/\B(?=(\d{3})+(?!\d))/g, ",")}
              />
              <Legend
                iconType="circle"
                iconSize={8}
                wrapperStyle={{ fontSize: "12px", paddingTop: "8px" }}
              />
              <Area
                type="monotone"
                dataKey="production"
                name="Production"
                stroke={COLORS.primary}
                strokeWidth={2}
                fill="url(#gradProduction)"
              />
              <Area
                type="monotone"
                dataKey="target"
                name="Target"
                stroke={COLORS.secondary}
                strokeWidth={2}
                strokeDasharray="5 5"
                fill="url(#gradTarget)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Efficiency by Line */}
        <div className="bg-white rounded-xl shadow-sm p-5">
          <h2 className="text-base font-semibold text-slate-800 mb-4">
            Efficiency by Line
          </h2>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={productionByLine} barSize={36}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
              <XAxis
                dataKey="name"
                tick={{ fontSize: 12, fill: "#64748B" }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                domain={[0, 100]}
                tick={{ fontSize: 12, fill: "#64748B" }}
                axisLine={false}
                tickLine={false}
                tickFormatter={(v) => `${v}%`}
              />
              <Tooltip
                contentStyle={{
                  borderRadius: "8px",
                  border: "none",
                  boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                  fontSize: "13px",
                }}
                formatter={(value) => `${value}%`}
              />
              <Bar
                dataKey="efficiency"
                name="Efficiency"
                radius={[6, 6, 0, 0]}
                fill={COLORS.primary}
              >
                {productionByLine.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={
                      entry.efficiency >= 95
                        ? COLORS.green
                        : entry.efficiency >= 90
                          ? COLORS.primary
                          : entry.efficiency >= 85
                            ? COLORS.accent
                            : COLORS.red
                    }
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Defect Distribution */}
        <div className="bg-white rounded-xl shadow-sm p-5">
          <h2 className="text-base font-semibold text-slate-800 mb-4">
            Defect Distribution
          </h2>
          <ResponsiveContainer width="100%" height={280}>
            <PieChart>
              <Pie
                data={defectTypeData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                paddingAngle={3}
                dataKey="value"
                nameKey="name"
                label={({ name, percent }: { name?: string; percent?: number }) =>
                  `${name ?? ""} ${((percent ?? 0) * 100).toFixed(0)}%`
                }
                labelLine={true}
              >
                {defectTypeData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  borderRadius: "8px",
                  border: "none",
                  boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                  fontSize: "13px",
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Shift Performance */}
        <div className="bg-white rounded-xl shadow-sm p-5">
          <h2 className="text-base font-semibold text-slate-800 mb-4">
            Shift Performance
          </h2>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={shiftPerformance} barGap={4}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
              <XAxis
                dataKey="shift"
                tick={{ fontSize: 12, fill: "#64748B" }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                yAxisId="left"
                tick={{ fontSize: 12, fill: "#64748B" }}
                axisLine={false}
                tickLine={false}
                tickFormatter={(v) => v.toLocaleString()}
              />
              <YAxis
                yAxisId="right"
                orientation="right"
                domain={[0, 100]}
                tick={{ fontSize: 12, fill: "#64748B" }}
                axisLine={false}
                tickLine={false}
                tickFormatter={(v) => `${v}%`}
              />
              <Tooltip
                contentStyle={{
                  borderRadius: "8px",
                  border: "none",
                  boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                  fontSize: "13px",
                }}
              />
              <Legend
                iconType="circle"
                iconSize={8}
                wrapperStyle={{ fontSize: "12px", paddingTop: "8px" }}
              />
              <Bar
                yAxisId="left"
                dataKey="output"
                name="Output"
                fill={COLORS.primary}
                radius={[6, 6, 0, 0]}
                barSize={32}
              />
              <Bar
                yAxisId="right"
                dataKey="efficiency"
                name="Efficiency (%)"
                fill={COLORS.secondary}
                radius={[6, 6, 0, 0]}
                barSize={32}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Summary Table */}
      <div className="bg-white rounded-xl shadow-sm p-5">
        <h2 className="text-base font-semibold text-slate-800 mb-4">
          Key Metrics Summary
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-100">
                <th className="text-left py-3 px-4 font-semibold text-slate-600">
                  Metric
                </th>
                <th className="text-left py-3 px-4 font-semibold text-slate-600">
                  Value
                </th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-slate-50 hover:bg-slate-50 transition-colors">
                <td className="py-3 px-4 text-slate-600">Top Product</td>
                <td className="py-3 px-4 font-medium text-slate-800">
                  {reportSummary.topProduct}
                </td>
              </tr>
              <tr className="border-b border-slate-50 hover:bg-slate-50 transition-colors">
                <td className="py-3 px-4 text-slate-600">Top Line</td>
                <td className="py-3 px-4 font-medium text-slate-800">
                  {reportSummary.topLine}
                </td>
              </tr>
              <tr className="border-b border-slate-50 hover:bg-slate-50 transition-colors">
                <td className="py-3 px-4 text-slate-600">Total Waste</td>
                <td className="py-3 px-4 font-medium text-slate-800">
                  {reportSummary.totalWasteKg} kg
                </td>
              </tr>
              <tr className="border-b border-slate-50 hover:bg-slate-50 transition-colors">
                <td className="py-3 px-4 text-slate-600">Completed Orders</td>
                <td className="py-3 px-4 font-medium text-slate-800">
                  {reportSummary.completedOrders}
                </td>
              </tr>
              <tr className="hover:bg-slate-50 transition-colors">
                <td className="py-3 px-4 text-slate-600">Total Orders</td>
                <td className="py-3 px-4 font-medium text-slate-800">
                  {reportSummary.totalOrders}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
