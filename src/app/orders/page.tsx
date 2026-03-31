"use client";

import { useState } from "react";
import { productionOrders } from "@/data/mockData";
import type { ProductionOrder } from "@/data/mockData";
import {
  SearchIcon,
  FilterIcon,
  PlusIcon,
  EyeIcon,
  CheckCircleIcon,
  ClockIcon,
  CloseIcon,
} from "@/components/icons/Icons";

type StatusFilter = "all" | ProductionOrder["status"];

const statusLabels: Record<ProductionOrder["status"], string> = {
  in_progress: "In Progress",
  pending: "Pending",
  completed: "Completed",
  on_hold: "On Hold",
  cancelled: "Cancelled",
};

const filterTabs: { key: StatusFilter; label: string }[] = [
  { key: "all", label: "All" },
  { key: "in_progress", label: "In Progress" },
  { key: "pending", label: "Pending" },
  { key: "completed", label: "Completed" },
  { key: "on_hold", label: "On Hold" },
  { key: "cancelled", label: "Cancelled" },
];

function getPriorityClasses(priority: ProductionOrder["priority"]): string {
  switch (priority) {
    case "urgent":
      return "bg-red-100 text-red-700 border border-red-200";
    case "high":
      return "bg-orange-100 text-orange-700 border border-orange-200";
    case "medium":
      return "bg-blue-100 text-blue-700 border border-blue-200";
    case "low":
      return "bg-gray-100 text-gray-600 border border-gray-200";
  }
}

function getStatusClasses(status: ProductionOrder["status"]): string {
  switch (status) {
    case "completed":
      return "bg-emerald-100 text-emerald-700 border border-emerald-200";
    case "in_progress":
      return "bg-blue-100 text-blue-700 border border-blue-200";
    case "pending":
      return "bg-yellow-100 text-yellow-700 border border-yellow-200";
    case "on_hold":
      return "bg-red-100 text-red-700 border border-red-200";
    case "cancelled":
      return "bg-gray-100 text-gray-500 border border-gray-200";
  }
}

function getStatusIcon(status: ProductionOrder["status"]) {
  switch (status) {
    case "completed":
      return <CheckCircleIcon size={14} className="text-emerald-600" />;
    case "in_progress":
      return <ClockIcon size={14} className="text-blue-600" />;
    case "pending":
      return <ClockIcon size={14} className="text-yellow-600" />;
    case "on_hold":
      return <ClockIcon size={14} className="text-red-600" />;
    case "cancelled":
      return <CloseIcon size={14} className="text-gray-500" />;
  }
}

function formatDate(dateStr: string): string {
  const date = new Date(dateStr + "T00:00:00");
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });
}

function formatDateLong(dateStr: string): string {
  const date = new Date(dateStr + "T00:00:00");
  return date.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

export default function OrdersPage() {
  const [activeFilter, setActiveFilter] = useState<StatusFilter>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedOrder, setSelectedOrder] = useState<ProductionOrder | null>(
    null
  );

  const filteredOrders = productionOrders.filter((order) => {
    const matchesFilter =
      activeFilter === "all" || order.status === activeFilter;
    const matchesSearch =
      searchQuery === "" ||
      order.orderNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.product.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.assignee.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.line.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const statusCounts = productionOrders.reduce(
    (acc, order) => {
      acc[order.status] = (acc[order.status] || 0) + 1;
      return acc;
    },
    {} as Record<string, number>
  );

  return (
    <div className="space-y-6">
      {/* Top Bar */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold gradient-text">
            Production Orders
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Manage and track all production orders
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-medium text-slate-600 hover:bg-slate-50 hover:border-slate-300 transition-all shadow-sm">
            <FilterIcon size={16} />
            <span className="hidden sm:inline">Filter</span>
          </button>
          <button className="flex items-center gap-2 px-5 py-2.5 btn-gradient rounded-xl text-sm font-medium shadow-sm">
            <PlusIcon size={16} />
            <span>New Order</span>
          </button>
        </div>
      </div>

      {/* Search */}
      <div className="relative">
        <SearchIcon
          size={18}
          className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
        />
        <input
          type="text"
          placeholder="Search by order number, product, assignee, or line..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full pl-11 pr-4 py-3 bg-white border border-slate-200 rounded-xl text-sm text-slate-700 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 transition-all shadow-sm"
        />
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-hide">
        {filterTabs.map((tab) => {
          const count =
            tab.key === "all"
              ? productionOrders.length
              : statusCounts[tab.key] || 0;
          const isActive = activeFilter === tab.key;

          return (
            <button
              key={tab.key}
              onClick={() => setActiveFilter(tab.key)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-all ${
                isActive
                  ? "btn-gradient text-white shadow-md"
                  : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-50 hover:border-slate-300"
              }`}
            >
              {tab.label}
              <span
                className={`px-2 py-0.5 rounded-full text-xs font-semibold ${
                  isActive
                    ? "bg-white/20 text-white"
                    : "bg-slate-100 text-slate-500"
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Desktop Table */}
      <div className="hidden lg:block bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-100">
                <th className="text-left px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                  Order #
                </th>
                <th className="text-left px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                  Product
                </th>
                <th className="text-left px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                  Quantity
                </th>
                <th className="text-left px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                  Line
                </th>
                <th className="text-left px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                  Priority
                </th>
                <th className="text-left px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="text-left px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                  Dates
                </th>
                <th className="text-center px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {filteredOrders.map((order) => {
                const progress = Math.round(
                  (order.completed / order.quantity) * 100
                );

                return (
                  <tr
                    key={order.id}
                    className="hover:bg-slate-50/50 transition-colors"
                  >
                    {/* Order # */}
                    <td className="px-6 py-4">
                      <span className="text-sm font-semibold text-slate-800">
                        {order.orderNumber}
                      </span>
                    </td>

                    {/* Product */}
                    <td className="px-6 py-4">
                      <div>
                        <p className="text-sm font-medium text-slate-700">
                          {order.product}
                        </p>
                        <p className="text-xs text-slate-400 mt-0.5">
                          {order.assignee}
                        </p>
                      </div>
                    </td>

                    {/* Quantity + Progress */}
                    <td className="px-6 py-4">
                      <div className="space-y-1.5">
                        <span className="text-sm text-slate-700">
                          <span className="font-semibold">
                            {order.completed.toLocaleString()}
                          </span>
                          <span className="text-slate-400">
                            {" "}
                            / {order.quantity.toLocaleString()}{" "}
                            {order.unit}
                          </span>
                        </span>
                        <div className="flex items-center gap-2">
                          <div className="flex-1 h-1.5 bg-slate-100 rounded-full overflow-hidden w-24">
                            <div
                              className={`h-full rounded-full transition-all ${
                                progress === 100
                                  ? "bg-emerald-500"
                                  : progress > 50
                                    ? "bg-blue-500"
                                    : progress > 0
                                      ? "bg-amber-500"
                                      : "bg-slate-200"
                              }`}
                              style={{ width: `${progress}%` }}
                            />
                          </div>
                          <span className="text-xs font-medium text-slate-500 w-8 text-right">
                            {progress}%
                          </span>
                        </div>
                      </div>
                    </td>

                    {/* Line */}
                    <td className="px-6 py-4">
                      <span className="text-sm text-slate-600">
                        {order.line}
                      </span>
                    </td>

                    {/* Priority */}
                    <td className="px-6 py-4">
                      <span
                        className={`inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-semibold capitalize ${getPriorityClasses(order.priority)}`}
                      >
                        {order.priority}
                      </span>
                    </td>

                    {/* Status */}
                    <td className="px-6 py-4">
                      <span
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold ${getStatusClasses(order.status)}`}
                      >
                        {getStatusIcon(order.status)}
                        {statusLabels[order.status]}
                      </span>
                    </td>

                    {/* Dates */}
                    <td className="px-6 py-4">
                      <div className="text-xs text-slate-500 space-y-0.5">
                        <p>
                          <span className="text-slate-400">Start: </span>
                          {formatDate(order.startDate)}
                        </p>
                        <p>
                          <span className="text-slate-400">End: </span>
                          {formatDate(order.endDate)}
                        </p>
                      </div>
                    </td>

                    {/* Actions */}
                    <td className="px-6 py-4 text-center">
                      <button
                        onClick={() => setSelectedOrder(order)}
                        className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-slate-100 text-slate-500 hover:bg-blue-100 hover:text-blue-600 transition-colors"
                        title="View details"
                      >
                        <EyeIcon size={16} />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {filteredOrders.length === 0 && (
          <div className="text-center py-12">
            <p className="text-slate-400 text-sm">
              No orders found matching your criteria.
            </p>
          </div>
        )}
      </div>

      {/* Mobile Cards */}
      <div className="lg:hidden space-y-3">
        {filteredOrders.map((order) => {
          const progress = Math.round(
            (order.completed / order.quantity) * 100
          );

          return (
            <div
              key={order.id}
              className="bg-white rounded-xl shadow-sm border border-slate-100 p-4 space-y-3"
            >
              {/* Card Header */}
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm font-semibold text-slate-800">
                    {order.orderNumber}
                  </p>
                  <p className="text-sm text-slate-600 mt-0.5">
                    {order.product}
                  </p>
                </div>
                <button
                  onClick={() => setSelectedOrder(order)}
                  className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-slate-100 text-slate-500 hover:bg-blue-100 hover:text-blue-600 transition-colors"
                >
                  <EyeIcon size={16} />
                </button>
              </div>

              {/* Badges Row */}
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold ${getStatusClasses(order.status)}`}
                >
                  {getStatusIcon(order.status)}
                  {statusLabels[order.status]}
                </span>
                <span
                  className={`inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-semibold capitalize ${getPriorityClasses(order.priority)}`}
                >
                  {order.priority}
                </span>
              </div>

              {/* Progress */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-500">
                    {order.completed.toLocaleString()} /{" "}
                    {order.quantity.toLocaleString()} {order.unit}
                  </span>
                  <span className="font-semibold text-slate-600">
                    {progress}%
                  </span>
                </div>
                <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all ${
                      progress === 100
                        ? "bg-emerald-500"
                        : progress > 50
                          ? "bg-blue-500"
                          : progress > 0
                            ? "bg-amber-500"
                            : "bg-slate-200"
                    }`}
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>

              {/* Details Row */}
              <div className="flex items-center justify-between text-xs text-slate-500 pt-1 border-t border-slate-50">
                <span>{order.line}</span>
                <span>{order.assignee}</span>
                <span>
                  {formatDate(order.startDate)} - {formatDate(order.endDate)}
                </span>
              </div>
            </div>
          );
        })}

        {filteredOrders.length === 0 && (
          <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-8 text-center">
            <p className="text-slate-400 text-sm">
              No orders found matching your criteria.
            </p>
          </div>
        )}
      </div>

      {/* Summary Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 bg-white rounded-xl shadow-sm border border-slate-100 px-6 py-3">
        <p className="text-sm text-slate-500">
          Showing{" "}
          <span className="font-semibold text-slate-700">
            {filteredOrders.length}
          </span>{" "}
          of{" "}
          <span className="font-semibold text-slate-700">
            {productionOrders.length}
          </span>{" "}
          orders
        </p>
        <div className="flex items-center gap-4 text-xs text-slate-400">
          <span className="flex items-center gap-1.5">
            <CheckCircleIcon size={14} className="text-emerald-500" />
            {statusCounts["completed"] || 0} Completed
          </span>
          <span className="flex items-center gap-1.5">
            <ClockIcon size={14} className="text-blue-500" />
            {statusCounts["in_progress"] || 0} In Progress
          </span>
        </div>
      </div>

      {/* Order Detail Modal */}
      {selectedOrder && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedOrder(null)}
        >
          {/* Backdrop */}
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" />

          {/* Modal Content */}
          <div
            className="relative bg-white rounded-2xl shadow-xl w-full max-w-lg max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
              <div>
                <h2 className="text-lg font-bold text-slate-800">
                  {selectedOrder.orderNumber}
                </h2>
                <p className="text-sm text-slate-500 mt-0.5">Order Details</p>
              </div>
              <button
                onClick={() => setSelectedOrder(null)}
                className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-slate-100 text-slate-500 hover:bg-red-100 hover:text-red-500 transition-colors"
              >
                <CloseIcon size={18} />
              </button>
            </div>

            {/* Modal Body */}
            <div className="px-6 py-5 space-y-5">
              {/* Product Name */}
              <div>
                <h3 className="text-xl font-semibold gradient-text">
                  {selectedOrder.product}
                </h3>
              </div>

              {/* Status & Priority */}
              <div className="flex items-center gap-3">
                <span
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold ${getStatusClasses(selectedOrder.status)}`}
                >
                  {getStatusIcon(selectedOrder.status)}
                  {statusLabels[selectedOrder.status]}
                </span>
                <span
                  className={`inline-flex items-center px-3 py-1.5 rounded-lg text-xs font-semibold capitalize ${getPriorityClasses(selectedOrder.priority)}`}
                >
                  {selectedOrder.priority} priority
                </span>
              </div>

              {/* Progress Section */}
              <div className="bg-slate-50 rounded-xl p-4 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-slate-600">
                    Progress
                  </span>
                  <span className="text-sm font-bold text-slate-800">
                    {Math.round(
                      (selectedOrder.completed / selectedOrder.quantity) * 100
                    )}
                    %
                  </span>
                </div>
                <div className="h-2.5 bg-slate-200 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all ${
                      selectedOrder.completed === selectedOrder.quantity
                        ? "bg-emerald-500"
                        : selectedOrder.completed / selectedOrder.quantity > 0.5
                          ? "bg-blue-500"
                          : selectedOrder.completed > 0
                            ? "bg-amber-500"
                            : "bg-slate-300"
                    }`}
                    style={{
                      width: `${Math.round((selectedOrder.completed / selectedOrder.quantity) * 100)}%`,
                    }}
                  />
                </div>
                <p className="text-xs text-slate-500">
                  {selectedOrder.completed.toLocaleString()} of{" "}
                  {selectedOrder.quantity.toLocaleString()}{" "}
                  {selectedOrder.unit} completed
                </p>
              </div>

              {/* Detail Fields */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs font-medium text-slate-400 uppercase tracking-wider">
                    Production Line
                  </p>
                  <p className="text-sm font-medium text-slate-700 mt-1">
                    {selectedOrder.line}
                  </p>
                </div>
                <div>
                  <p className="text-xs font-medium text-slate-400 uppercase tracking-wider">
                    Assignee
                  </p>
                  <p className="text-sm font-medium text-slate-700 mt-1">
                    {selectedOrder.assignee}
                  </p>
                </div>
                <div>
                  <p className="text-xs font-medium text-slate-400 uppercase tracking-wider">
                    Start Date
                  </p>
                  <p className="text-sm font-medium text-slate-700 mt-1">
                    {formatDateLong(selectedOrder.startDate)}
                  </p>
                </div>
                <div>
                  <p className="text-xs font-medium text-slate-400 uppercase tracking-wider">
                    End Date
                  </p>
                  <p className="text-sm font-medium text-slate-700 mt-1">
                    {formatDateLong(selectedOrder.endDate)}
                  </p>
                </div>
              </div>

              {/* Notes */}
              {selectedOrder.notes && (
                <div>
                  <p className="text-xs font-medium text-slate-400 uppercase tracking-wider mb-1.5">
                    Notes
                  </p>
                  <div className="bg-slate-50 rounded-xl p-3">
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {selectedOrder.notes}
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Modal Footer */}
            <div className="flex items-center justify-end gap-3 px-6 py-4 border-t border-slate-100">
              <button
                onClick={() => setSelectedOrder(null)}
                className="px-4 py-2 text-sm font-medium text-slate-600 bg-slate-100 rounded-xl hover:bg-slate-200 transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
