import React, { useState } from 'react';
import { Plus, Search, Edit2, Trash2, Eye, ChevronDown } from 'lucide-react';

interface Stall {
  id: string;
  name: string;
  location: string;
  category: string;
  monthlyRent: number;
  vendor: string;
  vendorEmail: string;
  vendorPhone: string;
  vendorAddress: string;
  status: 'active' | 'inactive' | 'maintenance';
  lastPayment: string;
  paymentStatus: 'paid' | 'overdue' | 'pending';
}

const mockStalls: Stall[] = [
  {
    id: '1',
    name: '☕ Binhí Coffee Menu',
    location: 'A1',
    category: 'Coffee',
    monthlyRent: 8500,
    vendor: 'Maria Santos',
    vendorEmail: 'maria.santos@binhicoffee.com',
    vendorPhone: '+63 917 123 4567',
    vendorAddress: 'Makati City, Metro Manila',
    status: 'active',
    lastPayment: '2024-06-01',
    paymentStatus: 'paid',
  },
  {
    id: '2',
    name: '🌭 Hungarian Supreme Menu',
    location: 'B2',
    category: 'Fast Food',
    monthlyRent: 7500,
    vendor: 'Roberto Cruz',
    vendorEmail: 'roberto.cruz@hungariansupreme.com',
    vendorPhone: '+63 918 234 5678',
    vendorAddress: 'Quezon City, Metro Manila',
    status: 'active',
    lastPayment: '2024-06-05',
    paymentStatus: 'paid',
  },
  {
    id: '3',
    name: '🥙 Authentic Turkish Shawarma & Biryani',
    location: 'C3',
    category: 'Mediterranean',
    monthlyRent: 9000,
    vendor: 'Amir Hassan',
    vendorEmail: 'amir.hassan@turkishflavors.com',
    vendorPhone: '+63 919 345 6789',
    vendorAddress: 'BGC, Taguig City, Metro Manila',
    status: 'active',
    lastPayment: '2024-05-15',
    paymentStatus: 'overdue',
  },
  {
    id: '4',
    name: '🥟 ILOCOS EMPANADA - El Angelicious',
    location: 'D4',
    category: 'Filipino',
    monthlyRent: 6500,
    vendor: 'Angela Reyes',
    vendorEmail: 'angela.reyes@elangelicious.com',
    vendorPhone: '+63 920 456 7890',
    vendorAddress: 'Pasig City, Metro Manila',
    status: 'active',
    lastPayment: '2024-06-10',
    paymentStatus: 'pending',
  },
  {
    id: '5',
    name: '🇰🇷 KOREAN STREET FOOD (K-POP MENU)',
    location: 'E5',
    category: 'Korean',
    monthlyRent: 8000,
    vendor: 'Min-jun Park',
    vendorEmail: 'minjun.park@kpopmenu.com',
    vendorPhone: '+63 921 567 8901',
    vendorAddress: 'Ortigas, Pasig City, Metro Manila',
    status: 'active',
    lastPayment: '2024-06-08',
    paymentStatus: 'paid',
  },
];

export function StallsManagement() {
  const [stalls, setStalls] = useState(mockStalls);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');
  const [showAddForm, setShowAddForm] = useState(false);
  const [selectedStall, setSelectedStall] = useState<Stall | null>(null);

  const filteredStalls = stalls.filter((stall) => {
    const matchesSearch =
      stall.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      stall.location.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = filterCategory === 'all' || stall.category === filterCategory;
    const matchesStatus = filterStatus === 'all' || stall.status === filterStatus;
    return matchesSearch && matchesCategory && matchesStatus;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-green-100 text-green-800';
      case 'inactive':
        return 'bg-gray-100 text-gray-800';
      case 'maintenance':
        return 'bg-yellow-100 text-yellow-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getPaymentStatusColor = (status: string) => {
    switch (status) {
      case 'paid':
        return 'bg-green-100 text-green-800';
      case 'overdue':
        return 'bg-red-100 text-red-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Stalls Management</h1>
          <p className="text-gray-600 mt-1">Manage all food stalls and rental information</p>
        </div>
        <button
          onClick={() => setShowAddForm(true)}
          className="flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white font-semibold py-2 px-4 rounded-lg transition"
        >
          <Plus className="w-5 h-5" />
          Add New Stall
        </button>
      </div>

      {/* Search and Filters */}
      <div className="bg-white rounded-lg shadow p-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search stalls or location..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>
          <div>
            <select
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
            >
              <option value="all">All Categories</option>
              <option value="Coffee">Coffee</option>
              <option value="Fast Food">Fast Food</option>
              <option value="Mediterranean">Mediterranean</option>
              <option value="Filipino">Filipino</option>
              <option value="Korean">Korean</option>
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
              <option value="inactive">Inactive</option>
              <option value="maintenance">Maintenance</option>
            </select>
          </div>
          <div className="text-right text-sm text-gray-600 pt-2">
            {filteredStalls.length} stall{filteredStalls.length !== 1 ? 's' : ''} found
          </div>
        </div>
      </div>

      {/* Stalls Table */}
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b">
              <tr>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Stall Name</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Location</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Category</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Vendor</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Monthly Rent</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Status</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Payment</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {filteredStalls.length === 0 ? (
                <tr>
                  <td colSpan={8} className="px-6 py-8 text-center text-gray-500">
                    No stalls found
                  </td>
                </tr>
              ) : (
                filteredStalls.map((stall) => (
                  <tr key={stall.id} className="hover:bg-gray-50 transition">
                    <td className="px-6 py-4 font-semibold text-gray-800">{stall.name}</td>
                    <td className="px-6 py-4 text-gray-600">{stall.location}</td>
                    <td className="px-6 py-4 text-gray-600">{stall.category}</td>
                    <td className="px-6 py-4 text-gray-600">{stall.vendor}</td>
                    <td className="px-6 py-4 font-semibold text-gray-800">₱{stall.monthlyRent.toLocaleString()}</td>
                    <td className="px-6 py-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(stall.status)}`}>
                        {stall.status}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getPaymentStatusColor(stall.paymentStatus)}`}>
                        {stall.paymentStatus}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <button className="p-2 hover:bg-blue-100 rounded-lg transition" title="View">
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

      {/* Add/Edit Stall Modal */}
      {showAddForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-2xl">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Add New Stall</h2>
            <form className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Stall Name</label>
                  <input type="text" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Location</label>
                  <input type="text" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Category</label>
                  <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500">
                    <option>Italian</option>
                    <option>Coffee</option>
                    <option>Desserts</option>
                    <option>Sandwiches</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Monthly Rent (₱)</label>
                  <input type="number" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Vendor</label>
                  <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500">
                    <option>Maria Santos</option>
                    <option>Roberto Cruz</option>
                    <option>Amir Hassan</option>
                    <option>Angela Reyes</option>
                    <option>Min-jun Park</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Status</label>
                  <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500">
                    <option>Active</option>
                    <option>Inactive</option>
                    <option>Maintenance</option>
                  </select>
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
                  Save Stall
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
