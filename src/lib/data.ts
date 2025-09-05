
export type MenuItem = {
  id: number;
  name: string;
  price: number;
  image: string;
  category: string;
  stock: number;
  aiHint: string;
};

export type OrderItem = {
  id: number;
  name: string;
  quantity: number;
  price: number;
};

export type Order = {
  id: string;
  customerName: string;
  items: OrderItem[];
  total: number;
  status: 'Pending' | 'Preparing' | 'Ready' | 'Completed' | 'Cancelled';
  date: string;
  type: 'Online' | 'Shop';
};

export const menuItems: { [category: string]: Omit<MenuItem, 'category'>[] } = {
  Burgers: [
    { id: 1, name: 'Classic Beef Burger', price: 9.99, image: 'https://picsum.photos/400/400?random=1', stock: 50, aiHint: 'beef burger' },
    { id: 2, name: 'Spicy Chicken Burger', price: 10.99, image: 'https://picsum.photos/400/400?random=2', stock: 40, aiHint: 'chicken burger' },
    { id: 3, name: 'Veggie Delight Burger', price: 8.99, image: 'https://picsum.photos/400/400?random=3', stock: 60, aiHint: 'veggie burger' },
  ],
  'Noodle/Rice': [
    { id: 4, name: 'Pad Thai Noodles', price: 12.50, image: 'https://picsum.photos/400/400?random=4', stock: 35, aiHint: 'pad thai' },
    { id: 5, name: 'Chicken Fried Rice', price: 11.00, image: 'https://picsum.photos/400/400?random=5', stock: 45, aiHint: 'fried rice' },
    { id: 6, name: 'Spicy Ramen Bowl', price: 13.00, image: 'https://picsum.photos/400/400?random=6', stock: 30, aiHint: 'ramen bowl' },
  ],
  Shawarma: [
    { id: 7, name: 'Chicken Shawarma Wrap', price: 8.50, image: 'https://picsum.photos/400/400?random=7', stock: 70, aiHint: 'chicken shawarma' },
    { id: 8, name: 'Beef Shawarma Platter', price: 14.00, image: 'https://picsum.photos/400/400?random=8', stock: 25, aiHint: 'beef shawarma' },
  ],
  Momos: [
    { id: 9, name: 'Steamed Chicken Momos', price: 7.99, image: 'https://picsum.photos/400/400?random=9', stock: 80, aiHint: 'steamed momos' },
    { id: 10, name: 'Pan-Fried Veg Momos', price: 7.99, image: 'https://picsum.photos/400/400?random=10', stock: 75, aiHint: 'fried momos' },
  ],
};

export const allMenuItems: MenuItem[] = Object.entries(menuItems).flatMap(([category, items]) => 
  items.map(item => ({ ...item, category }))
);

export const popularCombos = [
    { name: 'Burger Bliss', items: ['Classic Beef Burger', 'Fries', 'Coke'], price: 14.99, image: 'https://picsum.photos/600/400?random=11', aiHint: 'burger combo' },
    { name: 'Noodle Nirvana', items: ['Pad Thai Noodles', 'Spring Rolls'], price: 16.99, image: 'https://picsum.photos/600/400?random=12', aiHint: 'noodle combo' },
    { name: 'Momo Madness', items: ['Steamed Chicken Momos', 'Iced Tea'], price: 10.99, image: 'https://picsum.photos/600/400?random=13', aiHint: 'momo combo' },
];

export const weeklySales = [
  { name: 'Mon', sales: 4000 },
  { name: 'Tue', sales: 3000 },
  { name: 'Wed', sales: 2000 },
  { name: 'Thu', sales: 2780 },
  { name: 'Fri', sales: 1890 },
  { name: 'Sat', sales: 2390 },
  { name: 'Sun', sales: 3490 },
];

export const monthlySales = [
  { name: 'Week 1', sales: 18560 },
  { name: 'Week 2', sales: 21340 },
  { name: 'Week 3', sales: 17450 },
  { name: 'Week 4', sales: 23480 },
];

export const yearlySales = [
    { name: 'January', sales: 85000 },
    { name: 'February', sales: 92000 },
    { name: 'March', sales: 105000 },
    { name: 'April', sales: 98000 },
    { name: 'May', sales: 112000 },
    { name: 'June', sales: 120000 },
];


export const activeOrders: Order[] = [
    { id: 'ORD001', customerName: 'Alice Johnson', items: [{id: 1, name: 'Classic Beef Burger', quantity: 1, price: 9.99}, {id: 11, name: 'Coke', quantity: 1, price: 2.99}], total: 12.98, status: 'Preparing', date: '2023-10-27', type: 'Online' },
    { id: 'ORD002', customerName: 'Bob Williams', items: [{id: 4, name: 'Pad Thai Noodles', quantity: 1, price: 12.50}], total: 12.50, status: 'Pending', date: '2023-10-27', type: 'Shop' },
    { id: 'ORD003', customerName: 'Charlie Brown', items: [{id: 9, name: 'Steamed Chicken Momos', quantity: 2, price: 7.99}], total: 15.98, status: 'Ready', date: '2023-10-27', type: 'Online' },
];

export const orderHistory: Order[] = [
    { id: 'ORD004', customerName: 'Diana Prince', items: [{id: 3, name: 'Veggie Delight Burger', quantity: 1, price: 8.99}], total: 8.99, status: 'Completed', date: '2024-07-15', type: 'Online' },
    { id: 'ORD005', customerName: 'Ethan Hunt', items: [{id: 5, name: 'Chicken Fried Rice', quantity: 1, price: 11.00}], total: 11.00, status: 'Completed', date: '2024-07-15', type: 'Shop' },
    { id: 'ORD006', customerName: 'Fiona Glenanne', items: [{id: 7, name: 'Chicken Shawarma Wrap', quantity: 1, price: 8.50}], total: 8.50, status: 'Completed', date: '2024-07-16', type: 'Online' },
    { id: 'ORD007', customerName: 'George Costanza', items: [{id: 6, name: 'Spicy Ramen Bowl', quantity: 1, price: 13.00}], total: 13.00, status: 'Completed', date: '2024-07-16', type: 'Shop' },
    { id: 'ORD008', customerName: 'Harvey Dent', items: [{id: 1, name: 'Classic Beef Burger', quantity: 2, price: 9.99}], total: 19.98, status: 'Completed', date: '2024-07-17', type: 'Shop' },
    { id: 'ORD009', customerName: 'Ivy Pepper', items: [{id: 10, name: 'Pan-Fried Veg Momos', quantity: 1, price: 7.99}], total: 7.99, status: 'Completed', date: '2024-07-17', type: 'Online' },
    { id: 'ORD010', customerName: 'Jack Napier', items: [{id: 2, name: 'Spicy Chicken Burger', quantity: 1, price: 10.99}], total: 10.99, status: 'Completed', date: '2024-07-22', type: 'Shop' },
    { id: 'ORD011', customerName: 'Kyle Rayner', items: [{id: 8, name: 'Beef Shawarma Platter', quantity: 1, price: 14.00}], total: 14.00, status: 'Completed', date: '2024-07-22', type: 'Online' },
    { id: 'ORD012', customerName: 'Lois Lane', items: [{id: 4, name: 'Pad Thai Noodles', quantity: 1, price: 12.50}, {id: 9, name: 'Steamed Chicken Momos', quantity: 1, price: 7.99}], total: 20.49, status: 'Completed', date: '2024-07-22', type: 'Shop' },
    { id: 'ORD013', customerName: 'Matt Murdock', items: [{id: 1, name: 'Classic Beef Burger', quantity: 1, price: 9.99}], total: 9.99, status: 'Completed', date: '2024-07-22', type: 'Online' },
];

export const calendarSales: { [date: string]: { sales: number; trend: number, orders: number; topItem: string; } } = {
  '2024-07-15': { sales: 1250.50, trend: 15.5, orders: 45, topItem: 'Classic Beef Burger' },
  '2024-07-16': { sales: 1400.00, trend: 12.0, orders: 52, topItem: 'Spicy Ramen Bowl' },
  '2024-07-17': { sales: 1100.75, trend: -21.4, orders: 38, topItem: 'Chicken Fried Rice' },
  '2024-07-22': { sales: 1800.00, trend: 25.0, orders: 65, topItem: 'Pad Thai Noodles' },
};

function generateDailySales(days: number): { day: number; sales: number }[] {
  return Array.from({ length: days }, (_, i) => ({
    day: i + 1,
    sales: Math.floor(Math.random() * (2500 - 800 + 1)) + 800,
  }));
}

export const dailySalesByMonth: { [month: string]: { day: number; sales: number }[] } = {
  'July 2024': generateDailySales(31),
  'August 2024': generateDailySales(31),
  'September 2024': generateDailySales(30),
};
