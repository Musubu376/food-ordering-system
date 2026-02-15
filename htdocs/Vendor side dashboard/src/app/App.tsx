import { useState, useEffect } from 'react';
import { Toaster } from 'sonner';
import { Header } from './components/Header';
import { DashboardOverview } from './components/DashboardOverview';
import { OrderManagement } from './components/OrderManagement';
import { StockManagement, MenuItem } from './components/StockManagement';
import { SalesReport } from './components/SalesReport';
import { Settings } from './components/Settings';
import { Forecasting } from './components/Forecasting';
import { Login } from './components/Login';
import { Order, OrderStatus } from './components/OrderCard';
import { ShoppingBag, Package, ChartLine, Settings as SettingsIcon, ChartBar, TrendingUp } from 'lucide-react';
import { toast } from 'sonner';
import { vendors } from './data/vendorMenus';

/**
 * Mercato Centrale Bridgetowne - Vendor Dashboard
 * 
 * Features:
 * - Real-time order management with queue numbers
 * - Stock/inventory management with enable/disable toggles
 * - Sales reports with charts
 * - Sales forecasting with AI-powered recommendations based on actual menu items
 * - Operating hours: 3:00 PM - 12:00 AM (Asia/Manila timezone)
 * - Currency: Philippine Peso (₱)
 * - Green and white theme (#22c55e)
 * - Store open/close toggle
 * - Toast notifications for actions
 * - Responsive design
 * - Multi-vendor authentication support with separate menus and orders
 */

type TabType = 'dashboard' | 'orders' | 'stock' | 'reports' | 'forecasting' | 'settings';

// Sample orders
const initialOrders: Order[] = [
  {
    id: '#ORD-20250105-023',
    queueNumber: 'Q-023',
    tableNumber: 'Table 15',
    orderTime: '7:15 PM',
    items: [
      { name: 'Beef Pares Regular', quantity: 2, price: 170 },
      { name: 'Goto Regular', quantity: 1, price: 75 },
    ],
    total: 245,
    status: 'preparing',
    waitDuration: 8,
  },
  {
    id: '#ORD-20250105-024',
    queueNumber: 'Q-024',
    tableNumber: 'Table 08',
    orderTime: '7:20 PM',
    items: [
      { name: 'Pares Overload', quantity: 1, price: 150 },
      { name: 'Siomai (6pcs)', quantity: 1, price: 60 },
    ],
    total: 210,
    status: 'new',
    waitDuration: 3,
  },
  {
    id: '#ORD-20250105-025',
    queueNumber: 'Q-025',
    tableNumber: 'Table 22',
    orderTime: '7:10 PM',
    items: [
      { name: 'Beef Mami', quantity: 3, price: 285 },
      { name: 'Garlic Rice', quantity: 2, price: 70 },
    ],
    total: 355,
    status: 'ready',
    waitDuration: 13,
  },
  {
    id: '#ORD-20250105-026',
    queueNumber: 'Q-026',
    tableNumber: 'Table 10',
    orderTime: '7:25 PM',
    items: [
      { name: 'Beef Pares Special', quantity: 2, price: 240 },
      { name: 'Softdrinks', quantity: 2, price: 70 },
    ],
    total: 310,
    status: 'new',
    waitDuration: 1,
  },
  {
    id: '#ORD-20250105-022',
    queueNumber: 'Q-022',
    tableNumber: 'Table 05',
    orderTime: '7:05 PM',
    items: [
      { name: 'Goto Special', quantity: 1, price: 95 },
      { name: 'Lumpiang Shanghai', quantity: 1, price: 70 },
    ],
    total: 165,
    status: 'completed',
    waitDuration: 0,
  },
  {
    id: '#ORD-20250105-021',
    queueNumber: 'Q-021',
    tableNumber: 'Table 18',
    orderTime: '7:00 PM',
    items: [
      { name: 'Chicken Mami', quantity: 2, price: 160 },
      { name: 'Fried Rice', quantity: 1, price: 45 },
    ],
    total: 205,
    status: 'completed',
  },
  {
    id: '#ORD-20250105-027',
    queueNumber: 'Q-027',
    tableNumber: 'Table 12',
    orderTime: '7:28 PM',
    items: [
      { name: 'Beef Pares Regular', quantity: 1, price: 85 },
      { name: 'Bottled Water', quantity: 1, price: 20 },
    ],
    total: 105,
    status: 'preparing',
    waitDuration: 5,
  },
  {
    id: '#ORD-20250105-028',
    queueNumber: 'Q-028',
    tableNumber: 'Table 07',
    orderTime: '7:30 PM',
    items: [
      { name: 'Pork Mami', quantity: 2, price: 170 },
      { name: 'Siomai (12pcs)', quantity: 1, price: 110 },
    ],
    total: 280,
    status: 'new',
    waitDuration: 2,
  },
];

function App() {
  // Authentication state
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentVendorId, setCurrentVendorId] = useState('');
  const [currentVendorName, setCurrentVendorName] = useState('');
  
  const [activeTab, setActiveTab] = useState<TabType>('dashboard');
  const [orders, setOrders] = useState<Order[]>([]);
  const [isStoreOpen, setIsStoreOpen] = useState(true);
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  const [notificationCount, setNotificationCount] = useState(3);

  // Calculate total revenue
  const todayRevenue = orders
    .filter(o => o.status !== 'cancelled')
    .reduce((sum, order) => sum + order.total, 0);
  
  // Fetch orders from API
  useEffect(() => {
    console.log('Order fetch effect triggered:', { isLoggedIn, currentVendorId });
    if (!isLoggedIn || !currentVendorId) {
      console.log('Not logged in or no vendor ID, skipping order fetch');
      return;
    }

    const fetchOrders = async () => {
      try {
        console.log('Fetching orders for stall_id:', currentVendorId);
        const response = await fetch(`http://localhost/api/get_orders.php?stall_id=${currentVendorId}`);
        const data = await response.json();
        console.log('API response:', data);
        if (Array.isArray(data)) {
          const formattedOrders: Order[] = data.map((o: any) => {
            const itemsStr = o.items || '';
            const items = itemsStr.split(',').map((item: string) => {
              const match = item.match(/(\d+)x (.+) \(\(?(.+)\)\)/);
              if (match) {
                return {
                  name: match[2] || item,
                  quantity: parseInt(match[1]) || 1,
                  price: parseFloat(match[3].replace(/[₱?]/g, '')) || 0
                };
              } else {
                return { name: item, quantity: 1, price: 0 };
              }
            });
            return {
              id: o.id ? o.id.toString() : 'unknown',
              numericId: o.id ? parseInt(o.id) : undefined, // Store original numeric ID for API calls
              queueNumber: o.queue_number || `Q-${o.id || 'unknown'}`,
              tableNumber: o.table_number || 'Unknown',
              orderTime: (() => { try { return new Date(o.created_at).toLocaleTimeString(); } catch { return 'Invalid time'; } })(),
              items,
              total: parseFloat(o.total) || 0,
              status: (o.status as OrderStatus) || 'new',
              waitDuration: (() => { try { return Math.floor((Date.now() - new Date(o.created_at).getTime()) / 60000); } catch { return 0; } })()
            };
          });
          console.log('Formatted orders:', formattedOrders);
          setOrders(formattedOrders);
          setNotificationCount(formattedOrders.filter(o => o.status === 'new').length);
        } else {
          console.error('Invalid data format:', data);
        }
      } catch (error) {
        console.error('Failed to fetch orders:', error);
      }
    };

    fetchOrders();
    const interval = setInterval(fetchOrders, 3000); // Every 3 seconds for faster updates

    return () => clearInterval(interval);
  }, [isLoggedIn, currentVendorId]);

  // Play sound for new orders
  useEffect(() => {
    if (!isLoggedIn) return; // Skip when not logged in
    
    const newOrdersCount = orders.filter(o => o.status === 'new').length;
    setNotificationCount(newOrdersCount);
    
    if (newOrdersCount > 0) {
      // In a real app, this would play a sound
      console.log('🔔 New order notification sound - ' + newOrdersCount + ' pending orders');
      toast.info(`🔔 ${newOrdersCount} new order${newOrdersCount > 1 ? 's' : ''} received!`, {
        duration: 4000,
        position: 'top-right'
      });
    }
  }, [orders, isLoggedIn]);
  
  // Handle login
  const handleLogin = (vendorId: string, vendorName: string) => {
    console.log('Logging in vendor:', vendorId, vendorName);
    setCurrentVendorId(vendorId);
    setCurrentVendorName(vendorName);
    setIsLoggedIn(true);

    // Set menu items based on vendor
    const vendorConfig = vendors.find(v => v.id === vendorId);
    if (vendorConfig) {
      setMenuItems(vendorConfig.menu);
    }

    // Clear any existing orders - fresh start with API data only
    setOrders([]);
    setNotificationCount(0);

    // Orders will be fetched from API via useEffect
  };
  
  // Handle logout
  const handleLogout = () => {
    toast.info('Logging out...');
    setIsLoggedIn(false);
    setCurrentVendorId('');
    setCurrentVendorName('');
    setActiveTab('dashboard');
  };

  // Update order status
  const handleUpdateOrder = async (orderId: string, status: OrderStatus) => {
    console.log('Updating order', orderId, 'to status', status);

    // Find the order to get the numeric ID
    const order = orders.find(o => o.id === orderId);
    if (!order || !order.numericId) {
      console.error('Order not found or missing numeric ID:', orderId);
      toast.error('Order not found');
      return;
    }

    try {
      const response = await fetch('http://localhost/api/update_order_status.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ order_id: order.numericId, status })
      });
      const result = await response.json();
      console.log('API response:', result);
      if (result.success) {
        setOrders(prev => {
          const updatedOrders = prev.map(o => o.id === orderId ? { ...o, status } : o);
          // Update notification count based on updated orders
          const newCount = updatedOrders.filter(o => o.status === 'new').length;
          setNotificationCount(newCount);
          return updatedOrders;
        });
        toast.success(`Order ${status === 'completed' ? 'completed' : status === 'preparing' ? 'accepted' : status} successfully`);
      } else {
        console.error('Failed to update status:', result.error);
        toast.error('Failed to update order status');
      }
    } catch (error) {
      console.error('Error updating order status:', error);
      toast.error('Error updating order status');
    }
  };

  // Show login screen if not logged in
  if (!isLoggedIn) {
    return (
      <>
        <Toaster position="top-right" richColors />
        <Login onLogin={handleLogin} />
      </>
    );
  }

  const handleUpdateMenuItem = (itemId: string, available: boolean) => {
    setMenuItems(prevItems =>
      prevItems.map(item =>
        item.id === itemId ? { ...item, available } : item
      )
    );
  };

  const handleToggleStore = (open: boolean) => {
    setIsStoreOpen(open);
    toast.success(open ? 'Store is now open for orders' : 'Store is now closed');
  };

  const handleNotificationClick = () => {
    setActiveTab('orders');
    setNotificationCount(0); // Clear notification count when viewing orders
  };

  const handleRefreshOrders = async () => {
    if (!currentVendorId) return;

    try {
      const response = await fetch(`http://localhost/api/get_orders.php?stall_id=${currentVendorId}`);
      const data = await response.json();
      if (Array.isArray(data)) {
        const formattedOrders: Order[] = data.map((o: any) => {
          const itemsStr = o.items || '';
          const items = itemsStr.split(',').map((item: string) => {
            const match = item.match(/(\d+)x (.+) \(\(?(.+)\)\)/);
            if (match) {
              return {
                name: match[2] || item,
                quantity: parseInt(match[1]) || 1,
                price: parseFloat(match[3].replace(/[₱?]/g, '')) || 0
              };
            } else {
              return { name: item, quantity: 1, price: 0 };
            }
          });
          return {
            id: o.id ? o.id.toString() : 'unknown',
            numericId: o.id ? parseInt(o.id) : undefined, // Store original numeric ID for API calls
            queueNumber: o.queue_number || `Q-${o.id || 'unknown'}`,
            tableNumber: o.table_number || 'Unknown',
            orderTime: (() => { try { return new Date(o.created_at).toLocaleTimeString(); } catch { return 'Invalid time'; } })(),
            items,
            total: parseFloat(o.total) || 0,
            status: (o.status as OrderStatus) || 'new',
            waitDuration: (() => { try { return Math.floor((Date.now() - new Date(o.created_at).getTime()) / 60000); } catch { return 0; } })()
          };
        });
        setOrders(formattedOrders);
        setNotificationCount(formattedOrders.filter(o => o.status === 'new').length);
        toast.success('Orders refreshed');
      }
    } catch (error) {
      console.error('Failed to refresh orders:', error);
      toast.error('Failed to refresh orders');
    }
  };

  const tabs = [
    { id: 'dashboard' as TabType, label: '📊 Dashboard', icon: ChartBar },
    { id: 'orders' as TabType, label: '🛎️ Orders', icon: ShoppingBag },
    { id: 'stock' as TabType, label: '📦 Stock', icon: Package },
    { id: 'reports' as TabType, label: '📄 Reports', icon: ChartLine },
    { id: 'forecasting' as TabType, label: '🔮 Forecasting', icon: TrendingUp },
    { id: 'settings' as TabType, label: '⚙️ Settings', icon: SettingsIcon },
  ];

  return (
    <div className="min-h-screen bg-[#f0fdf4]">
      <Toaster position="top-right" richColors />
      
      <Header
        vendorName={currentVendorName}
        isOpen={isStoreOpen}
        onToggleStore={handleToggleStore}
        notificationCount={notificationCount}
        onNotificationClick={handleNotificationClick}
        onLogout={handleLogout}
      />

      {/* Tab Navigation */}
      <div className="bg-white border-b border-gray-200">
        <div className="px-6">
          <div className="flex gap-1 overflow-x-auto">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-6 py-4 whitespace-nowrap transition-colors border-b-2 ${
                  activeTab === tab.id
                    ? 'border-[#22c55e] text-[#22c55e] font-medium'
                    : 'border-transparent text-gray-600 hover:text-gray-900 hover:border-gray-300'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="px-6 py-6">
        <div className="max-w-7xl mx-auto">
          {activeTab === 'dashboard' && (
            <DashboardOverview orders={orders} todayRevenue={todayRevenue} />
          )}
          {activeTab === 'orders' && (
            <OrderManagement orders={orders} onUpdateOrder={handleUpdateOrder} onRefresh={handleRefreshOrders} />
          )}
          {activeTab === 'stock' && (
            <StockManagement menuItems={menuItems} onUpdateItem={handleUpdateMenuItem} />
          )}
          {activeTab === 'reports' && (
            <SalesReport stallId={currentVendorId} />
          )}
          {activeTab === 'forecasting' && <Forecasting menuItems={menuItems} orders={orders} stallId={currentVendorId} />}
          {activeTab === 'settings' && (
            <Settings vendorId={currentVendorId} vendorName={currentVendorName} />
          )}
        </div>
      </main>

      {/* Store Closed Overlay */}
      {!isStoreOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-8 max-w-md mx-4 text-center">
            <div className="text-6xl mb-4">🔒</div>
            <h2 className="text-gray-900 mb-2">Store is Closed</h2>
            <p className="text-gray-600 mb-6">
              Your store is currently closed. Toggle the store status to start accepting orders.
            </p>
            <button
              onClick={() => handleToggleStore(true)}
              className="px-6 py-3 bg-[#22c55e] text-white rounded-lg hover:bg-[#16a34a] transition-colors"
            >
              Open Store Now
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;