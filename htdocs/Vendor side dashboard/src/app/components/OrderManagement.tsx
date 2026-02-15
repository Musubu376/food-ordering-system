import { useState } from 'react';
import { Search, ChevronDown, RefreshCw } from 'lucide-react';
import { OrderCard, Order, OrderStatus } from './OrderCard';
import { Receipt } from './Receipt';
import { toast } from 'sonner';

interface OrderManagementProps {
  orders: Order[];
  onUpdateOrder: (orderId: string, status: OrderStatus) => void;
  onRefresh?: () => void;
}

export function OrderManagement({ orders, onUpdateOrder, onRefresh }: OrderManagementProps) {
  const [filterStatus, setFilterStatus] = useState<'all' | OrderStatus>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [showReceipt, setShowReceipt] = useState<Order | null>(null);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const handleSetNew = (orderId: string) => {
    console.log('Setting order to new:', orderId);
    onUpdateOrder(orderId, 'new');
    toast.info('Order set to new/received status');
  };

  const handleSetPreparing = (orderId: string) => {
    console.log('Setting order to preparing:', orderId);
    onUpdateOrder(orderId, 'preparing');
    toast.success('Order set to preparing');
  };

  const handleSetReady = (orderId: string) => {
    console.log('Setting order to ready:', orderId);
    onUpdateOrder(orderId, 'ready');
    toast.success('Order set to ready for pickup');
  };

  const handleSetCompleted = (orderId: string) => {
    console.log('Setting order to completed:', orderId);
    onUpdateOrder(orderId, 'completed');
    toast.success('Order completed successfully');
  };

  const handleCancel = (orderId: string) => {
    if (confirm('Are you sure you want to cancel this order?')) {
      onUpdateOrder(orderId, 'cancelled');
      toast.error('Order cancelled');
    }
  };

  const handleViewDetails = (orderId: string) => {
    toast.info(`Viewing details for ${orderId}`);
  };

  const handlePrint = (orderId: string) => {
    const order = orders.find(o => o.id === orderId);
    if (order) {
      setShowReceipt(order);
    }
  };

  const handleRefresh = async () => {
    if (!onRefresh) return;
    setIsRefreshing(true);
    await onRefresh();
    setIsRefreshing(false);
  };

  const filteredOrders = orders.filter(order => {
    const matchesStatus = filterStatus === 'all' || order.status === filterStatus;
    const matchesSearch = 
      order.queueNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.tableNumber.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  const statusCounts = {
    all: orders.length,
    new: orders.filter(o => o.status === 'new').length,
    preparing: orders.filter(o => o.status === 'preparing').length,
    ready: orders.filter(o => o.status === 'ready').length,
    completed: orders.filter(o => o.status === 'completed').length,
    cancelled: orders.filter(o => o.status === 'cancelled').length,
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-gray-900">Order Management</h2>
        <div className="flex items-center gap-3">
          <button
            onClick={handleRefresh}
            disabled={isRefreshing}
            className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            title="Refresh Orders"
          >
            <RefreshCw className={`w-5 h-5 text-gray-600 ${isRefreshing ? 'animate-spin' : ''}`} />
          </button>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search orders..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#22c55e] focus:border-transparent outline-none"
            />
          </div>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="bg-white rounded-lg border border-gray-200 p-2">
        <div className="flex gap-2 overflow-x-auto">
          <button
            onClick={() => setFilterStatus('all')}
            className={`px-4 py-2 rounded-lg whitespace-nowrap transition-colors ${
              filterStatus === 'all'
                ? 'bg-[#22c55e] text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            All Orders ({statusCounts.all})
          </button>
          <button
            onClick={() => setFilterStatus('new')}
            className={`px-4 py-2 rounded-lg whitespace-nowrap transition-colors ${
              filterStatus === 'new'
                ? 'bg-yellow-500 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            🟡 New ({statusCounts.new})
          </button>
          <button
            onClick={() => setFilterStatus('preparing')}
            className={`px-4 py-2 rounded-lg whitespace-nowrap transition-colors ${
              filterStatus === 'preparing'
                ? 'bg-blue-500 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            🔵 Preparing ({statusCounts.preparing})
          </button>
          <button
            onClick={() => setFilterStatus('ready')}
            className={`px-4 py-2 rounded-lg whitespace-nowrap transition-colors ${
              filterStatus === 'ready'
                ? 'bg-[#22c55e] text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            🟢 Ready ({statusCounts.ready})
          </button>
          <button
            onClick={() => setFilterStatus('completed')}
            className={`px-4 py-2 rounded-lg whitespace-nowrap transition-colors ${
              filterStatus === 'completed'
                ? 'bg-gray-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            ✅ Completed ({statusCounts.completed})
          </button>
          <button
            onClick={() => setFilterStatus('cancelled')}
            className={`px-4 py-2 rounded-lg whitespace-nowrap transition-colors ${
              filterStatus === 'cancelled'
                ? 'bg-red-500 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            ❌ Cancelled ({statusCounts.cancelled})
          </button>
        </div>
      </div>

      {/* Orders Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4">
        {filteredOrders.length > 0 ? (
          filteredOrders.map(order => (
            <OrderCard
              key={order.id}
              order={order}
              onSetNew={handleSetNew}
              onSetPreparing={handleSetPreparing}
              onSetReady={handleSetReady}
              onSetCompleted={handleSetCompleted}
              onCancel={handleCancel}
              onViewDetails={handleViewDetails}
              onPrint={handlePrint}
            />
          ))
        ) : (
          <div className="col-span-full text-center py-12">
            <p className="text-gray-500">No orders found</p>
          </div>
        )}
      </div>

      {/* Receipt Modal */}
      {showReceipt && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-bold">Print Receipt</h3>
              <button
                onClick={() => setShowReceipt(null)}
                className="text-gray-500 hover:text-gray-700"
              >
                ✕
              </button>
            </div>
            <Receipt order={showReceipt} />
            <div className="flex gap-2 mt-4">
              <button
                onClick={() => {
                  const receiptElement = document.getElementById(`receipt-${showReceipt.id}`);
                  if (receiptElement) {
                    const printWindow = window.open('', '_blank');
                    if (printWindow) {
                      printWindow.document.write(`
                        <html>
                          <head>
                            <title>Receipt - ${showReceipt.queueNumber}</title>
                            <style>
                              body {
                                font-family: 'Courier New', monospace;
                                margin: 0;
                                padding: 10mm;
                                font-size: 12px;
                                line-height: 1.4;
                                color: #000;
                              }
                              .receipt-container {
                                max-width: 80mm;
                                margin: 0 auto;
                                background: white;
                              }
                              .text-center { text-align: center; }
                              .text-xs { font-size: 10px; }
                              .text-gray-600 { color: #666; }
                              .font-bold { font-weight: bold; }
                              .font-mono { font-family: 'Courier New', monospace; }
                              .mb-1 { margin-bottom: 2mm; }
                              .mb-2 { margin-bottom: 4mm; }
                              .mb-4 { margin-bottom: 8mm; }
                              .mt-2 { margin-top: 4mm; }
                              .mt-6 { margin-top: 12mm; }
                              .py-2 { padding-top: 4mm; padding-bottom: 4mm; }
                              .pt-2 { padding-top: 4mm; }
                              .border-t { border-top: 1px solid #ccc; }
                              .border-b { border-bottom: 1px solid #ccc; }
                              .border-gray-300 { border-color: #ccc; }
                              .flex { display: flex; }
                              .justify-between { justify-content: space-between; }
                              .text-base { font-size: 14px; }
                              @media print {
                                body { margin: 0; }
                                .no-print { display: none; }
                              }
                            </style>
                          </head>
                          <body>
                            ${receiptElement.outerHTML}
                          </body>
                        </html>
                      `);
                      printWindow.document.close();
                      printWindow.print();
                      setShowReceipt(null);
                    }
                  }
                }}
                className="flex-1 bg-[#22c55e] text-white py-2 rounded-lg hover:bg-[#16a34a] transition-colors"
              >
                Print Receipt
              </button>
              <button
                onClick={() => setShowReceipt(null)}
                className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
