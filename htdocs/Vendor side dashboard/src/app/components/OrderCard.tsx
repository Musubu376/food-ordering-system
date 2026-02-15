import { Clock, Eye, Printer, CircleAlert } from 'lucide-react';

export type OrderStatus = 'new' | 'preparing' | 'ready' | 'completed' | 'cancelled';

export interface OrderItem {
  name: string;
  quantity: number;
  price: number;
}

export interface Order {
  id: string;
  numericId?: number; // Original numeric ID from database for API calls
  tableNumber: string;
  orderTime: string;
  items: OrderItem[];
  total: number;
  status: OrderStatus;
  waitDuration?: number; // in minutes
}

interface OrderCardProps {
  order: Order;
  onSetNew: (orderId: string) => void;
  onSetPreparing: (orderId: string) => void;
  onSetReady: (orderId: string) => void;
  onSetCompleted: (orderId: string) => void;
  onCancel: (orderId: string) => void;
  onViewDetails: (orderId: string) => void;
  onPrint: (orderId: string) => void;
}

export function OrderCard({
  order,
  onSetNew,
  onSetPreparing,
  onSetReady,
  onSetCompleted,
  onCancel,
  onViewDetails,
  onPrint
}: OrderCardProps) {
  const getStatusColor = (status: OrderStatus) => {
    switch (status) {
      case 'new': return 'bg-yellow-100 text-yellow-800 border-yellow-300';
      case 'preparing': return 'bg-blue-100 text-blue-800 border-blue-300';
      case 'ready': return 'bg-[#f0fdf4] text-[#22c55e] border-[#22c55e]';
      case 'completed': return 'bg-gray-100 text-gray-800 border-gray-300';
      case 'cancelled': return 'bg-red-100 text-red-800 border-red-300';
    }
  };

  const getStatusLabel = (status: OrderStatus) => {
    switch (status) {
      case 'new': return '🟡 New Order';
      case 'preparing': return '🔵 Preparing';
      case 'ready': return '🟢 Ready for Pickup';
      case 'completed': return '✅ Completed';
      case 'cancelled': return '❌ Cancelled';
    }
  };

  const isWaitingTooLong = order.waitDuration && order.waitDuration > 15;

  return (
    <div className={`bg-white rounded-lg border-2 p-4 transition-all ${
      order.status === 'new' ? 'border-yellow-400 shadow-lg animate-pulse' : 'border-gray-200'
    }`}>
      {/* Header */}
      <div className="flex items-start justify-between mb-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-2xl font-bold text-[#22c55e]">{order.id}</span>
            {isWaitingTooLong && (
              <CircleAlert className="w-5 h-5 text-red-500" />
            )}
          </div>
        </div>
        <div className={`px-3 py-1 rounded-lg border ${getStatusColor(order.status)}`}>
          <span className="text-sm font-medium">{getStatusLabel(order.status)}</span>
        </div>
      </div>

      {/* Order Info */}
      <div className="mb-3 pb-3 border-b border-gray-200">
        <div className="flex items-center justify-between text-sm mb-2">
          <span className="text-gray-600">Table: <span className="font-medium text-gray-900">{order.tableNumber}</span></span>
          <span className="text-gray-600 flex items-center gap-1">
            <Clock className="w-4 h-4" />
            {order.orderTime}
            {order.waitDuration && (
              <span className={isWaitingTooLong ? 'text-red-500 font-medium ml-2' : 'text-gray-500 ml-2'}>
                ({order.waitDuration} min)
              </span>
            )}
          </span>
        </div>
      </div>

      {/* Items */}
      <div className="mb-3 space-y-1">
        {order.items.map((item, index) => (
          <div key={index} className="flex justify-between text-sm">
            <span className="text-gray-900">{item.name} × {item.quantity}</span>
            <span className="text-gray-600">₱{item.price.toFixed(2)}</span>
          </div>
        ))}
      </div>

      {/* Total */}
      <div className="mb-3 pt-2 border-t border-gray-200">
        <div className="flex justify-between">
          <span className="font-medium text-gray-900">Total Amount:</span>
          <span className="font-bold text-[#22c55e]">₱{order.total.toFixed(2)}</span>
        </div>
      </div>

      {/* Actions */}
      <div className="space-y-2">
        {/* Status Update Buttons */}
        <div className="flex gap-1 flex-wrap">
          <button
            onClick={() => onSetPreparing(order.id)}
            className={`px-2 py-1 text-xs rounded transition-colors ${
              order.status === 'new'
                ? 'bg-[#22c55e] text-white hover:bg-[#16a34a]'
                : 'bg-green-100 text-green-700 hover:bg-green-200'
            }`}
            title="Accept Order - Start Preparing"
          >
            ✅ Accept Order
          </button>
          <button
            onClick={() => onSetPreparing(order.id)}
            className={`px-2 py-1 text-xs rounded transition-colors ${
              order.status === 'preparing'
                ? 'bg-blue-500 text-white'
                : 'bg-blue-100 text-blue-700 hover:bg-blue-200'
            }`}
            title="Set to Preparing"
          >
            🔵 Preparing
          </button>
          <button
            onClick={() => onSetReady(order.id)}
            className={`px-2 py-1 text-xs rounded transition-colors ${
              order.status === 'ready'
                ? 'bg-green-500 text-white'
                : 'bg-green-100 text-green-700 hover:bg-green-200'
            }`}
            title="Set to Ready"
          >
            🟢 Ready
          </button>
          <button
            onClick={() => onSetCompleted(order.id)}
            className={`px-2 py-1 text-xs rounded transition-colors ${
              order.status === 'completed'
                ? 'bg-gray-500 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
            title="Set to Completed"
          >
            ✅ Complete
          </button>
          <button
            onClick={() => onCancel(order.id)}
            className={`px-2 py-1 text-xs rounded transition-colors ${
              order.status === 'cancelled'
                ? 'bg-red-500 text-white'
                : 'bg-red-100 text-red-700 hover:bg-red-200'
            }`}
            title="Cancel Order"
          >
            ❌ Cancel
          </button>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-2">
          <button
            onClick={() => onViewDetails(order.id)}
            className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            title="View Details"
          >
            <Eye className="w-5 h-5 text-gray-600" />
          </button>

          <button
            onClick={() => onPrint(order.id)}
            className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            title="Print Receipt"
          >
            <Printer className="w-5 h-5 text-gray-600" />
          </button>
        </div>
      </div>
    </div>
  );
}