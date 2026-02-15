import { useState } from 'react';
import { Store } from 'lucide-react';
import { toast } from 'sonner';
import { vendors } from '../data/vendorMenus';

interface LoginProps {
  onLogin: (vendorId: string, vendorName: string) => void;
}

export function Login({ onLogin }: LoginProps) {
  const [selectedVendor, setSelectedVendor] = useState<string>('');
  const [pin, setPin] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!selectedVendor) {
      toast.error('Please select a vendor stall');
      return;
    }
    
    if (!pin) {
      toast.error('Please enter your PIN');
      return;
    }

    // In a real app, this would validate against a backend
    // For demo purposes, accept any 4-digit PIN
    if (pin.length === 4 && /^\d+$/.test(pin)) {
      const vendor = vendors.find(v => v.id === selectedVendor);
      if (vendor) {
        toast.success(`Welcome back, ${vendor.name}!`);
        onLogin(vendor.id, vendor.name);
      }
    } else {
      toast.error('Invalid PIN. Please enter a 4-digit PIN');
    }
  };

  return (
    <div className="min-h-screen bg-[#f0fdf4] flex items-center justify-center px-4">
      <div className="max-w-md w-full">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-[#22c55e] rounded-full mb-4">
            <Store className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-gray-900 mb-2">Mercato Centrale Bridgetowne</h1>
          <p className="text-gray-600">Vendor Dashboard Login</p>
        </div>

        {/* Login Form */}
        <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-8">
          <form onSubmit={handleLogin} className="space-y-6">
            {/* Vendor Selection */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Select Your Vendor Stall
              </label>
              <select
                value={selectedVendor}
                onChange={(e) => setSelectedVendor(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#22c55e] focus:border-transparent outline-none"
                required
              >
                <option value="">Choose a stall...</option>
                {vendors.map((vendor) => (
                  <option key={vendor.id} value={vendor.id}>
                    {vendor.stallNumber} - {vendor.name} ({vendor.category})
                  </option>
                ))}
              </select>
            </div>

            {/* PIN Input */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                PIN Code
              </label>
              <input
                type="password"
                value={pin}
                onChange={(e) => setPin(e.target.value.replace(/\D/g, '').slice(0, 4))}
                placeholder="Enter 4-digit PIN"
                maxLength={4}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#22c55e] focus:border-transparent outline-none"
                required
              />
              <p className="text-xs text-gray-500 mt-2">
                Demo: Enter any 4-digit number
              </p>
            </div>

            {/* Login Button */}
            <button
              type="submit"
              className="w-full px-6 py-3 bg-[#22c55e] text-white rounded-lg hover:bg-[#16a34a] transition-colors font-medium"
            >
              Login to Dashboard
            </button>
          </form>

          {/* Info */}
          <div className="mt-6 pt-6 border-t border-gray-200">
            <p className="text-xs text-gray-500 text-center">
              Operating Hours: 3:00 PM - 12:00 AM Daily
            </p>
          </div>
        </div>

        {/* Footer */}
        <p className="text-center text-sm text-gray-500 mt-6">
          Need help? Contact the management office
        </p>
      </div>
    </div>
  );
}