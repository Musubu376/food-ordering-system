import { useState } from 'react';
import { Vendor } from '../types';
import { Search, Sparkles, Store, Clock, MapPin } from 'lucide-react';

interface VendorSelectionProps {
  vendors: Vendor[];
  tableNumber: string;
  onSelectVendor: (vendor: Vendor) => void;
  onAISearch: (query: string) => void;
}

export function VendorSelection({ vendors, tableNumber, onSelectVendor, onAISearch }: VendorSelectionProps) {
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      onAISearch(searchQuery);
    }
  };

  return (
    <div className="min-h-screen bg-[#f0fdf4] pb-24">
      {/* Header */}
      <div className="bg-[#22c55e] text-white p-6 pb-8">
        <div className="max-w-6xl mx-auto">
          <h1 className="mb-1">Mercato Centrale Bridgetowne</h1>
          <p className="opacity-90">Table {tableNumber}</p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 -mt-4">
        {/* AI Search */}
        <form onSubmit={handleSearch} className="mb-6">
          <div className="relative">
            <Sparkles className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#22c55e]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="What are you craving? (e.g., spicy, beef, rice)"
              className="w-full pl-12 pr-12 py-4 rounded-xl bg-white shadow-lg border-2 border-transparent focus:border-[#22c55e] focus:outline-none"
            />
            <button
              type="submit"
              className="absolute right-2 top-1/2 -translate-y-1/2 bg-[#22c55e] text-white px-4 py-2 rounded-lg hover:bg-green-600 transition-colors"
            >
              <Search className="w-5 h-5" />
            </button>
          </div>
        </form>

        {/* Vendors Grid */}
        <h2 className="text-gray-900 mb-4">Choose a Vendor</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {vendors.map((vendor) => (
            <button
              key={vendor.id}
              onClick={() => onSelectVendor(vendor)}
              className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-all transform hover:-translate-y-1 text-left"
            >
              <div className="aspect-video relative overflow-hidden bg-gray-200">
                <img
                  src={vendor.image}
                  alt={vendor.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-2 right-2">
                  <span className="bg-[#22c55e] text-white px-3 py-1 rounded-full text-sm">
                    {vendor.status}
                  </span>
                </div>
              </div>

              <div className="p-4">
                <h3 className="text-gray-900 mb-1">{vendor.name}</h3>
                <p className="text-gray-600 text-sm mb-3">{vendor.description}</p>

                <div className="space-y-1 text-sm text-gray-500">
                  <div className="flex items-center gap-2">
                    <Store className="w-4 h-4 text-[#22c55e]" />
                    <span>Stall {vendor.stall}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-[#22c55e]" />
                    <span>{vendor.hours}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-[#22c55e]" />
                    <span>{vendor.specialty}</span>
                  </div>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
