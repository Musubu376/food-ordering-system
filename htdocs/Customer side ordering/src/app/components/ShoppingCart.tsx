import { CartItem } from '../types';
import { ArrowLeft, Plus, Minus, Trash2, ShoppingBag } from 'lucide-react';

interface ShoppingCartProps {
  items: CartItem[];
  onUpdateQuantity: (itemId: string, vendorId: string, delta: number) => void;
  onRemoveItem: (itemId: string, vendorId: string) => void;
  onClearCart: () => void;
  onBack: () => void;
  onCheckout: () => void;
}

export function ShoppingCart({
  items,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  onBack,
  onCheckout,
}: ShoppingCartProps) {
  const subtotal = items.reduce((sum, item) => sum + item.menuItem.price * item.quantity, 0);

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
            Continue Shopping
          </button>
          <div className="flex items-center justify-between">
            <div>
              <h1 className="mb-1">Your Cart</h1>
              <p className="opacity-90">{items.length} item{items.length !== 1 ? 's' : ''}</p>
            </div>
            {items.length > 0 && (
              <button
                onClick={onClearCart}
                className="text-white hover:bg-green-600 px-4 py-2 rounded-lg transition-colors"
              >
                Clear Cart
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-6">
        {items.length === 0 ? (
          <div className="text-center py-16">
            <ShoppingBag className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h2 className="text-gray-600 mb-2">Your cart is empty</h2>
            <p className="text-gray-500 mb-6">Add items from vendors to get started</p>
            <button
              onClick={onBack}
              className="bg-[#22c55e] text-white px-6 py-3 rounded-lg hover:bg-green-600 transition-colors"
            >
              Browse Vendors
            </button>
          </div>
        ) : (
          <>
            {/* Cart Items */}
            <div className="space-y-4 mb-6">
              {items.map((item) => (
                <div
                  key={`${item.vendor.id}-${item.menuItem.id}`}
                  className="bg-white rounded-xl shadow-md p-4"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <h3 className="text-gray-900">{item.menuItem.name}</h3>
                      <p className="text-sm text-gray-600">{item.vendor.name}</p>
                      <p className="text-[#22c55e] mt-1">₱{item.menuItem.price.toFixed(2)}</p>
                    </div>
                    <button
                      onClick={() => onRemoveItem(item.menuItem.id, item.vendor.id)}
                      className="text-red-500 hover:text-red-600 p-2"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3 bg-gray-100 rounded-lg p-1">
                      <button
                        onClick={() => onUpdateQuantity(item.menuItem.id, item.vendor.id, -1)}
                        className="bg-white text-gray-700 w-8 h-8 rounded-lg flex items-center justify-center hover:bg-gray-50"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="w-8 text-center">{item.quantity}</span>
                      <button
                        onClick={() => onUpdateQuantity(item.menuItem.id, item.vendor.id, 1)}
                        className="bg-white text-gray-700 w-8 h-8 rounded-lg flex items-center justify-center hover:bg-gray-50"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                    <span className="text-gray-900">
                      ₱{(item.menuItem.price * item.quantity).toFixed(2)}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Summary */}
            <div className="bg-white rounded-xl shadow-md p-6 mb-6">
              <h3 className="text-gray-900 mb-4">Order Summary</h3>
              <div className="space-y-2 mb-4">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span>₱{subtotal.toFixed(2)}</span>
                </div>
                <div className="border-t pt-2 flex justify-between">
                  <span>Total</span>
                  <span className="text-[#22c55e]">₱{subtotal.toFixed(2)}</span>
                </div>
              </div>
            </div>

            {/* Checkout Button */}
            <button
              onClick={onCheckout}
              className="w-full bg-[#22c55e] text-white py-4 rounded-xl hover:bg-green-600 transition-colors shadow-lg"
            >
              Proceed to Checkout
            </button>
          </>
        )}
      </div>
    </div>
  );
}
