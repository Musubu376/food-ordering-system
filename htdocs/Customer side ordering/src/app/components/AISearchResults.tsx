import { Vendor, MenuItem } from '../types';
import { ArrowLeft, Plus, Sparkles } from 'lucide-react';

interface SearchResult {
  item: MenuItem;
  vendor: Vendor;
}

interface AISearchResultsProps {
  query: string;
  results: SearchResult[];
  onAddToCart: (item: MenuItem, vendor: Vendor) => void;
  onBack: () => void;
}

export function AISearchResults({ query, results, onAddToCart, onBack }: AISearchResultsProps) {
  return (
    <div className="min-h-screen bg-[#f0fdf4] pb-24">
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
          <div className="flex items-center gap-3">
            <Sparkles className="w-6 h-6" />
            <div>
              <h1 className="mb-1">AI Recommendations</h1>
              <p className="opacity-90">Search: "{query}"</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-6">
        {results.length === 0 ? (
          <div className="text-center py-16">
            <Sparkles className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h2 className="text-gray-600 mb-2">No matches found</h2>
            <p className="text-gray-500 mb-6">Try searching for different keywords like "spicy", "rice", or "chicken"</p>
            <button
              onClick={onBack}
              className="bg-[#22c55e] text-white px-6 py-3 rounded-lg hover:bg-green-600 transition-colors"
            >
              Browse All Vendors
            </button>
          </div>
        ) : (
          <>
            <div className="mb-4">
              <h2 className="text-gray-900">Found {results.length} item{results.length !== 1 ? 's' : ''} matching your craving</h2>
              <p className="text-gray-600">Items from multiple vendors</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {results.map((result, index) => (
                <div
                  key={`${result.vendor.id}-${result.item.id}-${index}`}
                  className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow"
                >
                  <div className="p-4">
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex-1">
                        <h3 className="text-gray-900 mb-1">{result.item.name}</h3>
                        <p className="text-sm text-[#22c55e] mb-1">{result.vendor.name}</p>
                        {result.item.description && (
                          <p className="text-gray-600 text-sm mb-2">{result.item.description}</p>
                        )}
                      </div>
                    </div>

                    {result.item.tags && (
                      <div className="flex flex-wrap gap-1 mb-3">
                        {result.item.tags.map((tag) => (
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
                      <span className="text-[#22c55e]">₱{result.item.price.toFixed(2)}</span>
                      <button
                        onClick={() => onAddToCart(result.item, result.vendor)}
                        className="bg-[#22c55e] text-white px-4 py-2 rounded-lg hover:bg-green-600 transition-colors flex items-center gap-2"
                      >
                        <Plus className="w-4 h-4" />
                        Add to Cart
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
