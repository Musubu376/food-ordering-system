import { useState } from 'react';
import { Search, Package } from 'lucide-react';
import { toast } from 'sonner';

export interface MenuItem {
  id: string;
  name: string;
  price: number;
  available: boolean;
  category: string;
}

interface StockManagementProps {
  menuItems: MenuItem[];
  onUpdateItem: (itemId: string, available: boolean) => void;
}

export function StockManagement({ menuItems, onUpdateItem }: StockManagementProps) {
  const [searchQuery, setSearchQuery] = useState('');

  const handleToggle = (itemId: string, currentStatus: boolean) => {
    onUpdateItem(itemId, !currentStatus);
    toast.success(!currentStatus ? 'Item marked as available' : 'Item marked as sold out');
  };

  const filteredItems = menuItems.filter(item =>
    item.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const availableCount = menuItems.filter(i => i.available).length;
  const soldOutCount = menuItems.filter(i => !i.available).length;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-gray-900">Stock Management</h2>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-4 text-sm">
            <span className="text-gray-600">
              Available: <span className="font-medium text-[#22c55e]">{availableCount}</span>
            </span>
            <span className="text-gray-600">
              Sold Out: <span className="font-medium text-red-500">{soldOutCount}</span>
            </span>
          </div>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search items..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#22c55e] focus:border-transparent outline-none"
            />
          </div>
        </div>
      </div>

      {/* Menu Items Table */}
      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Item Name
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Category
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Price
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Action
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredItems.map((item) => (
                <tr key={item.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-2">
                      <Package className={`w-5 h-5 ${item.available ? 'text-[#22c55e]' : 'text-gray-400'}`} />
                      <span className="text-sm font-medium text-gray-900">{item.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="text-sm text-gray-600">{item.category}</span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="text-sm font-medium text-gray-900">₱{item.price.toFixed(2)}</span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      item.available 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-red-100 text-red-800'
                    }`}>
                      {item.available ? '✅ In Stock' : '❌ Out of Stock'}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <button
                      onClick={() => handleToggle(item.id, item.available)}
                      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                        item.available ? 'bg-[#22c55e]' : 'bg-gray-300'
                      }`}
                    >
                      <span
                        className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                          item.available ? 'translate-x-6' : 'translate-x-1'
                        }`}
                      />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-gray-900 mb-4">Quick Actions</h3>
        <div className="flex gap-3">
          <button
            onClick={() => {
              menuItems.forEach(item => onUpdateItem(item.id, true));
              toast.success('All items marked as available');
            }}
            className="px-4 py-2 bg-[#22c55e] text-white rounded-lg hover:bg-[#16a34a] transition-colors"
          >
            Enable All Items
          </button>
          <button
            onClick={() => {
              menuItems.forEach(item => onUpdateItem(item.id, false));
              toast.info('All items marked as sold out');
            }}
            className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
          >
            Disable All Items
          </button>
        </div>
      </div>
    </div>
  );
}
