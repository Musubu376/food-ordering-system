import { Vendor } from '../types/queue';
import { LogOut } from 'lucide-react';

interface DisplayHeaderProps {
  currentTime: Date;
  selectedVendor: string | null;
  vendorCounts: Record<string, number>;
  vendors: Vendor[];
  totalOrders: number;
  onVendorSelect: (vendorId: string | null) => void;
  onLogout?: () => void;
  loggedInVendor?: string;
}

export function DisplayHeader({ 
  currentTime, 
  selectedVendor, 
  vendorCounts, 
  vendors,
  totalOrders,
  onVendorSelect,
  onLogout,
  loggedInVendor
}: DisplayHeaderProps) {
  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit',
      second: '2-digit',
      hour12: true 
    });
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', { 
      weekday: 'long',
      month: 'long',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const currentVendor = vendors.find(v => v.id === loggedInVendor);

  return (
    <div className="bg-white border-2 border-[#22c55e] shadow-xl rounded-lg overflow-hidden">
      {/* Top Section - Green Gradient */}
      <div className="bg-gradient-to-r from-[#22c55e] to-[#22c55e]/80 px-8 py-6 flex items-center justify-between">
        <div>
          <div className="flex items-center gap-3 mb-2">
            {currentVendor?.icon && (
              <span style={{ fontSize: '36px' }}>{currentVendor.icon}</span>
            )}
            <h1 className="text-white" style={{ fontSize: '36px', fontWeight: '800' }}>
              {currentVendor ? currentVendor.name : 'Order Status Display'}
            </h1>
          </div>
          <p className="text-green-50 mt-1" style={{ fontSize: '20px' }}>
            {currentVendor?.description || 'Real-time order tracking • Watch for your queue number'}
          </p>
        </div>
        
        <div className="text-right">
          <p className="text-green-100" style={{ fontSize: '16px', fontWeight: '600' }}>
            Current Time
          </p>
          <div className="text-white font-mono mt-1" style={{ fontSize: '32px', fontWeight: '700' }}>
            {formatTime(currentTime)}
          </div>
          <p className="text-green-50" style={{ fontSize: '16px' }}>
            {formatDate(currentTime)}
          </p>
        </div>
      </div>

      {/* Bottom Section - Stall Info & Logout */}
      <div className="bg-green-50 px-8 py-4">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-4">
            <div className="bg-white px-6 py-3 rounded-lg shadow-sm">
              <p className="text-gray-600" style={{ fontSize: '14px', fontWeight: '600' }}>
                Active Orders
              </p>
              <p className="text-[#22c55e] mt-1" style={{ fontSize: '24px', fontWeight: '700' }}>
                {vendorCounts[loggedInVendor || ''] || 0}
              </p>
            </div>
            <div>
              <p className="text-gray-700" style={{ fontSize: '14px', fontWeight: '600' }}>
                Logged in as:
              </p>
              <p className="text-gray-900" style={{ fontSize: '16px', fontWeight: '700' }}>
                {currentVendor?.name || 'Unknown Vendor'}
              </p>
            </div>
          </div>
          
          {/* Logout Button */}
          {onLogout && (
            <button
              onClick={onLogout}
              className="px-6 py-3 rounded-lg bg-red-500 text-white shadow-md transition-all hover:bg-red-600 flex items-center gap-2"
              style={{ fontSize: '16px', fontWeight: '600' }}
            >
              <LogOut size={20} />
              Logout
            </button>
          )}
        </div>
      </div>
    </div>
  );
}