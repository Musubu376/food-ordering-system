import { useState, useEffect } from 'react';
import { Bell, LogOut } from 'lucide-react';

interface HeaderProps {
  vendorName: string;
  isOpen: boolean;
  onToggleStore: (open: boolean) => void;
  notificationCount: number;
  onNotificationClick: () => void;
  onLogout: () => void;
}

export function Header({ vendorName, isOpen, onToggleStore, notificationCount, onNotificationClick, onLogout }: HeaderProps) {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-PH', {
      timeZone: 'Asia/Manila',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: true
    });
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-PH', {
      timeZone: 'Asia/Manila',
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <header className="bg-white border-b border-gray-200 px-6 py-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-gray-900">{vendorName}</h1>
          <div className="flex items-center gap-4 mt-1">
            <p className="text-sm text-gray-600">{formatDate(currentTime)}</p>
            <p className="text-sm text-gray-600">{formatTime(currentTime)}</p>
            <p className="text-sm text-gray-500">Operating: 3:00 PM - 12:00 AM</p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-600">Store Status:</span>
            <button
              onClick={() => onToggleStore(!isOpen)}
              className={`px-4 py-2 rounded-lg transition-colors ${
                isOpen 
                  ? 'bg-[#22c55e] text-white hover:bg-[#16a34a]' 
                  : 'bg-gray-300 text-gray-700 hover:bg-gray-400'
              }`}
            >
              {isOpen ? '✅ Open' : '❌ Closed'}
            </button>
          </div>

          <button
            onClick={onNotificationClick}
            className="relative p-2 rounded-lg hover:bg-gray-100 transition-colors"
          >
            <Bell className="w-6 h-6 text-gray-700" />
            {notificationCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                {notificationCount}
              </span>
            )}
          </button>

          <button className="flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-gray-100 transition-colors" onClick={onLogout}>
            <LogOut className="w-5 h-5 text-gray-700" />
            <span className="text-gray-700">Logout</span>
          </button>
        </div>
      </div>
    </header>
  );
}