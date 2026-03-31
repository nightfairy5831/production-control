"use client";

import { useState } from "react";
import { productionLines } from "@/data/mockData";
import type { ProductionLine } from "@/data/mockData";
import {
  ThermometerIcon,
  SpeedIcon,
  EfficiencyIcon,
  ClockIcon,
  CheckCircleIcon,
  EyeIcon,
  RefreshIcon,
} from "@/components/icons/Icons";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

// ---------- helpers ----------

const statusConfig: Record<
  ProductionLine["status"],
  { dot: string; badge: string; label: string }
> = {
  running: {
    dot: "bg-emerald-500",
    badge: "bg-gradient-to-r from-emerald-500 to-emerald-600 text-white",
    label: "Running",
  },
  idle: {
    dot: "bg-yellow-400",
    badge: "bg-gradient-to-r from-yellow-400 to-yellow-500 text-white",
    label: "Idle",
  },
  maintenance: {
    dot: "bg-amber-500",
    badge: "bg-gradient-to-r from-amber-500 to-amber-600 text-white",
    label: "Maintenance",
  },
  stopped: {
    dot: "bg-red-500",
    badge: "bg-gradient-to-r from-red-500 to-red-600 text-white",
    label: "Stopped",
  },
};

function efficiencyColor(eff: number) {
  if (eff >= 95) return "text-emerald-600";
  if (eff >= 85) return "text-yellow-600";
  return "text-red-600";
}

function efficiencyBg(eff: number) {
  if (eff >= 95) return "bg-emerald-100 text-emerald-700";
  if (eff >= 85) return "bg-yellow-100 text-yellow-700";
  return "bg-red-100 text-red-700";
}

function generateWeeklyOutput(line: ProductionLine) {
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const base = line.targetToday || 400;
  return days.map((day) => ({
    day,
    output: Math.round(base * (0.75 + Math.random() * 0.35)),
    target: base,
  }));
}

// ---------- page ----------

export default function ProductionLinesPage() {
  const [selectedLine, setSelectedLine] = useState<ProductionLine | null>(null);

  // Summary stats
  const totalLines = productionLines.length;
  const runningLines = productionLines.filter((l) => l.status === "running");
  const maintenanceLines = productionLines.filter(
    (l) => l.status === "maintenance"
  );
  const avgEfficiency =
    runningLines.length > 0
      ? runningLines.reduce((sum, l) => sum + l.efficiency, 0) /
        runningLines.length
      : 0;

  return (
    <div className="space-y-6">
      {/* Page header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">
            Production Lines
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Real-time monitoring of all production lines
          </p>
        </div>
        <button className="btn-gradient inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium">
          <RefreshIcon size={16} />
          Refresh Data
        </button>
      </div>

      {/* ---- Summary cards ---- */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Total Lines */}
        <div className="bg-white rounded-xl shadow-sm p-5 card-hover">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-500">Total Lines</p>
              <p className="text-3xl font-bold text-slate-800 mt-1">
                {totalLines}
              </p>
            </div>
            <div className="w-12 h-12 rounded-lg bg-blue-50 flex items-center justify-center">
              <EfficiencyIcon className="text-blue-600" size={24} />
            </div>
          </div>
        </div>

        {/* Running */}
        <div className="bg-white rounded-xl shadow-sm p-5 card-hover">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-500">Running</p>
              <p className="text-3xl font-bold text-slate-800 mt-1">
                {runningLines.length}
              </p>
            </div>
            <div className="w-12 h-12 rounded-lg bg-emerald-50 flex items-center justify-center">
              <CheckCircleIcon className="text-emerald-600" size={24} />
            </div>
          </div>
          <div className="mt-3 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            <span className="text-xs text-emerald-600 font-medium">
              {runningLines.length} of {totalLines} active
            </span>
          </div>
        </div>

        {/* Maintenance */}
        <div className="bg-white rounded-xl shadow-sm p-5 card-hover">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-500">Maintenance</p>
              <p className="text-3xl font-bold text-slate-800 mt-1">
                {maintenanceLines.length}
              </p>
            </div>
            <div className="w-12 h-12 rounded-lg bg-amber-50 flex items-center justify-center">
              <ClockIcon className="text-amber-600" size={24} />
            </div>
          </div>
          <div className="mt-3 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-amber-500" />
            <span className="text-xs text-amber-600 font-medium">
              {maintenanceLines.length} line
              {maintenanceLines.length !== 1 ? "s" : ""} under maintenance
            </span>
          </div>
        </div>

        {/* Average Efficiency */}
        <div className="bg-white rounded-xl shadow-sm p-5 card-hover">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-500">
                Avg Efficiency
              </p>
              <p
                className={`text-3xl font-bold mt-1 ${efficiencyColor(avgEfficiency)}`}
              >
                {avgEfficiency.toFixed(1)}%
              </p>
            </div>
            <div className="w-12 h-12 rounded-lg bg-cyan-50 flex items-center justify-center">
              <SpeedIcon className="text-cyan-600" size={24} />
            </div>
          </div>
          <div className="mt-3">
            <div className="w-full bg-slate-100 rounded-full h-1.5">
              <div
                className="bg-gradient-to-r from-blue-800 to-cyan-500 h-1.5 rounded-full transition-all"
                style={{ width: `${Math.min(avgEfficiency, 100)}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* ---- Production Lines Grid ---- */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {productionLines.map((line) => {
          const cfg = statusConfig[line.status];
          const outputPct =
            line.targetToday > 0
              ? Math.min((line.outputToday / line.targetToday) * 100, 100)
              : 0;

          return (
            <div
              key={line.id}
              className="bg-white rounded-xl shadow-sm card-hover cursor-pointer overflow-hidden"
              onClick={() => setSelectedLine(line)}
            >
              {/* top accent bar */}
              <div
                className={`h-1 ${
                  line.status === "running"
                    ? "bg-gradient-to-r from-emerald-400 to-emerald-600"
                    : line.status === "idle"
                      ? "bg-gradient-to-r from-yellow-300 to-yellow-500"
                      : line.status === "maintenance"
                        ? "bg-gradient-to-r from-amber-400 to-amber-600"
                        : "bg-gradient-to-r from-red-400 to-red-600"
                }`}
              />

              <div className="p-5 space-y-4">
                {/* Header */}
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-2.5">
                    <span
                      className={`w-3 h-3 rounded-full ${cfg.dot} ring-2 ring-offset-1 ${
                        line.status === "running"
                          ? "ring-emerald-200 animate-pulse"
                          : line.status === "idle"
                            ? "ring-yellow-200"
                            : line.status === "maintenance"
                              ? "ring-amber-200"
                              : "ring-red-200"
                      }`}
                    />
                    <h3 className="font-semibold text-slate-800 text-sm leading-tight">
                      {line.name}
                    </h3>
                  </div>
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${cfg.badge}`}
                  >
                    {cfg.label}
                  </span>
                </div>

                {/* Current Product */}
                <div className="bg-slate-50 rounded-lg px-3 py-2">
                  <p className="text-[11px] uppercase tracking-wider text-slate-400 font-medium">
                    Current Product
                  </p>
                  <p className="text-sm font-medium text-slate-700 mt-0.5">
                    {line.currentProduct}
                  </p>
                </div>

                {/* Operator & Shift */}
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span>
                    <span className="font-medium text-slate-600">
                      Operator:
                    </span>{" "}
                    {line.operator}
                  </span>
                  <span className="text-slate-400">|</span>
                  <span className="truncate ml-1">{line.shift}</span>
                </div>

                {/* Mini Stats 2x2 */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-slate-50 rounded-lg px-3 py-2 flex items-center gap-2">
                    <ThermometerIcon
                      size={14}
                      className="text-rose-500 flex-shrink-0"
                    />
                    <div>
                      <p className="text-[10px] text-slate-400 uppercase tracking-wide">
                        Temp
                      </p>
                      <p className="text-sm font-semibold text-slate-700">
                        {line.temperature}&deg;C
                      </p>
                    </div>
                  </div>

                  <div className="bg-slate-50 rounded-lg px-3 py-2 flex items-center gap-2">
                    <SpeedIcon
                      size={14}
                      className="text-blue-500 flex-shrink-0"
                    />
                    <div>
                      <p className="text-[10px] text-slate-400 uppercase tracking-wide">
                        Speed
                      </p>
                      <p className="text-sm font-semibold text-slate-700">
                        {line.speed} u/h
                      </p>
                    </div>
                  </div>

                  <div className="bg-slate-50 rounded-lg px-3 py-2 flex items-center gap-2">
                    <CheckCircleIcon
                      size={14}
                      className="text-emerald-500 flex-shrink-0"
                    />
                    <div>
                      <p className="text-[10px] text-slate-400 uppercase tracking-wide">
                        Output
                      </p>
                      <p className="text-sm font-semibold text-slate-700">
                        {line.outputToday}/{line.targetToday}
                      </p>
                    </div>
                  </div>

                  <div className="bg-slate-50 rounded-lg px-3 py-2 flex items-center gap-2">
                    <EfficiencyIcon
                      size={14}
                      className="text-amber-500 flex-shrink-0"
                    />
                    <div>
                      <p className="text-[10px] text-slate-400 uppercase tracking-wide">
                        Defects
                      </p>
                      <p className="text-sm font-semibold text-slate-700">
                        {line.defectRate}%
                      </p>
                    </div>
                  </div>
                </div>

                {/* Progress bar */}
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs text-slate-500">
                      Output Progress
                    </span>
                    <span className="text-xs font-semibold text-slate-700">
                      {outputPct.toFixed(0)}%
                    </span>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-2">
                    <div
                      className={`h-2 rounded-full transition-all ${
                        outputPct >= 90
                          ? "bg-gradient-to-r from-emerald-400 to-emerald-600"
                          : outputPct >= 70
                            ? "bg-gradient-to-r from-yellow-400 to-yellow-500"
                            : "bg-gradient-to-r from-red-400 to-red-500"
                      }`}
                      style={{ width: `${outputPct}%` }}
                    />
                  </div>
                </div>

                {/* Efficiency & Uptime */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-slate-500">Efficiency:</span>
                    <span
                      className={`text-xs font-bold px-2 py-0.5 rounded-full ${efficiencyBg(line.efficiency)}`}
                    >
                      {line.efficiency}%
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-slate-500">Uptime:</span>
                    <span className="text-xs font-bold text-slate-700">
                      {line.uptime}%
                    </span>
                  </div>
                </div>

                {/* Maintenance dates */}
                <div className="flex items-center justify-between text-[11px] text-slate-400 border-t border-slate-100 pt-3">
                  <span>
                    Last maint.:{" "}
                    <span className="text-slate-600 font-medium">
                      {line.lastMaintenance}
                    </span>
                  </span>
                  <span>
                    Next:{" "}
                    <span className="text-slate-600 font-medium">
                      {line.nextMaintenance}
                    </span>
                  </span>
                </div>

                {/* Action buttons */}
                <div className="flex items-center gap-2 pt-1">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedLine(line);
                    }}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-blue-50 text-blue-700 text-xs font-medium hover:bg-blue-100 transition-colors"
                  >
                    <EyeIcon size={14} />
                    View Details
                  </button>
                  <button
                    onClick={(e) => e.stopPropagation()}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-slate-50 text-slate-600 text-xs font-medium hover:bg-slate-100 transition-colors"
                  >
                    <RefreshIcon size={14} />
                    Refresh
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* ---- Detail Modal ---- */}
      {selectedLine && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4"
          onClick={() => setSelectedLine(null)}
        >
          <div
            className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal header */}
            <div className="sticky top-0 bg-white border-b border-slate-100 px-6 py-4 flex items-center justify-between rounded-t-2xl z-10">
              <div className="flex items-center gap-3">
                <span
                  className={`w-3 h-3 rounded-full ${statusConfig[selectedLine.status].dot} ${
                    selectedLine.status === "running" ? "animate-pulse" : ""
                  }`}
                />
                <h2 className="text-lg font-bold text-slate-800">
                  {selectedLine.name}
                </h2>
                <span
                  className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${statusConfig[selectedLine.status].badge}`}
                >
                  {statusConfig[selectedLine.status].label}
                </span>
              </div>
              <button
                onClick={() => setSelectedLine(null)}
                className="w-8 h-8 rounded-lg flex items-center justify-center hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition-colors"
              >
                <svg
                  width={18}
                  height={18}
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>

            <div className="px-6 py-5 space-y-6">
              {/* Detail info grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                <DetailCell
                  icon={<CheckCircleIcon size={16} className="text-blue-500" />}
                  label="Current Product"
                  value={selectedLine.currentProduct}
                />
                <DetailCell
                  icon={<ClockIcon size={16} className="text-slate-500" />}
                  label="Operator"
                  value={selectedLine.operator}
                />
                <DetailCell
                  icon={<ClockIcon size={16} className="text-slate-500" />}
                  label="Shift"
                  value={selectedLine.shift}
                />
                <DetailCell
                  icon={
                    <ThermometerIcon size={16} className="text-rose-500" />
                  }
                  label="Temperature"
                  value={`${selectedLine.temperature}\u00B0C`}
                />
                <DetailCell
                  icon={<SpeedIcon size={16} className="text-blue-500" />}
                  label="Speed"
                  value={`${selectedLine.speed} u/h`}
                />
                <DetailCell
                  icon={
                    <EfficiencyIcon size={16} className="text-amber-500" />
                  }
                  label="Defect Rate"
                  value={`${selectedLine.defectRate}%`}
                />
              </div>

              {/* Output + Efficiency + Uptime */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {/* Output */}
                <div className="bg-slate-50 rounded-xl p-4">
                  <p className="text-xs text-slate-400 uppercase tracking-wider mb-1">
                    Output Today
                  </p>
                  <p className="text-xl font-bold text-slate-800">
                    {selectedLine.outputToday}
                    <span className="text-sm font-normal text-slate-400">
                      {" "}
                      / {selectedLine.targetToday}
                    </span>
                  </p>
                  <div className="w-full bg-slate-200 rounded-full h-2 mt-2">
                    <div
                      className="bg-gradient-to-r from-blue-800 to-cyan-500 h-2 rounded-full"
                      style={{
                        width: `${selectedLine.targetToday > 0 ? Math.min((selectedLine.outputToday / selectedLine.targetToday) * 100, 100) : 0}%`,
                      }}
                    />
                  </div>
                </div>

                {/* Efficiency */}
                <div className="bg-slate-50 rounded-xl p-4">
                  <p className="text-xs text-slate-400 uppercase tracking-wider mb-1">
                    Efficiency
                  </p>
                  <p
                    className={`text-xl font-bold ${efficiencyColor(selectedLine.efficiency)}`}
                  >
                    {selectedLine.efficiency}%
                  </p>
                  <div className="w-full bg-slate-200 rounded-full h-2 mt-2">
                    <div
                      className={`h-2 rounded-full ${
                        selectedLine.efficiency >= 95
                          ? "bg-emerald-500"
                          : selectedLine.efficiency >= 85
                            ? "bg-yellow-500"
                            : "bg-red-500"
                      }`}
                      style={{
                        width: `${Math.min(selectedLine.efficiency, 100)}%`,
                      }}
                    />
                  </div>
                </div>

                {/* Uptime */}
                <div className="bg-slate-50 rounded-xl p-4">
                  <p className="text-xs text-slate-400 uppercase tracking-wider mb-1">
                    Uptime
                  </p>
                  <p className="text-xl font-bold text-slate-800">
                    {selectedLine.uptime}%
                  </p>
                  <div className="w-full bg-slate-200 rounded-full h-2 mt-2">
                    <div
                      className="bg-gradient-to-r from-blue-800 to-cyan-500 h-2 rounded-full"
                      style={{
                        width: `${Math.min(selectedLine.uptime, 100)}%`,
                      }}
                    />
                  </div>
                </div>
              </div>

              {/* Maintenance dates */}
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-slate-50 rounded-xl p-4 flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-blue-100 flex items-center justify-center">
                    <ClockIcon size={16} className="text-blue-600" />
                  </div>
                  <div>
                    <p className="text-[11px] text-slate-400 uppercase tracking-wider">
                      Last Maintenance
                    </p>
                    <p className="text-sm font-semibold text-slate-700">
                      {selectedLine.lastMaintenance}
                    </p>
                  </div>
                </div>
                <div className="bg-slate-50 rounded-xl p-4 flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-amber-100 flex items-center justify-center">
                    <ClockIcon size={16} className="text-amber-600" />
                  </div>
                  <div>
                    <p className="text-[11px] text-slate-400 uppercase tracking-wider">
                      Next Maintenance
                    </p>
                    <p className="text-sm font-semibold text-slate-700">
                      {selectedLine.nextMaintenance}
                    </p>
                  </div>
                </div>
              </div>

              {/* Weekly Output Chart */}
              <div>
                <h3 className="text-sm font-semibold text-slate-700 mb-3">
                  Daily Output - Past Week
                </h3>
                <div className="bg-slate-50 rounded-xl p-4">
                  <ResponsiveContainer width="100%" height={220}>
                    <BarChart data={generateWeeklyOutput(selectedLine)}>
                      <CartesianGrid
                        strokeDasharray="3 3"
                        stroke="#E2E8F0"
                        vertical={false}
                      />
                      <XAxis
                        dataKey="day"
                        tick={{ fontSize: 12, fill: "#94A3B8" }}
                        axisLine={false}
                        tickLine={false}
                      />
                      <YAxis
                        tick={{ fontSize: 12, fill: "#94A3B8" }}
                        axisLine={false}
                        tickLine={false}
                        width={40}
                      />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "#fff",
                          border: "1px solid #E2E8F0",
                          borderRadius: "8px",
                          fontSize: "12px",
                        }}
                      />
                      <Bar
                        dataKey="output"
                        name="Output"
                        fill="#1E3A8A"
                        radius={[4, 4, 0, 0]}
                        barSize={28}
                      />
                      <Bar
                        dataKey="target"
                        name="Target"
                        fill="#0891B2"
                        radius={[4, 4, 0, 0]}
                        barSize={28}
                        opacity={0.35}
                      />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Modal close button */}
              <div className="flex justify-end pt-2">
                <button
                  onClick={() => setSelectedLine(null)}
                  className="px-5 py-2.5 rounded-lg bg-slate-100 text-slate-600 text-sm font-medium hover:bg-slate-200 transition-colors"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ---------- sub-component ----------

function DetailCell({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="bg-slate-50 rounded-xl p-3 flex items-start gap-2.5">
      <div className="mt-0.5 flex-shrink-0">{icon}</div>
      <div className="min-w-0">
        <p className="text-[10px] text-slate-400 uppercase tracking-wider">
          {label}
        </p>
        <p className="text-sm font-semibold text-slate-700 truncate">{value}</p>
      </div>
    </div>
  );
}
