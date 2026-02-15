import { Vendor, MenuItem } from '../types';
import { ArrowLeft, Plus, ShoppingCart } from 'lucide-react';

interface MenuDisplayProps {
  vendor: Vendor;
  menu: MenuItem[];
  onAddToCart: (item: MenuItem, vendor: Vendor) => void;
  onBack: () => void;
  cartItemCount: number;
  onViewCart: () => void;
}

export function MenuDisplay({ vendor, menu, onAddToCart, onBack, cartItemCount, onViewCart }: MenuDisplayProps) {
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
            Back to Vendors
          </button>
          <h1 className="mb-1">{vendor.name}</h1>
          <p className="opacity-90">{vendor.description}</p>
          <p className="text-sm opacity-75 mt-1">Stall {vendor.stall} • {vendor.hours}</p>
        </div>
      </div>

      {/* Menu Items */}
      <div className="max-w-4xl mx-auto px-4 py-6">
        <h2 className="text-gray-900 mb-4">Menu</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {menu.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow"
            >
              <div className="p-4">
                <div className="flex justify-between items-start mb-2">
                  <div className="flex-1">
                    <h3 className="text-gray-900 mb-1">{item.name}</h3>
                    {item.description && (
                      <p className="text-gray-600 text-sm mb-2">{item.description}</p>
                    )}
                  </div>
                </div>

                {item.tags && (
                  <div className="flex flex-wrap gap-1 mb-3">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-1 bg-green-100 text-[#22c55e] text-xs rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}

                <div className="flex items-center justify-between">
                  <span className="text-[#22c55e]">₱{item.price.toFixed(2)}</span>
                  <button
                    onClick={() => onAddToCart(item, vendor)}
                    className="bg-[#22c55e] text-white px-4 py-2 rounded-lg hover:bg-green-600 transition-colors flex items-center gap-2"
                  >
                    <Plus className="w-4 h-4" />
                    Add
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Floating Cart Button */}
      {cartItemCount > 0 && (
        <button
          onClick={onViewCart}
          className="fixed bottom-6 right-6 bg-[#22c55e] text-white px-6 py-4 rounded-full shadow-2xl hover:bg-green-600 transition-all flex items-center gap-3 z-20"
        >
          <ShoppingCart className="w-5 h-5" />
          <span>View Cart</span>
          <span className="bg-white text-[#22c55e] px-3 py-1 rounded-full">
            {cartItemCount}
          </span>
        </button>
      )}
    </div>
  );
}
