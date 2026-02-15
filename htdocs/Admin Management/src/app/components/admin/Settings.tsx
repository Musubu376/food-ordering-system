import React, { useState } from 'react';
import { Save, RotateCcw } from 'lucide-react';

interface Settings {
  rentPaymentDueDay: number;
  reminderDaysBefore: number;
  overdueDefinitionDays: number;
  reportGenerationDay: number;
  emailNotificationsEnabled: boolean;
  emailAdminAddress: string;
  autoReminderEnabled: boolean;
  autoOverdueAlerts: boolean;
}

export function Settings() {
  const [settings, setSettings] = useState<Settings>({
    rentPaymentDueDay: 10,
    reminderDaysBefore: 5,
    overdueDefinitionDays: 5,
    reportGenerationDay: 1,
    emailNotificationsEnabled: true,
    emailAdminAddress: 'admin@mercatocentrale.it',
    autoReminderEnabled: true,
    autoOverdueAlerts: true,
  });

  const [hasChanged, setHasChanged] = useState(false);
  const [saved, setSaved] = useState(false);

  const handleChange = (field: keyof Settings, value: any) => {
    setSettings((prev) => ({
      ...prev,
      [field]: value,
    }));
    setHasChanged(true);
    setSaved(false);
  };

  const handleSave = () => {
    setSaved(true);
    setHasChanged(false);
    setTimeout(() => setSaved(false), 3000);
  };

  const handleReset = () => {
    setSettings({
      rentPaymentDueDay: 10,
      reminderDaysBefore: 5,
      overdueDefinitionDays: 5,
      reportGenerationDay: 1,
      emailNotificationsEnabled: true,
      emailAdminAddress: 'admin@mercatocentrale.it',
      autoReminderEnabled: true,
      autoOverdueAlerts: true,
    });
    setHasChanged(false);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-800">Settings</h1>
        <p className="text-gray-600 mt-1">Manage system configuration and preferences</p>
      </div>

      {/* Success Message */}
      {saved && (
        <div className="bg-green-50 border border-green-200 rounded-lg p-4">
          <p className="text-green-800 font-semibold">✓ Settings saved successfully</p>
        </div>
      )}

      {/* Rental Settings */}
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-xl font-bold text-gray-800 mb-4">Rental Payment Settings</h2>
        <div className="grid grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Monthly Rent Due Date (day of month)
            </label>
            <input
              type="number"
              min="1"
              max="31"
              value={settings.rentPaymentDueDay}
              onChange={(e) => handleChange('rentPaymentDueDay', parseInt(e.target.value))}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
            />
            <p className="text-xs text-gray-600 mt-2">
              Payments are expected on the {settings.rentPaymentDueDay}th of each month
            </p>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Reminder Days Before Due
            </label>
            <input
              type="number"
              min="0"
              max="30"
              value={settings.reminderDaysBefore}
              onChange={(e) => handleChange('reminderDaysBefore', parseInt(e.target.value))}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
            />
            <p className="text-xs text-gray-600 mt-2">
              Vendors will be reminded {settings.reminderDaysBefore} days before due date
            </p>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Overdue Definition (days)
            </label>
            <input
              type="number"
              min="1"
              max="30"
              value={settings.overdueDefinitionDays}
              onChange={(e) => handleChange('overdueDefinitionDays', parseInt(e.target.value))}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
            />
            <p className="text-xs text-gray-600 mt-2">
              Payment is marked as overdue after {settings.overdueDefinitionDays} days past due date
            </p>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Monthly Report Generation Day
            </label>
            <input
              type="number"
              min="1"
              max="31"
              value={settings.reportGenerationDay}
              onChange={(e) => handleChange('reportGenerationDay', parseInt(e.target.value))}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
            />
            <p className="text-xs text-gray-600 mt-2">
              Monthly reports will be generated on the {settings.reportGenerationDay}st/nd/rd/th of each month
            </p>
          </div>
        </div>
      </div>

      {/* Notification Settings */}
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-xl font-bold text-gray-800 mb-4">Email & Notification Settings</h2>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Admin Email Address
            </label>
            <input
              type="email"
              value={settings.emailAdminAddress}
              onChange={(e) => handleChange('emailAdminAddress', e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
            />
            <p className="text-xs text-gray-600 mt-2">
              Email address where notifications and alerts will be sent
            </p>
          </div>

          <div className="space-y-3">
            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={settings.emailNotificationsEnabled}
                onChange={(e) => handleChange('emailNotificationsEnabled', e.target.checked)}
                className="w-4 h-4 rounded border-gray-300 focus:ring-2 focus:ring-green-500"
              />
              <span className="text-sm font-medium text-gray-700">Enable Email Notifications</span>
            </label>

            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={settings.autoReminderEnabled}
                onChange={(e) => handleChange('autoReminderEnabled', e.target.checked)}
                className="w-4 h-4 rounded border-gray-300 focus:ring-2 focus:ring-green-500"
              />
              <span className="text-sm font-medium text-gray-700">
                Send Automatic Payment Reminders to Vendors
              </span>
            </label>

            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={settings.autoOverdueAlerts}
                onChange={(e) => handleChange('autoOverdueAlerts', e.target.checked)}
                className="w-4 h-4 rounded border-gray-300 focus:ring-2 focus:ring-green-500"
              />
              <span className="text-sm font-medium text-gray-700">
                Alert Admin on Overdue Payments
              </span>
            </label>
          </div>
        </div>
      </div>

      {/* System Information */}
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-xl font-bold text-gray-800 mb-4">System Information</h2>
        <div className="grid grid-cols-2 gap-6">
          <div>
            <p className="text-sm text-gray-600">System Version</p>
            <p className="text-lg font-semibold text-gray-800">1.0.0</p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Last Updated</p>
            <p className="text-lg font-semibold text-gray-800">July 8, 2024</p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Database Status</p>
            <p className="text-lg font-semibold text-green-600">Connected</p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Total Records</p>
            <p className="text-lg font-semibold text-gray-800">1,547</p>
          </div>
        </div>
      </div>

      {/* Dangerous Zone */}
      <div className="bg-red-50 border-2 border-red-200 rounded-lg p-6">
        <h2 className="text-xl font-bold text-red-900 mb-4">Danger Zone</h2>
        <p className="text-sm text-red-700 mb-4">
          These actions cannot be undone. Please proceed with caution.
        </p>
        <div className="flex gap-3">
          <button className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg transition">
            Clear Cache
          </button>
          <button className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition">
            Export All Data
          </button>
          <button className="px-4 py-2 bg-red-700 hover:bg-red-800 text-white rounded-lg transition">
            Reset System
          </button>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex justify-end gap-3">
        <button
          onClick={handleReset}
          disabled={!hasChanged}
          className="flex items-center gap-2 px-6 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <RotateCcw className="w-4 h-4" />
          Reset Changes
        </button>
        <button
          onClick={handleSave}
          disabled={!hasChanged}
          className="flex items-center gap-2 px-6 py-2 bg-green-500 hover:bg-green-600 text-white rounded-lg transition disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <Save className="w-4 h-4" />
          Save Settings
        </button>
      </div>
    </div>
  );
}
