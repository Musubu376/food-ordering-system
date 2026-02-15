import { CircleCheck as CircleCheckIcon } from 'lucide-react';
import { QueueOrder } from '../types/queue';
import { timeAgo } from '../utils/timeAgo';

interface CompletedSectionProps {
  orders: QueueOrder[];
}

export function CompletedSection({ orders }: CompletedSectionProps) {
  // Show last 10 completed orders
  const recentCompleted = orders.slice(0, 10);

  return (
    <div className="bg-white border-2 border-gray-200 rounded-lg overflow-hidden shadow-md">
      <div className="bg-green-100 border-b-2 border-green-200 px-6 py-4">
        <div className="flex items-center gap-3">
          <CircleCheckIcon className="w-6 h-6 text-green-600" />
          <h2 className="text-gray-800" style={{ fontSize: '24px', fontWeight: '800' }}>
            Recently Completed
          </h2>
        </div>
      </div>
      
      <div className="p-6">
        {recentCompleted.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {recentCompleted.map(order => (
              <div
                key={order.id}
                className="bg-gray-50 border border-gray-200 rounded-lg p-4 text-center hover:bg-gray-100 transition-colors"
              >
                <div className="text-gray-400" style={{ fontSize: '36px', fontWeight: '900' }}>
                  {order.queueNumber}
                </div>
                <div className="text-gray-600 mt-1 truncate" style={{ fontSize: '12px', fontWeight: '600' }}>
                  {order.vendorName}
                </div>
                <div className="text-gray-500 mt-1" style={{ fontSize: '11px' }}>
                  {timeAgo(order.completedAt || order.createdAt)}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center text-gray-400 py-8">
            <p style={{ fontSize: '16px' }}>No completed orders yet</p>
          </div>
        )}
      </div>
    </div>
  );
}
