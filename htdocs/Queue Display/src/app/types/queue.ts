export interface QueueOrder {
  id: string;
  orderNumber: string; // e.g., "ORD-001215"
  queueNumber: number; // Simple number: 15, 16, 17, etc.
  vendorId: string;
  vendorName: string;
  status: 'preparing' | 'ready' | 'completed';
  itemCount: number;
  estimatedTime?: number; // in minutes
  createdAt: Date;
  readyAt?: Date;
  completedAt?: Date;
  isNew?: boolean; // For "NEW!" badge animation
}

export interface Vendor {
  id: string;
  name: string;
  icon?: string;
  description?: string;
}

export interface QueueStats {
  ready: number;
  preparing: number;
  completed: number;
  totalActive: number;
}