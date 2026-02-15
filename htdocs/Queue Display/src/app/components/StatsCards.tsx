import { Bell, Package, CircleCheck, TrendingUp } from 'lucide-react';
import { QueueStats } from '../types/queue';

interface StatsCardsProps {
  stats: QueueStats;
}

export function StatsCards({ stats }: StatsCardsProps) {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
      {/* Ready Card */}
      <div className="bg-gradient-to-br from-[#22c55e] to-[#22c55e]/80 rounded-lg shadow-lg p-6 text-white border-0">
        <div className="flex items-center gap-3 mb-2">
          <Bell className="w-8 h-8" />
          <span style={{ fontSize: '18px', fontWeight: '600' }}>Ready</span>
        </div>
        <div style={{ fontSize: '48px', fontWeight: '800' }}>{stats.ready}</div>
      </div>

      {/* Preparing Card */}
      <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg shadow-lg p-6 text-white border-0">
        <div className="flex items-center gap-3 mb-2">
          <Package className="w-8 h-8" />
          <span style={{ fontSize: '18px', fontWeight: '600' }}>Preparing</span>
        </div>
        <div style={{ fontSize: '48px', fontWeight: '800' }}>{stats.preparing}</div>
      </div>

      {/* Completed Card */}
      <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-lg shadow-lg p-6 text-white border-0">
        <div className="flex items-center gap-3 mb-2">
          <CircleCheck className="w-8 h-8" />
          <span style={{ fontSize: '18px', fontWeight: '600' }}>Completed</span>
        </div>
        <div style={{ fontSize: '48px', fontWeight: '800' }}>{stats.completed}</div>
      </div>

      {/* Total Active Card */}
      <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-lg shadow-lg p-6 text-white border-0">
        <div className="flex items-center gap-3 mb-2">
          <TrendingUp className="w-8 h-8" />
          <span style={{ fontSize: '18px', fontWeight: '600' }}>Total Active</span>
        </div>
        <div style={{ fontSize: '48px', fontWeight: '800' }}>{stats.totalActive}</div>
      </div>
    </div>
  );
}
