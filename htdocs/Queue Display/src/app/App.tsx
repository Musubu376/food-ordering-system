import { useState, useEffect } from 'react';
import { DisplayHeader } from './components/DisplayHeader';
import { StatsCards } from './components/StatsCards';
import { ReadyColumn } from './components/ReadyColumn';
import { PreparingColumn } from './components/PreparingColumn';
import { CompletedSection } from './components/CompletedSection';
import { InstructionsSection } from './components/InstructionsSection';
import { AutoRefreshIndicator } from './components/AutoRefreshIndicator';
import { playBeep } from './utils/sound';
import type { QueueOrder, QueueStats } from './types/queue';

export default function App() {
  const [error, setError] = useState<string | null>(null);
  const [orders, setOrders] = useState<QueueOrder[]>([]);
  const [completedOrders, setCompletedOrders] = useState<QueueOrder[]>([]);
  const [currentTime, setCurrentTime] = useState(new Date());

  // Fetch orders from API
  const fetchOrders = async () => {
    try {
      const response = await fetch('http://localhost/api/get_queue_orders.php');
      if (!response.ok) {
        throw new Error('Failed to fetch orders');
      }
      const data = await response.json();

      if (data.error) {
        throw new Error(data.error);
      }

      // Transform API data to match QueueOrder interface
      const transformedOrders: QueueOrder[] = data.map((order: any) => {
        // Map database status to display status
        // 'pending' -> 'ready' (order is ready to be picked up)
        // 'preparing' -> 'preparing' (order is being prepared)
        const displayStatus = order.status === 'pending' ? 'ready' : order.status;
        
        return {
          id: `order-${order.id}`,
          orderNumber: order.queue_number || `ORD-${order.id}`,
          queueNumber: parseInt(order.queue_number?.replace('Q-', '') || order.id),
          vendorId: order.stall_name.toLowerCase().replace(/\s+/g, '-'),
          vendorName: order.stall_name,
          status: displayStatus,
          itemCount: order.items ? order.items.split(',').length : 0,
          items: order.items,
          estimatedTime: displayStatus === 'preparing' ? 10 : undefined,
          createdAt: new Date(order.created_at),
          readyAt: displayStatus === 'ready' ? new Date() : undefined,
          tableNumber: order.table_number,
          total: parseFloat(order.total),
          isNew: false,
        };
      });

      return transformedOrders;
    } catch (err) {
      console.error('Error fetching orders:', err);
      setError(err instanceof Error ? err.message : 'Failed to fetch orders');
      return [];
    }
  };

  // Update current time every second
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  // Initial load and auto-refresh orders every 5 seconds
  useEffect(() => {
    const loadOrders = async () => {
      const fetchedOrders = await fetchOrders();
      const currentOrderIds = new Set(orders.map(o => o.id));
      const newOrders = fetchedOrders.filter(o => !currentOrderIds.has(o.id));

      setOrders(fetchedOrders);

      // Play beep if there are new orders
      if (newOrders.length > 0) {
        playBeep();
      }
    };

    // Load orders immediately
    loadOrders();

    // Set up interval to refresh every 5 seconds
    const interval = setInterval(loadOrders, 5000);

    return () => clearInterval(interval);
  }, []);

  // Show error if there's an issue fetching data
  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-red-50 via-white to-red-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-red-600 mb-4">Connection Error</h1>
          <p className="text-gray-600 mb-4">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  const stats: QueueStats = {
    ready: orders.filter(o => o.status === 'ready').length,
    preparing: orders.filter(o => o.status === 'preparing').length,
    completed: completedOrders.length,
    totalActive: orders.length,
  };

  const readyOrders = orders.filter(o => o.status === 'ready');
  const preparingOrders = orders.filter(o => o.status === 'preparing');

  // Calculate vendor counts
  const vendorCounts: Record<string, number> = {};
  orders.forEach(order => {
    vendorCounts[order.vendorId] = (vendorCounts[order.vendorId] || 0) + 1;
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-green-50 pb-24">
      <div className="max-w-[1920px] mx-auto p-6 space-y-6">
        {/* Header */}
        <DisplayHeader
          currentTime={currentTime}
          selectedVendor={null}
          vendorCounts={vendorCounts}
          vendors={[]}
          totalOrders={orders.length}
          onVendorSelect={() => {}}
          onLogout={undefined}
          loggedInVendor={undefined}
        />

        {/* Stats Cards */}
        <StatsCards stats={stats} />

        {/* Two Column Layout - Ready and Preparing */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <ReadyColumn orders={readyOrders} />
          <PreparingColumn orders={preparingOrders} />
        </div>

        {/* Recently Completed Section */}
        <CompletedSection orders={completedOrders} />

        {/* Instructions Section */}
        <InstructionsSection />
      </div>

      {/* Auto-refresh Indicator */}
      <AutoRefreshIndicator />
    </div>
  );
}
