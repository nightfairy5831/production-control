"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { BellIcon, SearchIcon, UserIcon, ChevronDownIcon } from "../icons/Icons";

const pageTitles: Record<string, string> = {
  "/": "Dashboard",
  "/orders": "Production Orders",
  "/lines": "Production Lines",
  "/inventory": "Inventory Management",
  "/reports": "Reports & Analytics",
  "/settings": "Settings",
};

export default function Header() {
  const pathname = usePathname();
  const [showNotifications, setShowNotifications] = useState(false);

  const title = pageTitles[pathname] || "Dashboard";
  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <header className="bg-white border-b border-gray-100 px-6 py-4">
      <div className="flex items-center justify-between">
        {/* Left - Page title */}
        <div className="pl-8 lg:pl-0">
          <h1 className="text-xl md:text-2xl font-bold text-gray-900">{title}</h1>
          <p className="text-sm text-gray-500 mt-0.5">{today}</p>
        </div>

        {/* Right - Search, Notifications, Profile */}
        <div className="flex items-center gap-3">
          {/* Search */}
          <div className="hidden md:flex items-center gap-2 bg-gray-50 rounded-xl px-4 py-2.5 w-64">
            <SearchIcon size={16} className="text-gray-400" />
            <input
              type="text"
              placeholder="Search..."
              className="bg-transparent text-sm outline-none w-full text-gray-700 placeholder-gray-400"
            />
          </div>

          {/* Notifications */}
          <div className="relative">
            <button
              onClick={() => setShowNotifications(!showNotifications)}
              className="relative p-2.5 rounded-xl hover:bg-gray-50 transition-colors"
              aria-label="Notifications"
            >
              <BellIcon size={20} className="text-gray-600" />
              <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white" />
            </button>

            {showNotifications && (
              <div className="absolute right-0 top-full mt-2 w-80 bg-white rounded-xl shadow-lg border border-gray-100 py-2 z-50">
                <div className="px-4 py-2 border-b border-gray-100">
                  <p className="text-sm font-semibold text-gray-900">Notifications</p>
                </div>
                <div className="max-h-64 overflow-y-auto">
                  <div className="px-4 py-3 hover:bg-gray-50 cursor-pointer">
                    <p className="text-sm font-medium text-gray-800">Low Stock Alert</p>
                    <p className="text-xs text-gray-500 mt-0.5">Plastic Pellets below minimum threshold</p>
                    <p className="text-xs text-gray-400 mt-1">15 min ago</p>
                  </div>
                  <div className="px-4 py-3 hover:bg-gray-50 cursor-pointer">
                    <p className="text-sm font-medium text-gray-800">Order Completed</p>
                    <p className="text-xs text-gray-500 mt-0.5">ORD-2026-0143 finished production</p>
                    <p className="text-xs text-gray-400 mt-1">1 hour ago</p>
                  </div>
                  <div className="px-4 py-3 hover:bg-gray-50 cursor-pointer">
                    <p className="text-sm font-medium text-gray-800">Maintenance Started</p>
                    <p className="text-xs text-gray-500 mt-0.5">Line D scheduled maintenance in progress</p>
                    <p className="text-xs text-gray-400 mt-1">2 hours ago</p>
                  </div>
                </div>
                <div className="px-4 py-2 border-t border-gray-100">
                  <button className="text-xs font-medium text-primary-600 hover:text-primary-700">
                    View all notifications
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Profile */}
          <div className="flex items-center gap-2 pl-3 border-l border-gray-200">
            <div className="w-9 h-9 rounded-xl bg-gradient-primary flex items-center justify-center">
              <UserIcon size={16} className="text-white" />
            </div>
            <div className="hidden md:block">
              <p className="text-sm font-semibold text-gray-800">Admin</p>
              <p className="text-xs text-gray-400">Manager</p>
            </div>
            <ChevronDownIcon size={16} className="text-gray-400 hidden md:block" />
          </div>
        </div>
      </div>
    </header>
  );
}
