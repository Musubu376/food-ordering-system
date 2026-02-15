import React, { useState, useEffect } from 'react';

export function LiveIndicator() {
  const [isUpdating, setIsUpdating] = useState(false);

  useEffect(() => {
    // Flash the indicator every 5 seconds when data refreshes
    const interval = setInterval(() => {
      setIsUpdating(true);
      setTimeout(() => setIsUpdating(false), 500);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex items-center gap-2">
      <div 
        className={`w-3 h-3 rounded-full transition-all duration-300 ${
          isUpdating ? 'bg-red-500 scale-125' : 'bg-[#22c55e]'
        }`}
        style={{ animation: isUpdating ? 'ping 0.5s cubic-bezier(0, 0, 0.2, 1)' : 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite' }}
      />
      <span style={{ fontSize: '18px', fontWeight: '600' }} className={isUpdating ? 'text-red-600' : ''}>
        {isUpdating ? 'Updating...' : 'LIVE'}
      </span>
    </div>
  );
}
