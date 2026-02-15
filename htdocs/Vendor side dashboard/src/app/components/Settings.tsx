import { Settings as SettingsIcon, Bell, Mail } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner';
import { vendors } from '../data/vendorMenus';

interface SettingsProps {
  vendorId: string;
  vendorName: string;
}

export function Settings({ vendorId, vendorName }: SettingsProps) {
  const [soundEnabled, setSoundEnabled] = useState(true);

  // Find vendor data by vendorId
  const vendor = vendors.find(v => v.id === vendorId);

  const handleSave = () => {
    toast.success('Settings saved successfully');
  };

  return (
    <div className="space-y-6">
      <h2 className="text-gray-900">Settings</h2>

      {/* Vendor Information */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-gray-900 mb-4">Store Information</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Vendor Name</label>
            <input
              type="text"
              defaultValue={vendor?.name || vendorName}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#22c55e] focus:border-transparent outline-none"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
            <input
              type="text"
              defaultValue={vendor?.category || 'Food & Beverage'}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#22c55e] focus:border-transparent outline-none"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Stall Number</label>
            <input
              type="text"
              defaultValue={vendor?.stallNumber || 'A-01'}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#22c55e] focus:border-transparent outline-none"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Contact Number</label>
            <input
              type="text"
              defaultValue="+63 917 123 4567"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#22c55e] focus:border-transparent outline-none"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
            <input
              type="email"
              defaultValue={`${vendor?.name.toLowerCase().replace(/\s+/g, '') || vendorName.toLowerCase().replace(/\s+/g, '')}@mercato.ph`}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#22c55e] focus:border-transparent outline-none"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
            <div className="flex items-center gap-2 px-4 py-2 bg-green-50 border border-green-200 rounded-lg">
              <span className="text-sm font-medium text-green-800">✅ Active</span>
            </div>
          </div>
        </div>
      </div>

      {/* Operating Hours */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-gray-900 mb-4">Operating Hours</h3>
        <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-900">Fixed Operating Hours</p>
              <p className="text-sm text-gray-600 mt-1">3:00 PM - 12:00 AM (Daily)</p>
            </div>
            <div className="px-4 py-2 bg-gray-200 text-gray-600 rounded-lg">
              <span className="text-sm">🔒 Locked by Food Hall</span>
            </div>
          </div>
        </div>
        <p className="text-xs text-gray-500 mt-3">
          Operating hours are set by Mercato Centrale Bridgetowne management and cannot be changed.
        </p>
      </div>

      {/* Preparation Time */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-gray-900 mb-4">Order Settings</h3>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Average Preparation Time (minutes)
            </label>
            <input
              type="number"
              defaultValue="12"
              min="1"
              max="60"
              className="w-full md:w-48 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#22c55e] focus:border-transparent outline-none"
            />
            <p className="text-xs text-gray-500 mt-1">
              This helps customers estimate when their order will be ready
            </p>
          </div>

          <div>
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                defaultChecked
                className="w-4 h-4 text-[#22c55e] border-gray-300 rounded focus:ring-[#22c55e]"
              />
              <span className="text-sm text-gray-700">Accept new orders</span>
            </label>
            <p className="text-xs text-gray-500 ml-6">
              Uncheck to temporarily stop accepting orders while keeping your store open
            </p>
          </div>
        </div>
      </div>

      {/* Notification Settings */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <div className="flex items-center gap-2 mb-4">
          <Bell className="w-5 h-5 text-gray-700" />
          <h3 className="text-gray-900">Notification Settings</h3>
        </div>
        <div className="space-y-4">
          <div className="flex items-center justify-between py-3">
            <div>
              <p className="text-sm font-medium text-gray-900">Sound Alerts</p>
              <p className="text-xs text-gray-500">Play sound when new orders arrive</p>
            </div>
            <button
              onClick={() => setSoundEnabled(!soundEnabled)}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                soundEnabled ? 'bg-[#22c55e]' : 'bg-gray-300'
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  soundEnabled ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>
        </div>
      </div>

      {/* Save Button */}
      <div className="flex justify-end">
        <button
          onClick={handleSave}
          className="px-6 py-2 bg-[#22c55e] text-white rounded-lg hover:bg-[#16a34a] transition-colors"
        >
          Save Changes
        </button>
      </div>
    </div>
  );
}