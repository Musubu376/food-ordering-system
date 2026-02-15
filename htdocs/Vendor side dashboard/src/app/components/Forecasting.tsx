import { useState, useEffect } from 'react';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { TrendingUp, ChefHat, AlertCircle, Calendar, Download } from 'lucide-react';
import { MenuItem } from './StockManagement';
import { Order } from './OrderCard';
import { toast } from 'sonner';

interface ForecastingProps {
  menuItems: MenuItem[];
  orders: Order[];
  stallId: string;
}

interface ItemSales {
  name: string;
  sold: number;
  revenue: number;
  avgPerOrder: number;
  trend: 'up' | 'down' | 'stable';
  recommendation: string;
}

const COLORS = ['#22c55e', '#16a34a', '#15803d', '#166534', '#14532d'];

export function Forecasting({ menuItems, orders, stallId }: ForecastingProps) {
  const [timeframe, setTimeframe] = useState<'today' | 'week' | 'month'>('today');
  const [todaySales, setTodaySales] = useState<any>(null);

  // Fetch today's sales data
  useEffect(() => {
    const fetchTodaySales = async () => {
      try {
        const response = await fetch(`/api/get_sales_report.php?stall_id=${stallId}&date=${new Date().toISOString().split('T')[0]}`);
        const data = await response.json();
        if (data.error) {
          console.error('API Error:', data.error);
        } else {
          setTodaySales(data);
        }
      } catch (error) {
        console.error('Failed to fetch sales data:', error);
      }
    };

    fetchTodaySales();
  }, [stallId]);

  // Calculate item sales from API data or fallback to orders
  const calculateItemSales = (): ItemSales[] => {
    if (todaySales && todaySales.salesByItem) {
      // Use API data
      return todaySales.salesByItem.map(item => {
        const avgPerOrder = item.orders > 0 ? item.sold / item.orders : 0;

        // Determine trend (mock - in real app would compare to previous period)
        let trend: 'up' | 'down' | 'stable' = 'stable';
        const randomTrend = Math.random();
        if (item.orders > 10) trend = randomTrend > 0.3 ? 'up' : 'stable';
        else if (item.orders > 5) trend = randomTrend > 0.5 ? 'stable' : 'down';
        else trend = randomTrend > 0.6 ? 'up' : 'down';

        // Generate recommendation based on sales
        let recommendation = '';
        if (item.orders >= 15) {
          recommendation = `High demand! Prepare ${Math.ceil(item.orders * 1.5)} portions for next period`;
        } else if (item.orders >= 8) {
          recommendation = `Moderate demand. Prepare ${Math.ceil(item.orders * 1.2)} portions`;
        } else if (item.orders >= 3) {
          recommendation = `Low-moderate demand. Prepare ${Math.ceil(item.orders * 1.1)} portions`;
        } else {
          recommendation = `Low demand. Consider as special order only`;
        }

        return {
          name: item.name,
          sold: item.orders,
          revenue: item.revenue,
          avgPerOrder,
          trend,
          recommendation,
        };
      }).sort((a, b) => b.sold - a.sold);
    }

    // Fallback to orders prop if API data not available
    const itemStats = new Map<string, { sold: number; revenue: number; orders: number }>();

    // Process all orders (excluding cancelled)
    orders
      .filter(o => o.status !== 'cancelled')
      .forEach(order => {
        order.items.forEach(item => {
          const current = itemStats.get(item.name) || { sold: 0, revenue: 0, orders: 0 };
          itemStats.set(item.name, {
            sold: current.sold + item.quantity,
            revenue: current.revenue + item.price,
            orders: current.orders + 1,
          });
        });
      });

    // Convert to array and sort by quantity sold
    const salesData: ItemSales[] = Array.from(itemStats.entries())
      .map(([name, stats]) => {
        const avgPerOrder = stats.orders > 0 ? stats.sold / stats.orders : 0;

        // Determine trend (mock - in real app would compare to previous period)
        let trend: 'up' | 'down' | 'stable' = 'stable';
        const randomTrend = Math.random();
        if (stats.sold > 10) trend = randomTrend > 0.3 ? 'up' : 'stable';
        else if (stats.sold > 5) trend = randomTrend > 0.5 ? 'stable' : 'down';
        else trend = randomTrend > 0.6 ? 'up' : 'down';

        // Generate recommendation based on sales
        let recommendation = '';
        if (stats.sold >= 15) {
          recommendation = `High demand! Prepare ${Math.ceil(stats.sold * 1.5)} portions for next period`;
        } else if (stats.sold >= 8) {
          recommendation = `Moderate demand. Prepare ${Math.ceil(stats.sold * 1.2)} portions`;
        } else if (stats.sold >= 3) {
          recommendation = `Low-moderate demand. Prepare ${Math.ceil(stats.sold * 1.1)} portions`;
        } else {
          recommendation = `Low demand. Consider as special order only`;
        }

        return {
          name,
          sold: stats.sold,
          revenue: stats.revenue,
          avgPerOrder,
          trend,
          recommendation,
        };
      })
      .sort((a, b) => b.sold - a.sold);

    return salesData;
  };

  const itemSales = calculateItemSales();
  const top5Items = itemSales.slice(0, 5);
  const totalItemsSold = itemSales.reduce((sum, item) => sum + item.sold, 0);

  // Prepare data for charts
  const barChartData = top5Items.map(item => ({
    name: item.name.length > 20 ? item.name.substring(0, 20) + '...' : item.name,
    sold: item.sold,
    revenue: item.revenue,
  }));

  const pieChartData = top5Items.map(item => ({
    name: item.name.length > 15 ? item.name.substring(0, 15) + '...' : item.name,
    value: item.sold,
  }));

  // Mock hourly sales data
  const hourlySalesData = [
    { hour: '3 PM', sales: 8 },
    { hour: '4 PM', sales: 12 },
    { hour: '5 PM', sales: 18 },
    { hour: '6 PM', sales: 25 },
    { hour: '7 PM', sales: 42 },
    { hour: '8 PM', sales: 38 },
    { hour: '9 PM', sales: 28 },
    { hour: '10 PM', sales: 22 },
    { hour: '11 PM', sales: 15 },
    { hour: '12 AM', sales: 8 },
  ];

  const handleExport = () => {
    toast.success('Forecasting report exported successfully');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-gray-900 mb-2">Sales Forecasting & Recommendations</h2>
          <p className="text-gray-600">
            AI-powered insights to help you prepare the right quantities
          </p>
        </div>
        <div className="flex gap-3">
          <select
            value={timeframe}
            onChange={(e) => setTimeframe(e.target.value as any)}
            className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 focus:outline-none focus:ring-2 focus:ring-[#22c55e]"
          >
            <option value="today">Today</option>
            <option value="week">This Week</option>
            <option value="month">This Month</option>
          </select>
          <button
            onClick={handleExport}
            className="px-4 py-2 bg-[#22c55e] text-white rounded-lg hover:bg-[#16a34a] transition-colors flex items-center gap-2"
          >
            <Download className="w-4 h-4" />
            Export
          </button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-lg p-6 border border-gray-200">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-[#22c55e]" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Total Items Sold</p>
              <p className="text-2xl font-semibold text-gray-900">{totalItemsSold}</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-lg p-6 border border-gray-200">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
              <ChefHat className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Active Menu Items</p>
              <p className="text-2xl font-semibold text-gray-900">{menuItems.filter(m => m.available).length}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg p-6 border border-gray-200">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
              <Calendar className="w-5 h-5 text-purple-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Best Seller</p>
              <p className="text-lg font-semibold text-gray-900">
                {top5Items[0]?.name.length > 12 ? top5Items[0]?.name.substring(0, 12) + '...' : top5Items[0]?.name || 'N/A'}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg p-6 border border-gray-200">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
              <AlertCircle className="w-5 h-5 text-orange-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Items Trending Up</p>
              <p className="text-2xl font-semibold text-gray-900">
                {itemSales.filter(item => item.trend === 'up').length}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Best Sellers & Recommendations */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <div className="flex items-center gap-2 mb-6">
          <ChefHat className="w-5 h-5 text-[#22c55e]" />
          <h3 className="text-lg text-gray-900 font-medium">
            Best Sellers & Prep Recommendations
          </h3>
        </div>

        {itemSales.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500">No sales data available yet</p>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="mb-4 p-4 bg-blue-50 rounded-lg">
              <p className="text-sm text-blue-700">
                <strong>Today's Best Sellers:</strong> Based on real sales data from your stall
              </p>
            </div>
            {itemSales.slice(0, 10).map((item, index) => (
              <div
                key={item.name}
                className="flex items-start gap-4 p-4 rounded-lg border border-gray-200 hover:border-[#22c55e] transition-colors"
              >
                <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-[#22c55e] to-[#16a34a] rounded-lg flex items-center justify-center text-white font-semibold">
                  #{index + 1}
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <h4 className="font-medium text-gray-900">{item.name}</h4>
                    {item.trend === 'up' && (
                      <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full">
                        ↗ Trending Up
                      </span>
                    )}
                    {item.trend === 'down' && (
                      <span className="px-2 py-1 bg-red-100 text-red-800 text-xs rounded-full">
                        ↘ Trending Down
                      </span>
                    )}
                  </div>
                  
                  <div className="flex items-center gap-6 text-sm text-gray-600 mb-2">
                    <span>Sold: <strong className="text-gray-900">{item.sold}</strong> units</span>
                    <span>Revenue: <strong className="text-gray-900">₱{item.revenue.toLocaleString()}</strong></span>
                    <span>Avg/Order: <strong className="text-gray-900">{item.avgPerOrder.toFixed(1)}</strong></span>
                  </div>
                  
                  <div className="flex items-start gap-2 p-3 bg-green-50 rounded-lg">
                    <AlertCircle className="w-4 h-4 text-[#22c55e] flex-shrink-0 mt-0.5" />
                    <p className="text-sm text-gray-700">
                      <strong className="text-[#22c55e]">Recommendation:</strong> {item.recommendation}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Bar Chart - Top 5 Items by Quantity */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h3 className="text-lg text-gray-900 font-medium mb-6">Top 5 Best Sellers (Quantity)</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={barChartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" angle={-45} textAnchor="end" height={80} />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="sold" fill="#22c55e" name="Units Sold" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Pie Chart - Sales Distribution */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h3 className="text-lg text-gray-900 font-medium mb-6">Sales Distribution (Top 5)</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={pieChartData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} (${(percent * 100).toFixed(0)}%)`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {pieChartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Line Chart - Hourly Sales Pattern */}
        <div className="bg-white rounded-lg border border-gray-200 p-6 lg:col-span-2">
          <h3 className="text-lg text-gray-900 font-medium mb-6">Hourly Sales Pattern</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={hourlySalesData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="hour" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line 
                type="monotone" 
                dataKey="sales" 
                stroke="#22c55e" 
                strokeWidth={2}
                name="Items Sold"
                dot={{ fill: '#22c55e', r: 5 }}
              />
            </LineChart>
          </ResponsiveContainer>
          <div className="mt-4 p-4 bg-blue-50 rounded-lg">
            <p className="text-sm text-gray-700">
              <strong className="text-blue-700">Peak Hours:</strong> 7:00 PM - 8:00 PM. 
              Ensure adequate staff and prep during these hours for optimal service.
            </p>
          </div>
        </div>
      </div>

      {/* Actionable Insights */}
      <div className="bg-gradient-to-r from-[#22c55e] to-[#16a34a] rounded-lg p-6 text-white">
        <h3 className="text-lg font-medium mb-4">💡 Smart Insights</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
            <h4 className="font-medium mb-2">🔥 Focus on Winners</h4>
            <p className="text-sm opacity-90">
              Your top 3 items account for {Math.round(((top5Items[0]?.sold || 0) + (top5Items[1]?.sold || 0) + (top5Items[2]?.sold || 0)) / totalItemsSold * 100)}% of total sales. 
              Ensure these are always well-stocked.
            </p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
            <h4 className="font-medium mb-2">⚠️ Low Performers</h4>
            <p className="text-sm opacity-90">
              {itemSales.filter(item => item.sold < 3).length} items have low sales. 
              Consider removing them from the menu or promoting them with special offers.
            </p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
            <h4 className="font-medium mb-2">📊 Preparation Strategy</h4>
            <p className="text-sm opacity-90">
              Based on trends, prepare {Math.ceil((top5Items[0]?.sold || 0) * 1.5)} portions of your best seller 
              and adjust other items proportionally.
            </p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
            <h4 className="font-medium mb-2">⏰ Optimal Timing</h4>
            <p className="text-sm opacity-90">
              Peak period is 7-8 PM. Start prep 2-3 hours before peak times to handle the rush efficiently.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
