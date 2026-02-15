import { useState } from 'react';
import { Vendor } from '../types/queue';
import { Store } from 'lucide-react';

interface LoginScreenProps {
  vendors: Vendor[];
  onLogin: (vendorId: string) => void;
}

export function LoginScreen({ vendors, onLogin }: LoginScreenProps) {
  const [selectedVendor, setSelectedVendor] = useState<string>('');
  const [pinCode, setPinCode] = useState<string>('');

  const handleLogin = () => {
    if (selectedVendor && pinCode.length === 4) {
      onLogin(selectedVendor);
    }
  };

  const handlePinChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, '').slice(0, 4);
    setPinCode(value);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && selectedVendor && pinCode.length === 4) {
      handleLogin();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#e8f5e9] via-[#f1f8f4] to-[#e8f5e9] flex items-center justify-center p-8">
      <div className="max-w-md w-full">
        {/* Logo Icon */}
        <div className="flex justify-center mb-6">
          <div className="w-20 h-20 rounded-full bg-[#22c55e] flex items-center justify-center shadow-lg">
            <Store className="text-white" size={40} strokeWidth={2} />
          </div>
        </div>

        {/* Title */}
        <h1 className="text-center text-gray-900 mb-2" style={{ fontSize: '28px', fontWeight: '700' }}>
          Mercato Centrale Bridgetowne
        </h1>
        <p className="text-center text-gray-600 mb-8" style={{ fontSize: '16px' }}>
          Vendor Dashboard Login
        </p>

        {/* Login Card */}
        <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
          {/* Vendor Selection */}
          <div className="mb-6">
            <label className="block text-gray-700 mb-2" style={{ fontSize: '14px', fontWeight: '600' }}>
              Select Your Vendor Stall
            </label>
            <select
              value={selectedVendor}
              onChange={(e) => setSelectedVendor(e.target.value)}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-[#22c55e] focus:outline-none transition-colors text-gray-700"
              style={{ fontSize: '15px' }}
            >
              <option value="">Choose a stall...</option>
              {vendors.map((vendor) => (
                <option key={vendor.id} value={vendor.id}>
                  {vendor.icon} {vendor.name}
                </option>
              ))}
            </select>
          </div>

          {/* PIN Code */}
          <div className="mb-6">
            <label className="block text-gray-700 mb-2" style={{ fontSize: '14px', fontWeight: '600' }}>
              PIN Code
            </label>
            <input
              type="password"
              inputMode="numeric"
              placeholder="Enter 4-digit PIN"
              value={pinCode}
              onChange={handlePinChange}
              onKeyPress={handleKeyPress}
              maxLength={4}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-[#22c55e] focus:outline-none transition-colors text-gray-700"
              style={{ fontSize: '15px' }}
            />
            <p className="text-gray-500 mt-2" style={{ fontSize: '12px' }}>
              Demo: Enter any 4-digit number
            </p>
          </div>

          {/* Login Button */}
          <button
            onClick={handleLogin}
            disabled={!selectedVendor || pinCode.length !== 4}
            className={`w-full py-4 rounded-lg text-white transition-all ${
              selectedVendor && pinCode.length === 4
                ? 'bg-[#22c55e] hover:bg-[#16a34a] shadow-md hover:shadow-lg'
                : 'bg-gray-300 cursor-not-allowed'
            }`}
            style={{ fontSize: '16px', fontWeight: '700' }}
          >
            Login to Dashboard
          </button>
        </div>

        {/* Footer Info */}
        <p className="text-center text-gray-600 mt-6" style={{ fontSize: '13px' }}>
          Operating Hours: 3:00 PM - 12:00 AM Daily
        </p>
        <p className="text-center text-gray-500 mt-4" style={{ fontSize: '12px' }}>
          Need help? Contact the management office
        </p>
      </div>
    </div>
  );
}