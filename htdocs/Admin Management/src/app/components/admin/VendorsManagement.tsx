import React, { useState } from 'react';
import { Plus, Search, Edit2, Trash2, Eye, Phone, Mail } from 'lucide-react';

interface Vendor {
  id: string;
  name: string;
  businessType: string;
  email: string;
  phone: string;
  address: string;
  assignedStall: string;
  status: 'active' | 'suspended' | 'inactive';
  accountBalance: number;
  lastPayment: string;
}

const mockVendors: Vendor[] = [
  {
    id: '1',
    name: 'Maria Santos',
    businessType: 'Coffee Shop',
    email: 'maria.santos@binhicoffee.com',
    phone: '+63 917 123 4567',
    address: 'Makati City, Metro Manila',
    assignedStall: '☕ Binhí Coffee Menu',
    status: 'active',
    accountBalance: 0,
    lastPayment: '2024-06-01',
  },
  {
    id: '2',
    name: 'Roberto Cruz',
    businessType: 'Fast Food',
    email: 'roberto.cruz@hungariansupreme.com',
    phone: '+63 918 234 5678',
    address: 'Quezon City, Metro Manila',
    assignedStall: '🌭 Hungarian Supreme Menu',
    status: 'active',
    accountBalance: 0,
    lastPayment: '2024-06-05',
  },
  {
    id: '3',
    name: 'Amir Hassan',
    businessType: 'Mediterranean',
    email: 'amir.hassan@turkishflavors.com',
    phone: '+63 919 345 6789',
    address: 'BGC, Taguig City, Metro Manila',
    assignedStall: '🥙 Authentic Turkish Shawarma & Biryani',
    status: 'active',
    accountBalance: 9000,
    lastPayment: '2024-05-15',
  },
  {
    id: '4',
    name: 'Angela Reyes',
    businessType: 'Filipino Food',
    email: 'angela.reyes@elangelicious.com',
    phone: '+63 920 456 7890',
    address: 'Pasig City, Metro Manila',
    assignedStall: '🥟 ILOCOS EMPANADA - El Angelicious',
    status: 'active',
    accountBalance: 0,
    lastPayment: '2024-06-10',
  },
  {
    id: '5',
    name: 'Min-jun Park',
    businessType: 'Korean Food',
    email: 'minjun.park@kpopmenu.com',
    phone: '+63 921 567 8901',
    address: 'Ortigas, Pasig City, Metro Manila',
    assignedStall: '🇰🇷 KOREAN STREET FOOD (K-POP MENU)',
    status: 'active',
    accountBalance: 0,
    lastPayment: '2024-06-08',
  },
];

export function VendorsManagement() {
  const [vendors, setVendors] = useState(mockVendors);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');
  const [showAddForm, setShowAddForm] = useState(false);
  const [selectedVendor, setSelectedVendor] = useState<Vendor | null>(null);
  const [showDetails, setShowDetails] = useState(false);

  const filteredVendors = vendors.filter((vendor) => {
    const matchesSearch =
      vendor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      vendor.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = filterType === 'all' || vendor.businessType === filterType;
    const matchesStatus = filterStatus === 'all' || vendor.status === filterStatus;
    return matchesSearch && matchesType && matchesStatus;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-green-100 text-green-800';
      case 'suspended':
        return 'bg-orange-100 text-orange-800';
      case 'inactive':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getBalanceColor = (balance: number) => {
    if (balance === 0) return 'text-green-600';
    if (balance > 0) return 'text-red-600';
    return 'text-gray-600';
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Vendors Management</h1>
          <p className="text-gray-600 mt-1">Manage vendor profiles and assignments</p>
        </div>
        <button
          onClick={() => setShowAddForm(true)}
          className="flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white font-semibold py-2 px-4 rounded-lg transition"
        >
          <Plus className="w-5 h-5" />
          Add New Vendor
        </button>
      </div>

      {/* Search and Filters */}
      <div className="bg-white rounded-lg shadow p-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search by name or email..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>
          <div>
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
            >
              <option value="all">All Types</option>
              <option value="Italian Restaurant">Italian Restaurant</option>
              <option value="Coffee Shop">Coffee Shop</option>
              <option value="Gelato Shop">Gelato Shop</option>
              <option value="Sandwich Shop">Sandwich Shop</option>
            </select>
          </div>
          <div>
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
            >
              <option value="all">All Status</option>
              <option value="active">Active</option>
              <option value="suspended">Suspended</option>
              <option value="inactive">Inactive</option>
            </select>
          </div>
          <div className="text-right text-sm text-gray-600 pt-2">
            {filteredVendors.length} vendor{filteredVendors.length !== 1 ? 's' : ''} found
          </div>
        </div>
      </div>

      {/* Vendors Table */}
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b">
              <tr>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Vendor Name</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Business Type</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Assigned Stall</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Status</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Account Balance</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Last Payment</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {filteredVendors.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-6 py-8 text-center text-gray-500">
                    No vendors found
                  </td>
                </tr>
              ) : (
                filteredVendors.map((vendor) => (
                  <tr key={vendor.id} className="hover:bg-gray-50 transition">
                    <td className="px-6 py-4">
                      <div className="font-semibold text-gray-800">{vendor.name}</div>
                      <div className="text-xs text-gray-500 mt-1">{vendor.email}</div>
                    </td>
                    <td className="px-6 py-4 text-gray-600">{vendor.businessType}</td>
                    <td className="px-6 py-4 font-semibold text-gray-800">{vendor.assignedStall}</td>
                    <td className="px-6 py-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(vendor.status)}`}>
                        {vendor.status}
                      </span>
                    </td>
                    <td className={`px-6 py-4 font-semibold ${getBalanceColor(vendor.accountBalance)}`}>
                      {vendor.accountBalance === 0 ? 'Paid' : `$${vendor.accountBalance} Owed`}
                    </td>
                    <td className="px-6 py-4 text-gray-600">{new Date(vendor.lastPayment).toLocaleDateString()}</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => {
                            setSelectedVendor(vendor);
                            setShowDetails(true);
                          }}
                          className="p-2 hover:bg-blue-100 rounded-lg transition"
                          title="View"
                        >
                          <Eye className="w-4 h-4 text-blue-500" />
                        </button>
                        <button className="p-2 hover:bg-orange-100 rounded-lg transition" title="Edit">
                          <Edit2 className="w-4 h-4 text-orange-500" />
                        </button>
                        <button className="p-2 hover:bg-red-100 rounded-lg transition" title="Delete">
                          <Trash2 className="w-4 h-4 text-red-500" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Vendor Details Modal */}
      {showDetails && selectedVendor && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-2xl">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">{selectedVendor.name}</h2>
            <div className="grid grid-cols-2 gap-6">
              <div>
                <h3 className="font-semibold text-gray-700 mb-3">Contact Information</h3>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <Mail className="w-4 h-4 text-gray-500" />
                    <div>
                      <p className="text-xs text-gray-600">Email</p>
                      <p className="text-gray-800">{selectedVendor.email}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone className="w-4 h-4 text-gray-500" />
                    <div>
                      <p className="text-xs text-gray-600">Phone</p>
                      <p className="text-gray-800">{selectedVendor.phone}</p>
                    </div>
                  </div>
                </div>
              </div>
              <div>
                <h3 className="font-semibold text-gray-700 mb-3">Business Details</h3>
                <div className="space-y-3">
                  <div>
                    <p className="text-xs text-gray-600">Business Type</p>
                    <p className="text-gray-800 font-semibold">{selectedVendor.businessType}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-600">Assigned Stall</p>
                    <p className="text-gray-800 font-semibold">{selectedVendor.assignedStall}</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="mt-6 pt-6 border-t">
              <h3 className="font-semibold text-gray-700 mb-3">Account Status</h3>
              <div className="grid grid-cols-3 gap-4">
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-xs text-gray-600">Status</p>
                  <p className="text-lg font-bold text-gray-800 capitalize">{selectedVendor.status}</p>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-xs text-gray-600">Account Balance</p>
                  <p className={`text-lg font-bold ${getBalanceColor(selectedVendor.accountBalance)}`}>
                    {selectedVendor.accountBalance === 0 ? '$0' : `$${selectedVendor.accountBalance}`}
                  </p>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-xs text-gray-600">Last Payment</p>
                  <p className="text-lg font-bold text-gray-800">{new Date(selectedVendor.lastPayment).toLocaleDateString()}</p>
                </div>
              </div>
            </div>
            <div className="flex justify-end gap-3 mt-6">
              <button
                onClick={() => setShowDetails(false)}
                className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition"
              >
                Close
              </button>
              <button className="px-4 py-2 bg-orange-500 hover:bg-orange-600 text-white rounded-lg transition">
                Edit Vendor
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add Vendor Modal */}
      {showAddForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-2xl">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Add New Vendor</h2>
            <form className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Vendor Name</label>
                  <input type="text" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Business Type</label>
                  <input type="text" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Email</label>
                  <input type="email" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Phone</label>
                  <input type="tel" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500" />
                </div>
                <div className="col-span-2">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Address</label>
                  <input type="text" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500" />
                </div>
              </div>
              <div className="flex justify-end gap-3 mt-6">
                <button
                  type="button"
                  onClick={() => setShowAddForm(false)}
                  className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-green-500 hover:bg-green-600 text-white rounded-lg transition"
                >
                  Save Vendor
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
