import React, { useState } from 'react';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Download, FileText } from 'lucide-react';

const monthlyData = [
  { month: 'January', revenue: 26000, collected: 26000, outstanding: 0 },
  { month: 'February', revenue: 27500, collected: 25500, outstanding: 2000 },
  { month: 'March', revenue: 28450, collected: 28450, outstanding: 0 },
  { month: 'April', revenue: 27200, collected: 25200, outstanding: 2000 },
  { month: 'May', revenue: 29100, collected: 28100, outstanding: 1000 },
  { month: 'June', revenue: 28450, collected: 27500, outstanding: 950 },
];

const occupancyData = [
  { name: 'Occupied', value: 5, fill: '#28a745' },
  { name: 'Vacant', value: 0, fill: '#dc3545' },
];

const vendorPerformance = [
  { vendor: '☕ Binhí Coffee Menu', onTimeRate: 100, totalPayments: 6 },
  { vendor: '🌭 Hungarian Supreme Menu', onTimeRate: 100, totalPayments: 6 },
  { vendor: '🥙 Turkish Shawarma & Biryani', onTimeRate: 67, totalPayments: 6 },
  { vendor: '🥟 ILOCOS EMPANADA', onTimeRate: 83, totalPayments: 6 },
  { vendor: '🇰🇷 KOREAN STREET FOOD', onTimeRate: 100, totalPayments: 6 },
];

export function Reports() {
  const [selectedReport, setSelectedReport] = useState<'monthly' | 'payment-status' | 'overdue' | 'occupancy' | 'vendor-performance'>('monthly');
  const [exportFormat, setExportFormat] = useState<'pdf' | 'csv'>('pdf');

  const handleExport = () => {
    alert(`Exporting report as ${exportFormat.toUpperCase()}...`);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Reports</h1>
          <p className="text-gray-600 mt-1">Generate and manage rental reports</p>
        </div>
        <div className="flex gap-3">
          <select
            value={exportFormat}
            onChange={(e) => setExportFormat(e.target.value as 'pdf' | 'csv')}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
          >
            <option value="pdf">Export as PDF</option>
            <option value="csv">Export as CSV</option>
          </select>
          <button
            onClick={handleExport}
            className="flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white font-semibold py-2 px-4 rounded-lg transition"
          >
            <Download className="w-5 h-5" />
            Export Report
          </button>
        </div>
      </div>

      {/* Report Selection */}
      <div className="grid grid-cols-5 gap-3">
        {[
          { id: 'monthly', label: 'Monthly Rental', icon: '📊' },
          { id: 'payment-status', label: 'Payment Status', icon: '💰' },
          { id: 'overdue', label: 'Overdue Accounts', icon: '⚠️' },
          { id: 'occupancy', label: 'Stall Occupancy', icon: '🏢' },
          { id: 'vendor-performance', label: 'Vendor Performance', icon: '⭐' },
        ].map((report) => (
          <button
            key={report.id}
            onClick={() => setSelectedReport(report.id as any)}
            className={`p-4 rounded-lg transition border-2 ${
              selectedReport === report.id
                ? 'bg-green-50 border-green-500 shadow-lg'
                : 'bg-white border-gray-200 hover:border-green-300'
            }`}
          >
            <div className="text-2xl mb-2">{report.icon}</div>
            <p className="text-sm font-semibold text-gray-800">{report.label}</p>
          </button>
        ))}
      </div>

      {/* Monthly Rental Report */}
      {selectedReport === 'monthly' && (
        <div className="space-y-6">
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Monthly Revenue & Collections</h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip formatter={(value) => `₱${value.toLocaleString()}`} />
                <Legend />
                <Bar dataKey="revenue" fill="#28a745" name="Expected Revenue" />
                <Bar dataKey="collected" fill="#20c997" name="Collected" />
                <Bar dataKey="outstanding" fill="#dc3545" name="Outstanding" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="grid grid-cols-4 gap-4">
            <div className="bg-white rounded-lg shadow p-6">
              <p className="text-gray-600 text-sm font-medium">Total Revenue (YTD)</p>
              <p className="text-2xl font-bold text-green-600 mt-2">₱1,751,000</p>
              <p className="text-gray-500 text-xs mt-2">6 months</p>
            </div>
            <div className="bg-white rounded-lg shadow p-6">
              <p className="text-gray-600 text-sm font-medium">Total Collected (YTD)</p>
              <p className="text-2xl font-bold text-green-600 mt-2">₱1,707,500</p>
              <p className="text-gray-500 text-xs mt-2">97.5% collection rate</p>
            </div>
            <div className="bg-white rounded-lg shadow p-6">
              <p className="text-gray-600 text-sm font-medium">Outstanding (YTD)</p>
              <p className="text-2xl font-bold text-red-600 mt-2">₱43,500</p>
              <p className="text-gray-500 text-xs mt-2">2.5% of total</p>
            </div>
            <div className="bg-white rounded-lg shadow p-6">
              <p className="text-gray-600 text-sm font-medium">Average Monthly</p>
              <p className="text-2xl font-bold text-blue-600 mt-2">₱291,833</p>
              <p className="text-gray-500 text-xs mt-2">Per month average</p>
            </div>
          </div>
        </div>
      )}

      {/* Payment Status Report */}
      {selectedReport === 'payment-status' && (
        <div className="space-y-6">
          <div className="grid grid-cols-3 gap-6">
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-xl font-bold text-gray-800 mb-4">Payment Status Distribution</h2>
              <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                  <Pie
                    data={[
                      { name: 'Paid', value: 22, fill: '#28a745' },
                      { name: 'Pending', value: 3, fill: '#ffc107' },
                      { name: 'Overdue', value: 3, fill: '#dc3545' },
                    ]}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, value }) => `${name}: ${value}`}
                    outerRadius={80}
                    dataKey="value"
                  >
                    <Cell fill="#28a745" />
                    <Cell fill="#ffc107" />
                    <Cell fill="#dc3545" />
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div className="bg-white rounded-lg shadow p-6 col-span-2">
              <h2 className="text-xl font-bold text-gray-800 mb-4">Current Payment Status</h2>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-green-50 rounded-lg border border-green-200">
                  <div>
                    <p className="font-semibold text-green-900">Paid On Time</p>
                    <p className="text-sm text-green-700">22 vendors</p>
                  </div>
                  <p className="text-3xl font-bold text-green-600">78.6%</p>
                </div>
                <div className="flex items-center justify-between p-4 bg-yellow-50 rounded-lg border border-yellow-200">
                  <div>
                    <p className="font-semibold text-yellow-900">Pending Payment</p>
                    <p className="text-sm text-yellow-700">3 vendors</p>
                  </div>
                  <p className="text-3xl font-bold text-yellow-600">10.7%</p>
                </div>
                <div className="flex items-center justify-between p-4 bg-red-50 rounded-lg border border-red-200">
                  <div>
                    <p className="font-semibold text-red-900">Overdue</p>
                    <p className="text-sm text-red-700">3 vendors</p>
                  </div>
                  <p className="text-3xl font-bold text-red-600">10.7%</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Overdue Report */}
      {selectedReport === 'overdue' && (
        <div className="space-y-6">
          <div className="bg-red-50 border-2 border-red-200 rounded-lg p-6">
            <h2 className="text-xl font-bold text-red-900 mb-4">Overdue Accounts Summary</h2>
            <div className="grid grid-cols-3 gap-4">
              <div>
                <p className="text-sm text-red-700">Total Overdue Amount</p>
                <p className="text-2xl font-bold text-red-600">₱23,000</p>
              </div>
              <div>
                <p className="text-sm text-red-700">Number of Overdue Accounts</p>
                <p className="text-2xl font-bold text-red-600">3</p>
              </div>
              <div>
                <p className="text-sm text-red-700">Average Days Overdue</p>
                <p className="text-2xl font-bold text-red-600">17 days</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow overflow-hidden">
            <table className="w-full">
              <thead className="bg-gray-50 border-b">
                <tr>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Vendor</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Stall</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Amount Owed</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Days Overdue</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Last Payment</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                <tr>
                  <td className="px-6 py-4 font-semibold text-gray-800">Amir Hassan</td>
                  <td className="px-6 py-4 text-gray-600">🥙 Authentic Turkish Shawarma & Biryani</td>
                  <td className="px-6 py-4 font-bold text-red-600">₱9,000</td>
                  <td className="px-6 py-4 text-red-600">28</td>
                  <td className="px-6 py-4 text-gray-600">May 15, 2024</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 font-semibold text-gray-800">Roberto Cruz</td>
                  <td className="px-6 py-4 text-gray-600">🌭 Hungarian Supreme Menu</td>
                  <td className="px-6 py-4 font-bold text-red-600">₱7,500</td>
                  <td className="px-6 py-4 text-red-600">15</td>
                  <td className="px-6 py-4 text-gray-600">May 20, 2024</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 font-semibold text-gray-800">Angela Reyes</td>
                  <td className="px-6 py-4 text-gray-600">🥟 ILOCOS EMPANADA - El Angelicious</td>
                  <td className="px-6 py-4 font-bold text-red-600">₱6,500</td>
                  <td className="px-6 py-4 text-red-600">8</td>
                  <td className="px-6 py-4 text-gray-600">June 2, 2024</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Occupancy Report */}
      {selectedReport === 'occupancy' && (
        <div className="space-y-6">
          <div className="grid grid-cols-4 gap-4">
            <div className="bg-white rounded-lg shadow p-6">
              <p className="text-gray-600 text-sm font-medium">Total Stalls</p>
              <p className="text-2xl font-bold text-gray-800 mt-2">28</p>
            </div>
            <div className="bg-green-50 rounded-lg shadow p-6 border-l-4 border-green-500">
              <p className="text-gray-600 text-sm font-medium">Occupied</p>
              <p className="text-2xl font-bold text-green-600 mt-2">24</p>
              <p className="text-xs text-gray-500 mt-2">85.7% occupancy rate</p>
            </div>
            <div className="bg-red-50 rounded-lg shadow p-6 border-l-4 border-red-500">
              <p className="text-gray-600 text-sm font-medium">Vacant</p>
              <p className="text-2xl font-bold text-red-600 mt-2">3</p>
            </div>
            <div className="bg-yellow-50 rounded-lg shadow p-6 border-l-4 border-yellow-500">
              <p className="text-gray-600 text-sm font-medium">Maintenance</p>
              <p className="text-2xl font-bold text-yellow-600 mt-2">1</p>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Occupancy Distribution</h2>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={occupancyData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name}: ${value}`}
                  outerRadius={100}
                  dataKey="value"
                >
                  {occupancyData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {/* Vendor Performance Report */}
      {selectedReport === 'vendor-performance' && (
        <div className="space-y-6">
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Vendor On-Time Payment Rate</h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={vendorPerformance}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="vendor" angle={-45} textAnchor="end" height={80} />
                <YAxis domain={[0, 100]} label={{ value: 'On-Time Rate (%)', angle: -90, position: 'insideLeft' }} />
                <Tooltip formatter={(value) => `${value}%`} />
                <Bar dataKey="onTimeRate" fill="#28a745" name="On-Time Rate (%)" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-white rounded-lg shadow overflow-hidden">
            <table className="w-full">
              <thead className="bg-gray-50 border-b">
                <tr>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Vendor</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Total Payments</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">On-Time Rate</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Performance</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {vendorPerformance.map((vendor) => (
                  <tr key={vendor.vendor} className="hover:bg-gray-50">
                    <td className="px-6 py-4 font-semibold text-gray-800">{vendor.vendor}</td>
                    <td className="px-6 py-4 text-gray-600">{vendor.totalPayments}</td>
                    <td className="px-6 py-4 font-bold text-gray-800">{vendor.onTimeRate}%</td>
                    <td className="px-6 py-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        vendor.onTimeRate === 100 ? 'bg-green-100 text-green-800' :
                        vendor.onTimeRate >= 80 ? 'bg-blue-100 text-blue-800' :
                        'bg-orange-100 text-orange-800'
                      }`}>
                        {vendor.onTimeRate === 100 ? 'Excellent' : vendor.onTimeRate >= 80 ? 'Good' : 'Needs Attention'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
