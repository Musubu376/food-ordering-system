import React, { useState } from 'react';
import {
  BarChart, Bar, LineChart, Line, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from 'recharts';
import { TrendingUp, AlertTriangle, DollarSign, Building2, User2 } from 'lucide-react';

// Mock data
const statsData = [
  { label: 'Total Monthly Revenue', value: '₱284,450', icon: DollarSign, color: 'bg-green-500' },
  { label: 'Collection Rate', value: '92%', icon: TrendingUp, color: 'bg-blue-500' },
  { label: 'Outstanding Amount', value: '₱42,500', icon: AlertTriangle, color: 'bg-red-500' },
  { label: 'Active Stalls', value: '5/5', icon: Building2, color: 'bg-purple-500' },
];

const paymentStatusData = [
  { name: 'Paid', value: 22, fill: '#28a745' },
  { name: 'Overdue', value: 3, fill: '#dc3545' },
  { name: 'Pending', value: 3, fill: '#ffc107' },
];

const revenueData = [
  { month: 'Jan', revenue: 26000 },
  { month: 'Feb', revenue: 27500 },
  { month: 'Mar', revenue: 28450 },
  { month: 'Apr', revenue: 27200 },
  { month: 'May', revenue: 29100 },
  { month: 'Jun', revenue: 28450 },
];

const collectionData = [
  { month: 'Jan', rate: 88 },
  { month: 'Feb', rate: 90 },
  { month: 'Mar', rate: 89 },
  { month: 'Apr', rate: 91 },
  { month: 'May', rate: 93 },
  { month: 'Jun', rate: 92 },
];

const recentActivity = [
  { id: 1, type: 'payment', message: 'Payment recorded from Pizzeria Roma', time: '2 hours ago' },
  { id: 2, type: 'overdue', message: 'Payment overdue - Gelato Delizioso', time: '4 hours ago' },
  { id: 3, type: 'payment', message: 'Payment recorded from Caffe Verde', time: '1 day ago' },
  { id: 4, type: 'vendor', message: 'New vendor registered - Panini House', time: '2 days ago' },
  { id: 5, type: 'payment', message: 'Payment recorded from Dolce Vita Bakery', time: '3 days ago' },
];

interface DashboardProps {
  onViewChange?: (view: string) => void;
}

export function Dashboard({ onViewChange }: DashboardProps) {
  const [selectedMetric, setSelectedMetric] = useState('revenue');

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-800">Dashboard</h1>
        <p className="text-gray-600 mt-1">Welcome to Mercato Centrale Admin Panel</p>
      </div>

      {/* Quick Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {statsData.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.label} className="bg-white rounded-lg shadow p-6 border-l-4 border-green-500">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm font-medium">{stat.label}</p>
                  <p className="text-2xl font-bold text-gray-800 mt-2">{stat.value}</p>
                </div>
                <div className={`${stat.color} p-3 rounded-lg`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Payment Status Pie Chart */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Payment Status Breakdown</h2>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={paymentStatusData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, value }) => `${name}: ${value}`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {paymentStatusData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.fill} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Monthly Revenue Chart */}
        <div className="bg-white rounded-lg shadow p-6 lg:col-span-2">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Monthly Revenue Trend</h2>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={revenueData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip formatter={(value) => `₱${value.toLocaleString()}`} />
              <Legend />
              <Line
                type="monotone"
                dataKey="revenue"
                stroke="#28a745"
                strokeWidth={2}
                dot={{ fill: '#28a745', r: 4 }}
                activeDot={{ r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Collection Rate Chart */}
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-xl font-bold text-gray-800 mb-4">Collection Rate Trend</h2>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={collectionData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis domain={[0, 100]} />
            <Tooltip formatter={(value) => `${value}%`} />
            <Legend />
            <Bar dataKey="rate" fill="#28a745" name="Collection Rate (%)" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Quick Actions & Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Quick Actions */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Quick Actions</h2>
          <div className="space-y-3">
            <button 
              onClick={() => onViewChange?.('payments')}
              className="w-full bg-green-500 hover:bg-green-600 text-white font-semibold py-2 px-4 rounded-lg transition"
            >
              Record New Payment
            </button>
            <button 
              onClick={() => onViewChange?.('overdue')}
              className="w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-4 rounded-lg transition"
            >
              View Overdue Accounts
            </button>
            <button 
              onClick={() => onViewChange?.('reports')}
              className="w-full bg-purple-500 hover:bg-purple-600 text-white font-semibold py-2 px-4 rounded-lg transition"
            >
              Generate Report
            </button>
            <button 
              onClick={() => onViewChange?.('stalls')}
              className="w-full bg-orange-500 hover:bg-orange-600 text-white font-semibold py-2 px-4 rounded-lg transition"
            >
              Add New Stall
            </button>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-white rounded-lg shadow p-6 lg:col-span-2">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Recent Activity</h2>
          <div className="space-y-3 max-h-64 overflow-y-auto">
            {recentActivity.map((activity) => (
              <div key={activity.id} className="flex items-start gap-3 pb-3 border-b last:border-b-0">
                <div className={`w-2 h-2 rounded-full mt-2 flex-shrink-0 ${
                  activity.type === 'payment' ? 'bg-green-500' :
                  activity.type === 'overdue' ? 'bg-red-500' :
                  activity.type === 'vendor' ? 'bg-blue-500' : 'bg-gray-500'
                }`} />
                <div className="flex-1">
                  <p className="text-gray-800 text-sm">{activity.message}</p>
                  <p className="text-gray-500 text-xs mt-1">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
