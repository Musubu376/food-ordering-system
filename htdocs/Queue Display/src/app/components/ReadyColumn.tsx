import { Bell, Package, Clock } from 'lucide-react';
import { QueueOrder } from '../types/queue';
import { timeAgo } from '../utils/timeAgo';

interface ReadyColumnProps {
  orders: QueueOrder[];
}

export function ReadyColumn({ orders }: ReadyColumnProps) {
  return (
    <div className="space-y-6">
      {/* Section Header */}
      <div className="bg-gradient-to-r from-[#22c55e] to-[#22c55e]/80 rounded-lg shadow-lg p-6 text-white">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="relative">
              <Bell className="w-10 h-10" />
              {orders.length > 0 && (
                <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full animate-ping"></span>
              )}
              {orders.length > 0 && (
                <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"></span>
              )}
            </div>
            <div>
              <h2 style={{ fontSize: '32px', fontWeight: '800' }}>Ready for Pickup</h2>
              <p className="text-green-50 mt-1" style={{ fontSize: '16px' }}>
                Please collect your order at the counter
              </p>
            </div>
          </div>
          <div className="bg-white text-[#22c55e] rounded-full px-4 py-2" style={{ fontSize: '24px', fontWeight: '800' }}>
            {orders.length}
          </div>
        </div>
      </div>

      {/* Ready Orders */}
      {orders.length > 0 ? (
        <div className="space-y-4">
          {orders.map(order => (
            <div
              key={order.id}
              className={`bg-gradient-to-br from-green-50 to-white border-4 border-[#22c55e] rounded-lg shadow-xl p-6 ${
                order.isNew ? 'animate-pulse' : ''
              }`}
              style={{
                animation: order.isNew ? 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite' : undefined
              }}
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="bg-[#22c55e] text-white px-3 py-1 rounded-md" style={{ fontSize: '14px', fontWeight: '700' }}>
                      {order.vendorName}
                    </span>
                    {order.isNew && (
                      <span className="bg-red-500 text-white px-3 py-1 rounded-md animate-pulse" style={{ fontSize: '14px', fontWeight: '700' }}>
                        NEW!
                      </span>
                    )}
                  </div>
                  
                  <div className="text-gray-700 mb-2" style={{ fontSize: '18px', fontWeight: '600' }}>
                    {order.orderNumber}
                  </div>
                  
                  <div className="flex items-center gap-4 text-gray-600">
                    <div className="flex items-center gap-1">
                      <Package className="w-4 h-4" />
                      <span style={{ fontSize: '14px' }}>{order.itemCount} items</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      <span style={{ fontSize: '14px' }}>{timeAgo(order.readyAt || order.createdAt)}</span>
                    </div>
                  </div>
                </div>
                
                <div className="text-right">
                  <div className="text-[#22c55e]" style={{ fontSize: '14px', fontWeight: '600' }}>
                    Queue #
                  </div>
                  <div className="text-gray-900" style={{ fontSize: '56px', fontWeight: '900', lineHeight: '1' }}>
                    {order.queueNumber}
                  </div>
                </div>
              </div>
              
              <div className="border-t-2 border-[#22c55e] mt-4 pt-4 text-center">
                <p className="text-[#22c55e] animate-pulse" style={{ fontSize: '16px', fontWeight: '700' }}>
                  🔔 Please proceed to pickup counter
                </p>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-white border-2 border-gray-200 rounded-lg p-12 text-center">
          <CircleCheck className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <p className="text-gray-400" style={{ fontSize: '18px', fontWeight: '600' }}>
            No orders ready for pickup
          </p>
        </div>
      )}
    </div>
  );
}

function CircleCheck({ className }: { className: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <circle cx="12" cy="12" r="10" strokeWidth="2" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4" />
    </svg>
  );
}
