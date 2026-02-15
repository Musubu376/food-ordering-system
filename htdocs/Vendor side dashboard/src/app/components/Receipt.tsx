import { Order } from './OrderCard';

interface ReceiptProps {
  order: Order;
  stallName?: string;
}

export function Receipt({ order, stallName = "Mercato Centrale" }: ReceiptProps) {
  const currentDate = new Date().toLocaleDateString();
  const currentTime = new Date().toLocaleTimeString();

  return (
    <div className="receipt-container max-w-xs mx-auto bg-white p-6 font-mono text-sm" id={`receipt-${order.id}`}>
      {/* Header */}
      <div className="text-center mb-4">
        <h1 className="text-lg font-bold">{stallName}</h1>
        <p className="text-xs text-gray-600">Bridgetowne</p>
        <p className="text-xs text-gray-600">Phone: (123) 456-7890</p>
      </div>

      {/* Order Info */}
      <div className="border-t border-b border-gray-300 py-2 mb-4">
        <div className="flex justify-between mb-1">
          <span>Order #:</span>
          <span className="font-bold">{order.queueNumber}</span>
        </div>
        <div className="flex justify-between mb-1">
          <span>Table:</span>
          <span>{order.tableNumber}</span>
        </div>
        <div className="flex justify-between mb-1">
          <span>Date:</span>
          <span>{currentDate}</span>
        </div>
        <div className="flex justify-between">
          <span>Time:</span>
          <span>{currentTime}</span>
        </div>
      </div>

      {/* Items */}
      <div className="mb-4">
        <div className="font-bold mb-2">Items:</div>
        {order.items.map((item, index) => (
          <div key={index} className="flex justify-between mb-1">
            <span>{item.quantity}x {item.name}</span>
            <span>₱{(item.price * item.quantity).toFixed(2)}</span>
          </div>
        ))}
      </div>

      {/* Total */}
      <div className="border-t border-gray-300 pt-2">
        <div className="flex justify-between font-bold text-base">
          <span>TOTAL:</span>
          <span>₱{order.total.toFixed(2)}</span>
        </div>
      </div>

      {/* Footer */}
      <div className="text-center mt-6 text-xs text-gray-600">
        <p>Thank you for your order!</p>
        <p>Please show this receipt when picking up your order.</p>
        <p className="mt-2 font-bold">Status: {order.status.toUpperCase()}</p>
      </div>
    </div>
  );
}