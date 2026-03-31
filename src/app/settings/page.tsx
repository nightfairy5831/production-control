"use client";

import { useState } from "react";
import {
  SaveIcon,
  UserIcon,
  BellIcon,
  ProductionLineIcon,
  SettingsIcon,
} from "@/components/icons/Icons";

type TabKey = "general" | "production" | "notifications" | "users";

interface Tab {
  key: TabKey;
  label: string;
  icon: React.ComponentType<{ className?: string; size?: number }>;
}

const tabs: Tab[] = [
  { key: "general", label: "General", icon: SettingsIcon },
  { key: "production", label: "Production", icon: ProductionLineIcon },
  { key: "notifications", label: "Notifications", icon: BellIcon },
  { key: "users", label: "Users", icon: UserIcon },
];

function Toggle({
  checked,
  onChange,
}: {
  checked: boolean;
  onChange: (val: boolean) => void;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 ${
        checked
          ? "bg-gradient-to-r from-blue-900 to-cyan-600"
          : "bg-gray-200"
      }`}
    >
      <span
        className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform duration-200 shadow ${
          checked ? "translate-x-6" : "translate-x-1"
        }`}
      />
    </button>
  );
}

const mockUsers = [
  {
    name: "Admin",
    email: "admin@procontrol.com",
    role: "Manager",
    status: "Active",
  },
  {
    name: "Carlos Silva",
    email: "carlos@procontrol.com",
    role: "Operator",
    status: "Active",
  },
  {
    name: "Maria Santos",
    email: "maria@procontrol.com",
    role: "Operator",
    status: "Active",
  },
  {
    name: "João Pereira",
    email: "joao@procontrol.com",
    role: "Supervisor",
    status: "Active",
  },
];

const roleBadgeColors: Record<string, string> = {
  Manager: "bg-blue-100 text-blue-800",
  Operator: "bg-green-100 text-green-800",
  Supervisor: "bg-purple-100 text-purple-800",
};

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState<TabKey>("general");

  // General settings
  const [companyName, setCompanyName] = useState("ProControl Industries");
  const [language, setLanguage] = useState("pt");
  const [timezone, setTimezone] = useState("America/Sao_Paulo");
  const [dateFormat, setDateFormat] = useState("DD/MM/YYYY");
  const [currency, setCurrency] = useState("BRL");
  const [darkTheme, setDarkTheme] = useState(false);

  // Production settings
  const [shiftDuration, setShiftDuration] = useState("8");
  const [workingDays, setWorkingDays] = useState({
    Mon: true,
    Tue: true,
    Wed: true,
    Thu: true,
    Fri: true,
    Sat: false,
    Sun: false,
  });
  const [qualityThreshold, setQualityThreshold] = useState("95");
  const [autoAssignOrders, setAutoAssignOrders] = useState(false);
  const [defectRateThreshold, setDefectRateThreshold] = useState("3");
  const [autoAdjustTarget, setAutoAdjustTarget] = useState(false);

  // Notification settings
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [pushNotifications, setPushNotifications] = useState(true);
  const [lowStockAlerts, setLowStockAlerts] = useState(true);
  const [orderCompletionAlerts, setOrderCompletionAlerts] = useState(true);
  const [maintenanceReminders, setMaintenanceReminders] = useState(true);
  const [shiftChangeNotifications, setShiftChangeNotifications] =
    useState(false);
  const [dailyReportEmail, setDailyReportEmail] = useState(true);
  const [alertEmail, setAlertEmail] = useState("admin@procontrol.com");

  const toggleWorkingDay = (day: string) => {
    setWorkingDays((prev) => ({ ...prev, [day]: !prev[day as keyof typeof prev] }));
  };

  const renderGeneralSettings = () => (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold gradient-text mb-1">
          General Settings
        </h2>
        <p className="text-sm text-gray-500">
          Manage your company information and system preferences
        </p>
      </div>

      <div className="bg-white rounded-xl shadow-sm p-6 space-y-5">
        {/* Company Name */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">
            Company Name
          </label>
          <input
            type="text"
            value={companyName}
            onChange={(e) => setCompanyName(e.target.value)}
            className="w-full rounded-lg border border-gray-200 px-4 py-2.5 text-sm focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all"
          />
        </div>

        {/* System Language */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">
            System Language
          </label>
          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            className="w-full rounded-lg border border-gray-200 px-4 py-2.5 text-sm focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all bg-white"
          >
            <option value="pt">Portuguese</option>
            <option value="en">English</option>
            <option value="es">Spanish</option>
          </select>
        </div>

        {/* Timezone */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">
            Timezone
          </label>
          <select
            value={timezone}
            onChange={(e) => setTimezone(e.target.value)}
            className="w-full rounded-lg border border-gray-200 px-4 py-2.5 text-sm focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all bg-white"
          >
            <option value="America/Sao_Paulo">America/Sao_Paulo (BRT)</option>
            <option value="UTC">UTC</option>
            <option value="America/New_York">America/New_York (EST)</option>
            <option value="Europe/London">Europe/London (GMT)</option>
            <option value="Europe/Berlin">Europe/Berlin (CET)</option>
            <option value="Asia/Tokyo">Asia/Tokyo (JST)</option>
          </select>
        </div>

        {/* Date Format */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">
            Date Format
          </label>
          <select
            value={dateFormat}
            onChange={(e) => setDateFormat(e.target.value)}
            className="w-full rounded-lg border border-gray-200 px-4 py-2.5 text-sm focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all bg-white"
          >
            <option value="DD/MM/YYYY">DD/MM/YYYY</option>
            <option value="MM/DD/YYYY">MM/DD/YYYY</option>
            <option value="YYYY-MM-DD">YYYY-MM-DD</option>
          </select>
        </div>

        {/* Currency */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">
            Currency
          </label>
          <select
            value={currency}
            onChange={(e) => setCurrency(e.target.value)}
            className="w-full rounded-lg border border-gray-200 px-4 py-2.5 text-sm focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all bg-white"
          >
            <option value="BRL">BRL - Brazilian Real</option>
            <option value="USD">USD - US Dollar</option>
            <option value="EUR">EUR - Euro</option>
          </select>
        </div>

        {/* Theme Toggle */}
        <div className="flex items-center justify-between">
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Dark Theme
            </label>
            <p className="text-xs text-gray-500 mt-0.5">
              Switch between light and dark appearance
            </p>
          </div>
          <Toggle checked={darkTheme} onChange={setDarkTheme} />
        </div>
      </div>

      <div className="flex justify-end">
        <button className="flex items-center gap-2 px-6 py-2.5 text-sm font-medium text-white btn-gradient rounded-lg">
          <SaveIcon size={16} />
          Save Changes
        </button>
      </div>
    </div>
  );

  const renderProductionSettings = () => (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold gradient-text mb-1">
          Production Settings
        </h2>
        <p className="text-sm text-gray-500">
          Configure production parameters and thresholds
        </p>
      </div>

      <div className="bg-white rounded-xl shadow-sm p-6 space-y-5">
        {/* Default Shift Duration */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">
            Default Shift Duration (hours)
          </label>
          <input
            type="number"
            min="1"
            max="24"
            value={shiftDuration}
            onChange={(e) => setShiftDuration(e.target.value)}
            className="w-full rounded-lg border border-gray-200 px-4 py-2.5 text-sm focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all"
          />
        </div>

        {/* Working Days */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Working Days
          </label>
          <div className="flex flex-wrap gap-2">
            {Object.entries(workingDays).map(([day, active]) => (
              <button
                key={day}
                type="button"
                onClick={() => toggleWorkingDay(day)}
                className={`px-4 py-2 text-sm font-medium rounded-lg border transition-all ${
                  active
                    ? "bg-gradient-to-r from-blue-900 to-cyan-600 text-white border-transparent"
                    : "bg-white text-gray-600 border-gray-200 hover:bg-gray-50"
                }`}
              >
                {day}
              </button>
            ))}
          </div>
        </div>

        {/* Quality Threshold */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">
            Quality Threshold (%)
          </label>
          <input
            type="number"
            min="0"
            max="100"
            value={qualityThreshold}
            onChange={(e) => setQualityThreshold(e.target.value)}
            className="w-full rounded-lg border border-gray-200 px-4 py-2.5 text-sm focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all"
          />
        </div>

        {/* Auto-assign Orders */}
        <div className="flex items-center justify-between">
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Auto-assign Orders
            </label>
            <p className="text-xs text-gray-500 mt-0.5">
              Automatically assign new orders to available production lines
            </p>
          </div>
          <Toggle checked={autoAssignOrders} onChange={setAutoAssignOrders} />
        </div>

        {/* Defect Rate Alert Threshold */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">
            Defect Rate Alert Threshold (%)
          </label>
          <input
            type="number"
            min="0"
            max="100"
            value={defectRateThreshold}
            onChange={(e) => setDefectRateThreshold(e.target.value)}
            className="w-full rounded-lg border border-gray-200 px-4 py-2.5 text-sm focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all"
          />
        </div>

        {/* Production Target Auto-adjustment */}
        <div className="flex items-center justify-between">
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Production Target Auto-adjustment
            </label>
            <p className="text-xs text-gray-500 mt-0.5">
              Automatically adjust targets based on historical performance
            </p>
          </div>
          <Toggle checked={autoAdjustTarget} onChange={setAutoAdjustTarget} />
        </div>
      </div>

      <div className="flex justify-end">
        <button className="flex items-center gap-2 px-6 py-2.5 text-sm font-medium text-white btn-gradient rounded-lg">
          <SaveIcon size={16} />
          Save Changes
        </button>
      </div>
    </div>
  );

  const renderNotificationsSettings = () => (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold gradient-text mb-1">
          Notifications Settings
        </h2>
        <p className="text-sm text-gray-500">
          Configure how and when you receive notifications
        </p>
      </div>

      <div className="bg-white rounded-xl shadow-sm p-6 space-y-5">
        {/* Email Notifications */}
        <div className="flex items-center justify-between">
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Email Notifications
            </label>
            <p className="text-xs text-gray-500 mt-0.5">
              Receive notifications via email
            </p>
          </div>
          <Toggle
            checked={emailNotifications}
            onChange={setEmailNotifications}
          />
        </div>

        {/* Push Notifications */}
        <div className="flex items-center justify-between">
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Push Notifications
            </label>
            <p className="text-xs text-gray-500 mt-0.5">
              Receive browser push notifications
            </p>
          </div>
          <Toggle
            checked={pushNotifications}
            onChange={setPushNotifications}
          />
        </div>

        <hr className="border-gray-100" />

        {/* Low Stock Alerts */}
        <div className="flex items-center justify-between">
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Low Stock Alerts
            </label>
            <p className="text-xs text-gray-500 mt-0.5">
              Get notified when inventory reaches minimum levels
            </p>
          </div>
          <Toggle checked={lowStockAlerts} onChange={setLowStockAlerts} />
        </div>

        {/* Order Completion Alerts */}
        <div className="flex items-center justify-between">
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Order Completion Alerts
            </label>
            <p className="text-xs text-gray-500 mt-0.5">
              Get notified when production orders are completed
            </p>
          </div>
          <Toggle
            checked={orderCompletionAlerts}
            onChange={setOrderCompletionAlerts}
          />
        </div>

        {/* Maintenance Reminders */}
        <div className="flex items-center justify-between">
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Maintenance Reminders
            </label>
            <p className="text-xs text-gray-500 mt-0.5">
              Receive reminders for scheduled equipment maintenance
            </p>
          </div>
          <Toggle
            checked={maintenanceReminders}
            onChange={setMaintenanceReminders}
          />
        </div>

        {/* Shift Change Notifications */}
        <div className="flex items-center justify-between">
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Shift Change Notifications
            </label>
            <p className="text-xs text-gray-500 mt-0.5">
              Get notified before shift transitions
            </p>
          </div>
          <Toggle
            checked={shiftChangeNotifications}
            onChange={setShiftChangeNotifications}
          />
        </div>

        {/* Daily Report Email */}
        <div className="flex items-center justify-between">
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Daily Report Email
            </label>
            <p className="text-xs text-gray-500 mt-0.5">
              Receive a daily summary of production metrics
            </p>
          </div>
          <Toggle checked={dailyReportEmail} onChange={setDailyReportEmail} />
        </div>

        <hr className="border-gray-100" />

        {/* Alert Email */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">
            Alert Email Address
          </label>
          <input
            type="email"
            value={alertEmail}
            onChange={(e) => setAlertEmail(e.target.value)}
            className="w-full rounded-lg border border-gray-200 px-4 py-2.5 text-sm focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all"
          />
        </div>
      </div>

      <div className="flex justify-end">
        <button className="flex items-center gap-2 px-6 py-2.5 text-sm font-medium text-white btn-gradient rounded-lg">
          <SaveIcon size={16} />
          Save Changes
        </button>
      </div>
    </div>
  );

  const renderUsersSettings = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold gradient-text mb-1">
            Users Management
          </h2>
          <p className="text-sm text-gray-500">
            Manage user accounts and permissions
          </p>
        </div>
        <button className="flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white btn-gradient rounded-lg">
          <UserIcon size={16} />
          Add User
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        {/* Table header */}
        <div className="hidden sm:grid sm:grid-cols-4 gap-4 px-6 py-3 bg-gray-50 border-b border-gray-100">
          <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
            User
          </span>
          <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
            Email
          </span>
          <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
            Role
          </span>
          <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
            Status
          </span>
        </div>

        {/* Table rows */}
        {mockUsers.map((user, index) => (
          <div
            key={index}
            className={`grid grid-cols-1 sm:grid-cols-4 gap-2 sm:gap-4 px-6 py-4 items-center hover:bg-gray-50 transition-colors ${
              index < mockUsers.length - 1
                ? "border-b border-gray-100"
                : ""
            }`}
          >
            {/* User name */}
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-900 to-cyan-600 flex items-center justify-center flex-shrink-0">
                <span className="text-white text-sm font-semibold">
                  {user.name.charAt(0)}
                </span>
              </div>
              <span className="text-sm font-medium text-gray-900">
                {user.name}
              </span>
            </div>

            {/* Email */}
            <div>
              <span className="sm:hidden text-xs text-gray-500 font-medium">
                Email:{" "}
              </span>
              <span className="text-sm text-gray-600">{user.email}</span>
            </div>

            {/* Role badge */}
            <div>
              <span className="sm:hidden text-xs text-gray-500 font-medium">
                Role:{" "}
              </span>
              <span
                className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                  roleBadgeColors[user.role] || "bg-gray-100 text-gray-800"
                }`}
              >
                {user.role}
              </span>
            </div>

            {/* Status badge */}
            <div>
              <span className="sm:hidden text-xs text-gray-500 font-medium">
                Status:{" "}
              </span>
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-100 text-emerald-800">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mr-1.5" />
                {user.status}
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="flex justify-end">
        <button className="flex items-center gap-2 px-6 py-2.5 text-sm font-medium text-white btn-gradient rounded-lg">
          <SaveIcon size={16} />
          Save Changes
        </button>
      </div>
    </div>
  );

  const renderContent = () => {
    switch (activeTab) {
      case "general":
        return renderGeneralSettings();
      case "production":
        return renderProductionSettings();
      case "notifications":
        return renderNotificationsSettings();
      case "users":
        return renderUsersSettings();
      default:
        return renderGeneralSettings();
    }
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold gradient-text">Settings</h1>
        <p className="text-sm text-gray-500 mt-1">
          Manage your system preferences and configurations
        </p>
      </div>

      {/* Layout: sidebar tabs (desktop) / top tabs (mobile) */}
      <div className="flex flex-col lg:flex-row gap-6">
        {/* Tab Navigation */}
        <div className="lg:w-64 flex-shrink-0">
          {/* Mobile: horizontal scroll tabs */}
          <div className="flex lg:flex-col gap-1 overflow-x-auto lg:overflow-x-visible bg-white rounded-xl shadow-sm p-2">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.key;
              return (
                <button
                  key={tab.key}
                  onClick={() => setActiveTab(tab.key)}
                  className={`flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-lg whitespace-nowrap transition-all ${
                    isActive
                      ? "bg-gradient-to-r from-blue-900 to-cyan-600 text-white shadow-md"
                      : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                  }`}
                >
                  <Icon size={18} className={isActive ? "text-white" : "text-gray-400"} />
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Tab Content */}
        <div className="flex-1 min-w-0">{renderContent()}</div>
      </div>
    </div>
  );
}
