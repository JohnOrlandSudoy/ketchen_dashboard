import { Order, StockItem } from '../types';

export const mockOrders: Order[] = [
  {
    id: '001',
    customerName: 'John Smith',
    tableNumber: '12',
    status: 'pending',
    timestamp: new Date(Date.now() - 5 * 60000), // 5 minutes ago
    estimatedTime: 15,
    specialInstructions: 'Extra spicy, no onions',
    items: [
      {
        id: '1',
        name: 'Chicken Pastil',
        quantity: 2,
        specialRequests: 'Extra sauce',
        ingredients: ['chicken', 'rice', 'soy sauce', 'pepper']
      },
      {
        id: '2',
        name: 'Beef Tapa',
        quantity: 1,
        ingredients: ['beef', 'garlic', 'soy sauce', 'pepper']
      }
    ]
  },
  {
    id: '002',
    customerName: 'Maria Garcia',
    tableNumber: '8',
    status: 'preparing',
    timestamp: new Date(Date.now() - 12 * 60000), // 12 minutes ago
    estimatedTime: 20,
    items: [
      {
        id: '3',
        name: 'Pork Sisig',
        quantity: 1,
        ingredients: ['pork', 'onions', 'pepper', 'egg']
      },
      {
        id: '4',
        name: 'Garlic Rice',
        quantity: 2,
        ingredients: ['rice', 'garlic', 'oil']
      }
    ]
  },
  {
    id: '003',
    customerName: 'David Lee',
    tableNumber: '5',
    status: 'ready',
    timestamp: new Date(Date.now() - 18 * 60000), // 18 minutes ago
    estimatedTime: 12,
    items: [
      {
        id: '5',
        name: 'Chicken Adobo',
        quantity: 1,
        ingredients: ['chicken', 'soy sauce', 'vinegar', 'garlic']
      }
    ]
  },
  {
    id: '004',
    customerName: 'Sarah Johnson',
    tableNumber: '3',
    status: 'pending',
    timestamp: new Date(Date.now() - 2 * 60000), // 2 minutes ago
    estimatedTime: 18,
    specialInstructions: 'Customer has allergies to shellfish',
    items: [
      {
        id: '6',
        name: 'Fish Fillet',
        quantity: 1,
        ingredients: ['fish', 'flour', 'oil', 'pepper']
      },
      {
        id: '7',
        name: 'Mixed Vegetables',
        quantity: 1,
        ingredients: ['carrots', 'cabbage', 'beans']
      }
    ]
  }
];

export const mockStock: StockItem[] = [
  {
    id: 'chicken',
    name: 'Chicken',
    currentLevel: 5,
    minLevel: 10,
    unit: 'kg',
    status: 'low'
  },
  {
    id: 'pepper',
    name: 'Black Pepper',
    currentLevel: 0,
    minLevel: 2,
    unit: 'kg',
    status: 'out'
  },
  {
    id: 'rice',
    name: 'Rice',
    currentLevel: 25,
    minLevel: 10,
    unit: 'kg',
    status: 'good'
  },
  {
    id: 'soy-sauce',
    name: 'Soy Sauce',
    currentLevel: 3,
    minLevel: 5,
    unit: 'liters',
    status: 'low'
  },
  {
    id: 'beef',
    name: 'Beef',
    currentLevel: 15,
    minLevel: 8,
    unit: 'kg',
    status: 'good'
  },
  {
    id: 'garlic',
    name: 'Garlic',
    currentLevel: 2,
    minLevel: 3,
    unit: 'kg',
    status: 'low'
  },
  {
    id: 'oil',
    name: 'Cooking Oil',
    currentLevel: 8,
    minLevel: 5,
    unit: 'liters',
    status: 'good'
  }
];