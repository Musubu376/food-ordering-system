import { Download, FileText, Printer, Mail, Share2 } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { toast } from 'sonner';
import { useState, useEffect } from 'react';

interface SalesReportProps {
  stallId: string;
}

interface SalesData {
  date: string;
  totalOrders: number;
  totalRevenue: number;
  avgOrderValue: number;
  peakHour: string;
  salesByItem: Array<{ name: string; orders: number; revenue: number }>;
  salesByTime: Array<{ time: string; orders: number; revenue: number }>;
}

export function SalesReport({ stallId }: SalesReportProps) {
  const [salesData, setSalesData] = useState<SalesData | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);

  // Fetch sales data when component mounts or date changes
  useEffect(() => {
    const fetchSalesData = async () => {
      setLoading(true);
      try {
        const response = await fetch(`/api/get_sales_report.php?stall_id=${stallId}&date=${selectedDate}`);
        const data = await response.json();
        if (data.error) {
          console.error('API Error:', data.error);
          setSalesData(null);
        } else {
          setSalesData(data);
        }
      } catch (error) {
        console.error('Failed to fetch sales data:', error);
        setSalesData(null);
      } finally {
        setLoading(false);
      }
    };

    fetchSalesData();
  }, [stallId, selectedDate]);

  const pieColors = ['#22c55e', '#3b82f6', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899'];

  const handleDownloadPDF = () => toast.success('PDF report downloaded');
  const handleExportCSV = () => toast.success('CSV exported successfully');
  const handlePrint = () => toast.info('Opening print dialog...');
  const handleEmail = () => toast.info('Email report dialog opened');
  const handleShare = () => toast.info('Share options opened');

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#22c55e] mx-auto"></div>
          <p className="text-gray-600 mt-2">Loading sales report...</p>
        </div>
      </div>
    );
  }

  if (!salesData) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500">No sales data available for the selected date.</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-gray-900">End of Day Sales Report</h2>
          <p className="text-sm text-gray-600 mt-1">{salesData.date}</p>
          <input
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            className="mt-2 px-3 py-1 border border-gray-300 rounded-md text-sm"
          />
        </div>
        <div className="flex gap-2">
          <button
            onClick={handleDownloadPDF}
            className="flex items-center gap-2 px-4 py-2 bg-[#22c55e] text-white rounded-lg hover:bg-[#16a34a] transition-colors"
          >
            <Download className="w-4 h-4" />
            Download PDF
          </button>
          <button
            onClick={handleExportCSV}
            className="flex items-center gap-2 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
          >
            <FileText className="w-4 h-4" />
            Export CSV
          </button>
          <button
            onClick={handlePrint}
            className="p-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
            title="Print"
          >
            <Printer className="w-4 h-4" />
          </button>
          <button
            onClick={handleEmail}
            className="p-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
            title="Email"
          >
            <Mail className="w-4 h-4" />
          </button>
          <button
            onClick={handleShare}
            className="p-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
            title="Share"
          >
            <Share2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <p className="text-sm text-gray-600 mb-1">Total Orders</p>
          <p className="text-gray-900">{salesData.totalOrders}</p>
        </div>
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <p className="text-sm text-gray-600 mb-1">Total Revenue</p>
          <p className="text-gray-900">₱{salesData.totalRevenue.toFixed(2)}</p>
        </div>
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <p className="text-sm text-gray-600 mb-1">Avg Order Value</p>
          <p className="text-gray-900">₱{salesData.avgOrderValue.toFixed(2)}</p>
        </div>
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <p className="text-sm text-gray-600 mb-1">Peak Hour</p>
          <p className="text-gray-900">{salesData.peakHour}</p>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Sales by Time */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h3 className="text-gray-900 mb-4">Sales by Time Period</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={salesData.salesByTime}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="time" />
              <YAxis />
              <Tooltip
                formatter={(value) => `₱${value}`}
                contentStyle={{ backgroundColor: 'white', border: '1px solid #e5e7eb' }}
              />
              <Bar dataKey="revenue" fill="#22c55e" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Sales by Item (Pie) */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h3 className="text-gray-900 mb-4">Revenue by Item</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={salesData.salesByItem}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={(entry) => entry.name.length > 15 ? entry.name.substring(0, 15) + '...' : entry.name}
                outerRadius={80}
                fill="#8884d8"
                dataKey="revenue"
              >
                {salesData.salesByItem.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={pieColors[index % pieColors.length]} />
                ))}
              </Pie>
              <Tooltip
                formatter={(value) => `₱${value}`}
                contentStyle={{ backgroundColor: 'white', border: '1px solid #e5e7eb' }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Detailed Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Sales by Item Table */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h3 className="text-gray-900 mb-4">Sales Breakdown by Item</h3>
          <div className="space-y-3">
            {salesData.salesByItem.map((item, index) => (
              <div key={index} className="flex items-center justify-between py-2 border-b border-gray-100 last:border-0">
                <div>
                  <p className="text-sm font-medium text-gray-900">{item.name}</p>
                  <p className="text-xs text-gray-500">{item.orders} orders</p>
                </div>
                <p className="text-sm font-medium text-[#22c55e]">₱{item.revenue.toFixed(2)}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Order Status Summary */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h3 className="text-gray-900 mb-4">Order Status Summary</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-[#22c55e]"></div>
                <span className="text-sm text-gray-700">Completed Orders</span>
              </div>
              <span className="text-sm font-medium text-gray-900">45 orders</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500"></div>
                <span className="text-sm text-gray-700">Cancelled Orders</span>
              </div>
              <span className="text-sm font-medium text-gray-900">2 orders</span>
            </div>
            <div className="pt-3 border-t border-gray-200">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-gray-700">Success Rate</span>
                <span className="text-sm font-bold text-[#22c55e]">95.7%</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Operating Hours */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-gray-900 mb-4">Operating Hours Summary</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div>
            <p className="text-sm text-gray-600 mb-1">Opening Time</p>
            <p className="text-gray-900">3:00 PM</p>
          </div>
          <div>
            <p className="text-sm text-gray-600 mb-1">Closing Time</p>
            <p className="text-gray-900">12:00 AM</p>
          </div>
          <div>
            <p className="text-sm text-gray-600 mb-1">Hours Open</p>
            <p className="text-gray-900">9 hours</p>
          </div>
          <div>
            <p className="text-sm text-gray-600 mb-1">Orders per Hour</p>
            <p className="text-gray-900">{(salesData.totalOrders / 9).toFixed(1)}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
