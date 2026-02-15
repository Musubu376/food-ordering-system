import { Loader, Package, Clock } from 'lucide-react';
import { QueueOrder } from '../types/queue';
import { timeAgo } from '../utils/timeAgo';

interface PreparingColumnProps {
  orders: QueueOrder[];
}

export function PreparingColumn({ orders }: PreparingColumnProps) {
  const getProgress = (order: QueueOrder): number => {
    if (!order.estimatedTime) return 0;
    const elapsed = (new Date().getTime() - order.createdAt.getTime()) / 60000; // minutes
    const progress = (elapsed / order.estimatedTime) * 100;
    return Math.min(progress, 95); // Cap at 95% until actually ready
  };

  return (
    <div className="space-y-6">
      {/* Section Header */}
      <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-lg shadow-lg p-6 text-white">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Loader className="w-10 h-10 animate-spin" />
            <div>
              <h2 style={{ fontSize: '32px', fontWeight: '800' }}>Preparing</h2>
              <p className="text-blue-50 mt-1" style={{ fontSize: '16px' }}>
                Your order is being prepared
              </p>
            </div>
          </div>
          <div className="bg-white text-blue-600 rounded-full px-4 py-2" style={{ fontSize: '24px', fontWeight: '800' }}>
            {orders.length}
          </div>
        </div>
      </div>

      {/* Preparing Orders */}
      {orders.length > 0 ? (
        <div className="space-y-4">
          {orders.map(order => {
            const progress = getProgress(order);
            return (
              <div
                key={order.id}
                className="bg-white border-2 border-blue-200 hover:border-blue-300 rounded-lg shadow-md p-6 transition-all"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="mb-3">
                      <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-md" style={{ fontSize: '14px', fontWeight: '700' }}>
                        {order.vendorName}
                      </span>
                    </div>
                    
                    <div className="text-gray-700 mb-2" style={{ fontSize: '18px', fontWeight: '600' }}>
                      {order.orderNumber}
                    </div>
                    
                    <div className="flex items-center gap-4 text-gray-600 mb-4">
                      <div className="flex items-center gap-1">
                        <Package className="w-4 h-4" />
                        <span style={{ fontSize: '14px' }}>{order.itemCount} items</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        <span style={{ fontSize: '14px' }}>{timeAgo(order.createdAt)}</span>
                      </div>
                    </div>
                    
                    {/* Progress Bar */}
                    <div className="flex items-center gap-3">
                      <div className="flex-1 bg-gray-200 rounded-full h-2 overflow-hidden">
                        <div 
                          className="bg-blue-500 h-2 rounded-full transition-all duration-500"
                          style={{ width: `${progress}%` }}
                        ></div>
                      </div>
                      <span className="text-gray-600" style={{ fontSize: '14px', fontWeight: '600' }}>
                        ~{order.estimatedTime} min
                      </span>
                    </div>
                  </div>
                  
                  <div className="text-right ml-6">
                    <div className="text-gray-500" style={{ fontSize: '14px', fontWeight: '600' }}>
                      Queue #
                    </div>
                    <div className="text-gray-900" style={{ fontSize: '40px', fontWeight: '900', lineHeight: '1' }}>
                      {order.queueNumber}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="bg-white border-2 border-gray-200 rounded-lg p-12 text-center">
          <Package className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <p className="text-gray-400" style={{ fontSize: '18px', fontWeight: '600' }}>
            No orders in preparation
          </p>
        </div>
      )}
    </div>
  );
}
