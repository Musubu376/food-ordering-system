import { DollarSign, ShoppingBag, Clock, Check, CircleAlert } from 'lucide-react';
import { MetricCard } from './MetricCard';
import { Order } from './OrderCard';

interface DashboardOverviewProps {
  orders: Order[];
  todayRevenue: number;
}

export function DashboardOverview({ orders, todayRevenue }: DashboardOverviewProps) {
  const todayOrders = orders.filter(o => o.status !== 'cancelled').length;
  const pendingOrders = orders.filter(o => o.status === 'new' || o.status === 'preparing').length;
  const completedOrders = orders.filter(o => o.status === 'completed').length;
  const readyOrders = orders.filter(o => o.status === 'ready');

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-gray-900 mb-4">Dashboard Overview</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <MetricCard
            title="Today's Revenue"
            value={`₱${todayRevenue.toFixed(2)}`}
            icon={DollarSign}
            iconColor="#22c55e"
            trend={{ value: '+12.5% from yesterday', isPositive: true }}
          />
          <MetricCard
            title="Today's Orders"
            value={todayOrders}
            icon={ShoppingBag}
            iconColor="#3b82f6"
            trend={{ value: '+8 orders', isPositive: true }}
          />
          <MetricCard
            title="Pending Orders"
            value={pendingOrders}
            icon={Clock}
            iconColor="#f59e0b"
          />
          <MetricCard
            title="Completed Orders"
            value={completedOrders}
            icon={Check}
            iconColor="#22c55e"
          />
        </div>
      </div>

      {/* Unclaimed Orders Alert */}
      {readyOrders.length > 0 && (
        <div className="bg-gradient-to-r from-green-50 to-white border-2 border-[#22c55e] rounded-lg p-6">
          <div className="flex items-start gap-3">
            <CircleAlert className="w-6 h-6 text-[#22c55e] flex-shrink-0 mt-1" />
            <div className="flex-1">
              <h3 className="text-gray-900 mb-2">🟢 Ready for Pickup - Awaiting Customer</h3>
              <p className="text-sm text-gray-600 mb-3">
                {readyOrders.length} order{readyOrders.length > 1 ? 's' : ''} ready and waiting for customer pickup
              </p>
              <div className="space-y-2">
                {readyOrders.map(order => (
                  <div key={order.id} className="flex items-center justify-between bg-white rounded-lg px-4 py-2 border border-gray-200">
                    <div className="flex items-center gap-3">
                      <span className="text-lg font-bold text-[#22c55e]">{order.queueNumber}</span>
                      <span className="text-sm text-gray-600">{order.tableNumber}</span>
                      <span className="text-xs text-gray-500">Ready at {order.orderTime}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      {order.waitDuration && order.waitDuration > 15 && (
                        <span className="text-xs text-red-500 font-medium">Waiting {order.waitDuration} min</span>
                      )}
                      <span className="text-sm font-medium text-gray-900">₱{order.total.toFixed(2)}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Quick Stats */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-gray-900 mb-4">Quick Statistics</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <p className="text-sm text-gray-600 mb-1">Average Order Value</p>
            <p className="text-gray-900">
              ₱{todayOrders > 0 ? (todayRevenue / todayOrders).toFixed(2) : '0.00'}
            </p>
          </div>
          <div>
            <p className="text-sm text-gray-600 mb-1">Average Prep Time</p>
            <p className="text-gray-900">12 minutes</p>
          </div>
          <div>
            <p className="text-sm text-gray-600 mb-1">Order Success Rate</p>
            <p className="text-gray-900">98%</p>
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-gray-900 mb-4">Recent Activity</h3>
        <div className="space-y-3">
          {orders.slice(0, 5).map((order) => (
            <div key={order.id} className="flex items-center justify-between py-2 border-b border-gray-100 last:border-0">
              <div className="flex items-center gap-3">
                <span className="font-medium text-[#22c55e]">{order.queueNumber}</span>
                <span className="text-sm text-gray-600">{order.tableNumber}</span>
                <span className="text-sm text-gray-500">{order.orderTime}</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-sm font-medium text-gray-900">₱{order.total.toFixed(2)}</span>
                <span className={`text-xs px-2 py-1 rounded ${
                  order.status === 'new' ? 'bg-yellow-100 text-yellow-800' :
                  order.status === 'preparing' ? 'bg-blue-100 text-blue-800' :
                  order.status === 'ready' ? 'bg-green-100 text-green-800' :
                  order.status === 'completed' ? 'bg-gray-100 text-gray-800' :
                  'bg-red-100 text-red-800'
                }`}>
                  {order.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}