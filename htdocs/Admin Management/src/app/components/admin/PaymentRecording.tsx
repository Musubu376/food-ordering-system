import React, { useState } from 'react';
import { Plus, Search, Edit2, Trash2, Eye, Download } from 'lucide-react';

interface Payment {
  id: string;
  date: string;
  vendor: string;
  stall: string;
  amount: number;
  method: 'cash' | 'bank_transfer' | 'check';
  receipt: string;
  status: 'completed' | 'pending' | 'failed';
  notes?: string;
}

const mockPayments: Payment[] = [
  {
    id: '1',
    date: '2024-06-05',
    vendor: 'Maria Santos',
    stall: '☕ Binhí Coffee Menu',
    amount: 8500,
    method: 'bank_transfer',
    receipt: 'RCP001',
    status: 'completed',
    notes: 'June rental payment',
  },
  {
    id: '2',
    date: '2024-06-05',
    vendor: 'Roberto Cruz',
    stall: '🌭 Hungarian Supreme Menu',
    amount: 7500,
    method: 'cash',
    receipt: 'RCP002',
    status: 'completed',
    notes: 'June rental payment',
  },
  {
    id: '3',
    date: '2024-06-10',
    vendor: 'Min-jun Park',
    stall: '🇰🇷 KOREAN STREET FOOD (K-POP MENU)',
    amount: 8000,
    method: 'check',
    receipt: 'RCP003',
    status: 'completed',
    notes: 'June rental payment',
  },
];

export function PaymentRecording() {
  const [payments, setPayments] = useState(mockPayments);
  const [showAddForm, setShowAddForm] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterMethod, setFilterMethod] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');
  const [formData, setFormData] = useState({
    vendor: '',
    stall: '',
    amount: '',
    method: 'bank_transfer',
    receipt: '',
    notes: '',
  });

  const filteredPayments = payments.filter((payment) => {
    const matchesSearch =
      payment.vendor.toLowerCase().includes(searchTerm.toLowerCase()) ||
      payment.stall.toLowerCase().includes(searchTerm.toLowerCase()) ||
      payment.receipt.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesMethod = filterMethod === 'all' || payment.method === filterMethod;
    const matchesStatus = filterStatus === 'all' || payment.status === filterStatus;
    return matchesSearch && matchesMethod && matchesStatus;
  });

  const handleAddPayment = (e: React.FormEvent) => {
    e.preventDefault();
    const newPayment: Payment = {
      id: String(payments.length + 1),
      date: new Date().toISOString().split('T')[0],
      vendor: formData.vendor,
      stall: formData.stall,
      amount: Number(formData.amount),
      method: formData.method as 'cash' | 'bank_transfer' | 'check',
      receipt: formData.receipt,
      status: 'completed',
      notes: formData.notes,
    };
    setPayments([newPayment, ...payments]);
    setShowAddForm(false);
    setFormData({ vendor: '', stall: '', amount: '', method: 'bank_transfer', receipt: '', notes: '' });
  };

  const getMethodColor = (method: string) => {
    switch (method) {
      case 'cash':
        return 'bg-green-100 text-green-800';
      case 'bank_transfer':
        return 'bg-blue-100 text-blue-800';
      case 'check':
        return 'bg-purple-100 text-purple-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'failed':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const totalAmount = payments.reduce((sum, p) => sum + p.amount, 0);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Payment Recording</h1>
          <p className="text-gray-600 mt-1">Record and track rental payments</p>
        </div>
        <button
          onClick={() => setShowAddForm(true)}
          className="flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white font-semibold py-2 px-4 rounded-lg transition"
        >
          <Plus className="w-5 h-5" />
          Record Payment
        </button>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white rounded-lg shadow p-6">
          <p className="text-gray-600 text-sm font-medium">Total Payments This Month</p>
          <p className="text-2xl font-bold text-green-600 mt-2">₱{totalAmount.toLocaleString()}</p>
          <p className="text-gray-500 text-xs mt-2">{payments.length} transactions</p>
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <p className="text-gray-600 text-sm font-medium">Bank Transfer</p>
          <p className="text-2xl font-bold text-blue-600 mt-2">
            ₱{payments.filter((p) => p.method === 'bank_transfer').reduce((sum, p) => sum + p.amount, 0).toLocaleString()}
          </p>
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <p className="text-gray-600 text-sm font-medium">Cash Payments</p>
          <p className="text-2xl font-bold text-green-600 mt-2">
            ₱{payments.filter((p) => p.method === 'cash').reduce((sum, p) => sum + p.amount, 0).toLocaleString()}
          </p>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="bg-white rounded-lg shadow p-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search vendor or receipt..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>
          <div>
            <select
              value={filterMethod}
              onChange={(e) => setFilterMethod(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
            >
              <option value="all">All Methods</option>
              <option value="cash">Cash</option>
              <option value="bank_transfer">Bank Transfer</option>
              <option value="check">Check</option>
            </select>
          </div>
          <div>
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
            >
              <option value="all">All Status</option>
              <option value="completed">Completed</option>
              <option value="pending">Pending</option>
              <option value="failed">Failed</option>
            </select>
          </div>
          <div className="text-right text-sm text-gray-600 pt-2">
            {filteredPayments.length} payment{filteredPayments.length !== 1 ? 's' : ''} found
          </div>
        </div>
      </div>

      {/* Payments Table */}
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b">
              <tr>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Date</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Vendor</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Stall</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Amount</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Method</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Receipt</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Status</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {filteredPayments.length === 0 ? (
                <tr>
                  <td colSpan={8} className="px-6 py-8 text-center text-gray-500">
                    No payments found
                  </td>
                </tr>
              ) : (
                filteredPayments.map((payment) => (
                  <tr key={payment.id} className="hover:bg-gray-50 transition">
                    <td className="px-6 py-4 text-gray-600">{new Date(payment.date).toLocaleDateString()}</td>
                    <td className="px-6 py-4 font-semibold text-gray-800">{payment.vendor}</td>
                    <td className="px-6 py-4 text-gray-600">{payment.stall}</td>
                    <td className="px-6 py-4 font-bold text-green-600">₱{payment.amount.toLocaleString()}</td>
                    <td className="px-6 py-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getMethodColor(payment.method)}`}>
                        {payment.method.replace('_', ' ')}
                      </span>
                    </td>
                    <td className="px-6 py-4 font-mono text-gray-800">{payment.receipt}</td>
                    <td className="px-6 py-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(payment.status)}`}>
                        {payment.status}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <button className="p-2 hover:bg-blue-100 rounded-lg transition" title="View">
                          <Eye className="w-4 h-4 text-blue-500" />
                        </button>
                        <button className="p-2 hover:bg-blue-100 rounded-lg transition" title="Download Receipt">
                          <Download className="w-4 h-4 text-blue-500" />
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

      {/* Record Payment Modal */}
      {showAddForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-2xl">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Record New Payment</h2>
            <form onSubmit={handleAddPayment} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Vendor</label>
                  <select
                    value={formData.vendor}
                    onChange={(e) => setFormData({ ...formData, vendor: e.target.value })}
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                  >
                    <option value="">Select Vendor</option>
                    <option value="Marco Rossi">Marco Rossi - Pizzeria Roma</option>
                    <option value="Anna Bianchi">Anna Bianchi - Caffe Verde</option>
                    <option value="Giulio Verdi">Giulio Verdi - Gelato Delizioso</option>
                    <option value="Sofia Moretti">Sofia Moretti - Panini House</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Stall Name</label>
                  <input
                    type="text"
                    value={formData.stall}
                    onChange={(e) => setFormData({ ...formData, stall: e.target.value })}
                    placeholder="Auto-filled from vendor"
                    readOnly
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-100 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Amount (₱)</label>
                  <input
                    type="number"
                    value={formData.amount}
                    onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Payment Method</label>
                  <select
                    value={formData.method}
                    onChange={(e) => setFormData({ ...formData, method: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                  >
                    <option value="bank_transfer">Bank Transfer</option>
                    <option value="cash">Cash</option>
                    <option value="check">Check</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Receipt Number</label>
                  <input
                    type="text"
                    value={formData.receipt}
                    onChange={(e) => setFormData({ ...formData, receipt: e.target.value })}
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Notes</label>
                <textarea
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  rows={3}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                  placeholder="Any notes about this payment..."
                />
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
                  Record Payment
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
