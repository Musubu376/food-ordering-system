import { useEffect, useState } from 'react';
import { Order } from '../types';
import { Clock, ChefHat, CheckCircle, PartyPopper, MapPin } from 'lucide-react';

interface OrderTrackingProps {
  order: Order;
  onNewOrder: () => void;
}

export function OrderTracking({ order, onNewOrder }: OrderTrackingProps) {
  const [currentStatus, setCurrentStatus] = useState(order.status);
  const [timeRemaining, setTimeRemaining] = useState(order.estimatedTime || 15);

  // Fetch real-time order status from API
  useEffect(() => {
    const fetchOrderStatus = async () => {
      try {
        const response = await fetch(`http://localhost/api/get_order_status.php?order_id=${order.id}`);
        const data = await response.json();
        if (data.status) {
          setCurrentStatus(data.status);
        }
      } catch (error) {
        console.error('Failed to fetch order status:', error);
      }
    };

    // Fetch immediately and then every 5 seconds
    fetchOrderStatus();
    const interval = setInterval(fetchOrderStatus, 5000);

    return () => clearInterval(interval);
  }, [order.id]);

  useEffect(() => {
    // Countdown timer for estimated time
    if (currentStatus === 'preparing' && timeRemaining > 0) {
      const timer = setInterval(() => {
        setTimeRemaining((prev) => Math.max(0, prev - 1));
      }, 60000); // Decrease every minute

      return () => clearInterval(timer);
    }
  }, [currentStatus, timeRemaining]);

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'received':
        return <Clock className="w-8 h-8" />;
      case 'preparing':
        return <ChefHat className="w-8 h-8" />;
      case 'ready':
        return <CheckCircle className="w-8 h-8" />;
      case 'completed':
        return <PartyPopper className="w-8 h-8" />;
      default:
        return <Clock className="w-8 h-8" />;
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'received':
        return 'Order Received';
      case 'preparing':
        return 'Preparing Your Order';
      case 'ready':
        return 'Ready for Pickup!';
      case 'completed':
        return 'Order Completed';
      default:
        return 'Order Received';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'received':
        return 'bg-blue-500';
      case 'preparing':
        return 'bg-orange-500';
      case 'ready':
        return 'bg-[#22c55e]';
      case 'completed':
        return 'bg-purple-500';
      default:
        return 'bg-gray-500';
    }
  };

  const statusSteps = [
    { id: 'received', label: 'Received', icon: Clock },
    { id: 'preparing', label: 'Preparing', icon: ChefHat },
    { id: 'ready', label: 'Ready', icon: CheckCircle },
    { id: 'completed', label: 'Completed', icon: PartyPopper },
  ];

  const getCurrentStepIndex = () => {
    return statusSteps.findIndex((step) => step.id === currentStatus);
  };

  // Group items by vendor
  const itemsByVendor = order.items.reduce((acc, item) => {
    const vendorId = item.vendor.id;
    if (!acc[vendorId]) {
      acc[vendorId] = {
        vendor: item.vendor,
        items: [],
      };
    }
    acc[vendorId].items.push(item);
    return acc;
  }, {} as Record<string, { vendor: typeof order.items[0]['vendor']; items: typeof order.items }>);

  return (
    <div className="min-h-screen bg-[#f0fdf4] pb-12">
      {/* Header */}
      <div className="bg-[#22c55e] text-white p-6">
        <div className="max-w-4xl mx-auto">
          <h1 className="mb-1">Order Tracking</h1>
          <p className="opacity-90">Your order is being prepared</p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-6">
        {/* Queue Number */}
        <div className="bg-white rounded-xl shadow-lg p-8 mb-6 text-center">
          <p className="text-gray-600 mb-2">Queue Number</p>
          <div className={`inline-block ${getStatusColor(currentStatus)} text-white px-8 py-4 rounded-2xl mb-3`}>
            <span className="text-5xl tracking-wider">{order.queueNumber}</span>
          </div>
          <div className="flex items-center justify-center gap-2 text-gray-600">
            <MapPin className="w-4 h-4" />
            <span>Table {order.tableNumber}</span>
          </div>
        </div>

        {/* Status Progress */}
        <div className="bg-white rounded-xl shadow-md p-6 mb-6">
          <h2 className="text-gray-900 mb-6 text-center">{getStatusText(currentStatus)}</h2>

          {/* Progress Bar */}
          <div className="relative mb-8">
            <div className="flex justify-between items-center">
              {statusSteps.map((step, index) => {
                const Icon = step.icon;
                const isActive = index <= getCurrentStepIndex();
                const isCurrent = index === getCurrentStepIndex();

                return (
                  <div key={step.id} className="flex flex-col items-center flex-1">
                    <div
                      className={`w-12 h-12 rounded-full flex items-center justify-center transition-all ${
                        isActive
                          ? getStatusColor(currentStatus) + ' text-white'
                          : 'bg-gray-200 text-gray-400'
                      } ${isCurrent ? 'ring-4 ring-green-200' : ''}`}
                    >
                      <Icon className="w-6 h-6" />
                    </div>
                    <p className={`text-xs mt-2 text-center ${isActive ? 'text-gray-900' : 'text-gray-400'}`}>
                      {step.label}
                    </p>
                  </div>
                );
              })}
            </div>
            <div className="absolute top-6 left-0 right-0 h-1 bg-gray-200 -z-10">
              <div
                className={`h-full ${getStatusColor(currentStatus)} transition-all duration-500`}
                style={{ width: `${(getCurrentStepIndex() / (statusSteps.length - 1)) * 100}%` }}
              />
            </div>
          </div>

          {/* Estimated Time */}
          {currentStatus === 'preparing' && (
            <div className="bg-orange-50 border border-orange-200 rounded-lg p-4 text-center">
              <p className="text-orange-800">Estimated time: ~{timeRemaining} minutes</p>
            </div>
          )}

          {currentStatus === 'ready' && (
            <div className="bg-green-50 border border-[#22c55e] rounded-lg p-4 text-center animate-pulse">
              <p className="text-[#22c55e]">🎉 Your order is ready! Please proceed to the counter to collect.</p>
            </div>
          )}
        </div>

        {/* Order Details */}
        <div className="bg-white rounded-xl shadow-md p-6 mb-6">
          <h3 className="text-gray-900 mb-4">Order Details</h3>
          <div className="space-y-4">
            {Object.values(itemsByVendor).map(({ vendor, items: vendorItems }) => (
              <div key={vendor.id} className="border-b border-gray-100 pb-4 last:border-0">
                <p className="text-gray-900 mb-2">{vendor.name}</p>
                <div className="space-y-1">
                  {vendorItems.map((item) => (
                    <div key={item.menuItem.id} className="flex justify-between text-sm">
                      <span className="text-gray-600">
                        {item.quantity}x {item.menuItem.name}
                      </span>
                      <span className="text-gray-900">
                        ₱{(item.menuItem.price * item.quantity).toFixed(2)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {order.specialInstructions && (
            <div className="mt-4 pt-4 border-t border-gray-100">
              <p className="text-sm text-gray-600 mb-1">Special Instructions:</p>
              <p className="text-gray-900">{order.specialInstructions}</p>
            </div>
          )}

          <div className="mt-4 pt-4 border-t border-gray-200 flex justify-between">
            <span className="text-gray-900">Total Amount</span>
            <span className="text-[#22c55e]">₱{order.total.toFixed(2)}</span>
          </div>
        </div>

        {/* Payment Reminder */}
        <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4 mb-6">
          <p className="text-yellow-800 text-center">
            💳 Remember to pay at the counter when collecting your order
          </p>
        </div>

        {/* New Order Button */}
        {currentStatus === 'completed' && (
          <button
            onClick={onNewOrder}
            className="w-full bg-[#22c55e] text-white py-4 rounded-xl hover:bg-green-600 transition-colors shadow-lg"
          >
            Place New Order
          </button>
        )}

        <p className="text-center text-sm text-gray-500 mt-4">
          This page auto-refreshes to show real-time updates
        </p>
      </div>
    </div>
  );
}