import React, { useState, useEffect } from 'react';
import { ChevronDown, User } from 'lucide-react';

export function Header() {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [showDropdown, setShowDropdown] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit',
      second: '2-digit',
      hour12: true 
    });
  };

  return (
    <header className="fixed top-0 left-0 right-0 h-16 bg-white shadow-md z-50">
      <div className="h-full flex items-center justify-between px-6">
        {/* Left - Branding */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-[#28a745] rounded-lg flex items-center justify-center">
            <span className="text-white text-xl">M</span>
          </div>
          <div>
            <h1 className="text-lg text-[#212529]">Mercato Centrale Bridgetowne</h1>
            <p className="text-xs text-gray-600">Admin Panel</p>
          </div>
        </div>

        {/* Center - Date and Time */}
        <div className="text-center">
          <p className="text-sm text-[#212529]">{formatDate(currentTime)}</p>
          <p className="text-xs text-gray-600">{formatTime(currentTime)}</p>
        </div>

        {/* Right - Admin Profile */}
        <div className="relative">
          <button
            onClick={() => setShowDropdown(!showDropdown)}
            className="flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-gray-100 transition-colors"
          >
            <div className="w-8 h-8 bg-[#28a745] rounded-full flex items-center justify-center">
              <User className="w-5 h-5 text-white" />
            </div>
            <div className="text-left">
              <p className="text-sm text-[#212529]">Admin User</p>
              <p className="text-xs text-gray-600">Administrator</p>
            </div>
            <ChevronDown className="w-4 h-4 text-gray-600" />
          </button>

          {showDropdown && (
            <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-2">
              <button className="w-full px-4 py-2 text-left text-sm text-[#212529] hover:bg-gray-100">
                Profile Settings
              </button>
              <button className="w-full px-4 py-2 text-left text-sm text-[#212529] hover:bg-gray-100">
                Change Password
              </button>
              <hr className="my-2" />
              <button className="w-full px-4 py-2 text-left text-sm text-red-600 hover:bg-gray-100">
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
