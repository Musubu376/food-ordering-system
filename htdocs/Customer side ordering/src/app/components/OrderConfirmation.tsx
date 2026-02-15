import { useState } from 'react';
import { CartItem } from '../types';
import { ArrowLeft, MapPin, CreditCard, MessageSquare } from 'lucide-react';

interface OrderConfirmationProps {
  items: CartItem[];
  tableNumber: string;
  onBack: () => void;
  onConfirmOrder: (instructions: string) => void;
}

export function OrderConfirmation({ items, tableNumber, onBack, onConfirmOrder }: OrderConfirmationProps) {
  const [specialInstructions, setSpecialInstructions] = useState('');

  const total = items.reduce((sum, item) => sum + item.menuItem.price * item.quantity, 0);

  const handleConfirm = () => {
    onConfirmOrder(specialInstructions);
  };

  // Group items by vendor
  const itemsByVendor = items.reduce((acc, item) => {
    const vendorId = item.vendor.id;
    if (!acc[vendorId]) {
      acc[vendorId] = {
        vendor: item.vendor,
        items: [],
      };
    }
    acc[vendorId].items.push(item);
    return acc;
  }, {} as Record<string, { vendor: typeof items[0]['vendor']; items: CartItem[] }>);

  return (
    <div className="min-h-screen bg-[#f0fdf4] pb-32">
      {/* Header */}
      <div className="bg-[#22c55e] text-white p-6 sticky top-0 z-10 shadow-lg">
        <div className="max-w-4xl mx-auto">
          <button
            onClick={onBack}
            className="flex items-center gap-2 mb-4 hover:opacity-80 transition-opacity"
          >
            <ArrowLeft className="w-5 h-5" />
            Back to Cart
          </button>
          <h1 className="mb-1">Confirm Order</h1>
          <p className="opacity-90">Review your order before confirming</p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-6">
        {/* Table Information */}
        <div className="bg-white rounded-xl shadow-md p-6 mb-4">
          <div className="flex items-center gap-3 mb-2">
            <MapPin className="w-5 h-5 text-[#22c55e]" />
            <h3 className="text-gray-900">Table Information</h3>
          </div>
          <p className="text-gray-600">Table Number: <span className="text-[#22c55e]">#{tableNumber}</span></p>
        </div>

        {/* Order Items by Vendor */}
        <div className="space-y-4 mb-4">
          {Object.values(itemsByVendor).map(({ vendor, items: vendorItems }) => (
            <div key={vendor.id} className="bg-white rounded-xl shadow-md p-6">
              <h3 className="text-gray-900 mb-3">{vendor.name}</h3>
              <div className="space-y-2">
                {vendorItems.map((item) => (
                  <div
                    key={item.menuItem.id}
                    className="flex justify-between items-center py-2 border-b border-gray-100 last:border-0"
                  >
                    <div className="flex-1">
                      <p className="text-gray-900">{item.menuItem.name}</p>
                      <p className="text-sm text-gray-600">Qty: {item.quantity}</p>
                    </div>
                    <p className="text-gray-900">
                      ₱{(item.menuItem.price * item.quantity).toFixed(2)}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Special Instructions */}
        <div className="bg-white rounded-xl shadow-md p-6 mb-4">
          <div className="flex items-center gap-3 mb-3">
            <MessageSquare className="w-5 h-5 text-[#22c55e]" />
            <h3 className="text-gray-900">Special Instructions (Optional)</h3>
          </div>
          <textarea
            value={specialInstructions}
            onChange={(e) => setSpecialInstructions(e.target.value)}
            placeholder="Add any special requests here..."
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#22c55e] focus:border-transparent resize-none"
            rows={3}
          />
        </div>

        {/* Payment Information */}
        <div className="bg-white rounded-xl shadow-md p-6 mb-4">
          <div className="flex items-center gap-3 mb-3">
            <CreditCard className="w-5 h-5 text-[#22c55e]" />
            <h3 className="text-gray-900">Payment Method</h3>
          </div>
          <div className="bg-green-50 border border-[#22c55e] rounded-lg p-4">
            <p className="text-gray-900">Pay at Counter</p>
            <p className="text-sm text-gray-600 mt-1">
              Please proceed to the counter to pay when your order is ready
            </p>
          </div>
        </div>

        {/* Total */}
        <div className="bg-white rounded-xl shadow-md p-6 mb-6">
          <div className="flex justify-between items-center mb-2">
            <span className="text-gray-600">Subtotal</span>
            <span className="text-gray-900">₱{total.toFixed(2)}</span>
          </div>
          <div className="border-t pt-3 flex justify-between items-center">
            <span className="text-gray-900">Total Amount</span>
            <span className="text-[#22c55e]">₱{total.toFixed(2)}</span>
          </div>
        </div>

        {/* Confirm Button */}
        <button
          onClick={handleConfirm}
          className="w-full bg-[#22c55e] text-white py-4 rounded-xl hover:bg-green-600 transition-colors shadow-lg"
        >
          Confirm Order
        </button>

        <p className="text-center text-sm text-gray-500 mt-4">
          By confirming, you agree to pay at the counter when your order is ready
        </p>
      </div>
    </div>
  );
}
