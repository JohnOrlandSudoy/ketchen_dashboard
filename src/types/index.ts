export interface Order {
  id: string;
  customerName: string;
  items: OrderItem[];
  status: 'pending' | 'preparing' | 'ready';
  timestamp: Date;
  specialInstructions?: string;
  tableNumber?: string;
  estimatedTime: number;
}

export interface OrderItem {
  id: string;
  name: string;
  quantity: number;
  specialRequests?: string;
  ingredients: string[];
}

export interface StockItem {
  id: string;
  name: string;
  currentLevel: number;
  minLevel: number;
  unit: string;
  status: 'good' | 'low' | 'out';
}

export interface KitchenAlert {
  id: string;
  type: 'stock' | 'order';
  message: string;
  severity: 'info' | 'warning' | 'error';
  timestamp: Date;
}