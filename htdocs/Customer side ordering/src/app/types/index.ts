export interface MenuItem {
  id: string;
  name: string;
  price: number;
  description?: string;
  image?: string;
  category?: string;
  tags?: string[];
}

export interface Vendor {
  id: string;
  name: string;
  description: string;
  specialty: string;
  stall: string;
  status: 'Open' | 'Closed';
  hours: string;
  image: string;
  menu: MenuItem[];
}

export interface CartItem {
  menuItem: MenuItem;
  vendor: Vendor;
  quantity: number;
}

export interface Order {
  id: string;
  queueNumber: string;
  tableNumber: string;
  items: CartItem[];
  total: number;
  status: 'received' | 'preparing' | 'ready' | 'completed';
  timestamp: Date;
  specialInstructions?: string;
  estimatedTime?: number;
}
