import type { QueueOrder, Vendor } from '../types/queue';

export const vendors: Vendor[] = [
  { 
    id: 'binhi', 
    name: 'Binhí Coffee',
    icon: '☕',
    description: 'Stall 1 - Coffee, Churros & Specialty Drinks'
  },
  { 
    id: 'hungarian', 
    name: 'Hungarian Supreme',
    icon: '🌭',
    description: 'Stall 2 - Signature Sandwiches & Rice Meals'
  },
  { 
    id: 'turkish', 
    name: 'Authentic Turkish Shawarma & Biryani',
    icon: '🥙',
    description: 'Stall 3 - Authentic Turkish Cuisine'
  },
  { 
    id: 'angelicious', 
    name: 'El Angelicious',
    icon: '🥟',
    description: 'Stall 4 - Authentic Ilocos Empanada & Rice Meals'
  },
  { 
    id: 'kpop', 
    name: 'K-Pop Korean Street Food',
    icon: '🇰🇷',
    description: 'Stall 5 - Korean Street Food & Kimbap'
  },
];

let orderCounter = 1215;
let queueCounter = 14;

function getNextOrderNumber(): string {
  orderCounter++;
  return `ORD-${String(orderCounter).padStart(6, '0')}`;
}

function getNextQueueNumber(): number {
  queueCounter++;
  return queueCounter;
}

function randomVendor(): Vendor {
  return vendors[Math.floor(Math.random() * vendors.length)];
}

function randomItemCount(): number {
  return Math.floor(Math.random() * 5) + 1; // 1-5 items
}

function randomEstimatedTime(): number {
  return Math.floor(Math.random() * 15) + 3; // 3-17 minutes
}

export function generateInitialOrders(): QueueOrder[] {
  const orderCount = Math.floor(Math.random() * 16) + 15; // 15-30 orders
  const orders: QueueOrder[] = [];
  
  for (let i = 0; i < orderCount; i++) {
    const vendor = randomVendor();
    const now = new Date();
    const createdAt = new Date(now.getTime() - Math.random() * 3600000); // 0-60 min ago
    
    // 40% ready, 60% preparing initially
    const status = Math.random() < 0.4 ? 'ready' : 'preparing';
    
    const order: QueueOrder = {
      id: `order-${Date.now()}-${i}`,
      orderNumber: getNextOrderNumber(),
      queueNumber: getNextQueueNumber(),
      vendorId: vendor.id,
      vendorName: vendor.name,
      status,
      itemCount: randomItemCount(),
      estimatedTime: status === 'preparing' ? randomEstimatedTime() : undefined,
      createdAt,
      readyAt: status === 'ready' ? new Date(createdAt.getTime() + Math.random() * 1200000) : undefined,
      isNew: false,
    };
    
    orders.push(order);
  }
  
  return orders;
}

export function generateNewOrder(): QueueOrder {
  const vendor = randomVendor();
  
  return {
    id: `order-${Date.now()}-${Math.random()}`,
    orderNumber: getNextOrderNumber(),
    queueNumber: getNextQueueNumber(),
    vendorId: vendor.id,
    vendorName: vendor.name,
    status: 'preparing',
    itemCount: randomItemCount(),
    estimatedTime: randomEstimatedTime(),
    createdAt: new Date(),
    isNew: false,
  };
}