import { Order } from '../components/OrderCard';

// Binhí Coffee Orders
export const binhiCoffeeOrders: Order[] = [
  {
    id: '#ORD-20250107-001',
    tableNumber: 'Table 12',
    orderTime: '3:45 PM',
    items: [
      { name: 'Spanish Latte (16oz)', quantity: 2, price: 230 },
      { name: 'Churros w/ Nutella Dip', quantity: 1, price: 130 },
    ],
    total: 360,
    status: 'completed',
  },
  {
    id: '#ORD-20250107-002',
    tableNumber: 'Table 05',
    orderTime: '4:15 PM',
    items: [
      { name: 'Biscoff Latte (16oz)', quantity: 1, price: 135 },
      { name: 'Dark Mocha (16oz)', quantity: 1, price: 130 },
    ],
    total: 265,
    status: 'completed',
  },
  {
    id: '#ORD-20250107-003',
    tableNumber: 'Table 18',
    orderTime: '5:20 PM',
    items: [
      { name: 'Matcha Latte', quantity: 2, price: 320 },
      { name: 'Churros Cinnamon Rolls', quantity: 2, price: 160 },
    ],
    total: 480,
    status: 'preparing',
    waitDuration: 8,
  },
  {
    id: '#ORD-20250107-004',
    tableNumber: 'Table 22',
    orderTime: '6:10 PM',
    items: [
      { name: 'Salted Caramel Macchiato (16oz)', quantity: 3, price: 345 },
    ],
    total: 345,
    status: 'new',
    waitDuration: 2,
  },
  {
    id: '#ORD-20250107-005',
    tableNumber: 'Table 08',
    orderTime: '6:45 PM',
    items: [
      { name: 'Latte (16oz)', quantity: 2, price: 240 },
      { name: 'Spanish Latte (16oz)', quantity: 1, price: 115 },
      { name: 'Strawberry Lemon Soda', quantity: 2, price: 160 },
    ],
    total: 515,
    status: 'ready',
    waitDuration: 10,
  },
  {
    id: '#ORD-20250107-006',
    tableNumber: 'Table 15',
    orderTime: '7:20 PM',
    items: [
      { name: 'Biscoff Latte (16oz)', quantity: 2, price: 270 },
      { name: 'Churros w/ Caramel Dip', quantity: 1, price: 120 },
    ],
    total: 390,
    status: 'preparing',
    waitDuration: 5,
  },
  {
    id: '#ORD-20250107-007',
    tableNumber: 'Table 03',
    orderTime: '7:35 PM',
    items: [
      { name: 'Dark Mocha (16oz)', quantity: 1, price: 130 },
      { name: 'White Choco Latte (16oz)', quantity: 1, price: 135 },
    ],
    total: 265,
    status: 'new',
    waitDuration: 3,
  },
];

// Hungarian Supreme Orders
export const hungarianSupremeOrders: Order[] = [
  {
    id: '#ORD-20250107-001',
    tableNumber: 'Table 07',
    orderTime: '4:30 PM',
    items: [
      { name: 'New Yorker Blast Sandwich', quantity: 2, price: 240 },
      { name: 'Crispy Enoki Fries (Cheese)', quantity: 1, price: 99 },
    ],
    total: 339,
    status: 'completed',
  },
  {
    id: '#ORD-20250107-002',
    tableNumber: 'Table 14',
    orderTime: '5:15 PM',
    items: [
      { name: 'Japanese Overload Sandwich', quantity: 1, price: 120 },
      { name: 'Korean Bomb Sandwich', quantity: 1, price: 120 },
    ],
    total: 240,
    status: 'completed',
  },
  {
    id: '#ORD-20250107-003',
    tableNumber: 'Table 20',
    orderTime: '6:20 PM',
    items: [
      { name: 'Turkish Explosion Rice Meal', quantity: 3, price: 360 },
    ],
    total: 360,
    status: 'preparing',
    waitDuration: 12,
  },
  {
    id: '#ORD-20250107-004',
    tableNumber: 'Table 09',
    orderTime: '7:00 PM',
    items: [
      { name: 'New Yorker Blast Sandwich', quantity: 1, price: 120 },
      { name: 'Crispy Enoki Fries (BBQ)', quantity: 2, price: 198 },
    ],
    total: 318,
    status: 'ready',
    waitDuration: 8,
  },
  {
    id: '#ORD-20250107-005',
    tableNumber: 'Table 11',
    orderTime: '7:25 PM',
    items: [
      { name: 'Hungarian on Stick (Cheesy)', quantity: 4, price: 300 },
    ],
    total: 300,
    status: 'new',
    waitDuration: 2,
  },
  {
    id: '#ORD-20250107-006',
    tableNumber: 'Table 16',
    orderTime: '7:45 PM',
    items: [
      { name: 'Japanese Overload Rice Meal', quantity: 2, price: 240 },
      { name: 'Korean Bomb Rice Meal', quantity: 1, price: 120 },
    ],
    total: 360,
    status: 'preparing',
    waitDuration: 6,
  },
  {
    id: '#ORD-20250107-007',
    tableNumber: 'Table 04',
    orderTime: '8:10 PM',
    items: [
      { name: 'Classic Hungarian Sandwich w/ Bacon', quantity: 2, price: 220 },
      { name: 'Crispy Enoki Fries (Sour Cream)', quantity: 1, price: 99 },
    ],
    total: 319,
    status: 'new',
    waitDuration: 1,
  },
];

// Turkish Shawarma Orders
export const turkishShawarmaOrders: Order[] = [
  {
    id: '#ORD-20250107-001',
    tableNumber: 'Table 10',
    orderTime: '3:30 PM',
    items: [
      { name: 'Chicken Shawarma (M)', quantity: 2, price: 240 },
      { name: 'Buko Juice (Small)', quantity: 2, price: 120 },
    ],
    total: 360,
    status: 'completed',
  },
  {
    id: '#ORD-20250107-002',
    tableNumber: 'Table 19',
    orderTime: '4:45 PM',
    items: [
      { name: 'Beef Shawarma Plate', quantity: 1, price: 220 },
      { name: 'Hot Chips (M)', quantity: 1, price: 80 },
    ],
    total: 300,
    status: 'completed',
  },
  {
    id: '#ORD-20250107-003',
    tableNumber: 'Table 06',
    orderTime: '5:30 PM',
    items: [
      { name: 'Mixed Shawarma (XL)', quantity: 2, price: 400 },
      { name: 'Buko Shake (Medium)', quantity: 2, price: 200 },
    ],
    total: 600,
    status: 'preparing',
    waitDuration: 15,
  },
  {
    id: '#ORD-20250107-004',
    tableNumber: 'Table 13',
    orderTime: '6:30 PM',
    items: [
      { name: 'Chicken Biryani', quantity: 2, price: 440 },
      { name: 'Beef Biryani', quantity: 1, price: 280 },
    ],
    total: 720,
    status: 'ready',
    waitDuration: 10,
  },
  {
    id: '#ORD-20250107-005',
    tableNumber: 'Table 21',
    orderTime: '7:15 PM',
    items: [
      { name: 'Chicken Shawarma (M)', quantity: 3, price: 360 },
      { name: 'Hot Chips (L)', quantity: 1, price: 120 },
    ],
    total: 480,
    status: 'new',
    waitDuration: 3,
  },
  {
    id: '#ORD-20250107-006',
    tableNumber: 'Table 17',
    orderTime: '7:50 PM',
    items: [
      { name: 'Special Chicken Shawarma (12")', quantity: 1, price: 260 },
      { name: 'Buko Shake (Large)', quantity: 1, price: 170 },
    ],
    total: 430,
    status: 'preparing',
    waitDuration: 8,
  },
  {
    id: '#ORD-20250107-007',
    tableNumber: 'Table 02',
    orderTime: '8:20 PM',
    items: [
      { name: 'Mixed Shawarma Plate', quantity: 2, price: 440 },
    ],
    total: 440,
    status: 'new',
    waitDuration: 2,
  },
];

// Ilocos Empanada Orders
export const ilocosEmpanadaOrders: Order[] = [
  {
    id: '#ORD-20250107-001',
    tableNumber: 'Table 08',
    orderTime: '4:00 PM',
    items: [
      { name: 'Special Empanada', quantity: 3, price: 270 },
    ],
    total: 270,
    status: 'completed',
  },
  {
    id: '#ORD-20250107-002',
    tableNumber: 'Table 15',
    orderTime: '5:00 PM',
    items: [
      { name: 'Cheesy Meaty Empanada', quantity: 2, price: 260 },
    ],
    total: 260,
    status: 'completed',
  },
  {
    id: '#ORD-20250107-003',
    tableNumber: 'Table 11',
    orderTime: '6:15 PM',
    items: [
      { name: 'Supreme Overload Empanada', quantity: 2, price: 360 },
    ],
    total: 360,
    status: 'preparing',
    waitDuration: 10,
  },
  {
    id: '#ORD-20250107-004',
    tableNumber: 'Table 07',
    orderTime: '6:50 PM',
    items: [
      { name: 'Special Empanada', quantity: 4, price: 360 },
    ],
    total: 360,
    status: 'ready',
    waitDuration: 7,
  },
  {
    id: '#ORD-20250107-005',
    tableNumber: 'Table 19',
    orderTime: '7:30 PM',
    items: [
      { name: 'Egg Meaty Empanada', quantity: 2, price: 240 },
      { name: 'Cheesy Special Empanada', quantity: 1, price: 100 },
    ],
    total: 340,
    status: 'new',
    waitDuration: 4,
  },
  {
    id: '#ORD-20250107-006',
    tableNumber: 'Table 14',
    orderTime: '8:00 PM',
    items: [
      { name: 'Double-Double Empanada', quantity: 1, price: 150 },
    ],
    total: 150,
    status: 'preparing',
    waitDuration: 5,
  },
  {
    id: '#ORD-20250107-007',
    tableNumber: 'Table 03',
    orderTime: '8:25 PM',
    items: [
      { name: 'Spicy Special Empanada', quantity: 3, price: 300 },
    ],
    total: 300,
    status: 'new',
    waitDuration: 1,
  },
];

// Rice Meals Orders
export const riceMealsOrders: Order[] = [
  {
    id: '#ORD-20250107-001',
    tableNumber: 'Table 06',
    orderTime: '4:20 PM',
    items: [
      { name: 'Vigan Longga with Rice & Egg', quantity: 2, price: 200 },
      { name: 'Jumbo Siomai (5 pcs)', quantity: 1, price: 70 },
    ],
    total: 270,
    status: 'completed',
  },
  {
    id: '#ORD-20250107-002',
    tableNumber: 'Table 11',
    orderTime: '5:15 PM',
    items: [
      { name: 'Hungarian on Stick with Rice & Egg', quantity: 2, price: 220 },
    ],
    total: 220,
    status: 'completed',
  },
  {
    id: '#ORD-20250107-003',
    tableNumber: 'Table 17',
    orderTime: '6:30 PM',
    items: [
      { name: 'Jumbo Siomai with Rice', quantity: 3, price: 270 },
    ],
    total: 270,
    status: 'preparing',
    waitDuration: 9,
  },
  {
    id: '#ORD-20250107-004',
    tableNumber: 'Table 09',
    orderTime: '7:10 PM',
    items: [
      { name: 'Vigan Longga with Rice & Egg', quantity: 1, price: 100 },
      { name: 'Jumbo Siomai (5 pcs)', quantity: 2, price: 140 },
    ],
    total: 240,
    status: 'ready',
    waitDuration: 6,
  },
  {
    id: '#ORD-20250107-005',
    tableNumber: 'Table 20',
    orderTime: '7:45 PM',
    items: [
      { name: 'Hungarian on Stick', quantity: 4, price: 280 },
    ],
    total: 280,
    status: 'new',
    waitDuration: 3,
  },
  {
    id: '#ORD-20250107-006',
    tableNumber: 'Table 13',
    orderTime: '8:15 PM',
    items: [
      { name: 'Jumbo Siomai with Rice', quantity: 2, price: 180 },
      { name: 'Hungarian on Stick with Rice & Egg', quantity: 1, price: 110 },
    ],
    total: 290,
    status: 'preparing',
    waitDuration: 4,
  },
  {
    id: '#ORD-20250107-007',
    tableNumber: 'Table 02',
    orderTime: '8:40 PM',
    items: [
      { name: 'Vigan Longga with Rice & Egg', quantity: 2, price: 200 },
    ],
    total: 200,
    status: 'new',
    waitDuration: 1,
  },
];

// Korean Street Food Orders
export const koreanStreetFoodOrders: Order[] = [
  {
    id: '#ORD-20250107-001',
    tableNumber: 'Table 05',
    orderTime: '4:15 PM',
    items: [
      { name: 'Corndog', quantity: 2, price: 200 },
      { name: 'Tteokbokki', quantity: 1, price: 100 },
    ],
    total: 300,
    status: 'completed',
  },
  {
    id: '#ORD-20250107-002',
    tableNumber: 'Table 12',
    orderTime: '5:30 PM',
    items: [
      { name: 'Kimbap', quantity: 2, price: 240 },
    ],
    total: 240,
    status: 'completed',
  },
  {
    id: '#ORD-20250107-003',
    tableNumber: 'Table 18',
    orderTime: '6:45 PM',
    items: [
      { name: 'Tteokbokki', quantity: 3, price: 300 },
      { name: 'Fish Cake - Odeng (4 sticks)', quantity: 2, price: 200 },
    ],
    total: 500,
    status: 'preparing',
    waitDuration: 12,
  },
  {
    id: '#ORD-20250107-004',
    tableNumber: 'Table 09',
    orderTime: '7:20 PM',
    items: [
      { name: 'Corndog', quantity: 3, price: 300 },
      { name: 'Seafood Balls (per stick)', quantity: 2, price: 120 },
    ],
    total: 420,
    status: 'ready',
    waitDuration: 8,
  },
  {
    id: '#ORD-20250107-005',
    tableNumber: 'Table 21',
    orderTime: '7:55 PM',
    items: [
      { name: 'Mix Bowl (Fish Cake & Seafood Balls)', quantity: 2, price: 200 },
      { name: 'Hungarian Sausage', quantity: 3, price: 180 },
    ],
    total: 380,
    status: 'new',
    waitDuration: 3,
  },
  {
    id: '#ORD-20250107-006',
    tableNumber: 'Table 16',
    orderTime: '8:30 PM',
    items: [
      { name: 'Kimbap', quantity: 1, price: 120 },
      { name: 'Tteokbokki', quantity: 1, price: 100 },
      { name: 'Corndog', quantity: 1, price: 100 },
    ],
    total: 320,
    status: 'preparing',
    waitDuration: 6,
  },
  {
    id: '#ORD-20250107-007',
    tableNumber: 'Table 04',
    orderTime: '9:00 PM',
    items: [
      { name: 'Tteokbokki', quantity: 2, price: 200 },
    ],
    total: 200,
    status: 'new',
    waitDuration: 1,
  },
];

// Export vendor-specific orders mapping
export const vendorOrdersMap: { [key: string]: Order[] } = {
  '1': [],
  '2': [],
  '3': binhiCoffeeOrders,
  '4': hungarianSupremeOrders,
  '5': turkishShawarmaOrders,
  '6': ilocosEmpanadaOrders,
  '7': riceMealsOrders,
  '8': koreanStreetFoodOrders,
};
