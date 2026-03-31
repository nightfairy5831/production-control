"use client";

import { useState } from "react";
import { inventoryItems } from "@/data/mockData";
import {
  SearchIcon,
  FilterIcon,
  PlusIcon,
  InventoryIcon,
  DefectsIcon,
  ArrowUpIcon,
  ArrowDownIcon,
  DownloadIcon,
} from "@/components/icons/Icons";

type Category = "all" | "raw_material" | "finished_product" | "packaging" | "spare_part";
type SortField =
  | "sku"
  | "name"
  | "category"
  | "currentStock"
  | "minStock"
  | "unit"
  | "location"
  | "supplier"
  | "unitCost"
  | "status";
type SortDirection = "asc" | "desc";

const categoryLabels: Record<string, string> = {
  raw_material: "Raw Material",
  finished_product: "Finished Product",
  packaging: "Packaging",
  spare_part: "Spare Part",
};

const categoryTabs: { key: Category; label: string }[] = [
  { key: "all", label: "All" },
  { key: "raw_material", label: "Raw Materials" },
  { key: "finished_product", label: "Finished Products" },
  { key: "packaging", label: "Packaging" },
  { key: "spare_part", label: "Spare Parts" },
];

function getCategoryBadgeClasses(category: string): string {
  switch (category) {
    case "raw_material":
      return "bg-blue-50 text-blue-700 border border-blue-200";
    case "finished_product":
      return "bg-green-50 text-green-700 border border-green-200";
    case "packaging":
      return "bg-purple-50 text-purple-700 border border-purple-200";
    case "spare_part":
      return "bg-gray-50 text-gray-700 border border-gray-200";
    default:
      return "bg-gray-50 text-gray-700 border border-gray-200";
  }
}

function getStatus(currentStock: number, minStock: number, maxStock: number): string {
  if (currentStock < minStock) return "Low Stock";
  if (currentStock >= maxStock * 0.9) return "Full";
  return "In Stock";
}

function getStatusClasses(status: string): string {
  switch (status) {
    case "Low Stock":
      return "bg-red-50 text-red-700 border border-red-200";
    case "Full":
      return "bg-blue-50 text-blue-700 border border-blue-200";
    case "In Stock":
      return "bg-green-50 text-green-700 border border-green-200";
    default:
      return "bg-gray-50 text-gray-700 border border-gray-200";
  }
}

function getProgressBarColor(currentStock: number, minStock: number, maxStock: number): string {
  if (currentStock < minStock) return "bg-red-500";
  if (currentStock < maxStock * 0.5) return "bg-amber-500";
  return "bg-green-500";
}

function formatCurrency(value: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
}

function formatNumber(value: number): string {
  return new Intl.NumberFormat("en-US").format(value);
}

export default function InventoryPage() {
  const [activeCategory, setActiveCategory] = useState<Category>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortField, setSortField] = useState<SortField>("name");
  const [sortDirection, setSortDirection] = useState<SortDirection>("asc");

  // Filtered items
  const filteredItems = inventoryItems.filter((item) => {
    const matchesCategory = activeCategory === "all" || item.category === activeCategory;
    const matchesSearch =
      searchQuery === "" ||
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.sku.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.supplier.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.location.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // Sorted items
  const sortedItems = [...filteredItems].sort((a, b) => {
    let comparison = 0;
    switch (sortField) {
      case "sku":
        comparison = a.sku.localeCompare(b.sku);
        break;
      case "name":
        comparison = a.name.localeCompare(b.name);
        break;
      case "category":
        comparison = a.category.localeCompare(b.category);
        break;
      case "currentStock":
        comparison = a.currentStock - b.currentStock;
        break;
      case "minStock":
        comparison = a.minStock - b.minStock;
        break;
      case "unit":
        comparison = a.unit.localeCompare(b.unit);
        break;
      case "location":
        comparison = a.location.localeCompare(b.location);
        break;
      case "supplier":
        comparison = a.supplier.localeCompare(b.supplier);
        break;
      case "unitCost":
        comparison = a.unitCost - b.unitCost;
        break;
      case "status": {
        const statusA = getStatus(a.currentStock, a.minStock, a.maxStock);
        const statusB = getStatus(b.currentStock, b.minStock, b.maxStock);
        comparison = statusA.localeCompare(statusB);
        break;
      }
    }
    return sortDirection === "asc" ? comparison : -comparison;
  });

  function handleSort(field: SortField) {
    if (sortField === field) {
      setSortDirection((prev) => (prev === "asc" ? "desc" : "asc"));
    } else {
      setSortField(field);
      setSortDirection("asc");
    }
  }

  // Summary calculations
  const totalItems = inventoryItems.length;
  const lowStockCount = inventoryItems.filter((item) => item.currentStock < item.minStock).length;
  const totalValue = inventoryItems.reduce((sum, item) => sum + item.currentStock * item.unitCost, 0);
  const uniqueCategories = new Set(inventoryItems.map((item) => item.category)).size;

  const SortIndicator = ({ field }: { field: SortField }) => (
    <span className="inline-flex flex-col ml-1">
      {sortField === field ? (
        sortDirection === "asc" ? (
          <ArrowUpIcon size={14} className="text-blue-600" />
        ) : (
          <ArrowDownIcon size={14} className="text-blue-600" />
        )
      ) : (
        <ArrowUpIcon size={14} className="text-gray-300" />
      )}
    </span>
  );

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl md:text-3xl font-bold gradient-text">Inventory Management</h1>
        <p className="text-slate-500 mt-1">Track and manage stock levels across all categories</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Total Items */}
        <div className="bg-white rounded-xl shadow-sm p-5 card-hover">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-500">Total Items</p>
              <p className="text-2xl font-bold text-slate-800 mt-1">{totalItems}</p>
            </div>
            <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center">
              <InventoryIcon size={24} className="text-blue-600" />
            </div>
          </div>
        </div>

        {/* Low Stock Alerts */}
        <div className="bg-white rounded-xl shadow-sm p-5 card-hover border-l-4 border-l-red-500">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-500">Low Stock Alerts</p>
              <p className="text-2xl font-bold text-red-600 mt-1">{lowStockCount}</p>
            </div>
            <div className="w-12 h-12 rounded-xl bg-red-50 flex items-center justify-center">
              <DefectsIcon size={24} className="text-red-600" />
            </div>
          </div>
        </div>

        {/* Total Value */}
        <div className="bg-white rounded-xl shadow-sm p-5 card-hover">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-500">Total Value</p>
              <p className="text-2xl font-bold text-slate-800 mt-1">{formatCurrency(totalValue)}</p>
            </div>
            <div className="w-12 h-12 rounded-xl bg-green-50 flex items-center justify-center">
              <span className="text-green-600 text-lg font-bold">$</span>
            </div>
          </div>
        </div>

        {/* Categories */}
        <div className="bg-white rounded-xl shadow-sm p-5 card-hover">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-500">Categories</p>
              <p className="text-2xl font-bold text-slate-800 mt-1">{uniqueCategories}</p>
            </div>
            <div className="w-12 h-12 rounded-xl bg-purple-50 flex items-center justify-center">
              <FilterIcon size={24} className="text-purple-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Top Bar: Filters, Search, Actions */}
      <div className="bg-white rounded-xl shadow-sm p-4">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          {/* Category Tabs */}
          <div className="flex flex-wrap gap-1 bg-slate-100 rounded-lg p-1">
            {categoryTabs.map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveCategory(tab.key)}
                className={`px-3 py-1.5 rounded-md text-sm font-medium transition-all ${
                  activeCategory === tab.key
                    ? "bg-white text-blue-700 shadow-sm"
                    : "text-slate-500 hover:text-slate-700"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Search + Actions */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            {/* Search */}
            <div className="relative">
              <SearchIcon size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="Search items, SKU, supplier..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full sm:w-64 pl-10 pr-4 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
              />
            </div>

            {/* Action Buttons */}
            <div className="flex items-center gap-2">
              <button className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-slate-600 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition-all">
                <DownloadIcon size={16} />
                Export
              </button>
              <button className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white btn-gradient rounded-lg">
                <PlusIcon size={16} />
                Add Item
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Inventory Table - Desktop */}
      <div className="hidden lg:block bg-white rounded-xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-100">
                {[
                  { field: "sku" as SortField, label: "SKU" },
                  { field: "name" as SortField, label: "Item Name" },
                  { field: "category" as SortField, label: "Category" },
                  { field: "currentStock" as SortField, label: "Stock Level" },
                  { field: "minStock" as SortField, label: "Min / Max" },
                  { field: "unit" as SortField, label: "Unit" },
                  { field: "location" as SortField, label: "Location" },
                  { field: "supplier" as SortField, label: "Supplier" },
                  { field: "unitCost" as SortField, label: "Unit Cost" },
                  { field: "status" as SortField, label: "Status" },
                ].map(({ field, label }) => (
                  <th
                    key={field}
                    onClick={() => handleSort(field)}
                    className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider cursor-pointer hover:text-slate-700 select-none"
                  >
                    <span className="inline-flex items-center">
                      {label}
                      <SortIndicator field={field} />
                    </span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {sortedItems.map((item) => {
                const status = getStatus(item.currentStock, item.minStock, item.maxStock);
                const isLowStock = item.currentStock < item.minStock;
                const stockPercent = Math.min((item.currentStock / item.maxStock) * 100, 100);

                return (
                  <tr
                    key={item.id}
                    className={`hover:bg-slate-50/50 transition-colors ${
                      isLowStock ? "border-l-4 border-l-red-400" : ""
                    }`}
                  >
                    {/* SKU */}
                    <td className="px-4 py-3.5">
                      <span className="text-sm font-mono text-slate-600">{item.sku}</span>
                    </td>

                    {/* Item Name */}
                    <td className="px-4 py-3.5">
                      <span className="text-sm font-medium text-slate-800">{item.name}</span>
                    </td>

                    {/* Category */}
                    <td className="px-4 py-3.5">
                      <span
                        className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-medium ${getCategoryBadgeClasses(
                          item.category
                        )}`}
                      >
                        {categoryLabels[item.category]}
                      </span>
                    </td>

                    {/* Stock Level */}
                    <td className="px-4 py-3.5">
                      <div className="flex items-center gap-3 min-w-[160px]">
                        <div className="flex-1">
                          <div className="w-full bg-slate-100 rounded-full h-2">
                            <div
                              className={`h-2 rounded-full transition-all ${getProgressBarColor(
                                item.currentStock,
                                item.minStock,
                                item.maxStock
                              )}`}
                              style={{ width: `${stockPercent}%` }}
                            />
                          </div>
                        </div>
                        <span className="text-sm text-slate-600 font-medium whitespace-nowrap">
                          {formatNumber(item.currentStock)}
                        </span>
                      </div>
                    </td>

                    {/* Min / Max */}
                    <td className="px-4 py-3.5">
                      <span className="text-sm text-slate-500">
                        {formatNumber(item.minStock)} / {formatNumber(item.maxStock)}
                      </span>
                    </td>

                    {/* Unit */}
                    <td className="px-4 py-3.5">
                      <span className="text-sm text-slate-500">{item.unit}</span>
                    </td>

                    {/* Location */}
                    <td className="px-4 py-3.5">
                      <span className="text-sm text-slate-500">{item.location}</span>
                    </td>

                    {/* Supplier */}
                    <td className="px-4 py-3.5">
                      <span className="text-sm text-slate-600">{item.supplier}</span>
                    </td>

                    {/* Unit Cost */}
                    <td className="px-4 py-3.5">
                      <span className="text-sm font-medium text-slate-700">
                        {formatCurrency(item.unitCost)}
                      </span>
                    </td>

                    {/* Status */}
                    <td className="px-4 py-3.5">
                      <span
                        className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusClasses(
                          status
                        )}`}
                      >
                        {status}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {sortedItems.length === 0 && (
          <div className="text-center py-12">
            <InventoryIcon size={48} className="mx-auto text-slate-300 mb-3" />
            <p className="text-slate-500 font-medium">No items found</p>
            <p className="text-slate-400 text-sm mt-1">Try adjusting your search or filter criteria</p>
          </div>
        )}
      </div>

      {/* Inventory Cards - Mobile */}
      <div className="lg:hidden space-y-3">
        {sortedItems.map((item) => {
          const status = getStatus(item.currentStock, item.minStock, item.maxStock);
          const isLowStock = item.currentStock < item.minStock;
          const stockPercent = Math.min((item.currentStock / item.maxStock) * 100, 100);

          return (
            <div
              key={item.id}
              className={`bg-white rounded-xl shadow-sm p-4 ${
                isLowStock ? "border-l-4 border-l-red-400" : ""
              }`}
            >
              {/* Card Header */}
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h3 className="text-sm font-semibold text-slate-800">{item.name}</h3>
                  <p className="text-xs font-mono text-slate-400 mt-0.5">{item.sku}</p>
                </div>
                <span
                  className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusClasses(
                    status
                  )}`}
                >
                  {status}
                </span>
              </div>

              {/* Category Badge */}
              <div className="mb-3">
                <span
                  className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-medium ${getCategoryBadgeClasses(
                    item.category
                  )}`}
                >
                  {categoryLabels[item.category]}
                </span>
              </div>

              {/* Stock Level Bar */}
              <div className="mb-3">
                <div className="flex items-center justify-between text-xs text-slate-500 mb-1">
                  <span>Stock Level</span>
                  <span className="font-medium text-slate-700">
                    {formatNumber(item.currentStock)} / {formatNumber(item.maxStock)} {item.unit}
                  </span>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-2">
                  <div
                    className={`h-2 rounded-full transition-all ${getProgressBarColor(
                      item.currentStock,
                      item.minStock,
                      item.maxStock
                    )}`}
                    style={{ width: `${stockPercent}%` }}
                  />
                </div>
                <div className="flex items-center justify-between text-xs text-slate-400 mt-1">
                  <span>Min: {formatNumber(item.minStock)}</span>
                  <span>Max: {formatNumber(item.maxStock)}</span>
                </div>
              </div>

              {/* Details Grid */}
              <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-xs pt-3 border-t border-slate-100">
                <div>
                  <span className="text-slate-400">Location</span>
                  <p className="text-slate-600 font-medium">{item.location}</p>
                </div>
                <div>
                  <span className="text-slate-400">Unit Cost</span>
                  <p className="text-slate-700 font-medium">{formatCurrency(item.unitCost)}</p>
                </div>
                <div>
                  <span className="text-slate-400">Supplier</span>
                  <p className="text-slate-600 font-medium">{item.supplier}</p>
                </div>
                <div>
                  <span className="text-slate-400">Last Updated</span>
                  <p className="text-slate-600 font-medium">{item.lastUpdated}</p>
                </div>
              </div>
            </div>
          );
        })}

        {sortedItems.length === 0 && (
          <div className="bg-white rounded-xl shadow-sm text-center py-12">
            <InventoryIcon size={48} className="mx-auto text-slate-300 mb-3" />
            <p className="text-slate-500 font-medium">No items found</p>
            <p className="text-slate-400 text-sm mt-1">Try adjusting your search or filter criteria</p>
          </div>
        )}
      </div>
    </div>
  );
}
